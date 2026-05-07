<script setup>
import {
  getSellerInfoPage,
  addSellerInfo,
  deleteSellerInfo,
  updateSellerInfo,
} from '@/api/sellerInfoApi'

import { onMounted, ref } from 'vue'

const formLabelWidth = '120px'
const tableData = ref([])
const loading = ref(false)
const total = ref(0)
const pageSize = ref(10)
const currentPage = ref(1)
const dialogVisible = ref(false)
const dialogTitle = ref('新增卖家信息')

const sellerInfoForm = ref({
  sellerId: null,
  sellerName: '',
  sellerNameEn: '',
  sellerCode: '',
  bankName: '',
  bankSwift: '',
  bankBeneficiary: '',
  bankBeneficiaryEn: '',
  bankBeneficiaryAccount: '',
  sellerAdd: '',
  sellerAddEn: '',
  sellerContacts: '',
  sellerContactsEn: '',
  sellerTel: '',
  sellerEmail: '',
  bankNameEn: '',
  bankAdd: '',
  bankAddEn: '',
  remark: '',
})

const sellerInfo = {
  sellerId: null,
  sellerName: '',
  sellerNameEn: '',
  sellerCode: '',
  bankName: '',
  bankSwift: '',
  bankBeneficiary: '',
  bankBeneficiaryEn: '',
  bankBeneficiaryAccount: '',
  sellerAdd: '',
  sellerAddEn: '',
  sellerContacts: '',
  sellerContactsEn: '',
  sellerTel: '',
  sellerEmail: '',
  bankNameEn: '',
  bankAdd: '',
  bankAddEn: '',
  remark: '',
}

async function loadData() {
  loading.value = true
  await getSellerInfoPage(pageSize.value, currentPage.value)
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
  dialogTitle.value = '新增卖家信息'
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
  dialogTitle.value = '编辑卖家信息'
  sellerInfoForm.value = { ...row }
  dialogVisible.value = true
}

function dialogClose() {
  sellerInfoForm.value = { ...sellerInfo }
}
function submit() {
  if (sellerInfoForm.value.sellerId) {
    updateSellerInfo(sellerInfoForm.value)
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
    addSellerInfo(sellerInfoForm.value)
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

function delSellerInfo(sellerId) {
  ElMessageBox.confirm('确定要删除吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    deleteSellerInfo(sellerId)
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
        <el-table-column prop="sellerId" label="id" width="80" />
        <el-table-column prop="sellerName" label="卖方名称" width="120" />
        <el-table-column prop="sellerNameEn" label="卖方名称（英文）" width="120" />
        <el-table-column prop="bankName" label="开户行" width="120" />
        <el-table-column prop="bankSwift" label="swift" width="120" />
        <el-table-column prop="bankBeneficiary" label="开户人(Beneficiary)" width="120" />
        <el-table-column prop="bankBeneficiaryEn" label="开户人（英文）" width="120" />
        <el-table-column prop="bankBeneficiaryAccount" label="Beneficiary A/C" width="120" />
        <el-table-column prop="sellerAdd" label="地址" width="120" />
        <el-table-column prop="sellerAddEn" label="地址（英文）" width="120" />
        <el-table-column prop="sellerContacts" label="联系人" width="120" />
        <el-table-column prop="sellerContactsEn" label="联系人（英文）" width="120" />
        <el-table-column prop="sellerTel" label="联系电话" width="120" />
        <el-table-column prop="sellerEmail" label="联系邮箱" width="120" />
        <el-table-column prop="bankNameEn" label="开户行（英文）" width="120" />
        <el-table-column prop="bankAdd" label="银行地址" width="120" />
        <el-table-column prop="bankAddEn" label="银行地址（英文）" width="120" />
        <el-table-column prop="remark" label="备注" />
        <el-table-column fixed="right" label="操作" min-width="120">
          <template #default="scope">
            <el-button link type="primary" size="small" @click="editBtn(scope.row)">
              编辑
            </el-button>
            <el-button link type="danger" size="small" @click="delSellerInfo(scope.row.sellerId)">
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
      <el-form :model="sellerInfoForm" label-position="right" :label-width="formLabelWidth">
        <el-row>
          <el-col :span="10">
            <el-form-item label="卖方名称">
              <el-input v-model="sellerInfoForm.sellerName" />
            </el-form-item>
          </el-col>
          <el-col :span="1"></el-col>
          <el-col :span="12">
            <el-form-item label="卖方名称（英文）">
              <el-input v-model="sellerInfoForm.sellerNameEn" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="10">
            <el-form-item label="卖方地址">
              <el-input v-model="sellerInfoForm.sellerAdd" />
            </el-form-item>
          </el-col>
          <el-col :span="1"></el-col>
          <el-col :span="12">
            <el-form-item label="卖方地址（英文）">
              <el-input v-model="sellerInfoForm.sellerAddEn" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="10">
            <el-form-item label="联系人">
              <el-input v-model="sellerInfoForm.sellerContacts" />
            </el-form-item>
          </el-col>
          <el-col :span="1"></el-col>
          <el-col :span="12">
            <el-form-item label="联系人（英文）">
              <el-input v-model="sellerInfoForm.sellerContactsEn" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="10">
            <el-form-item label="联系电话">
              <el-input v-model="sellerInfoForm.sellerTel" />
            </el-form-item>
          </el-col>
          <el-col :span="3"></el-col>
          <el-col :span="10">
            <el-form-item label="邮箱">
              <el-input v-model="sellerInfoForm.sellerEmail" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-divider content-position="left">收款信息</el-divider>
        <el-row>
          <el-col :span="10">
            <el-form-item label="银行名称">
              <el-input v-model="sellerInfoForm.bankName" />
            </el-form-item>
          </el-col>
          <el-col :span="1"></el-col>
          <el-col :span="12">
            <el-form-item label="银行名称（英文）">
              <el-input v-model="sellerInfoForm.bankNameEn" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="10">
            <el-form-item label="银行地址">
              <el-input v-model="sellerInfoForm.bankAdd" />
            </el-form-item>
          </el-col>
          <el-col :span="1"></el-col>
          <el-col :span="12">
            <el-form-item label="银行地址（英文）">
              <el-input v-model="sellerInfoForm.bankAddEn" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="10">
            <el-form-item label="开户人（Beneficiary）">
              <el-input v-model="sellerInfoForm.bankBeneficiary" />
            </el-form-item>
          </el-col>
          <el-col :span="1"></el-col>
          <el-col :span="12">
            <el-form-item label="开户人（英文）">
              <el-input v-model="sellerInfoForm.bankBeneficiaryEn" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="10">
            <el-form-item label="Beneficiary A/C">
              <el-input v-model="sellerInfoForm.bankBeneficiaryAccount" />
            </el-form-item>
          </el-col>
          <el-col :span="1"></el-col>
          <el-col :span="12">
            <el-form-item label="SWIFT">
              <el-input v-model="sellerInfoForm.bankSwift" />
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
