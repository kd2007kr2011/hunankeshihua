<template>
    <div ref="chartRef" class="chart"></div>
  </template>
  
  <script setup lang="ts">
  import * as echarts from 'echarts'
  import { ref, onMounted, onBeforeUnmount, watch, PropType } from 'vue'
  
  // ✅ 外部传入 props：包括 mode 和 data
  const props = defineProps({
    mode: {
      type: String as PropType<'income' | 'expense'>,
      default: 'income' // 默认是收入模式
    },
    data: {
      type: Object as PropType<{
        地区: string
        可支配收入: number
        工资性收入: number
        经营净收入: number
        财产净收入: number
        转移净收入: number
        消费支出: number
        食品烟酒: number
        居住: number
        教育文化娱乐: number
        医疗保健: number
      }>,
      required: true
    }
  })
  
  const chartRef = ref<HTMLDivElement | null>(null)
  let myChart: echarts.ECharts | null = null
  
  // ✅ 绘制函数
  function initChart() {
    if (!chartRef.value) return
    if (!myChart) myChart = echarts.init(chartRef.value)
  
    const isIncome = props.mode === 'income'
    const d = props.data
  
    // ✅ 五个维度
    const indicators = isIncome
      ? [
          { name: '工资性收入', max: 60000, nowrap: true },
          { name: '经营净收入', max: 60000 },
          { name: '财产净收入', max: 60000, nowrap: true },
          { name: '转移净收入', max: 60000, nowrap: true },
          { name: '可支配收入', max: 60000 }
        ]
      : [
          { name: '食品烟酒', max: 40000, nowrap: true },
          { name: '居住', max: 40000 },
          { name: '教育文化娱乐', max: 40000, nowrap: true },
          { name: '医疗保健', max: 40000, nowrap: true },
          { name: '消费支出', max: 40000 }
        ]
  
    const values = isIncome
      ? [d.工资性收入, d.经营净收入, d.财产净收入, d.转移净收入, d.可支配收入]
      : [d.食品烟酒, d.居住, d.教育文化娱乐, d.医疗保健, d.消费支出]
  
    const option: echarts.EChartsOption = {
      backgroundColor: 'rgba(0,0,0,1)',
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(20,20,20,0.9)',
        borderColor: '#00baff',
        textStyle: { color: '#fff' },
        formatter: () => {
          if (isIncome) {
            return `
              <div style="line-height:1.6">
                <b>${d.地区}</b><br/>
                💰 可支配收入：${d.可支配收入} 元<br/>
                💼 工资性收入：${d.工资性收入} 元<br/>
                🏪 经营净收入：${d.经营净收入} 元<br/>
                🏠 财产净收入：${d.财产净收入} 元<br/>
                📦 转移净收入：${d.转移净收入} 元
              </div>`
          } else {
            return `
              <div style="line-height:1.6">
                <b>${d.地区}</b><br/>
                🏠 消费支出：${d.消费支出} 元<br/>
                🍜 食品烟酒：${d.食品烟酒} 元<br/>
                🏡 居住：${d.居住} 元<br/>
                🎭 教育文化娱乐：${d.教育文化娱乐} 元<br/>
                🏥 医疗保健：${d.医疗保健} 元
              </div>`
          }
        }
      },
      radar: [
        {
          indicator: indicators,
          radius: '70%',
          center: ['50%', '45%'],
          splitNumber: 5,
          shape: 'polygon',
          splitArea: {
            areaStyle: {
              color: ['rgba(0,80,180,0.1)', 'rgba(0,180,255,0.15)']
            }
          },
          axisLine: { lineStyle: { color: 'rgba(255,255,255,0.3)' } },
          splitLine: { lineStyle: { color: 'rgba(255,255,255,0.2)' } },
          // ✅ 标签格式化：nowrap=true 的不换行
          //@ts-ignore
          name: {
            formatter: (value: string, indicator: any) =>
              indicator.nowrap ? value : value.replace(/(.{2})/g, '$1\n'),
            textStyle: { color: '#fff', fontSize: 14, lineHeight: 16 }
          }
        }
      ],
      series: [
        {
          name: isIncome ? '收入结构' : '支出结构',
          type: 'radar',
          symbol: 'circle',
          symbolSize: 6,
          areaStyle: {
            color: isIncome ? 'rgba(0,255,255,0.3)' : 'rgba(255,200,0,0.3)'
          },
          lineStyle: {
            color: isIncome ? '#00eaff' : '#ffb347',
            width: 2
          },
          itemStyle: { color: isIncome ? '#00eaff' : '#ffb347' },
          data: [{ value: values, name: d.地区 }]
        }
      ]
    }
  
    myChart.setOption(option)
    myChart.resize()
  }
  
  // ✅ 初始化 + 响应外部变化
  onMounted(() => {
    initChart()
    window.addEventListener('resize', () => myChart?.resize())
  })
  
  // 深度监听 data 和 mode
  watch(
    () => [props.mode, props.data],
    () => initChart(),
    { deep: true }
  )
  
  onBeforeUnmount(() => {
    if (myChart) {
      myChart.dispose()
      myChart = null
    }
  })
  </script>
  
  <style scoped>
  .chart {
    width: 100%;
    height: 350px;
  }
  </style>
  