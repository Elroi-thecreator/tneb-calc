export type Slab = {
  min: number; // inclusive starting unit (1-based)
  max: number | null; // inclusive end unit, null => Infinity
  rate: number; // ₹ per unit
};

export type TariffProfile = {
  description?: string;
  slabs: Slab[];
};

export type TariffsFile = {
  name?: string;
  profiles: {
    [key: string]: TariffProfile;
  };
};
