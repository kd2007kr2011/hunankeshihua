<template>

  <div class="wrapper">
    <!-- 顶部标题 -->

    <div class="header">

      <div class="header-content">
        <div class="decoration-wrapper left">
          <Decoration8 style="width: 100%; height: 40px" />
        </div>
        <div class="title-text">湖南省收入分配与发展态势分析平台</div>
        <div class="decoration-wrapper right">
          <Decoration8 :reverse="true" style="width: 100%; height: 40px" />
        </div>
      </div>

    </div>

    <!-- 主体布局 -->

    <div class="grid">
      <!-- 左侧 -->

      <div class="col1">
        <DvBorderBox13 :color="['#00ffc6', '#007a75']">
          <div class="center-box">
            <YearSelector />
          </div>
        </DvBorderBox13>

        <DvBorderBox10 :color="['#00ffc6', '#007a75']">
          <div class="cell-col">
            <div class="chart-title">各市人均可支配收入排名</div>

            <IncomeRank1 :data="incomeDataRaw"></IncomeRank1>
          </div>
        </DvBorderBox10>
        <DvBorderBox10 :color="['#00ffc6', '#007a75']">
          <div class="cell-col">
            <div class="chart-title">居民消费价格指数（CPI）</div>
            <!-- <StackedLineChart optionfile="GDPGrowthTrend.json" /> -->
            <PyramidRank :data="cpiRank" />
          </div>
        </DvBorderBox10>
        <DvBorderBox10 :color="['#00ffc6', '#007a75']">
          <div class="cell-col">
            <div class="chart-title">各市城乡收入差异对比</div>
            <!-- <StackedLineChart optionfile="GDPGrowthTrend.json" /> -->
            <UrbanRuralGap :data="cityUrbanRural" />
          </div>
        </DvBorderBox10>


      </div>


      <!-- 中间地图（主视觉） -->
      <div class="col2">
        <DvBorderBox8>
          <div class="cell-col">
            <div class="chart-title">湖南人均收入热力图</div>
            <!-- <Relitu></Relitu> -->
            <Relitu1 :cityData="incomeData"></Relitu1>
            <!-- <ScatterMap3D optionfile="/chartdata/ScatterMap3D_Hunan.json" />  -->
            <!-- <ScatterMap3D optionfile="ScatterMap3D01.json" /> -->
          </div>
        </DvBorderBox8>

        <div class="info-box">
          <Decoration11 style="width: 100%; height: 50px">
            <div class="info-text">
              {{ yearSummary }}
            </div>
          </Decoration11>
        </div>
      </div>

      <!-- 右侧 -->
      <div class="col3">
        <DvBorderBox11 :color="['#00ffc6', '#007a75']">
          <div class="cell-col">
            <div class="chart-title">{{ cleanCityName }}居民收支情况</div>
            <!-- <StackedLineChart optionfile="FinanceValueTrend.json" /> -->
            <!-- <Bingtu></Bingtu> -->
            <div class="mode-switch">
              <button @click="mode = 'income'">显示收入</button>
              <button @click="mode = 'expense'">显示支出</button>
            </div>
            <Leidatu1 v-if="currentCityData" :data="currentCityData" :mode="mode" :key=chartKey />
          </div>
        </DvBorderBox11>


        <DvBorderBox11 :color="['#00ffc6', '#007a75']">
          <div class="cell-col">
            <div class="chart-title">{{cleanCityName }} CPI 看板</div>
            <!-- <StackedColumnChart optionfile="RetailTrend.json" /> -->
            <Cpiview11 v-if="cpidata" :cpi="Cpi" :detail="Detail" :key=chartKey />

          </div>
        </DvBorderBox11>
      </div>

      <!-- 底部词云 -->
      <!-- <div class="footer">
        <DvBorderBox8>
          <div class="cell-col">
            <div class="chart-title">政策关键词与未来展望</div>
            <WordCloud optionfile="PolicyText.json" />
          </div>
        </DvBorderBox8>
      </div> -->
    </div>
  </div>
</template>

<script setup lang="ts">

import ScatterMap3D from '@/charts/ScatterMap3D.vue'
import StackedLineChart from '@/charts/StackedLineChart.vue'
import StackedColumnChart from '@/charts/StackedColumnChart.vue'
import WordCloud from '@/charts/WordCloud.vue'
import { Decoration10, Decoration3, Decoration8, Decoration9 } from '@kjgl77/datav-vue3'


