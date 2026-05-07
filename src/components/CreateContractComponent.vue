<script setup>
import { getBuyerInfoAll } from '@/api/buyerInfoApi'
import { addContract, downloadContract, updateContract } from '@/api/contractApi'
import { getSellerInfoAll } from '@/api/sellerInfoApi'
import { defineProps, onMounted, ref } from 'vue'
const props = defineProps(['goods', 'visible', 'form'])
const emit = defineEmits(['close'])
const sellerInfoList = ref([])
const buyerInfoList = ref([])
const currencyTypeOptions = [
  { value: 1, label: '人民币' },
  { value: 2, label: '美元' },
]
const contractForm = ref({
  contractId: '',
  contractNo: '',
  sellerId: '',
  buyerId: '',
  contractType: '',
  contractPrice: '',
  currencyType: '',
  loading: 'China / 中国',
  loadingEn: '',
  destination: '',
  destinationEn: '',
  shipmentTerms: '',
  shipmentTermsEn: '',
  tradeTerms: 'EXW',
  carIdList: [],
  remark: '',
})
const contract = {
  contractId: '',
  contractNo: '',
  sellerId: '',
  buyerId: '',
  contractType: '',
  contractPrice: '',
  currencyType: '',
  loading: 'China / 中国',
  loadingEn: '',
  destination: '',
  destinationEn: '',
  shipmentTerms: '',
  shipmentTermsEn: '',
  tradeTerms: 'EXW',
  carIdList: [],
  remark: '',
}
const shipmentTermsOptions = [
  { value: 'BY_LAND', label: '公路' },
  { value: 'BY_SEA', label: '海陆' },
  { value: 'BY_RAILWAY', label: '铁路' },
]

function loadData() {
  getSellerInfoAll().then((response) => {
    sellerInfoList.value = response.data.data
  })
  getBuyerInfoAll().then((response) => {
    buyerInfoList.value = response.data.data
  })
}

onMounted(() => {
  loadData()
})

function cancelBtn() {
  emit('close')
  contractForm.value = { ...contract }
}

function dialogOpen() {
  if (props.form) {
    contractForm.value = { ...props.form }
    contractForm.value.carIdList = []
  } else {
    contractForm.value = { ...contract }
  }
}
function submit() {
  contractForm.value.carIdList = []
  if (props.form) {
    // 编辑合同
    props.goods.forEach((car) => {
      contractForm.value.carIdList.push(car.carId)
    })
    updateContract(contractForm.value).then((response) => {
      if (response.data.status === 200) {
        ElMessage.success('合同更新成功')
        emit('close')
      } else {
        ElMessage.error(response.data.message)
      }
    })
  } else {
    // 新建合同
    props.goods.forEach((car) => {
      contractForm.value.carIdList.push(car.carId)
    })
    addContract(contractForm.value).then((response) => {
      if (response.data.status === 200) {
        ElMessage.success('合同生成成功')
        emit('close')
        downloadContract(response.data.data)
      } else {
        ElMessage.error(response.data.message)
      }
    })
  }
}

function delCar(carId) {
  // 从goods中移除指定车辆
  if (props.goods) {
    const index = props.goods.findIndex(car => car.carId === carId)
    if (index > -1) {
      props.goods.splice(index, 1)
    }
  }
}
</script>
<template>
  <el-dialog
    :model-value="props.visible"
    title="生成合同"
    width="800px"
    draggable
    @close="$emit('close')"
    @open="dialogOpen"
  >
    <el-form :model="contractForm" label-width="120px">
      <el-row>
        <el-col :span="12">
          <el-form-item label="卖家">
            <el-select
              v-model="contractForm.sellerId"
              filterable
              placeholder="选择卖家"
              style="width: 100%"
            >
              <el-option
                v-for="seller in sellerInfoList"
                :key="seller.sellerId"
                :label="seller.sellerName + ' - ' + seller.sellerNameEn"
                :value="seller.sellerId"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="买家">
            <el-select
              v-model="contractForm.buyerId"
              filterable
              placeholder="选择买家"
              style="width: 100%"
            >
              <el-option
                v-for="buyer in buyerInfoList"
                :key="buyer.buyerId"
                :label="buyer.buyerName + ' - ' + buyer.buyerNameEn"
                :value="buyer.buyerId"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="11">
          <el-form-item label="装运港">
            <el-input v-model="contractForm.loading" />
          </el-form-item>
        </el-col>
        <el-col :span="1"></el-col>
        <el-col :span="11">
          <el-form-item label="目的地">
            <el-input v-model="contractForm.destination" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="11">
          <el-form-item label="发运方式">
            <el-select
              v-model="contractForm.shipmentTerms"
              filterable
              placeholder="选择发运方式"
              style="width: 100%"
            >
              <el-option
                v-for="item in shipmentTermsOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="1"></el-col>
        <el-col :span="11">
          <el-form-item label="TradeTerms">
            <el-input v-model="contractForm.tradeTerms" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="11">
          <el-form-item label="结算货币">
            <el-select
              v-model="contractForm.currencyType"
              filterable
              placeholder="选择结算货币"
              style="width: 300px"
            >
              <el-option
                v-for="item in currencyTypeOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <div class="goods">
      <h3 class="goods-title">合同物资</h3>
      <el-table :data="props.goods" stripe border size="large" style="width: 100%" height="250">
        <el-table-column prop="vinNo" label="车架号" width="180" />
        <el-table-column prop="carModelVO.carMake.carMake" label="品牌" width="100" />
        <el-table-column prop="carModelVO.carModel" label="型号" width="140" />
        <el-table-column prop="color.colorCn" label="颜色" width="100" />
        <el-table-column prop="exwPrice" label="EXW price" width="100" />
        <el-table-column prop="priceCn" label="国内合同价" width="100" />
        <el-table-column label="操作" min-width="80">
          <template #default="scope">
            <el-button link type="danger" size="small" @click="delCar(scope.row.carId)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="cancelBtn">取 消</el-button>
        <el-button type="primary" @click="submit">确 定</el-button>
      </span>
    </template>
  </el-dialog>
</template>
<style scoped>
.goods {
  margin-top: 16px;
}
.goods-title {
  margin-bottom: 10px;
  font-size: 16px;
  font-weight: 600;
  color: var(--uc-text-primary);
}
</style>
