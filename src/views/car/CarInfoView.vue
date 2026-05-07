<script setup>
import { getCarColorAll } from '@/api/car/carColorApi'
import { API_BASE_URL } from '@/lib/axios'
import {
  addCarInfo,
  updateCarInfo,
  deleteCarInfo,
  getCarInfoPage,
  inspectionReport,
  downloadReport,
  getCarInfoPageBySearch,
} from '@/api/car/carInfoApi'
import { getCarModelAllList } from '@/api/car/carModelApi'
import CreateContractComponent from '@/components/CreateContractComponent.vue'
import { ElMessage, ElMessageBox } from 'element-plus'

import { nextTick, onMounted, ref } from 'vue'
const loading = ref(false)
const carInfoList = ref([])
const carInfoDialogVisible = ref(false)
const carInfoDialogTitle = ref('新增车辆信息')
const carModelList = ref([])
const colorList = ref([])
const total = ref(1)
const pageSize = ref(10)
const currentPage = ref(1)
const tableRef = ref(null)
const selectedCars = ref(new Set())
const isPageChanging = ref(false)
const createContractDialogVisible = ref(false)
const carSearchForm = ref({
  contractNo: null,
  vinNo: null,
  carMakeId: null,
  carColorId: null,
  contractStatus: 'ALL',
})
const carInfoForm = ref({
  carId: null,
  vinNo: '',
  licensePlateNumber: '',
  carModelId: null,
  engineNo: '',
  manufactureDate: '',
  manufacturer: '',
  weight: '',
  volume: '',
  mileage: '',
  colorId: '',
  exwPrice: '',
  priceCn: '',
  carStatus: '',
  hscode: '',
  remark: '',
  createTime: '',
  updateTime: '',
})

// ************************* search form start *************************
import { getCarMakeAllList } from '@/api/car/carMakeApi'
const carMakeList = ref([])
function loadCarMake() {
  getCarMakeAllList().then(
    (res) => {
      if (res.data.status !== 200) {
        ElMessage.error(res.data.message)
        return
      }
      carMakeList.value = res.data.data
    },
    (err) => {
      ElMessage.error('请求失败')
    },
  )
}

function searchSubmit() {
  currentPage.value = 1
  loadData()
}
// ************************* search form end *************************

// 加载数据
async function loadData() {
  loading.value = true
  isPageChanging.value = true
  await getCarInfoPageBySearch(pageSize.value, currentPage.value, carSearchForm.value).then(
    (res) => {
      if (res.data.status !== 200) {
        ElMessage.error(res.data.errorMessage)
        return
      }
      carInfoList.value = res.data.data.dataList
      total.value = res.data.data.total
    },
    (err) => {
      ElMessage.error('请求失败')
    },
  )
  nextTick(() => {
    carInfoList.value.forEach((car) => {
      if (isSelected(car)) {
        tableRef.value.toggleRowSelection(car, true)
      }
    })
    isPageChanging.value = false
  })
  loading.value = false
}

function isSelected(car) {
  for (let selectedCar of selectedCars.value) {
    if (selectedCar.carId === car.carId) {
      return true
    }
  }
  return false
}

function addCarInfoBtn() {
  carInfoDialogTitle.value = '新增车辆信息'
  carInfoDialogVisible.value = true
  loadCarModelAndColor()
}

function carInfoSubmit() {
  if (carInfoDialogTitle.value === '新增车辆信息') {
    addCarInfo(carInfoForm.value).then(
      (res) => {
        if (res.data.status !== 200) {
          ElMessage.error(res.data.message)
          return
        }
        ElMessage.success('新增成功')
        carInfoDialogVisible.value = false
        loadData()
      },
      (err) => {
        ElMessage.error('请求失败')
      },
    )
  } else {
    updateCarInfo(carInfoForm.value).then(
      (res) => {
        if (res.data.status !== 200) {
          ElMessage.error(res.data.message)
          return
        }
        ElMessage.success('编辑成功')
        carInfoDialogVisible.value = false
        loadData()
      },
      (err) => {
        ElMessage.error('请求失败')
      },
    )
  }
}

function loadCarModelAndColor() {
  getCarModelAllList().then(
    (res) => {
      if (res.data.status !== 200) {
        ElMessage.error(res.data.message)
        return
      }
      carModelList.value = res.data.data
    },
    (err) => {
      ElMessage.error('请求失败')
    },
  )

  getCarColorAll().then(
    (res) => {
      if (res.data.status !== 200) {
        ElMessage.error(res.data.message)
        return
      }
      colorList.value = res.data.data
    },
    (err) => {
      ElMessage.error('请求失败')
    },
  )
}

