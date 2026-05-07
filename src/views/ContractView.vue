<script setup>
import {
  addContract,
  updateContract,
  deleteContract,
  getContractPage,
  downloadContract,
  reCreateContract,
} from '@/api/contractApi'
import { getCarModelAllList } from '@/api/car/carModelApi'
import { getCarColorAll } from '@/api/car/carColorApi'
import CreateContractComponent from '@/components/CreateContractComponent.vue'

import { onMounted, ref } from 'vue'
const loading = ref(false)
const contractList = ref([])
const contractDialogVisible = ref(false)
const total = ref(1)
const pageSize = ref(10)
const currentPage = ref(1)
const createContractDialogVisible = ref(false)
const goodList = ref([])
const contractForm = ref({
  contractId: null,
  contractNo: '',
  sellerId: '',
  buyerId: '',
  contractType: '',
  contractPrice: '',
  currencyType: '',
  loading: '',
  loadingEn: '',
  destination: '',
  destinationEn: '',
  shipmentTerms: '',
  shipmentTermsEn: '',
  tradeTerms: 'EXW',
  remark: '',
})

// 加载数据
async function loadData() {
  loading.value = true
  await getContractPage(pageSize.value, currentPage.value).then(
    (res) => {
      if (res.data.status !== 200) {
        ElMessage.error(res.data.message)
        return
      }
      contractList.value = res.data.data.dataList
      total.value = res.data.data.total
    },
    (err) => {
      ElMessage.error('请求失败')
    },
  )
  loading.value = false
}

function contractSubmit() {
  if (contractDialogTitle.value === '新增合同信息') {
    addContract(contractForm.value).then(
      (res) => {
        if (res.data.status !== 200) {
          ElMessage.error(res.data.message)
          return
        }
        ElMessage.success('新增成功')
        contractDialogVisible.value = false
        loadData()
      },
      (err) => {
        ElMessage.error('请求失败')
      },
    )
  } else {
    updateContract(contractForm.value).then(
      (res) => {
        if (res.data.status !== 200) {
          ElMessage.error(res.data.message)
          return
        }
        ElMessage.success('编辑成功')
        contractDialogVisible.value = false
        loadData()
      },
      (err) => {
        ElMessage.error('请求失败')
      },
    )
  }
}

function contractEdit(row) {
  createContractDialogVisible.value = true
  contractForm.value = { ...row }
  goodList.value = row.goodList
  contractForm.value.sellerId = row.sellerInfo.sellerId
  contractForm.value.buyerId = row.buyerInfo.buyerId
  contractForm.value.shipmentTerms = row.shipmentTerms
}

function delContract(id) {
  ElMessageBox.confirm('是否删除该合同信息？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      deleteContract(id).then((res) => {
        if (res.data.status !== 200) {
          ElMessage.error(res.data.message)
          return
        }
        ElMessage.success('删除成功')
        loadData()
      })
    })
    .catch(() => {})
}
function dialogClose() {
  contractForm.value = { ...contract }
  loadData()
}

const contract = {
  contractId: null,
  contractNo: '',
  sellerId: '',
  buyerId: '',
  contractType: '',
  contractPrice: '',
  currencyType: '',
  loading: '',
  loadingEn: '',
  destination: '',
  destinationEn: '',
  shipmentTerms: '',
  shipmentTermsEn: '',
  tradeTerms: 'EXW',
  remark: '',
}
// 修改每页大小
function handleSizeChange(newSize) {
  pageSize.value = newSize
  loadData()
}

function handleCurrentChange(newPage) {
  currentPage.value = newPage
  loadData()
}

// 下载发票
import {
  generateInvoice,
  downloadInvoice,
  generatePackList,
  downloadPackList,
} from '@/api/contractApi'
function downloadInvoicePdf(contractId, contractNo) {
  generateInvoice(contractId).then(
    (res) => {
      if (res.data.status !== 200) {
        ElMessage.error(res.data.message)
        return
      }
      ElMessage.success('发票生成成功')
      downloadInvoice(contractNo)
    },
    (err) => {
      ElMessage.error('请求失败')
    },
  )
}

function downloadPackListPdf(contractId, contractNo) {
  generatePackList(contractId).then(
    (res) => {
      if (res.data.status !== 200) {
        ElMessage.error(res.data.message)
        return
      }
      ElMessage.success('箱单生成成功')
      downloadPackList(contractNo)
    },
    (err) => {
      ElMessage.error('请求失败')
    },
  )
}
</script>

<template>
  <main>
    <div class="uc-operate">
      <el-button type="primary" @click="contractDialogVisible = true">新增合同</el-button>
    </div>

    <div class="uc-table-wrapper">
      <el-table v-loading="loading" :data="contractList" stripe border size="large" style="width: 100%">
        <el-table-column fixed type="selection" width="55" />
        <el-table-column fixed prop="contractId" label="编号" width="80" />
        <el-table-column fixed prop="contractNo" label="合同编号" width="120" />
        <el-table-column prop="sellerInfo.sellerNameEn" label="卖方" width="180" />
        <el-table-column prop="buyerInfo.buyerNameEn" label="买方" width="180" />
        <el-table-column prop="contractPrice" label="合同金额" width="100" />
        <el-table-column prop="currencyType" label="结算货币" width="100" />
        <el-table-column prop="loading" label="装运港" width="100" />
        <el-table-column prop="destination" label="目的地" width="100" />
        <el-table-column prop="destinationEn" label="目的地（英文）" width="100" />
        <el-table-column prop="shipmentTerms" label="发货方式" width="100" />
        <el-table-column prop="shipmentTermsEn" label="发货方式（英文）" width="120" />
        <el-table-column prop="tradeTerms" label="交易方式" width="100" />
        <el-table-column fixed="right" label="下载" min-width="140">
          <template #default="scope">
            <el-button
              link
              type="primary"
              size="small"
              @click="reCreateContract(scope.row.contractId)"
            >
              重新生成
            </el-button>
            <el-button
              link
              type="primary"
              size="small"
              @click="downloadContract(scope.row.contractNo)"
            >
              下载
            </el-button>
          </template>
        </el-table-column>
        <el-table-column fixed="right" label="箱单/发票" min-width="180">
          <template #default="scope">
            <el-button
              link
              type="primary"
              size="small"
              @click="downloadInvoicePdf(scope.row.contractId, scope.row.contractNo)"
            >
              下载发票
            </el-button>
            <el-button
              link
              type="primary"
              size="small"
              @click="downloadPackListPdf(scope.row.contractId, scope.row.contractNo)"
            >
              下载箱单
            </el-button>
          </template>
        </el-table-column>
        <el-table-column prop="hscode" label="备注" width="120" />
        <el-table-column fixed="right" label="操作" min-width="120">
          <template #default="scope">
            <el-button link type="primary" size="small" @click="contractEdit(scope.row)">
              编辑
            </el-button>
            <el-button link type="danger" size="small" @click="delContract(scope.row.contractId)">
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
    <!-- 新增和编辑合同信息对话框 -->
    <CreateContractComponent
      :goods="goodList"
      :form="contractForm"
      :visible="createContractDialogVisible"
      @close="contractDialogClose"
    />
  </main>
</template>
<style scoped>
.uc-operate {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
}
</style>
