from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime
import json
import os

app = FastAPI(title="TANGEDCO Micro API")

# Allow CORS from all origins by default; for production set ALLOWED_ORIGIN env var
ALLOWED_ORIGIN = os.getenv("ALLOWED_ORIGIN", "*")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[ALLOWED_ORIGIN] if ALLOWED_ORIGIN != "*" else ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load tariffs bundled with the microservice
TARIFFS_PATH = os.path.join(os.path.dirname(__file__), "tariffs.json")
with open(TARIFFS_PATH, "r", encoding="utf-8") as f:
    TARIFFS = json.load(f)


class CalculateRequest(BaseModel):
    units: int


class SolarRequest(BaseModel):
    units: int
    solarCapacityKW: float
    avgSunHours: Optional[float] = 4.5


@app.get("/api/health")
async def health():
    return {"status": "ok", "timestamp": int(datetime.utcnow().timestamp() * 1000)}


@app.get("/api/tariffs")
async def tariffs():
    return TARIFFS


def calculate_bill_logic(units_in: int) -> Dict[str, Any]:
    units = max(0, int(units_in))
    # Decide profile
    profile_key = "upto500" if units <= 500 else "above500"
    profile = TARIFFS.get("profiles", {}).get(profile_key)
    if not profile:
        raise ValueError(f"Tariff profile {profile_key} not found")

    breakdown = []
    remaining = units
    total_cost = 0.0

    for slab in profile.get("slabs", []):
        lb = slab.get("min", 1)
        ub = slab.get("max")
        if units < lb:
            slab_units = 0
        else:
            upper = ub if ub is not None else units
            slab_units = max(0, min(units, upper) - lb + 1)
        cost = round(slab_units * slab.get("rate", 0.0), 2)
        breakdown.append({"slab": slab, "units": slab_units, "cost": cost})
        total_cost += cost
        remaining -= slab_units
        if remaining <= 0:
            break

    cost_per_unit = round(total_cost / units, 2) if units > 0 else 0.0

    # subsidy: sum of units in zero-rate slabs multiplied by smallest positive rate (approximation)
    positive_rates = [s.get("rate", 0) for s in profile.get("slabs", []) if s.get("rate", 0) > 0]
    min_positive = min(positive_rates) if positive_rates else 0
    subsidy = 0.0
    for b in breakdown:
        if b["slab"].get("rate", 0) == 0:
            subsidy += b["units"] * min_positive
    subsidy = round(subsidy, 2)

    result = {
        "units": units,
        "totalCost": round(total_cost, 2),
        "breakdown": breakdown,
        "costPerUnit": cost_per_unit,
        "subsidy": subsidy,
        "appliedProfile": profile_key,
    }
    return result


@app.post("/api/calculate")
async def calculate(req: CalculateRequest):
    try:
        return calculate_bill_logic(req.units)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/solar")
async def solar(req: SolarRequest):
    try:
        monthly_offset = round(req.solarCapacityKW * req.avgSunHours * 30, 2)
        bimonthly_offset = monthly_offset * 2
        units_offset = min(req.units, int(round(bimonthly_offset)))
        current_bill = calculate_bill_logic(req.units)
        new_bill = calculate_bill_logic(max(0, req.units - units_offset))
        monthly_savings = round((current_bill["totalCost"] - new_bill["totalCost"]) / 2, 2)
        annual_savings = round((current_bill["totalCost"] - new_bill["totalCost"]) * 6, 2)
        installed_cost_per_kw = 70000
        payback_years = round((req.solarCapacityKW * installed_cost_per_kw) / (annual_savings or 1), 1)
        five_year_savings = round((annual_savings * 5) - (req.solarCapacityKW * installed_cost_per_kw), 2)

        return {
            "unitsOffset": units_offset,
            "monthlySavings": monthly_savings,
            "annualSavings": annual_savings,
            "paybackYears": payback_years,
            "fiveYearSavings": five_year_savings,
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
