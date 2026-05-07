<script setup>
import { getCarMakeAllList } from '@/api/car/carMakeApi'
import { addCarModel, deleteCarModel, getCarModelList, updateCarModel } from '@/api/car/carModelApi'
import { addCarType, getCarTypeAll } from '@/api/car/carTypeApi'
import { onMounted, ref } from 'vue'
const tableData = ref([])
const loading = ref(false)
const dialogVisible = ref(false)
const dialogTitle = ref('')
const carMakeOptions = ref([])
const carTypeOptions = ref([])
const total = ref(1)
const pageSize = ref(10)
const currentPage = ref(1)
const carModelForm = ref({
  carModelId: null,
  carMakeId: null,
  carShorModel: '',
  carModel: '',
  carModelEn: '',
  carTypeId: null,
  remark: '',
})

const carModel = {
  carModelId: null,
  carMakeId: null,
  carShorModel: '',
  carModel: '',
  carModelEn: '',
  carTypeId: null,
  remark: '',
}

async function loadData() {
  loading.value = true
  getCarMakeAllList().then(
    (res) => {
      if (res.data.status !== 200) {
        ElMessage.error(res.data.message || '请求失败')
        return
      }
      carMakeOptions.value = res.data.data
    },
    (err) => {
      ElMessage.error('请求失败')
    },
  )
  getCarTypeAll().then(
    (res) => {
      if (res.data.status !== 200) {
        ElMessage.error(res.data.message || '请求失败')
        return
      }
      carTypeOptions.value = res.data.data
    },
    (err) => {
      ElMessage.error('请求失败')
    },
  )
  await getCarModelList(pageSize.value, currentPage.value).then(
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
  dialogTitle.value = '新增车型'
}

function editBtn(row) {
  dialogVisible.value = true
  dialogTitle.value = '编辑车型'
  carModelForm.value = { ...row }
  if (row.carType) {
    carModelForm.value.carTypeId = row.carType.carTypeId
  }
  carModelForm.value.carMakeId = row.carMake.carMakeId
}

function dialogClose() {
  carModelForm.value = { ...carModel }
}

function delBtn(carModelId) {
  ElMessageBox.confirm('是否确认删除该车型？', '提示', {
    confirmButtonText: '确认',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      deleteCarModel(carModelId).then(
        (res) => {
          if (res.data.status !== 200) {
            ElMessage.error(res.data.message)
            return
          }
          ElMessage.success('删除成功')
          loadData()
        },
        (err) => {
          ElMessage.error('删除失败')
        },
      )
    })
    .catch(() => {
      // 取消删除
    })
}

async function submit() {
  if (isNaN(carModelForm.value.carTypeId)) {
    await addCarType({ carType: carModelForm.value.carTypeId }).then(
      (res) => {
        if (res.data.status !== 200) {
          ElMessage.error(res.data.message)
          return
        }
        ElMessage.success('新增车辆类型成功')
        carModelForm.value.carTypeId = res.data.data.carTypeId
      },
      (err) => {
        ElMessage.error('新增车辆类型失败')
        return
      },
    )
  }

  if (dialogTitle.value === '新增车型') {
    addCarModel(carModelForm.value).then(
      (res) => {
        if (res.data.status !== 200) {
          ElMessage.error(res.data.message)
          return
        }
        ElMessage.success('新增成功')
        dialogVisible.value = false
        loadData()
      },
      (err) => {
        ElMessage.error('新增失败')
      },
    )
  } else {
    updateCarModel(carModelForm.value).then(
      (res) => {
        if (res.data.status !== 200) {
          ElMessage.error(res.data.message)
          return
        }
        ElMessage.success('修改成功')
        dialogVisible.value = false
        loadData()
      },
      (err) => {
        ElMessage.error('修改失败')
      },
    )
  }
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
        <el-table-column prop="carModelId" label="编号" width="80" />
        <el-table-column prop="carMake.carMake" label="品牌" width="120" />
        <el-table-column prop="carModel" label="车辆型号" width="180" />
        <el-table-column prop="carType.carType" label="车辆类型" width="120" />
        <el-table-column prop="remark" label="备注" />
        <el-table-column fixed="right" label="操作" min-width="120">
          <template #default="scope">
            <el-button link type="primary" size="small" @click="editBtn(scope.row)">
              编辑
            </el-button>
            <el-button link type="danger" size="small" @click="delBtn(scope.row.carModelId)">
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
      <el-form :model="carModelForm" label-position="right" label-width="120px">
        <el-form-item label="品牌">
          <el-select
            v-model="carModelForm.carMakeId"
            filterable
            clearable
            default-first-option
            :reserve-keyword="false"
            style="width: 100%"
          >
            <el-option
              v-for="item in carMakeOptions"
              :key="item.carMakeId"
              :label="item.carMake"
              :value="item.carMakeId"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="车辆型号">
          <el-input v-model="carModelForm.carModel" autocomplete="off" />
        </el-form-item>
        <el-form-item label="车辆类型">
          <el-select
            v-model="carModelForm.carTypeId"
            filterable
            allow-create
            default-first-option
            :reserve-keyword="false"
            style="width: 100%"
          >
            <el-option
              v-for="item in carTypeOptions"
              :key="item.carTypeId"
              :label="item.carType"
              :value="item.carTypeId"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="备注">
          <el-input type="textarea" v-model="carModelForm.remark" autocomplete="off" />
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
