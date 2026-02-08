<template>
    <div class="cpi-panel">
      <!-- CPI 最高 -->
      <div class="card">
        <div class="title">📈 CPI 最高城市</div>
        <div class="city">{{ maxCity.地区 }}</div>
  
        <div class="value">{{ maxCity.CPI }}</div>
  
        <div
          class="change"
          :class="{
            up: maxCity.涨跌幅 > 0,
            down: maxCity.涨跌幅 < 0,
            zero: maxCity.涨跌幅 === 0
          }"
        >
          {{ maxCity.涨跌幅 > 0 ? '+' : '' }}{{ maxCity.涨跌幅 }}%
        </div>
      </div>
  
      <!-- CPI 最低 -->
      <div class="card">
        <div class="title">📉 CPI 最低城市</div>
        <div class="city">{{ minCity.地区 }}</div>
  
        <div class="value">{{ minCity.CPI }}</div>
  
        <div
          class="change"
          :class="{
            up: minCity.涨跌幅 > 0,
            down: minCity.涨跌幅 < 0,
            zero: minCity.涨跌幅 === 0
          }"
        >
          {{ minCity.涨跌幅 > 0 ? '+' : '' }}{{ minCity.涨跌幅 }}%
        </div>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { computed } from "vue";
  
  const props = defineProps<{
    data: Array<{
      地区: string;
      CPI: number;
      涨跌幅: number;
    }>;
  }>();
  
  const sorted = computed(() =>
    [...props.data].sort((a, b) => b.CPI - a.CPI)
  );
  
  const maxCity = computed(() => sorted.value[0]);
  const minCity = computed(() => sorted.value[sorted.value.length - 1]);
  </script>
  
  <style scoped lang="scss">
  .cpi-panel {
    display: flex;
    justify-content: space-between;  /* ⭐ 两个卡片左右并排 */
    align-items: stretch;
    width: 100%;
    gap: 12px;                       /* ⭐ 卡片间距 */
  }
  
  .card {
    flex: 1;                         /* ⭐ 等宽卡片 */
    background: rgba(0, 255, 255, 0.12);
    border: 1px solid rgba(0, 255, 255, 0.28);
    border-radius: 8px;
    padding: 14px 12px;
    backdrop-filter: blur(8px);
    box-shadow: 0 0 12px rgba(0, 255, 255, 0.15);
  
    display: flex;
    flex-direction: column;
    align-items: center;
  
    .title {
      color: #bff;
      font-size: 14px;
      margin-bottom: 6px;
      text-align: center;
    }
  
    .city {
      font-size: 18px;
      font-weight: 700;
      color: #eaffff;
      margin-bottom: 4px;
    }
  
    .value {
      font-size: 22px;
      font-weight: 700;
      color: #fff;
      text-shadow: 0 0 6px rgba(0, 255, 255, 0.5);
    }
  
    .change {
      margin-top: 4px;
      font-size: 14px;
      font-weight: 600;
  
      &.up {
        color: #ff6b6b;
        text-shadow: 0 0 6px rgba(255, 80, 80, 0.5);
      }
      &.down {
        color: #25ff80;
        text-shadow: 0 0 6px rgba(50, 255, 120, 0.5);
      }
      &.zero {
        color: #aaa;
      }
    }
  }
  </style>
  