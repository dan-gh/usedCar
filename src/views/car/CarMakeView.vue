<script setup>
import { addCarMake, getCarMakePage, updateCarMake, deleteCarMake } from '@/api/car/carMakeApi'

import { onMounted, ref } from 'vue'
const tableData = ref([])
const loading = ref(false)
const dialogVisible = ref(false)
const dialogTitle = ref('')
const pageSize = ref(10)
const currentPage = ref(1)
const total = ref(0)

const carMakeForm = ref({
  carMakeId: null,
  carMake: '',
  carMakeEn: '',
  remark: '',
})

const carMarke = {
  carMakeId: null,
  carMake: '',
  carMakeEn: '',
  remark: '',
}

async function loadData() {
  loading.value = true
  await getCarMakePage(pageSize.value, currentPage.value).then(
    (res) => {
      if (res.data.status !== 200) {
        ElMessage.error(res.data.message || '请求失败')
        return
      }
      tableData.value = res.data.data.dataList
      total.value = res.data.data.total
    },
    (err) => {
      ElMessage.error('请求失败')
    },
  )
  loading.value = false
}
onMounted(() => {
  loadData()
})

function addBtn() {
  dialogVisible.value = true
  dialogTitle.value = '新增品牌'
}

function editBtn(carMake) {
  carMakeForm.value = { ...carMake }
  dialogVisible.value = true
  dialogTitle.value = '编辑品牌'
}

function dialogClose() {
  carMakeForm.value = { ...carMarke }
}

function delCarMake(id) {
  deleteCarMake(id).then(
    (res) => {
      if (res.data.status !== 200) {
        ElMessage.error(res.data.errorMessage)
        return
      }
      ElMessage.success('删除成功')
      loadData()
    },
    (err) => {
      ElMessage.error(err.data.errorMessage)
    },
  )
}
// 提交修改和新增
async function submit() {
  if (carMakeForm.value.carMake === '' || carMakeForm.value.carMakeEn == '') {
    ElMessage.warning('品牌不能为空')
    return
  }
  if (carMakeForm.value.carMakeId) {
    // 编辑逻辑待实现
    await updateCarMake(carMakeForm.value).then(
      (res) => {
        if (res.data.status !== 200) {
          ElMessage.error(res.data.errorMessage)
          return
        }
        ElMessage.success('编辑成功')
      },
      (err) => {
        ElMessage.error(err.data.errorMessage)
      },
    )
  } else {
    // 新增逻辑
    await addCarMake(carMakeForm.value).then(
      (res) => {
        if (res.data.status !== 200) {
          ElMessage.error(res.data.errorMessage)
          return
        }
        ElMessage.success('新增成功')
      },
      (err) => {
        ElMessage.error(err.data.errorMessage)
      },
    )
  }

  dialogVisible.value = false
  loadData()
}

function handleSizeChange(size) {
  pageSize.value = size
  loadData()
}

function handleCurrentChange(page) {
  currentPage.value = page
  loadData()
}
</script>

<template>
  <main>
    <div class="uc-operate">
      <el-button type="primary" @click="addBtn">新增</el-button>
    </div>
    <div class="uc-table-wrapper">
      <el-table :data="tableData" stripe border size="large" style="width: 100%" v-loading="loading">
        <el-table-column prop="carMakeId" label="编号" width="80" />
        <el-table-column prop="carMake" label="品牌" width="120" />
        <el-table-column prop="carMakeEn" label="品牌英文" width="120" />
        <el-table-column prop="remark" label="备注" />
        <el-table-column fixed="right" label="操作" min-width="120">
          <template #default="scope">
            <el-button link type="primary" size="small" @click="editBtn(scope.row)">
              编辑
            </el-button>
            <el-button link type="danger" size="small" @click="delCarMake(scope.row.carMakeId)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="uc-pagination">
        <el-pagination
          layout="total, sizes,prev, pager, next"
          :total="total"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 30, 50]"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>

    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      @close="dialogClose"
      width="500px"
      draggable
    >
      <el-form :model="carMakeForm" label-position="right" label-width="120px">
        <el-form-item label="品牌">
          <el-input v-model="carMakeForm.carMake" autocomplete="off" />
        </el-form-item>
        <el-form-item label="品牌英文">
          <el-input v-model="carMakeForm.carMakeEn" autocomplete="off" />
        </el-form-item>
        <el-form-item label="备注">
          <el-input type="textarea" v-model="carMakeForm.remark" autocomplete="off" />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="submit"> 确认 </el-button>
        </div>
      </template>
    </el-dialog>
  </main>
</template>
<style scoped>
</style>
