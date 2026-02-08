// import rawIncome from "@/assets/origindata/2023data/incomeData2023.json"

// export interface UrbanRuralItem {
//   地区: string
//   城镇居民人均可支配收入_元: number
//   农村居民人均可支配收入_元: number
// }

// export function transformToUrbanRural(list: any[]): UrbanRuralItem[] {
//   return list.map(item => ({
//     地区: item.地区,
//     城镇居民人均可支配收入_元: item.城镇居民人均可支配收入_元,
//     农村居民人均可支配收入_元: item.农村居民人均可支配收入_元
//   }))
// }

// export function loadUrbanRuralFromJson(): UrbanRuralItem[] {
//   return transformToUrbanRural(rawIncome)
// }

import { getIncomeData } from "@/utils/getDataLoader"

export interface UrbanRuralItem {
  地区: string
  城镇居民人均可支配收入_元: number
  农村居民人均可支配收入_元: number
}

// 将原始 income 数据转换成城乡收入对比格式
export function transformToUrbanRural(list: any[]): UrbanRuralItem[] {
  return list.map(item => ({
    地区: item.地区,
    城镇居民人均可支配收入_元: item["城镇居民人均可支配收入_元"],
    农村居民人均可支配收入_元: item["农村居民人均可支配收入_元"]
  }))
}

// ⭐ 根据年份获取城乡收入数据（新版）
export function loadUrbanRuralFromJson(year: number): UrbanRuralItem[] {
  const raw = getIncomeData(year)
  return transformToUrbanRural(raw)
}

