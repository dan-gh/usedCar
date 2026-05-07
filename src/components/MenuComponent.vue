<script setup>
import { useRoute } from 'vue-router'
import { HomeFilled, Location, Document, Setting, Van } from '@element-plus/icons-vue'

const route = useRoute()
</script>

<template>
  <div class="menu-wrapper">
    <div class="menu-header">
      <el-icon :size="28" color="#409eff"><Van /></el-icon>
      <span class="menu-title">二手车管理</span>
    </div>
    <el-menu
      :default-active="route.path"
      class="menu-body"
      background-color="#1d1e2c"
      text-color="#bfcbd9"
      active-text-color="#409eff"
      :router="true"
    >
      <el-sub-menu index="/car">
        <template #title>
          <el-icon><Location /></el-icon>
          <span>车辆管理</span>
        </template>
        <el-menu-item index="/car/info">
          <el-icon><HomeFilled /></el-icon>
          车辆信息
        </el-menu-item>
        <el-menu-item index="/car/make">
          <el-icon><HomeFilled /></el-icon>
          品牌信息
        </el-menu-item>
        <el-menu-item index="/car/model">
          <el-icon><HomeFilled /></el-icon>
          型号信息
        </el-menu-item>
        <el-menu-item index="/car/color">
          <el-icon><HomeFilled /></el-icon>
          颜色管理
        </el-menu-item>
      </el-sub-menu>
      <el-menu-item index="/contract">
        <el-icon><Document /></el-icon>
        <span>合同管理</span>
      </el-menu-item>
      <el-menu-item index="/seller/info">
        <el-icon><Setting /></el-icon>
        <span>卖方信息</span>
      </el-menu-item>
      <el-menu-item index="/buyer/info">
        <el-icon><Setting /></el-icon>
        <span>买方信息</span>
      </el-menu-item>
    </el-menu>
  </div>
</template>

<style scoped>
.menu-wrapper {
  height: 100%;
  background: linear-gradient(180deg, #1d1e2c 0%, #2b2d3a 100%);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.menu-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 20px 20px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.menu-title {
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  white-space: nowrap;
}

.menu-body {
  flex: 1;
  border-right: none !important;
  background: transparent !important;
}

.menu-body :deep(.el-menu-item),
.menu-body :deep(.el-sub-menu__title) {
  height: 48px;
  line-height: 48px;
  transition: all 0.2s ease;
}

.menu-body :deep(.el-menu-item:hover),
.menu-body :deep(.el-sub-menu__title:hover) {
  background: rgba(64, 158, 255, 0.12) !important;
}

.menu-body :deep(.el-menu-item.is-active) {
  background: rgba(64, 158, 255, 0.18) !important;
  border-left: 3px solid #409eff;
}

.menu-body :deep(.el-sub-menu .el-menu-item) {
  padding-left: 52px !important;
}

.menu-body :deep(.el-menu-item .el-icon),
.menu-body :deep(.el-sub-menu__title .el-icon) {
  margin-right: 8px;
}
</style>