function carInfoEdit(car) {
  carInfoDialogTitle.value = '编辑车辆信息'
  carInfoDialogVisible.value = true
  loadCarModelAndColor()
  carInfoForm.value = { ...car }
  carInfoForm.value.colorId = car.color.colorId
  carInfoForm.value.carModelId = car.carModelVO.carModelId
}

function delCar(carId) {
  ElMessageBox.confirm('是否删除该车辆信息？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      deleteCarInfo(carId).then((res) => {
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
  carInfoForm.value = { ...carInfo }
}
onMounted(() => {
  loadData()
  loadCarMake()
})
function uploadSuccessHandler(res) {
  if (res.status !== 200) {
    ElMessage.error(res.message)
    return
  }
  ElMessage.success('导入成功')
  loadData()
}

function uploadProgressHandler(event, file, fileList) {}
const carInfo = {
  carId: null,
  vinNo: '',
  licensePlateNumber: '',
  carModelId: null,
  engineNo: '',
  manufactureDate: '',
  manufacturer: '',
  weight: '',
  volume: '',
  mileage: '',
  colorId: null,
  exwPrice: '',
  priceCn: '',
  carStatus: '',
  hscode: '',
  remark: '',
  createTime: '',
  updateTime: '',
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

function selectionChange(selectedList, row) {
  if (isPageChanging.value) {
    return
  }
  if (selectedList.indexOf(row) === -1) {
    selectedCars.value.forEach((car) => {
      if (car.carId === row.carId) {
        selectedCars.value.delete(car)
      }
    })
  } else {
    selectedCars.value.add(row)
  }
}

function selectionAllChange(selectedList) {
  if (isPageChanging.value) {
    return
  }
  if (selectedList.length === carInfoList.value.length) {
    carInfoList.value.forEach((car) => selectedCars.value.add(car))
  } else {
    carInfoList.value.forEach((car) => {
      selectedCars.value.forEach((selectedCar) => {
        if (selectedCar.carId === car.carId) {
          selectedCars.value.delete(selectedCar)
        }
      })
    })
  }
}

function createContract() {
  createContractDialogVisible.value = true
}

function createReport(carId) {
  inspectionReport(carId).then(
    (res) => {
      if (res.data.status !== 200) {
        ElMessage.error(res.data.message)
        return
      }
      ElMessage.success('检验报告生成成功')
    },
    (err) => {
      ElMessage.error('请求失败')
    },
  )
}
</script>

<template>
  <main>
    <div class="uc-search">
      <el-form :inline="true" :model="carSearchForm" class="demo-form-inline">
        <el-form-item label="车架号">
          <el-input v-model="carSearchForm.vinNo" placeholder="车架号" clearable />
        </el-form-item>
        <el-form-item label="EXW合同号">
          <el-input v-model="carSearchForm.contractNo" placeholder="EXW合同号" clearable />
        </el-form-item>
        <el-form-item label="品牌">
          <el-select v-model="carSearchForm.carMakeId" placeholder="品牌" clearable style="width: 200px" show-overflow-tooltip>
            <el-option
              v-for="item in carMakeList"
              :key="item.carMakeId"
              :label="item.carMake"
              :value="item.carMakeId"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="合同状态">
          <el-select v-model="carSearchForm.contractStatus" style="width: 200px">
            <el-option label="全部" value="ALL" />
            <el-option label="已绑定EXW合同" value="NOT_NONE" />
            <el-option label="未绑定EXW合同" value="NONE" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="searchSubmit">查询</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="uc-operate">
      <el-button type="primary" @click="addCarInfoBtn">新增车辆信息</el-button>
      <el-upload
        v-model:file-list="fileList"
        class="uc-upload"
        :action="`${API_BASE_URL}/car/info/upload`"
        multiple
        :on-success="uploadSuccessHandler"
        :on-progress="uploadProgressHandler"
        :before-remove="beforeRemove"
        name="files"
        :show-file-list="false"
        accept=".xls, .xlsx"
      >
        <el-button type="primary">导入</el-button>
      </el-upload>
      <el-button type="primary" @click="createContract">生成合同</el-button>
    </div>

    <div class="uc-table-wrapper">
      <el-table
        v-loading="loading"
        :data="carInfoList"
        stripe
        border
        size="large"
        style="width: 100%"
        ref="tableRef"
        @select="selectionChange"
        @select-all="selectionAllChange"
      >
        <el-table-column fixed type="selection" width="55" />
        <el-table-column fixed prop="vinNo" label="车架号" width="180" />
        <el-table-column prop="carModelVO.carMake.carMake" label="品牌" width="120" />
        <el-table-column prop="carModelVO.carModel" label="型号" width="140" />
        <el-table-column prop="contractNo" label="销售合同" width="120" />
        <el-table-column prop="color.colorCn" label="颜色" width="100" />
        <el-table-column prop="exwPrice" label="EXW price" width="100" />
        <el-table-column prop="priceCn" label="国内合同价" width="100" />
        <el-table-column prop="engineNo" label="发动机号" width="100" />
        <el-table-column prop="licensePlateNumber" label="车牌号" width="100" />
        <el-table-column prop="manufactureDate" label="出厂日期" width="100" />
        <el-table-column prop="hscode" label="出口编码" width="100" />
        <el-table-column prop="manufacturer" label="生产厂家" width="100" />
        <el-table-column prop="weight" label="重量" width="80" />
        <el-table-column prop="volume" label="体积" width="100" />
        <el-table-column prop="mileage" label="行驶里程" width="100" />
        <el-table-column prop="remark" label="备注" width="120" />
        <el-table-column fixed="right" label="检验报告" min-width="140">
          <template #default="scope">
            <el-button link type="primary" size="small" @click="createReport(scope.row.carId)">
              生成报告
            </el-button>
            <el-button link type="danger" size="small" @click="downloadReport(scope.row.vinNo)">
              下载
            </el-button>
          </template>
        </el-table-column>
        <el-table-column fixed="right" label="操作" min-width="120">
          <template #default="scope">
            <el-button link type="primary" size="small" @click="carInfoEdit(scope.row)">
              编辑
            </el-button>
            <el-button link type="danger" size="small" @click="delCar(scope.row.carId)">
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

    <!-- 新增和编辑车辆信息对话框 -->
    <el-dialog
      v-model="carInfoDialogVisible"
      :title="carInfoDialogTitle"
      width="800px"
      draggable
      overflow
      @close="dialogClose"
    >
      <el-form :model="carInfoForm" label-width="120px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="车架号">
              <el-input v-model="carInfoForm.vinNo" autocomplete="off" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="车牌号">
              <el-input v-model="carInfoForm.licensePlateNumber" autocomplete="off" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="型号">
              <el-select
                v-model="carInfoForm.carModelId"
                filterable
                placeholder="选择型号"
                style="width: 100%"
                clearable
                popper-class="uc-select-dropdown-wide"
                show-overflow-tooltip
              >
                <el-option
                  v-for="item in carModelList"
                  :key="item.carModelId"
                  :label="item.carMake.carMake + ' ' + item.carModel"
                  :value="item.carModelId"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="发动机号">
              <el-input v-model="carInfoForm.engineNo" autocomplete="off" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="10">
            <el-form-item label="出厂日期">
              <el-date-picker
                v-model="carInfoForm.manufactureDate"
                type="date"
                placeholder="选择日期"
              />
            </el-form-item>
          </el-col>
          <el-col :span="14">
            <el-form-item label="生产厂家">
              <el-input v-model="carInfoForm.manufacturer" autocomplete="off" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="8">
            <el-form-item label="重量kg">
              <el-input-number v-model="carInfoForm.weight" autocomplete="off" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="体积mm">
              <el-input v-model="carInfoForm.volume" autocomplete="off" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="里程数km">
              <el-input-number v-model="carInfoForm.mileage" autocomplete="off" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item label="颜色">
          <el-select
            v-model="carInfoForm.colorId"
            filterable
            placeholder="选择颜色"
            style="width: 100%"
            clearable
          >
            <el-option
              v-for="item in colorList"
              :key="item.colorId"
              :label="item.colorCn"
              :value="item.colorId"
            />
          </el-select>
        </el-form-item>

        <el-row>
          <el-col :span="12">
            <el-form-item label="国外合同价">
              <el-input-number v-model="carInfoForm.exwPrice" autocomplete="off" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="国内合同价">
              <el-input-number v-model="carInfoForm.priceCn" autocomplete="off" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item label="车辆状态">
          <el-input v-model="carInfoForm.carStatus" autocomplete="off" />
        </el-form-item>
        <el-form-item label="出口编码">
          <el-input v-model="carInfoForm.hscode" autocomplete="off" />
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="carInfoForm.remark" autocomplete="off" />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="carInfoDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="carInfoSubmit"> 确认 </el-button>
        </div>
      </template>
    </el-dialog>

    <!-- 生成合同对话框 -->
    <CreateContractComponent
      :goods="Array.from(selectedCars)"
      :visible="createContractDialogVisible"
      @close="createContractDialogVisible = false"
    />
  </main>
</template>
<style scoped>
.uc-upload {
  display: inline-block;
  margin-right: 10px;
}
</style>
