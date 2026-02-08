<template>
    <div ref="chartRef" class="chart"></div>
</template>

<script setup lang="ts">
import * as echarts from 'echarts'
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import axios from 'axios'
import { useCityStore } from '@/store/useCityStore'

/** -----------------------------
 *    接收父组件传入的数据
 * ------------------------------*/
const props = defineProps<{
    cityData: CityData[]
}>()

/** -----------------------------
 * 数据结构定义（类型提示）
 * ------------------------------*/
interface CityData {
    name: string
    value: [number, number, number]  // [经度, 纬度, 收入]
    info: {
        "全体居民人均可支配收入_元": number
        "城镇居民人均可支配收入_元": number
        "城镇增速_%": number
        "农村居民人均可支配收入_元": number
        "农村增速_%": number
        "消费支出_元": number
    }
}

/** -----------------------------
 * ECharts 初始化
 * ------------------------------*/
const chartRef = ref<HTMLDivElement | null>(null)
let myChart: echarts.ECharts | null = null

function initChart(geoJSON: any) {
    echarts.registerMap('hunan', geoJSON)

    const option: echarts.EChartsOption = {
        backgroundColor: 'rgba(0,0,0,1)',
        tooltip: {
            trigger: 'item',
            formatter(params: any) {
                const d = params.data?.info
                if (!d) return params.name || ''
                return `
                  <div style="font-size:13px;line-height:1.6">
                    <b>${params.name}</b><br/>
                    🌆 全体收入：<b>${d["全体居民人均可支配收入_元"]} 元</b><br/>
                    🏙️ 城镇：${d["城镇居民人均可支配收入_元"]} 元（+${d["城镇增速_%"]}%）<br/>
                    🏡 农村：${d["农村居民人均可支配收入_元"]} 元（+${d["农村增速_%"]}%）<br/>
                    💰 消费支出：${d["消费支出_元"]} 元
                  </div>
              `
            }
        },
        visualMap: {
            min: 20000,
            max: 65000,
            text: ['高收入', '低收入'],
            calculable: true,
            orient: 'vertical',
            right: 20,
            bottom: 30,
            inRange: {
                color: ['#002b5c', '#00baff', '#ffeb3b', '#ff5722']
            },
            textStyle: { color: '#fff' },
            seriesIndex: 1
        },
        geo: {
            map: 'hunan',
            roam: true,
            aspectScale: 1.2,
            layoutCenter: ['50%', '50%'],
            layoutSize: '120%',
            label: { show: false },
            itemStyle: {
                areaColor: 'rgba(3,27,78,0.75)',
                borderColor: '#c0f3fb',
                borderWidth: 1,
                shadowColor: '#8cd3ef',
                shadowOffsetY: 10,
                shadowBlur: 30
            },
            emphasis: {
                itemStyle: { areaColor: 'rgba(255,255,255,0.8)' },
                label: { show: true, color: '#000' }
            }
        },
        series: [
            {
                name: '城市点',
                type: 'scatter',
                coordinateSystem: 'geo',
                zlevel: 5,
                itemStyle: { color: '#16ffff', shadowBlur: 10, shadowColor: '#16ffff' },
                label: { show: true, color: '#fff', formatter: '{b}', position: 'right' },
                data: props.cityData
            },
            {
                name: '居民收入热力',
                type: 'map',
                map: 'hunan',
                geoIndex: 0,
                data: props.cityData.map(c => ({
                    name: c.name,
                    value: c.value[2]
                }))
            }
        ]
    }

    if (chartRef.value) {
        myChart = echarts.init(chartRef.value)
        myChart.setOption(option)

        // 点击地图 → 切换全局城市
        const cityStore = useCityStore()
        myChart.on('click', function (params) {
            if (params.name) cityStore.setCity(params.name)
        })
    }
}

/** -----------------------------
 * 监控 props.cityData，自动更新图表
 * ------------------------------*/
watch(
    () => props.cityData,
    (newVal) => {
        if (myChart && newVal) {
            myChart.setOption({
                series: [
                    { data: newVal },
                    {
                        data: newVal.map(c => ({
                            name: c.name,
                            value: c.value[2]
                        }))
                    }
                ]
            })
        }
    },
    { deep: true }
)

/** -----------------------------
 * 生命周期
 * ------------------------------*/
onMounted(async () => {
    const { data: geoJSON } = await axios.get(
        'https://geo.datav.aliyun.com/areas_v3/bound/430000_full.json'
    )
    initChart(geoJSON)
    window.addEventListener('resize', () => myChart?.resize())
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
    height: 100%;
    min-height: 600px;
}
</style>
