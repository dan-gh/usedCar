<script setup>
import { useRoute } from 'vue-router'
import { computed } from 'vue'
import { HomeFilled, ArrowRight } from '@element-plus/icons-vue'

const route = useRoute()

const routeMeta = computed(() => {
  const path = route.path
  const map = {
    '/car/info': { title: '车辆信息', parent: '车辆管理' },
    '/car/make': { title: '品牌信息', parent: '车辆管理' },
    '/car/model': { title: '型号信息', parent: '车辆管理' },
    '/car/color': { title: '颜色管理', parent: '车辆管理' },
    '/contract': { title: '合同管理', parent: '' },
    '/seller/info': { title: '卖方信息', parent: '' },
    '/buyer/info': { title: '买方信息', parent: '' },
  }
  return map[path] || { title: '二手车管理系统', parent: '' }
})
</script>

<template>
  <div class="uc-page-header">
    <div class="uc-page-header__left">
      <el-icon :size="20" color="#409eff"><HomeFilled /></el-icon>
      <span class="uc-page-header__title">{{ routeMeta.title }}</span>
    </div>
    <el-breadcrumb separator="/" class="uc-page-header__breadcrumb">
      <el-breadcrumb-item :to="{ path: '/car/info' }">首页</el-breadcrumb-item>
      <el-breadcrumb-item v-if="routeMeta.parent">{{ routeMeta.parent }}</el-breadcrumb-item>
      <el-breadcrumb-item>{{ routeMeta.title }}</el-breadcrumb-item>
    </el-breadcrumb>
  </div>
</template>

<style scoped>
.uc-page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
  background: var(--uc-bg-card);
  border-radius: var(--uc-radius-md);
  box-shadow: var(--uc-shadow-sm);
  margin-bottom: var(--uc-spacing-md);
}

.uc-page-header__left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.uc-page-header__title {
  font-size: 18px;
  font-weight: 600;
  color: var(--uc-text-primary);
}

.uc-page-header__breadcrumb {
  font-size: 13px;
}
</style>
