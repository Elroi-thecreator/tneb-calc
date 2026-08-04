import { Slab } from "./tariff";

export type SlabResult = {
  slab: Slab;
  units: number;
  cost: number;
};

export type BillResult = {
  units: number;
  totalCost: number;
  breakdown: SlabResult[];
  costPerUnit: number;
  subsidy: number;
  appliedProfile: string;
};
