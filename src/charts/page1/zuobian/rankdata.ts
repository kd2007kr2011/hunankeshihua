// // src/utils/income.ts

// // 1) 引入原始 JSON 数据
// import rawIncome from "@/assets/origindata/2023data/incomeData2023.json"



// // 2) 定义原始数据类型（可选但强烈推荐）
// export interface RawIncomeItem {
//     "地区": string
//     "全体居民人均可支配收入_元": number
//     "城镇居民人均可支配收入_元": number
//     "城镇增速_%": number
//     "农村居民人均可支配收入_元": number
//     "农村增速_%": number
//     "消费支出_元": number
// }



// // 3) 组件所需的精简版类型
// export interface IncomeSimple {
//     地区: string
//     全体居民人均可支配收入_元: number
// }

// // 4) ⭐ 提取榜单组件需要的精简数据
// export function getIncomeSimpleList(): IncomeSimple[] {
//     return (rawIncome as RawIncomeItem[]).map(item => ({
//         地区: item["地区"],
//         全体居民人均可支配收入_元: item["全体居民人均可支配收入_元"]
//     }))
// }

// // 5) ⭐ 若以后需要更多格式，也可以继续封装，例如：按收入排序
// export function getIncomeRank(desc: boolean = true): IncomeSimple[] {
//     return getIncomeSimpleList().sort((a, b) =>
//         desc
//             ? b.全体居民人均可支配收入_元 - a.全体居民人均可支配收入_元
//             : a.全体居民人均可支配收入_元 - b.全体居民人均可支配收入_元
//     )
// }


// src/utils/income.ts

import { getIncomeData } from "@/utils/getDataLoader"

// 1) 原始数据类型
export interface RawIncomeItem {
    "地区": string
    "全体居民人均可支配收入_元": number
    "城镇居民人均可支配收入_元": number
    "城镇增速_%": number
    "农村居民人均可支配收入_元": number
    "农村增速_%": number
    "消费支出_元": number
}

// 2) 精简版类型
export interface IncomeSimple {
  地区: string
  全体居民人均可支配收入_元: number
}

/**
 * ⭐ 根据年份获取精简列表
 */
export function getIncomeSimpleList(year: number): IncomeSimple[] {
  const rawIncome = getIncomeData(year)

  return (rawIncome as RawIncomeItem[]).map(item => ({
    地区: item["地区"],
    全体居民人均可支配收入_元: item["全体居民人均可支配收入_元"]
  }))
}

/**
 * ⭐ 获取排序后的数据
 */
export function getIncomeRank(year: number, desc: boolean = true): IncomeSimple[] {
  const list = getIncomeSimpleList(year)

  return list.sort((a, b) =>
    desc
      ? b.全体居民人均可支配收入_元 - a.全体居民人均可支配收入_元
      : a.全体居民人均可支配收入_元 - b.全体居民人均可支配收入_元
  )
}
