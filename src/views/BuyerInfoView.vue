<script setup>
import {
  getBuyerInfoPage,
  addBuyerInfo,
  updateBuyerInfo,
  deleteBuyerInfo,
} from '@/api/buyerInfoApi'
import { onMounted, ref } from 'vue'

const formLabelWidth = '120px'
const tableData = ref([])
const loading = ref(false)
const total = ref(0)
const pageSize = ref(10)
const currentPage = ref(1)
const dialogVisible = ref(false)
const dialogTitle = ref('新增买家信息')

const buyerInfoForm = ref({
  buyerId: null,
  buyerName: '',
  buyerNameEn: '',
  buyerCode: '',
  buyerAdd: '',
  buyerAddEn: '',
  buyerContacts: '',
  buyerContactsEn: '',
  buyerTel: '',
  buyerEmail: '',
  remark: '',
})

const buyerInfo = {
  buyerId: null,
  buyerName: '',
  buyerNameEn: '',
  buyerCode: '',
  buyerAdd: '',
  buyerAddEn: '',
  buyerContacts: '',
  buyerContactsEn: '',
  buyerTel: '',
  buyerEmail: '',
  remark: '',
}

async function loadData() {
  loading.value = true
  await getBuyerInfoPage(pageSize.value, currentPage.value)
    .then((res) => {
      if (res.data.status !== 200) {
        ElMessage.error(res.data.message || '请求失败')
        return
      }
      tableData.value = res.data.data.dataList
      total.value = res.data.data.total
    })
    .finally(() => {
      loading.value = false
    })
  loading.value = false
}

onMounted(() => {
  loadData()
})

function addBtn() {
  dialogTitle.value = '新增买家信息'
  dialogVisible.value = true
}

function handleSizeChange(newSize) {
  pageSize.value = newSize
  loadData()
}

function handleCurrentChange(newPage) {
  currentPage.value = newPage
  loadData()
}

function editBtn(row) {
  dialogTitle.value = '编辑买家信息'
  buyerInfoForm.value = { ...row }
  dialogVisible.value = true
}

function dialogClose() {
  buyerInfoForm.value = { ...buyerInfo }
}
function submit() {
  if (buyerInfoForm.value.buyerId) {
    updateBuyerInfo(buyerInfoForm.value)
      .then((res) => {
        if (res.data.status !== 200) {
          ElMessage.error(res.data.message || '更新失败')
          return
        }
        ElMessage.success('更新成功')
        dialogVisible.value = false
        loadData()
      })
      .catch(() => {
        ElMessage.error('更新失败')
      })
  } else {
    addBuyerInfo(buyerInfoForm.value)
      .then((res) => {
        if (res.data.status !== 200) {
          ElMessage.error(res.data.message || '新增失败')
          return
        }
        ElMessage.success('新增成功')
        dialogVisible.value = false
        loadData()
      })
      .catch(() => {
        ElMessage.error('新增失败')
      })
  }
}

function delBuyerInfo(buyerId) {
  ElMessageBox.confirm('确定要删除吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    deleteBuyerInfo(buyerId)
      .then((res) => {
        if (res.data.status !== 200) {
          ElMessage.error(res.data.message || '删除失败')
          return
        }
        ElMessage.success('删除成功')
        loadData()
      })
      .catch(() => {
        ElMessage.error('删除失败')
      })
  })
}
</script>

<template>
  <main>
    <div class="uc-operate">
      <el-button type="primary" @click="addBtn">新增</el-button>
    </div>
    <div class="uc-table-wrapper">
      <el-table :data="tableData" stripe border size="large" style="width: 100%" v-loading="loading">
        <el-table-column prop="buyerId" label="id" width="80" />
        <el-table-column prop="buyerName" label="买方名称" width="120" />
        <el-table-column prop="buyerNameEn" label="买方名称（英文）" width="120" />
        <el-table-column prop="buyerAdd" label="地址" width="120" />
        <el-table-column prop="buyerAddEn" label="地址（英文）" width="120" />
        <el-table-column prop="buyerContacts" label="联系人" width="120" />
        <el-table-column prop="buyerContactsEn" label="联系人（英文）" width="120" />
        <el-table-column prop="buyerTel" label="联系电话" width="120" />
        <el-table-column prop="buyerEmail" label="联系邮箱" width="120" />
        <el-table-column prop="remark" label="备注" />
        <el-table-column fixed="right" label="操作" min-width="120">
          <template #default="scope">
            <el-button link type="primary" size="small" @click="editBtn(scope.row)">
              编辑
            </el-button>
            <el-button link type="danger" size="small" @click="delBuyerInfo(scope.row.buyerId)">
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
      width="800px"
      draggable
    >
      <el-form :model="buyerInfoForm" label-position="right" :label-width="formLabelWidth">
        <el-row>
          <el-col :span="10">
            <el-form-item label="买方名称">
              <el-input v-model="buyerInfoForm.buyerName" />
            </el-form-item>
          </el-col>
          <el-col :span="1"></el-col>
          <el-col :span="12">
            <el-form-item label="买方名称（英文）">
              <el-input v-model="buyerInfoForm.buyerNameEn" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="10">
            <el-form-item label="买方地址">
              <el-input v-model="buyerInfoForm.buyerAdd" />
            </el-form-item>
          </el-col>
          <el-col :span="1"></el-col>
          <el-col :span="12">
            <el-form-item label="买方地址（英文）">
              <el-input v-model="buyerInfoForm.buyerAddEn" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="10">
            <el-form-item label="联系人">
              <el-input v-model="buyerInfoForm.buyerContacts" />
            </el-form-item>
          </el-col>
          <el-col :span="1"></el-col>
          <el-col :span="12">
            <el-form-item label="联系人（英文）">
              <el-input v-model="buyerInfoForm.buyerContactsEn" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="10">
            <el-form-item label="联系电话">
              <el-input v-model="buyerInfoForm.buyerTel" />
            </el-form-item>
          </el-col>
          <el-col :span="3"></el-col>
          <el-col :span="10">
            <el-form-item label="邮箱">
              <el-input v-model="buyerInfoForm.buyerEmail" />
            </el-form-item>
          </el-col>
        </el-row>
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
