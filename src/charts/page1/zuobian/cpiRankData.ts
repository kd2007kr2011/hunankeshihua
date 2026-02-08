// import cpiJSON from "@/assets/origindata/2023data/cpi2023.json"

// // 原始 cpi.json 每个城市的数据结构
// interface RawCpiItem {
//   [key: string]: number
// }

// // PyramidRank 需要的结构
// export interface CpiRankItem {
//   地区: string
//   CPI: number
//   涨跌幅: number
// }

// // ⭐ 将原始 cpi.json 转换为 PyramidRank 能用的数据
// export function getCpiRankList(): CpiRankItem[] {
//   const raw = cpiJSON as Record<string, RawCpiItem>

//   return Object.entries(raw).map(([city, item]) => {
//     const cpi = item["居民消费价格指数"]

//     return {
//       地区: city,
//       CPI: cpi,
//       涨跌幅: parseFloat((cpi - 100).toFixed(2))
//     }
//   })
// }


import { getCpiData } from "@/utils/getDataLoader"

// 原始 cpi.json 每个城市的数据结构
interface RawCpiItem {
  [key: string]: number
}

// PyramidRank 需要的结构
export interface CpiRankItem {
  地区: string
  CPI: number
  涨跌幅: number
}

// ⭐ 根据年份获取 CPI 榜单数据
export function getCpiRankList(year: number): CpiRankItem[] {
  const raw = getCpiData(year) as Record<string, RawCpiItem>

  return Object.entries(raw).map(([city, item]) => {
    const cpi = item["居民消费价格指数"]

    return {
      地区: city,
      CPI: cpi,
      涨跌幅: parseFloat((cpi - 100).toFixed(2))
    }
  })
}