import { ref, onMounted, computed, watch } from 'vue'
import Bingtu from '@/charts/page1/bingtu.vue'
import Relitu from '@/charts/page1/relitu.vue'
import Qipaotu from '@/charts/page1/qipaotu.vue'
import Leidatu from '@/charts/page1/leidatu.vue'

import YearSelector from "@/charts/page1/year/YearSelector.vue"
import { useYearStore } from "@/store/useYearStore"

const yearStore = useYearStore()
const yearSummary = computed(() => {
  const year = yearStore.year

  // 你可以以后根据真实数据动态生成，现在先写模板
  const summaries: Record<number, string> = {
    2021: "2021 年湖南全省居民收入稳步提升，长沙人均可支配收入达 55587 元继续领跑，全省农村增速普遍突破 10%（最高达 11.2%），明显快于城镇约 7% 左右，城乡收入差距进一步缩小，居民消费支出整体保持在 1.5 万～3.8 万元区间。",
    2022: "2022 年湖南居民收入保持稳步增长，长沙人均可支配收入达 58850 元继续领跑全省；农村增速普遍在 6%～7% 区间（最高 7.5%），仍快于城镇约 5% 左右；全省消费支出整体处于 1.5 万～3.9 万元之间，衡阳、岳阳、常德等地表现稳定，城乡收入结构持续改善。",
    2023: "2023 年湖南居民收入继续稳步提升，长沙人均可支配收入达到 61240 元居全省首位；农村居民收入增速普遍在 6%～7.8% 之间，持续快于城镇约 3%～4.5%；全省消费支出普遍落在 1.8 万～4.1 万元区间，各地生活水平稳中向好、城乡差距进一步缩小。"
  }

  return summaries[year] || "全省居民收入保持稳定增长态势。"
})


//处理第一栏的数据
import { getIncomeSimpleList } from "@/charts/page1/zuobian/rankdata"
const incomeDataRaw = computed(() => {
  return getIncomeSimpleList(yearStore.year)
})
import { getCpiRankList } from "@/charts/page1/zuobian/cpiRankData"
const cpiRank = computed(() => {
  return getCpiRankList(yearStore.year)
})
import { loadUrbanRuralFromJson } from '@/charts/page1/zuobian/transformUrbanRural'
const cityUrbanRural = computed(() => {
  return loadUrbanRuralFromJson(yearStore.year)
})



//处理热力图的数据

import { getIncomeMapData } from '@/charts/page1/incomeData'
const incomeData  = computed(() => getIncomeMapData(yearStore.year))



// //处理各个市的数据导入
// import { useCityStore } from '@/store/useCityStore'
// import cityIncomeData from '@/assets/origindata/2023data/spending2023.json'
// import Cpiview from '@/charts/page1/cpiview.vue'
// import Cpiview11 from '@/charts/page1/cpiview11.vue'
// const cityStore = useCityStore()
// let cleanName = cityStore.selectedCity?.replace('市', '') || '长沙'
// // 将“长沙市” → “长沙” （因为 JSON 中没有“市”字）

// const currentCityData = computed(() => {
//   cleanName = cityStore.selectedCity?.replace('市', '') || '长沙'

//   // 💡 特殊处理：湘西土家族苗族自治州 → 湘西
//   if (cleanName.includes('湘西')) {
//     cleanName = '湘西'
//   }

//   //@ts-ignore
//   return cityIncomeData.find(item => item.地区 === cleanName)
// })

// 处理各个市的数据导入
import { useCityStore } from "@/store/useCityStore"
import { getSpendingData } from "@/utils/getDataLoader"


import Cpiview from '@/charts/page1/cpiview.vue'
import Cpiview11 from '@/charts/page1/cpiview11.vue'

const cityStore = useCityStore()


// 统一处理城市名称（去掉“市”并处理湘西州）
const cleanCityName = computed(() => {
  let name = cityStore.selectedCity?.replace("市", "") || "长沙"

  if (name.includes("湘西")) name = "湘西"  // 处理“湘西土家族苗族自治州”

  return name
})

/**
 * 💡 动态获取当前年份 + 当前城市的消费支出数据
 */
