<template>
    <div ref="chartRef" class="chart"></div>
</template>

<script setup lang="ts">
import * as echarts from 'echarts'
import { ref, onMounted, onBeforeUnmount } from 'vue'
import axios from 'axios'

const chartRef = ref<HTMLDivElement | null>(null)
let myChart: echarts.ECharts | null = null

// ✅ 定义城市数据结构（带引号的中文字段名）
interface CityData {
    name: string
    value: [number, number, number]
    info: {
        "全体居民人均可支配收入_元": number
        "城镇居民人均可支配收入_元": number
        "城镇增速_%": number
        "农村居民人均可支配收入_元": number
        "农村增速_%": number
        "消费支出_元": number
    }
}

// ✅ 湖南省示例数据
const cityData: CityData[] = [
    {
        name: '长沙市', value: [112.9823, 28.1941, 61240], info: {
            "全体居民人均可支配收入_元": 61240, "城镇居民人均可支配收入_元": 67276,
            "城镇增速_%": 3.2, "农村居民人均可支配收入_元": 43200,
            "农村增速_%": 6.2, "消费支出_元": 41584
        }
    },
    {
        name: '株洲市', value: [113.1517, 27.8358, 47123], info: {
            "全体居民人均可支配收入_元": 47123, "城镇居民人均可支配收入_元": 57056,
            "城镇增速_%": 4.0, "农村居民人均可支配收入_元": 29073,
            "农村增速_%": 6.6, "消费支出_元": 30197
        }
    },
    {
        name: '湘潭市', value: [112.9441, 27.8297, 41269], info: {
            "全体居民人均可支配收入_元": 41269, "城镇居民人均可支配收入_元": 48705,
            "城镇增速_%": 3.8, "农村居民人均可支配收入_元": 28556,
            "农村增速_%": 6.4, "消费支出_元": 29770
        }
    },
    {
        name: '衡阳市', value: [112.6077, 26.9004, 36685], info: {
            "全体居民人均可支配收入_元": 36685, "城镇居民人均可支配收入_元": 45864,
            "城镇增速_%": 4.5, "农村居民人均可支配收入_元": 26903,
            "农村增速_%": 6.7, "消费支出_元": 27888
        }
    },
    {
        name: '邵阳市', value: [111.4692, 27.2378, 26265], info: {
            "全体居民人均可支配收入_元": 26265, "城镇居民人均可支配收入_元": 36877,
            "城镇增速_%": 4.8, "农村居民人均可支配收入_元": 18128,
            "农村增速_%": 7.8, "消费支出_元": 19966
        }
    },
    {
        name: '岳阳市', value: [113.1289, 29.3568, 35202], info: {
            "全体居民人均可支配收入_元": 35202, "城镇居民人均可支配收入_元": 44045,
            "城镇增速_%": 4.7, "农村居民人均可支配收入_元": 23178,
            "农村增速_%": 7.0, "消费支出_元": 25657
        }
    },
    {
        name: '常德市', value: [111.6913, 29.0402, 32320], info: {
            "全体居民人均可支配收入_元": 32320, "城镇居民人均可支配收入_元": 42155,
            "城镇增速_%": 4.1, "农村居民人均可支配收入_元": 22754,
            "农村增速_%": 6.6, "消费支出_元": 26303
        }
    },
    {
        name: '张家界市', value: [110.4799, 29.1274, 23276], info: {
            "全体居民人均可支配收入_元": 23276, "城镇居民人均可支配收入_元": 32863,
            "城镇增速_%": 5.5, "农村居民人均可支配收入_元": 14463,
            "农村增速_%": 7.7, "消费支出_元": 18297
        }
    },
    {
        name: '益阳市', value: [112.3550, 28.5701, 31048], info: {
            "全体居民人均可支配收入_元": 31048, "城镇居民人均可支配收入_元": 39446,
            "城镇增速_%": 3.6, "农村居民人均可支配收入_元": 23445,
            "农村增速_%": 6.1, "消费支出_元": 23621
        }
    },
    {
        name: '郴州市', value: [113.0155, 25.7709, 33323], info: {
            "全体居民人均可支配收入_元": 33323, "城镇居民人均可支配收入_元": 44039,
            "城镇增速_%": 3.9, "农村居民人均可支配收入_元": 22224,
            "农村增速_%": 7.1, "消费支出_元": 23980
        }
    },
    {
        name: '永州市', value: [111.6134, 26.4190, 28781], info: {
            "全体居民人均可支配收入_元": 28781, "城镇居民人均可支配收入_元": 38801,
            "城镇增速_%": 4.3, "农村居民人均可支配收入_元": 20428,
            "农村增速_%": 6.0, "消费支出_元": 22953
        }
    },
    {
        name: '怀化市', value: [110.0016, 27.5697, 24555], info: {
            "全体居民人均可支配收入_元": 24555, "城镇居民人均可支配收入_元": 35945,
            "城镇增速_%": 5.2, "农村居民人均可支配收入_元": 15352,
            "农村增速_%": 7.6, "消费支出_元": 18866
        }
    },
    {
        name: '娄底市', value: [112.0085, 27.7280, 27047], info: {
            "全体居民人均可支配收入_元": 27047, "城镇居民人均可支配收入_元": 38257,
            "城镇增速_%": 4.2, "农村居民人均可支配收入_元": 17926,
            "农村增速_%": 7.2, "消费支出_元": 20564
        }
    },
    {
        name: '湘西州', value: [109.7397, 28.3143, 22105], info: {
            "全体居民人均可支配收入_元": 22105, "城镇居民人均可支配收入_元": 32953,
            "城镇增速_%": 4.9, "农村居民人均可支配收入_元": 14052,
            "农村增速_%": 7.3, "消费支出_元": 16647
        }
    }
]
import { useCityStore } from '@/store/useCityStore'   // ✅ 在顶部引入 Pinia

// ✅ 初始化图表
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
              🌆 全体居民人均可支配收入：<b>${d["全体居民人均可支配收入_元"]} 元</b><br/>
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
                data: cityData
            },
            {
                name: '居民收入热力',
                type: 'map',
                map: 'hunan', // ✅ 必须声明 map
                geoIndex: 0,
                data: cityData.map(c => ({
                    name: c.name,
                    value: c.value[2]
                }))
            }
        ]
    }

    if (chartRef.value) {
        myChart = echarts.init(chartRef.value)
        myChart.setOption(option)

        const cityStore = useCityStore()                       // ✅ 创建 store 实例

        myChart.on('click', function (params) {
            if (params.name) {
                cityStore.setCity(params.name)
            }
        })

    }
}

// ✅ 生命周期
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