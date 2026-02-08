<template>
    <div class="year-selector">
      <span class="label">选择年份：</span>
  
      <el-select
        v-model="year"
        placeholder="选择年份"
        size="small"
        @change="updateYear"
        class="year-select"
      >
        <el-option
          v-for="y in years"
          :key="y"
          :label="y + ' 年'"
          :value="y"
        />
      </el-select>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref, watch } from "vue"
  import { useYearStore } from "@/store/useYearStore"
  
  const store = useYearStore()
  
  const years = [2023, 2022, 2021]
  
  const year = ref(store.year || 2023)
  store.setYear(year.value)
  
  function updateYear() {
    store.setYear(year.value)
  }
  
  watch(
    () => store.year,
    v => (year.value = v)
  )
  </script>
  
  <style scoped>
  .year-selector {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 6px 12px;
    gap: 10px;
  }
  
  .label {
    font-size: 16px;
    color: #b7ffff;
    font-weight: 600;
  }
  
  .year-select {
    width: 140px;
  }
  
  /* ===============================
      ⬇⬇⬇ 重点：完全覆盖背景
     =============================== */
  
  /* 🔥 覆盖 el-select 外层 */
  :deep(.el-select) {
    background: rgba(0, 40, 60, 0.6) !important;
    border-radius: 6px;
  }
  
  /* 🔥 覆盖 el-input__wrapper（主要容器） */
  :deep(.el-input__wrapper) {
    background: rgba(0, 80, 110, 0.35) !important;
    backdrop-filter: blur(6px);
    border: 1px solid rgba(0, 255, 255, 0.55) !important;
    box-shadow: 0 0 10px rgba(0, 255, 255, 0.35);
    padding: 0 12px;
    height: 32px !important;
    border-radius: 6px;
  }
  
  /* ⚠️ 拦截内部 input 默认白色背景 */
  :deep(.el-input__inner) {
    background: transparent !important; /* ← 必须有 */
    color: #bffcff !important;
  }
  
  /* 下拉面板背景 */
  :deep(.el-select-dropdown) {
    background: rgba(0, 45, 60, 0.95) !important;
    border: 1px solid #00eaff;
    box-shadow: 0 0 12px rgba(0, 255, 255, 0.35);
  }
  
  /* 下拉每一项 */
  :deep(.el-select-dropdown__item) {
    background: transparent;
    color: #c8ffff;
  }
  
  :deep(.el-select-dropdown__item:hover) {
    background: rgba(0, 255, 255, 0.15);
    color: #fff;
  }
  </style>
  