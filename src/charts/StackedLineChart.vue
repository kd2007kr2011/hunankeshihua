<template>
  <div class="container">
    <v-chart class="chart" :option="option" autoresize />
  </div>
</template>

<script setup>
import { use } from 'echarts/core'
import { LineChart } from 'echarts/charts'
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'

use([
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  LineChart,
  CanvasRenderer
])

import VChart, { THEME_KEY } from 'vue-echarts'
import { ref, provide } from 'vue'
import { readTextFile } from '@/api/file'

provide(THEME_KEY, 'dark')

const props = defineProps({
  optionfile: { type: String, required: true }
})

const option = ref()

async function loadFile(fileName) {
  const { data } = await readTextFile(fileName)
  const obj = JSON.parse(data.content)

  // ✅ 科技蓝大屏风格（字体整体放大 1.3 倍）
  option.value = {
    backgroundColor: 'transparent',
    grid: {
      top: 50,
      left: 25,
      right: 35,
      bottom: 50,
      containLabel: true
    },
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(0,20,40,0.85)',
      borderColor: '#00eaff',
      borderWidth: 1,
      textStyle: { color: '#fff', fontSize: 14 },
      axisPointer: {
        lineStyle: { color: '#00eaff', width: 1 }
      }
    },
    legend: {
      textStyle: { color: '#c8e6ff', fontSize: 16 },
      top: 10
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      axisLine: { lineStyle: { color: '#0078ff' } },
      axisLabel: { color: '#aee2ff', fontSize: 15, margin: 12 },
      splitLine: { show: false },
      data: obj.xAxis?.data || []
    },
    yAxis: {
      type: 'value',
      name: obj.yAxis?.name || '单位：亿元',
      nameTextStyle: {
        color: '#00eaff',
        fontSize: 15,
        padding: [0, 0, 0, 8]
      },
      axisLine: { lineStyle: { color: '#0078ff' } },
      axisTick: { show: true },
      axisLabel: { color: '#aee2ff', fontSize: 15 },
      splitLine: { lineStyle: { color: 'rgba(0, 234, 255, 0.15)' } }
    },
    series: (obj.series || []).map((s, idx) => ({
      ...s,
      type: 'line',
      smooth: true,
      symbol: 'circle',
      symbolSize: 7,
      showSymbol: false,
      lineStyle: {
        color: ['#00eaff', '#00ffc6', '#0078ff'][idx % 3],
        width: 3,
        shadowColor: 'rgba(0,234,255,0.5)',
        shadowBlur: 10
      },
      itemStyle: {
        color: ['#00eaff', '#00ffc6', '#0078ff'][idx % 3]
      },
      areaStyle: {
        opacity: 0.3,
        color: {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: ['#00eaff', '#00ffc6', '#0078ff'][idx % 3] },
            { offset: 1, color: 'rgba(0,0,0,0)' }
          ]
        }
      }
    }))
  }
}

loadFile(props.optionfile)
</script>

<style scoped>
.container {
  height: 100%;
  width: 100%;
  display: flex;
}
.chart {
  height: 100%;
  width: 100%;
  display: flex;
}
</style>