const currentCityData = computed(() => {
  const spendingList = getSpendingData(yearStore.year) // 动态按年份获取
  
  if (!spendingList) return null
  return spendingList.find(item => item.地区 === cleanCityName.value)
})


const mode = ref<"income" | "expense">("income")
const chartKey = ref(0)

// 切换城市 → 刷新雷达图
watch(() => cityStore.selectedCity, () => {
  chartKey.value++
})

// 切换收入/支出模式 → 刷新雷达图
watch(mode, () => {
  chartKey.value++
})

// ⭐ 切换年份 → 必须刷新雷达图
watch(() => yearStore.year, () => {
  chartKey.value++
})



//cpi看板的数据

import Relitu1 from '@/charts/page1/relitu1.vue'
import IncomeRank from '@/charts/page1/zuobian/IncomeRank.vue'
import PyramidRank from '@/charts/page1/zuobian/PyramidRank.vue'
import UrbanRuralGap from '@/charts/page1/zuobian/UrbanRuralGap.vue'
import IncomeRank1 from '@/charts/page1/zuobian/IncomeRank1.vue'
import Leidatu1 from '@/charts/page1/leidatu1.vue'


// import rawdata from '@/assets/origindata/2023data/cpi2023.json'
// const cpidata = rawdata as Record<string, Record<string, number>>

// // ① 当前城市全部数据
// const cityAliasMap: Record<string, string> = {
//   "湘西土家族苗族自治州": "吉首市"
// }

// const citydata = computed(() => {
//   let currentCity = cityStore.selectedCity || "长沙市"

//   // 如果是湘西，则转成吉首市
//   if (cityAliasMap[currentCity]) {
//     currentCity = cityAliasMap[currentCity]
//   }

//   return cpidata[currentCity]
// })


// // ② 当前城市 CPI
// const Cpi = computed(() => {
//   return citydata.value?.["居民消费价格指数"] ?? 0
// })

// // ③ 当前城市除 CPI 外的全部指标
// const Detail = computed(() => {
//   if (!citydata.value) return {}

//   const { 居民消费价格指数, ...rest } = citydata.value
//   return rest
// })
import { getCpiData } from "@/utils/getDataLoader"
// ① 动态加载某年的 CPI JSON
const cpidata = computed(() => {
  return getCpiData(yearStore.year)   // ⭐ 自动读取对应年份
})

// ② 处理湘西名称映射
const cityAliasMap: Record<string, string> = {
  "湘西土家族苗族自治州": "吉首市"
}

// ③ 当前城市的 CPI 数据
const citydata = computed(() => {
  let currentCity = cityStore.selectedCity || "长沙市"

  // 湘西特殊处理
  if (cityAliasMap[currentCity]) {
    currentCity = cityAliasMap[currentCity]
  }

  return cpidata.value[currentCity] || {}
})

// ④ 当前城市 CPI 数值
const Cpi = computed(() => {
  return citydata.value?.["居民消费价格指数"] ?? 0
})

// ⑤ 当前城市详细指标（除 CPI）
const Detail = computed(() => {
  if (!citydata.value) return {}

  const { 居民消费价格指数, ...rest } = citydata.value
  return rest
})



</script>

