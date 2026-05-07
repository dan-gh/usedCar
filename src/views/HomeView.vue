<script setup>
import MenuComponent from '@/components/MenuComponent.vue'
</script>

<template>
  <main>
    <el-row>
      <el-col :span="3">
        <MenuComponent />
      </el-col>
      <el-col :span="21" class="p-4">
        <router-view />
      </el-col>
    </el-row>
  </main>
</template>
<style scoped>
.el-row,
.el-row {
  height: 100vh;
}
</style>
