<template>
    <div class="container">
      <v-chart class="chart" :option="option" autoresize />
    </div>
  </template>
  
  <script setup>
  import * as echarts from 'echarts/core';
  import {
    TitleComponent,
    TooltipComponent,
    LegendComponent
  } from 'echarts/components';
  import { PieChart } from 'echarts/charts';
  import { LabelLayout } from 'echarts/features';
  import { CanvasRenderer } from 'echarts/renderers';
  
  echarts.use([
    TitleComponent,
    TooltipComponent,
    LegendComponent,
    PieChart,
    CanvasRenderer,
    LabelLayout
  ]);
  
  import VChart, { THEME_KEY } from 'vue-echarts';
  import { provide } from 'vue';
  provide(THEME_KEY, 'dark');
  
  const option = {
    backgroundColor: 'rgba(0,0,0,0)',
    title: {
      text: '',
      subtext: '',
      left: 'center',
      top: '3%',
      textStyle: {
        color: '#00eaff',
        fontSize: 20,
        fontWeight: 'bold',
        textShadowColor: '#0078ff',
        textShadowBlur: 10
      },
      subtextStyle: {
        color: '#88aaff',
        fontSize: 14
      }
    },
    tooltip: {
      trigger: 'item',
      formatter: (params) => {
        return `
          <div style="padding:8px;">
            <div style="margin-bottom:4px;">
              <strong style="color:#00eaff;">${params.name}</strong>
            </div>
            <div style="color:#ccc;font-size:13px;">
              占比：<span style="color:#00ffc6;font-weight:600;">${params.percent}%</span>
            </div>
            <div style="color:#ccc;font-size:13px;">
              产值：<span style="color:#fff;font-weight:600;">${params.value} 亿元</span>
            </div>
          </div>`;
      },
      backgroundColor: 'rgba(10,20,40,0.9)',
      borderColor: '#00eaff',
      borderWidth: 1,
      textStyle: { color: '#fff' }
    },
  
    series: [
      {
        name: '产业结构占比',
        type: 'pie',
        radius: ['35%', '70%'],  // ✅ 饼图更大更饱满
        center: ['50%', '55%'],
        roseType: false,
        itemStyle: {
          borderRadius: 6,
          borderColor: '#0b1224',
          borderWidth: 2,
          shadowBlur: 15,
          shadowColor: 'rgba(0, 234, 255, 0.25)'
        },
  
        // ✅ 主标签：外部显示行业名称
        label: {
          show: true,
          position: 'outside',
          formatter: (params) => `{name|${params.name}}`,
          rich: {
            name: {
              fontSize: 13,
              fontWeight: 'bold',
              color: '#fff',
              lineHeight: 18
            }
          },
          distanceToLabelLine: 10
        },
  
        // ✅ 百分比（内部显示）
        labelLayout: {
          hideOverlap: false
        },
  
        // 第二层标签：扇形内部百分比
        emphasis: {
          focus: 'self',
          label: {
            show: true,
            position: 'inside',
            formatter: '{value|{d}%}',
            rich: {
              value: {
                color: '#00ffc6',
                fontSize: 14,
                fontWeight: 'bold'
              }
            }
          }
        },
  
        labelLine: {
          show: true,
          length: 16,
          length2: 10,
          smooth: true,
          lineStyle: {
            color: '#00eaff',
            width: 1.2
          }
        },
  
        animationType: 'expansion',
        animationEasing: 'elasticOut',
        animationDuration: 1500,
  
        data: [
          {
            value: 32000,
            name: '第三产业',
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 1, 1, [
                { offset: 0, color: '#00eaff' },
                { offset: 1, color: '#0078ff' }
              ])
            }
          },
          {
            value: 21000,
            name: '第二产业',
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 1, 1, [
                { offset: 0, color: '#00ffc6' },
                { offset: 1, color: '#00a3a3' }
              ])
            }
          },
          {
            value: 4200,
            name: '第一产业',
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 1, 1, [
                { offset: 0, color: '#39ff14' },
                { offset: 1, color: '#0bff8a' }
              ])
            }
          },
          {
            value: 8600,
            name: '高新制造',
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 1, 1, [
                { offset: 0, color: '#f6ff00' },
                { offset: 1, color: '#00ffa3' }
              ])
            }
          },
          {
            value: 6500,
            name: '金融业',
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 1, 1, [
                { offset: 0, color: '#4facfe' },
                { offset: 1, color: '#00f2fe' }
              ])
            }
          }
        ]
      }
    ]
  };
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
  