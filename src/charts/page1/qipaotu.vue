<template>
    <div ref="chartRef" class="chart"></div>
  </template>
  
  <script setup lang="ts">
  import * as echarts from 'echarts'
  import { ref, onMounted, onBeforeUnmount } from 'vue'
  
  // ✅ 数据（长沙市）
  const data = {
    地区: '长沙',
    可支配收入: 61240,
    工资性收入: 34629,
    经营净收入: 9714,
    财产净收入: 6571,
    转移净收入: 10327,
    消费支出: 41584,
    食品烟酒: 10780,
    居住: 7716,
    教育文化娱乐: 8743,
    医疗保健: 2880
  }
  
  // ✅ 生成气泡数据（每个收入项 × 一个支出项）
  const bubbleData = [
    { 收入: '工资性收入', 支出: '食品烟酒', income: data.工资性收入, expense: data.食品烟酒 },
    { 收入: '经营净收入', 支出: '居住', income: data.经营净收入, expense: data.居住 },
    { 收入: '财产净收入', 支出: '教育文化娱乐', income: data.财产净收入, expense: data.教育文化娱乐 },
    { 收入: '转移净收入', 支出: '医疗保健', income: data.转移净收入, expense: data.医疗保健 }
  ]
  
  // ✅ 转换为 ECharts 数据格式
  const chartData = bubbleData.map((d) => {
    const ratio = (data.消费支出 / data.可支配收入).toFixed(2)
    return {
      name: `${d.收入} → ${d.支出}`,
      value: [
        d.income, // x轴：收入
        d.expense, // y轴：支出
        data.可支配收入, // 气泡大小
        ratio // 颜色
      ]
    }
  })
  
  const chartRef = ref<HTMLDivElement | null>(null)
  let myChart: echarts.ECharts | null = null
  
  // ✅ 初始化图表
  function initChart() {
    const option: echarts.EChartsOption = {
      backgroundColor: 'rgba(0,0,0,1)',
      title: {
        text: '长沙市居民收入与消费结构气泡图',
        left: 'center',
        top: 10,
        textStyle: { color: '#fff', fontSize: 18 }
      },
      tooltip: {
        backgroundColor: 'rgba(30,30,30,0.9)',
        borderColor: '#00baff',
        textStyle: { color: '#fff' },
        formatter: (params: any) => {
          const [income, expense, total, ratio] = params.value
          return `
            <div style="line-height:1.6">
              <b>${params.name}</b><br/>
              💰 收入：${income} 元<br/>
              🛍️ 支出：${expense} 元<br/>
              📈 可支配收入：${total} 元<br/>
              🔸 消费支出占比：${(Number(ratio) * 100).toFixed(1)}%
            </div>
          `
        }
      },
      xAxis: {
        name: '收入 (元)',
        nameTextStyle: { color: '#ccc' },
        axisLine: { lineStyle: { color: '#555' } },
        axisLabel: { color: '#aaa' },
        splitLine: { lineStyle: { color: '#333' } }
      },
      yAxis: {
        name: '支出 (元)',
        nameTextStyle: { color: '#ccc' },
        axisLine: { lineStyle: { color: '#555' } },
        axisLabel: { color: '#aaa' },
        splitLine: { lineStyle: { color: '#333' } }
      },
      visualMap: {
        show: true,
        right: 20,
        top: 50,
        min: 0.5,
        max: 1,
        calculable: true,
        text: ['高消费占比', '低消费占比'],
        textStyle: { color: '#fff' },
        inRange: { color: ['#00baff', '#ffeb3b', '#ff5722'] },
        dimension: 3 // 按第 4 维映射颜色
      },
      series: [
        {
          type: 'scatter',
          symbolSize: (val: any) => Math.sqrt(val[2]) / 15, // 用可支配收入控制气泡大小
          data: chartData,
          label: {
            show: true,
            formatter: '{b}',
            color: '#fff',
            fontSize: 12
          },
          itemStyle: {
            borderWidth: 1,
            borderColor: '#fff',
            shadowBlur: 10,
            shadowColor: 'rgba(255,255,255,0.5)'
          }
        }
      ]
    }
  
    if (chartRef.value) {
      myChart = echarts.init(chartRef.value)
      myChart.setOption(option)
      window.addEventListener('resize', () => myChart?.resize())
    }
  }
  
  onMounted(() => {
    initChart()
  })
  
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
    height: 600px;
  }
  </style>
  