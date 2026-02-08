export const HUNAN_COORDS = {
    "长沙市": [112.9389, 28.2282],
    "株洲市": [113.1517, 27.8358],
    "湘潭市": [112.9441, 27.8297],
    "衡阳市": [112.6077, 26.9004],
    "邵阳市": [111.4692, 27.2378],
    "岳阳市": [113.1292, 29.3568],
    "常德市": [111.6913, 29.0402],
    "张家界市": [110.4799, 29.1274],
    "益阳市": [112.3550, 28.5701],
    "郴州市": [113.0321, 25.7930],
    "永州市": [111.6134, 26.4202],
    "怀化市": [109.9782, 27.5501],
    "娄底市": [111.9964, 27.7411],
    "湘西州": [109.7457, 28.3179]
  };
  import { HUNAN_COORDS } from "@/utils/hunanGeoMap";
  import hunanData from "@/data/hunan_income.json";
  
  export const buildHunanOption = () => {
    // Step 1: 生成点数据
    const scatterData = hunanData.map(d => ({
      name: d.地区,
      value: [...HUNAN_COORDS[d.地区], d["全体居民人均可支配收入_元"], d["消费支出_元"]],
      consume: d["消费支出_元"],
      growth: d["农村增速_%"]
    }));
  
    // Step 2: 生成长沙发出的线
    const linesData = scatterData
      .filter(d => d.name !== "长沙市")
      .map(d => ({
        fromName: "长沙市",
        toName: d.name,
        coords: [HUNAN_COORDS["长沙市"], HUNAN_COORDS[d.name]]
      }));
  
    // Step 3: 构造 option
    return {
      title: {
        text: "湖南省居民收入与消费支出图",
        left: "center",
        top: 10,
        textStyle: {
          color: "#00eaff",
          fontSize: 18,
          fontWeight: "bold",
          textShadowColor: "#0078ff",
          textShadowBlur: 10
        }
      },
      backgroundColor: "rgba(0,0,0,0)",
      tooltip: {
        trigger: "item",
        formatter: params => {
          const data = params.data;
          return `${data.name}<br/>
          可支配收入: ${data.value[2]} 元<br/>
          消费支出: ${data.consume} 元<br/>
          农村增速: ${data.growth}%`;
        }
      },
      geo: {
        map: "hunan",
        roam: false,
        zoom: 1.1,
        layoutCenter: ["50%", "52%"],
        layoutSize: "90%",
        label: { show: false },
        itemStyle: {
          areaColor: "rgba(0,60,120,0.6)",
          borderColor: "#00eaff"
        }
      },
      series: [
        {
          name: "经济流向",
          type: "lines",
          coordinateSystem: "geo",
          effect: {
            show: true,
            period: 6,
            trailLength: 0.3,
            color: "#00fff6",
            symbol: "arrow",
            symbolSize: 6
          },
          lineStyle: { color: "#00eaff", width: 1.2, opacity: 0.8, curveness: 0.25 },
          data: linesData
        },
        {
          name: "居民收入",
          type: "effectScatter",
          coordinateSystem: "geo",
          rippleEffect: { brushType: "stroke", scale: 6 },
          symbolSize: val => val[3] / 6000,
          itemStyle: {
            color: "#00fff6",
            shadowBlur: 10,
            shadowColor: "#00fff6"
          },
          label: { show: true, formatter: "{b}", position: "right", color: "#fff" },
          data: scatterData
        }
      ]
    };
  };
  