<style lang="scss" scoped>
/* 背景与整体布局 */
.wrapper {
  width: 100%;
  height: 1080px;
  display: flex;
  flex-direction: column;
  padding: 20px 40px 30px 40px;
  background: radial-gradient(circle at center, #0a1224 0%, #010510 100%);
  color: #fff;
  box-sizing: border-box;
  overflow: hidden;
  font-family: "Microsoft YaHei", sans-serif;
}

/* 顶部标题 */
.header {
  text-align: center;

  .header-content {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 24px;
  }

  .decoration-wrapper {
    flex: 1;
    max-width: 400px;
    /* 控制最大长度 */
  }

  .title-text {
    flex-shrink: 0;
    text-align: center;
    font-size: 38px;
    font-weight: 700;
    color: #00eaff;
    text-shadow: 0 0 10px #00eaff, 0 0 20px #0078ff;
  }


  .sub-text {
    font-size: 14px;
    color: #aab2c2;
    margin-top: 6px;
  }
}

/* 网格布局 */
.grid {
  flex: 1;
  display: grid;
  grid-template-areas:
    "col1 col2 col3"
    "footer footer footer";
  grid-template-columns: 20% 55% 25%;
  grid-template-rows: 90% 10%;
  gap: 16px;

  .col1,
  .col2,
  .col3,
  .footer {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .col1 {
    grid-area: col1;
  }

  .col2 {
    grid-area: col2;
  }

  .col3 {
    grid-area: col3;
  }

  .footer {
    grid-area: footer;
  }
}

.center-box {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  /* 水平居中 */
  align-items: center;
  /* 垂直居中 */
}

/* 通用内部容器 */
.cell-col {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 10px;
  box-sizing: border-box;
}

/* 标题 */
.chart-title {
  font-size: 20px;
  font-weight: 600;
  text-align: center;
  color: #00eaff;
  text-shadow: 0 0 10px #00eaff, 0 0 25px #0078ff;
  margin-bottom: 10px;
  letter-spacing: 1px;
  position: relative;
}

.chart-title::after {
  content: "";
  display: block;
  width: 150px;
  height: 3px;
  margin: 6px auto 0;
  border-radius: 2px;
  background: linear-gradient(90deg, #00eaff, #0078ff);
}

/* 信息说明框 */
.info-box {
  background: rgba(255, 255, 255, 0.04);
  border-radius: 12px;
  padding: 10px 14px;
  text-align: center;
}

.info-text {
  font-size: 14px;
  color: #d8ecff;
  line-height: 1.6;
}

/* 修正 DvBorderBox11 内部偏移 */
.rank-box {
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: stretch;
  box-sizing: border-box;
  padding: 0;
  /* 去掉默认内边距 */
}

.rank-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  height: 100%;
  padding: 12px 14px 10px 14px;
  box-sizing: border-box;
}

/* 标题居中发光 */
.chart-title {
  font-size: 18px;
  font-weight: 600;
  color: #00eaff;
  text-shadow: 0 0 10px #00eaff, 0 0 20px #0078ff;
  text-align: center;
  margin-bottom: 10px;
  letter-spacing: 1px;
}

/* 列表本体 */
.rank-list {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 8px;
  width: 100%;
}

/* 每一行 */
.rank-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(0, 255, 255, 0.05);
  border-radius: 6px;
  padding: 10px 12px;
  /* ✅ 行高增加 */
  animation: pulse 2s infinite ease-in-out;
}


/* 序号 + 城市 + 数值 + 上升箭头 */
.rank-index {
  color: #00ffc6;
  font-weight: bold;
  width: 20px;
}

.rank-city {
  flex: 1;
  text-align: left;
  color: #e0faff;
}

.rank-value {
  color: #00eaff;
  font-weight: 600;
}

.rank-up {
  color: #00ff99;
  font-weight: bold;
  animation: upBlink 1s infinite alternate;
}

/* 动态闪动 */
@keyframes pulse {
  0% {
    background: rgba(0, 255, 255, 0.05);
  }

  50% {
    background: rgba(0, 255, 255, 0.12);
  }

  100% {
    background: rgba(0, 255, 255, 0.05);
  }
}

@keyframes upBlink {
  0% {
    opacity: 0.4;
    transform: translateY(0px);
  }

  100% {
    opacity: 1;
    transform: translateY(-2px);
  }
}

.mode-switch {
  display: flex;
  gap: 8px;
  /* 按钮间距略小 */
  justify-content: center;
  margin-top: 5px;
  margin-bottom: 10px;
}

.mode-switch button {
  background-color: rgba(0, 255, 255, 0.25);
  /* 💠 浅青透明 */
  border: 1px solid rgba(0, 255, 255, 0.4);
  /* 轻描边，柔和 */
  color: #e0ffff;
  /* 字体浅青白 */
  padding: 4px 10px;
  /* ⬇️ 高度更小 */
  font-size: 13px;
  border-radius: 4px;
  /* 稍小的圆角 */
  cursor: pointer;
  transition: all 0.25s ease;
  box-shadow: 0 0 6px rgba(0, 255, 255, 0.2);
  /* 微光 */
}

.mode-switch button:hover {
  background-color: rgba(0, 255, 255, 0.4);
  /* 💡 浅青更亮 */
  color: #ffffff;
  box-shadow: 0 0 10px rgba(0, 255, 255, 0.5);
  transform: translateY(-1px);
}

.mode-switch button:active {
  transform: translateY(0);
  box-shadow: 0 0 5px rgba(0, 255, 255, 0.2);
}
</style>
