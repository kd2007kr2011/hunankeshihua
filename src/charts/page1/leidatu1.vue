<template>
    <div ref="chartRef" class="chart"></div>
  </template>
  
  <script setup lang="ts">
  import * as echarts from 'echarts'
  import { ref, onMounted, onBeforeUnmount, watch, PropType } from 'vue'
  
  // props
  const props = defineProps({
    mode: {
      type: String as PropType<'income' | 'expense'>,
      default: 'income'
    },
    data: {
      type: Object as PropType<any>,
      required: true
    }
  })
  
  const chartRef = ref<HTMLDivElement | null>(null)
  let myChart: echarts.ECharts | null = null
  
  function initChart() {
    if (!chartRef.value) return
    if (!myChart) myChart = echarts.init(chartRef.value)
  
    const d = props.data
    const isIncome = props.mode === 'income'
  
    // ⭐ 动态 max
    const maxValue = isIncome ? d.可支配收入 : d.消费支出
  
    // ⭐ 动态 max 应用到每个指标上
    const incomeIndicators = [
      { name: '工资性收入', max: maxValue },
      { name: '经营净收入', max: maxValue },
      { name: '财产净收入', max: maxValue },
      { name: '转移净收入', max: maxValue }
    ]
  
    const expenseIndicators = [
      { name: '食品烟酒', max: maxValue },
      { name: '衣着', max: maxValue },
      { name: '居住', max: maxValue },
      { name: '生活用品及服务', max: maxValue },
      { name: '交通通信', max: maxValue },
      { name: '教育文化娱乐', max: maxValue },
      { name: '医疗保健', max: maxValue },
      { name: '其他用品和服务', max: maxValue }
    ]
  
    const values = isIncome
      ? [
          d.工资性收入,
          d.经营净收入,
          d.财产净收入,
          d.转移净收入
        ]
      : [
          d.食品烟酒,
          d.衣着,
          d.居住,
          d.生活用品及服务,
          d.交通通信,
          d.教育文化娱乐,
          d.医疗保健,
          d.其他用品和服务
        ]
  
    const indicators = isIncome ? incomeIndicators : expenseIndicators
  
    const option: echarts.EChartsOption = {
      backgroundColor: 'rgba(0,0,0,0)',
      //@ts-ignore
      radar: {
        indicator: indicators,
        radius: '68%',
        center: ['50%', '45%'],
        splitNumber: 5,
        splitArea: {
          areaStyle: {
            color: ['rgba(0,80,180,0.12)', 'rgba(0,180,255,0.1)']
          }
        },
        axisLine: {
          lineStyle: { color: 'rgba(255,255,255,0.3)' }
        },
        splitLine: {
          lineStyle: { color: 'rgba(255,255,255,0.25)' }
        },
        name: {
          textStyle: {
            color: '#e8faff',
            fontSize: 14
          }
        }
      },
  
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(0,25,40,0.9)',
        borderColor: '#00eaff',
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
                💰 消费支出：${d.消费支出} 元<br/>
                🍜 食品烟酒：${d.食品烟酒} 元<br/>
                👕 衣着：${d.衣着} 元<br/>
                🏡 居住：${d.居住} 元<br/>
                🧹 生活用品：${d.生活用品及服务} 元<br/>
                🚗 交通通信：${d.交通通信} 元<br/>
                🎭 教育文化娱乐：${d.教育文化娱乐} 元<br/>
                🏥 医疗保健：${d.医疗保健} 元<br/>
                🎁 其他用品：${d.其他用品和服务} 元
              </div>`
          }
        }
      },
  
      series: [
        {
          type: 'radar',
          symbol: 'circle',
          symbolSize: 6,
          areaStyle: {
            color: isIncome
              ? 'rgba(0,255,255,0.28)'
              : 'rgba(255,200,0,0.28)'
          },
          lineStyle: {
            color: isIncome ? '#00eaff' : '#ffb347',
            width: 2
          },
          itemStyle: {
            color: isIncome ? '#00eaff' : '#ffb347'
          },
          data: [
            { value: values, name: d.地区 }
          ]
        }
      ]
    }
  
    myChart.setOption(option)
    myChart.resize()
  }
  
  onMounted(() => {
    initChart()
    window.addEventListener('resize', () => myChart?.resize())
  })
  
  // 自动刷新图表
  watch(
    () => [props.mode, props.data],
    () => initChart(),
    { deep: true }
  )
  
  onBeforeUnmount(() => {
    myChart?.dispose()
  })
  </script>
  
  <style scoped>
  .chart {
    width: 100%;
    height: 350px;
  }
  </style>
  