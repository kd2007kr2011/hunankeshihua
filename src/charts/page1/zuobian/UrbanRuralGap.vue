<template>
    <div class="gap-panel" v-if="currentItem">
      <div class="gap-item">
  
        <!-- 左侧：主要图表 -->
        <div class="left-block">
          <Decoration9 style="width:120px; height:120px;" :reverse="true" :dur="3">
            {{ currentItem.差异比.toFixed(1) }}%
          </Decoration9>
          <div class="desc">城乡收入差异比</div>
        </div>
  
        <!-- 右侧：城市名称 + 信息 -->
        <div class="right-block">
          <div class="city">{{ currentItem.地区 }}</div>
  
          <div class="more-info">
            <div>城镇收入：<span>{{ currentItem.城镇.toLocaleString() }}</span> 元</div>
            <div>农村收入：<span>{{ currentItem.农村.toLocaleString() }}</span> 元</div>
            <div>差值：<span>{{ (currentItem.城镇 - currentItem.农村).toLocaleString() }}</span> 元</div>
          </div>
        </div>
  
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { computed, ref, onMounted, onUnmounted } from "vue";
  import { Decoration9 } from "@kjgl77/datav-vue3";
  
  const props = defineProps<{
    data: Array<{
      地区: string;
      城镇居民人均可支配收入_元: number;
      农村居民人均可支配收入_元: number;
    }>;
  }>();
  
  // 生成扩展后的数据
  const gapList = computed(() =>
    props.data.map(item => ({
      地区: item.地区,
      城镇: item.城镇居民人均可支配收入_元,
      农村: item.农村居民人均可支配收入_元,
      差异比:
        ((item.城镇居民人均可支配收入_元 -
          item.农村居民人均可支配收入_元) /
          item.农村居民人均可支配收入_元) *
        100
    }))
  );
  
  // 排序
  const sorted = computed(() =>
    gapList.value.sort((a, b) => b.差异比 - a.差异比)
  );
  
  // 当前 index
  const index = ref(0);
  const currentItem = computed(() => sorted.value[index.value]);
  
  let timer: any = null;
  
  // 自动轮播
  onMounted(() => {
    timer = setInterval(() => {
      index.value = (index.value + 1) % sorted.value.length;
    }, 2500);
  });
  
  onUnmounted(() => clearInterval(timer));
  </script>
  
  <style scoped lang="scss">
  .gap-panel {
    width: 100%;
    padding: 6px 12px;
    box-sizing: border-box;
  }
  
  .gap-item {
    display: flex;
    align-items: center;
    gap: 16px;
  
    background: rgba(0, 255, 255, 0.12);
    border: 1px solid rgba(0, 255, 255, 0.28);
    padding: 12px 14px;
    border-radius: 6px;
    backdrop-filter: blur(6px);
  }
  
  /* 左侧：装饰条 + 小字 */
  .left-block {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 140px; /* 固定宽防止压缩 */
  }
  
  .desc {
    font-size: 12px;
    color: #9fe;
    margin-top: 6px;
  }
  
  /* 右侧：城市 + 信息 */
  .right-block {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 8px;
    flex: 1; /* 占满剩余空间 */
  }
  
  .city {
    color: #bff;
    font-size: 18px;
    font-weight: 700;
  }
  
  .more-info {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 14px;
    color: #cfffff;
  
    span {
      color: #00eaff;
      font-weight: 700;
    }
  }
  </style>
  