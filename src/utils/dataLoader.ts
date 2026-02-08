import income2023 from "@/assets/origindata/2023data/incomeData2023.json"
import income2022 from "@/assets/origindata/2022data/incomeData2022.json"
import income2021 from "@/assets/origindata/2021data/incomeData2021.json"

export const incomeAll: Record<number, any[]> = {
  2023: income2023,
  2022: income2022,
  2021: income2021,
}
// src/utils/getDataLoader.ts

// src/utils/dataCpi.ts

import cpi2023 from "@/assets/origindata/2023data/cpi2023.json"
import cpi2022 from "@/assets/origindata/2022data/cpi2022.json"
import cpi2021 from "@/assets/origindata/2021data/cpi2021.json"

export interface CpiItem {
    [key: string]: number   // 动态键，例如 "食品烟酒"、"粮食"、"医疗保健"
  }

export const cpiAll: Record<number, Record<string, CpiItem>> = {
  2023: cpi2023,
  2022: cpi2022,
  2021: cpi2021,
}
// src/utils/dataSpending.ts

import spending2023 from "@/assets/origindata/2023data/spending2023.json"
import spending2022 from "@/assets/origindata/2022data/spending2022.json"
import spending2021 from "@/assets/origindata/2021data/spending2021.json"

export const spendingAll: Record<number, any[]> = {
  2023: spending2023,
  2022: spending2022,
  2021: spending2021,
}

