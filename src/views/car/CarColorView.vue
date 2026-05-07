<script setup>
import { addCarColor, getCarColorPage, updateCarColor, deleteCarColor } from '@/api/car/carColorApi'
import { onMounted, ref } from 'vue'
const tableData = ref([])
const loading = ref(false)
const dialogVisible = ref(false)
const dialogTitle = ref('')
const pageSize = ref(10)
const currentPage = ref(1)
const carColorForm = ref({
  colorId: null,
  colorCn: '',
  colorEn: '',
  remark: '',
})

const color = {
  colorId: null,
  colorCn: '',
  colorEn: '',
  remark: '',
}

async function loadData() {
  loading.value = true
  await getCarColorPage(pageSize.value, currentPage.value).then(
    (res) => {
      if (res.data.status !== 200) {
        ElMessage.error(res.data.message)
        return
      }
      tableData.value = res.data.data.dataList
      total.value = res.data.data.total
    },
    (err) => {
      ElMessage.error(err.data.message)
    },
  )
  loading.value = false
}
const total = ref(0)
onMounted(() => {
  loadData()
})

function addBtn() {
  dialogVisible.value = true
  dialogTitle.value = '新增颜色'
}

function editBtn(carColor) {
  carColorForm.value = { ...carColor }
  dialogVisible.value = true
  dialogTitle.value = '编辑颜色'
}

function dialogClose() {
  carColorForm.value = { ...color }
}

function delCarColor(id) {
  deleteCarColor(id).then(
    (res) => {
      if (res.data.status !== 200) {
        ElMessage.error(res.data.message)
        return
      }
      ElMessage.success('删除成功')
      loadData()
    },
    (err) => {
      ElMessage.error(err.data.message)
    },
  )
}
// 提交修改和新增
async function submit() {
  if (carColorForm.value.colorCn === '' || carColorForm.value.colorEn == '') {
    ElMessage.warning('颜色不能为空')
    return
  }
  if (carColorForm.value.colorId) {
    // 编辑逻辑待实现
    await updateCarColor(carColorForm.value).then(
      (res) => {
        if (res.data.status !== 200) {
          ElMessage.error(res.data.message)
          return
        }
        ElMessage.success('编辑成功')
      },
      (err) => {
        ElMessage.error(err.data.message)
      },
    )
  } else {
    // 新增逻辑
    await addCarColor(carColorForm.value).then(
      (res) => {
        if (res.data.status !== 200) {
          ElMessage.error(res.data.message)
          return
        }
        ElMessage.success('新增成功')
      },
      (err) => {
        ElMessage.error(err.data.message)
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
        <el-table-column prop="colorId" label="编号" width="80" />
        <el-table-column prop="colorCn" label="颜色" width="120" />
        <el-table-column prop="colorEn" label="颜色英文" width="120" />
        <el-table-column prop="remark" label="备注" />
        <el-table-column fixed="right" label="操作" min-width="120">
          <template #default="scope">
            <el-button link type="primary" size="small" @click="editBtn(scope.row)">
              编辑
            </el-button>
            <el-button link type="danger" size="small" @click="delCarColor(scope.row.colorId)">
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
      <el-form :model="carColorForm" label-position="right" label-width="120px">
        <el-form-item label="颜色">
          <el-input v-model="carColorForm.colorCn" autocomplete="off" />
        </el-form-item>
        <el-form-item label="颜色英文">
          <el-input v-model="carColorForm.colorEn" autocomplete="off" />
        </el-form-item>
        <el-form-item label="备注">
          <el-input type="textarea" v-model="carColorForm.remark" autocomplete="off" />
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
