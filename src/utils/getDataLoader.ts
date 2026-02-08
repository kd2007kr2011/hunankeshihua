import { incomeAll,cpiAll,spendingAll } from "@/utils/dataLoader"

// =========================
// 1) 获取收入数据
// =========================
export function getIncomeData(year: number) {
  const data = incomeAll[year]

  if (!data) {
    console.error("❌ incomeAll 中没有此年份的数据：", year)
    return []
  }

  return data
}

// =========================
// 2) 获取 CPI 数据
// =========================
export function getCpiData(year: number) {
  const data = cpiAll[year]

  if (!data) {
    console.error("❌ cpiAll 中没有此年份的数据：", year)
    return {}
  }

  return data
}

// =========================
// 3) 获取消费支出数据
// =========================
export function getSpendingData(year: number) {
  const data = spendingAll[year]

  if (!data) {
    console.error("❌ spendingAll 中没有此年份的数据：", year)
    return []
  }

  return data
}
