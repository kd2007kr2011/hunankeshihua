export interface CityData {
    name: string
    value: [number, number, number]
    info: {
        "地区": string
        "全体居民人均可支配收入_元": number
        "城镇居民人均可支配收入_元": number
        "城镇增速_%": number
        "农村居民人均可支配收入_元": number
        "农村增速_%": number
        "消费支出_元": number
    }
  }
  