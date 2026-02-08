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
  
  let ranked: any[] = []
  const SHOW = 5
  let start = 0
  
  function buildRank() {
    ranked = [...props.data]
      .sort((a, b) => b["全体居民人均可支配收入_元"] - a["全体居民人均可支配收入_元"])
      .map((item, idx) => ({
        ...item,
        rank: idx + 1,
      }))
  }
  
  function getWindow() {
    const list = []
    for (let i = 0; i < SHOW; i++) {
      list.push(ranked[start + i])
    }
    return list
  }
  
  function renderChart() {
    if (!chartRef.value) return
    if (!chart) chart = echarts.init(chartRef.value)
  
    const list = getWindow()
    const maxValue = Math.max(...list.map(i => i["全体居民人均可支配收入_元"]))
  
    chart.setOption({
      animationDurationUpdate: 600,
      animationEasingUpdate: "cubicOut",
  
      grid: {
        left: "4%",
        right: "10%",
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
          barWidth: 30,
          data: list.map(i => {
            const value = i["全体居民人均可支配收入_元"]
            return {
              value,
              label: {
                position: value > maxValue * 0.25 ? "insideRight" : "right",
              },
            }
          }),
          itemStyle: {
            borderRadius: 8,
            color: new echarts.graphic.LinearGradient(1, 0, 0, 1, [
              { offset: 0, color: "#45bdf1" },
              { offset: 1, color: "#156fc9" },
            ]),
          },
          label: {
            show: true,
            color: "#b2faff",
            fontSize: 16,
            formatter: "{c} 元",
          },
        },
      ],
    })
  }
  
  /** ⭐ 关键修改：滚动到最后一页时回到 0，而不是无限循环 */
  function scroll() {
    if (start + SHOW >= ranked.length) {
      start = 0  // ⭐ 重置，从头开始
    } else {
      start++
    }
    renderChart()
  }
  
  let timer: any = null
  
  onMounted(() => {
    buildRank()
    renderChart()
  
    timer = setInterval(scroll, 2000)
    window.addEventListener("resize", () => chart?.resize())
  })
  
  watch(() => props.data, () => {
    buildRank()
    start = 0
    renderChart()
  })
  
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
  