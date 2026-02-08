<template>
    <div class="cpi-dashboard" @mouseenter="stopTimer" @mouseleave="startTimer">
  
      <div class="cards">
  
        <!-- ⭐ 总 CPI 指数 -->
        <div class="card big">
          <div class="label">居民消费价格指数（CPI）</div>
          <div class="value" :class="{ up: cpiValue > 100, down: cpiValue < 100 }">
            {{ cpiValue }}%
          </div>
          <div class="sub">{{ cpiValue > 100 ? "价格上涨" : "价格下降" }}</div>
        </div>
  
        <!-- ⭐ 页面容器（叠放） -->
        <div class="page-container">
          <transition name="fade">
            <div class="page" :key="pageIndex">
              <div class="card" v-for="item in currentPageItems" :key="item.key">
                <div class="label">{{ item.name }}</div>
                <div class="value small" :class="{ up: item.value > 100, down: item.value < 100 }">
                  {{ item.value }}%
                </div>
              </div>
            </div>
          </transition>
        </div>
  
        <!-- ⭐ 左右箭头 -->
        <div class="arrow left" @click="prevPage">〈</div>
        <div class="arrow right" @click="nextPage">〉</div>
  
        <!-- ⭐ 小圆点 -->
        <div class="dots">
          <span
            v-for="n in totalPages"
            :key="n"
            :class="['dot', { active: n - 1 === pageIndex }]"
            @click="goPage(n - 1)"
          ></span>
        </div>
  
      </div>
  
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref, computed, watch, onMounted } from "vue"
  
  const props = defineProps<{
    cpi: number,
    detail: Record<string, number>
  }>()
  
  const cpiValue = computed(() => props.cpi)
  
  const items = computed(() =>
    Object.entries(props.detail).map(([name, value]) => ({
      key: name,
      name,
      value
    }))
  )
  
  const PAGE_SIZE = 8
  const pageIndex = ref(0)
  
  const totalPages = computed(() =>
    Math.ceil(items.value.length / PAGE_SIZE)
  )
  
  const currentPageItems = computed(() => {
    const start = pageIndex.value * PAGE_SIZE
    return items.value.slice(start, start + PAGE_SIZE)
  })
  
  let timer: any = null
  
  const startTimer = () => {
    stopTimer()
    timer = setInterval(() => {
      nextPage()
    }, 4500)
  }
  
  const stopTimer = () => timer && clearInterval(timer)
  
  const nextPage = () => {
    pageIndex.value = (pageIndex.value + 1) % totalPages.value
  }
  
  const prevPage = () => {
    pageIndex.value =
      (pageIndex.value - 1 + totalPages.value) % totalPages.value
  }
  
  const goPage = (p: number) => {
    pageIndex.value = p
  }
  
  watch(() => props.detail, () => {
    pageIndex.value = 0
  })
  
  onMounted(startTimer)
  </script>
  
  <style scoped lang="scss">
  .cpi-dashboard {
    width: 100%;
    display: flex;
    justify-content: center;
    color: #fff;
  }
  
  /* 主容器 grid */
  .cards {
    position: relative;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
    width: 80%;
    padding: 6px;
  }
  
  /* 卡片公共样式：霓虹透明玻璃风 */
  .card {
    background: rgba(0, 255, 255, 0.06);
    border: 1px solid rgba(0, 255, 255, 0.2);
    border-radius: 10px;
    padding: 8px;
    text-align: center;
    box-shadow: 0 0 12px rgba(0, 255, 255, 0.2);
    backdrop-filter: blur(4px);
  }
  
  /* CPI 大卡片 */
  .card.big {
    grid-column: span 4;
    padding: 14px;
  }
  
  /* 文本样式（保持你之前的） */
  .label {
    font-size: 12px;
    color: #d8fffa;
    margin-bottom: 4px;
  }
  
  /* CPI 大数字 */
  .value {
    font-size: 36px;
    font-weight: 700;
    text-shadow: 0 0 10px #00ffff;
  }
  
  /* 小项数字 */
  .value.small {
    font-size: 18px;
    font-weight: 700;
    text-shadow: 0 0 6px #00ffff;
  }
  
  /* 蓝涨红跌 */
  .up { color: #00eaff; }
  .down { color: #ff9852; }
  
  /* CPI 副文案 */
  .sub {
    font-size: 14px;
    opacity: 0.8;
  }
  
  /* ⭐ 页面容器：固定高度保持网格不动 */
  .page-container {
    grid-column: span 4;
    height: 200px; /* 你可以调 */
    position: relative;
  }
  
  /* ⭐ 每页绝对定位叠放 */
  .page {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
  }
  
  /* ⭐ 淡入淡出动画 */
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.4s ease;
  }
  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }
  
  /* 小圆点 */
  .dots {
    position: absolute;
    bottom: 0px;
    left: 10px;
    display: flex;
    gap: 6px;
  }
  
  .dot {
    width: 8px;
    height: 8px;
    background: #00aabb;
    border-radius: 50%;
    opacity: 0.4;
    cursor: pointer;
    transition: 0.2s;
  }
  
  .dot.active {
    opacity: 1;
    background: #00eaff;
  }
  
  /* 左右箭头 */
  .arrow {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: rgba(0, 255, 255, 0.15);
    border: 1px solid rgba(0, 255, 255, 0.35);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: #00eaff;
    font-size: 16px;
    backdrop-filter: blur(4px);
    transition: 0.2s;
    user-select: none;
  }
  
  .arrow:hover {
    background: rgba(0, 255, 255, 0.28);
  }
  
  .arrow.left { left: -40px; }
  .arrow.right { right: -40px; }
  </style>
  
  