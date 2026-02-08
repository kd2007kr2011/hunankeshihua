<template>
    <div class="cpi-dashboard">
      <!-- 城市名 -->
      <!-- <div class="city-name">{{ cityName }} CPI 看板</div> -->
  
      <div class="cards">
  
        <!-- 总 CPI 指数 -->
        <div class="card big">
          <div class="label">居民消费价格指数（CPI）</div>
          <div class="value" :class="{ up: cpi > 100, down: cpi < 100 }">
            {{ cpi }}%
          </div>
          <div class="sub">{{ cpi > 100 ? '价格上涨' : '价格下降' }}</div>
        </div>
  
        <!-- 各分类指数 -->
        <div class="card" v-for="(v, key) in detailData" :key="key">
          <div class="label">{{ key }}</div>
          <div class="value small" :class="{ up: v > 100, down: v < 100 }">
            {{ v }}%
          </div>
        </div>
  
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  
  /**
   * 本组件内部写死数据（长沙市）
   */
  
  const cityName = '长沙市'
  
  // ⭐ CPI 总指数
  const cpi = 100.4
  
  // ⭐ 分类 CPI（来自你提供的表格）
  const detailData = {
    '食品烟酒': 99.8,
    '食品': 99.1,
    '粮食': 100.7,
    '薯类': 106.5,
    '豆类': 99.3,
    '食用油': 102.6,
    '菜及食用菌': 98.3,
    '畜肉类': 92.5,
    '禽肉类': 102.9,
    '水产品': 95.6,
    '蛋类': 101.6,
    '奶类': 100.9
  }
  
  </script>
  
  <style scoped lang="scss">

.cpi-dashboard {
  color: #fff;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* 卡片区域 */
.cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  width: 80%;
  padding: 6px;
}

/* 每个卡片 */
.card {
  background: rgba(0, 255, 255, 0.06);
  border: 1px solid rgba(0, 255, 255, 0.2);
  border-radius: 8px;
  padding: 8px;
  text-align: center;
  box-shadow: 0 0 10px rgba(0, 255, 255, 0.2);
  backdrop-filter: blur(4px);
}

.card.big {
  grid-column: span 4;
  padding: 12px;
}

/* 标签（食品、粮食等） */
.label {
  font-size: 12px;
  color: #d8fffa;
  margin-bottom: 4px;
}

/* 数值（CPI 总指数） */
.value {
  font-size: 28px;
  font-weight: 700;
  text-shadow: 0 0 8px #00ffff;
}

/* 小项指数数值 */
.value.small {
  font-size: 18px;
}

.up {
  color: #00eaff;
}

.down {
  color: #ff9852;
}

.sub {
  font-size: 12px;
  opacity: 0.8;
}

</style>
