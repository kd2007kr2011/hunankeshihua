<template>
  <div class="rank-container">
    <div ref="chartRef" class="chart"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch } from "vue"
import * as echarts from "echarts"

const props = defineProps<{
  data: Array<{
    地区: string
    全体居民人均可支配收入_元: number
  }>
}>()

const chartRef = ref<HTMLDivElement | null>(null)
let chart: echarts.ECharts | null = null

/** ⭐ 排好序的完整数据（包含真实排名）*/
let ranked: any[] = []

/** ⭐ 显示条数 */
const SHOW = 5

/** ⭐ 当前窗口起点 */
let start = 0

/** 构建完整排行榜 */
function buildRank() {
  ranked = [...props.data]
    .sort((a, b) => b["全体居民人均可支配收入_元"] - a["全体居民人均可支配收入_元"])
    .map((item, idx) => ({
      ...item,
      rank: idx + 1,
    }))
}

/** 获取滑动窗口数据 */
function getWindow() {
  const list = []
  for (let i = 0; i < SHOW; i++) {
    list.push(ranked[(start + i) % ranked.length])
  }
  return list
}

/** 渲染窗口 */
function renderChart() {
  if (!chartRef.value) return
  if (!chart) chart = echarts.init(chartRef.value)

  const list = getWindow()

  chart.setOption({
    animationDurationUpdate: 600,
    animationEasingUpdate: "cubicOut",

    grid: {
      left: "4%",
      right: "12%",
      top: "5%",
      bottom: "5%",
      containLabel: true,
    },

    yAxis: {
      type: "category",
      inverse: true,
      data: list.map(i => `#${i.rank}  ${i.地区}`),
      axisLabel: {
        color: "#d8faff",
        fontSize: 14,
        fontWeight: 600,
      },
    },

    xAxis: { show: false },

    series: [
      {
        type: "bar",
        data: list.map((i, idx) => ({
          value: i["全体居民人均可支配收入_元"],
        })),
        barWidth: 30,
        itemStyle: {
          borderRadius: 8,
          color: new echarts.graphic.LinearGradient(1, 0, 0, 1, [
            { offset: 0, color: "#45bdf1" },
            { offset: 1, color: "#156fc9" },
          ]),
        },
        label: {
          show: true,
          position: "insideRight", // ← 把数值放柱子里面
          color: "#b2faff",
          fontSize: 16,
          formatter: "{c} 元",
          
        },
      },
    ],
  })
}

/** ⭐ 每次滑动一条 */
function scroll() {
  start = (start + 1) % ranked.length
  renderChart()
}

let timer: any = null

onMounted(() => {
  buildRank()
  renderChart()

  timer = setInterval(scroll, 2000)

  window.addEventListener("resize", () => chart?.resize())
})

watch(
  () => props.data,
  () => {
    buildRank()
    start = 0
    renderChart()
  },
  { deep: true }
)

onBeforeUnmount(() => {
  clearInterval(timer)
  chart?.dispose()
})
</script>

<style scoped>
.rank-container {
  width: 100%;
  height: 100%;
}
.chart {
  width: 100%;
  height: 100%;
  min-height: 260px;
}
</style>
