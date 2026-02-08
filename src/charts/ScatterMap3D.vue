<template>
  <div class="container">
    <v-chart class="chart" :option="option" autoresize />
  </div>
</template>

<script setup>
import { use } from 'echarts/core'
import {
  MapChart,
  LinesChart,
  ScatterChart,
  EffectScatterChart,
  HeatmapChart // ✅ 新增热力图类型
} from 'echarts/charts'
import {
  TooltipComponent,
  GeoComponent,
  MarkPointComponent,
  VisualMapComponent // ✅ 新增视觉映射组件
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import { registerMap } from 'echarts/core'

// ✅ 注册所有使用到的 echarts 模块
use([
  TooltipComponent,
  GeoComponent,
  MarkPointComponent,
  VisualMapComponent, // ✅ 必须加上
  MapChart,
  LinesChart,
  ScatterChart,
  EffectScatterChart,
  HeatmapChart, // ✅ 必须加上
  CanvasRenderer
])

// 引入 vue-echarts
import VChart, { THEME_KEY } from 'vue-echarts'
import { ref, provide } from 'vue'

// 统一主题风格
provide(THEME_KEY, 'dark')

// 导入文件读取函数
import { readTextFile } from '@/api/file'

// ✅ 加载湖南地图数据
const hunan = ref()
async function loadMapData(fileName) {
  const { data } = await readTextFile(fileName)
  const obj = JSON.parse(data.content)
  hunan.value = obj
}

// ✅ 注册地图为 “hunan”
loadMapData('hunan.json').then(() => {
  registerMap('hunan', hunan.value)
})

// ✅ 接收传入的 props 配置文件名
const props = defineProps({
  optionfile: { type: String, required: true }
})

// ✅ 加载图表配置 JSON 文件
const option = ref()
async function loadFile(fileName) {
  const { data } = await readTextFile(fileName)
  const obj = JSON.parse(data.content)
  option.value = obj
}

// 读取配置
loadFile(props.optionfile)
</script>
<style scoped>
.container {
  height: 100%;
  width: 100%;
  display: flex;
}
.chart {
  min-height: 0;
  min-width: 0;
  height: 100%;
  width: 100%;
  display: flex;
}
</style>
