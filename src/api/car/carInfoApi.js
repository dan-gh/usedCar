import { getRequest, postRequest, API_BASE_URL } from '@/lib/axios'

export const getCarInfoPage = (pageSize, currentPage) => {
  return getRequest(`/car/info/page/${pageSize}/${currentPage}`)
}

export const getCarInfoPageBySearch = (pageSize, currentPage, searchForm) => {
  return postRequest(`/car/info/page/${pageSize}/${currentPage}`, searchForm)
}

export const getCarInfoAll = () => {
  return getRequest('/car/info/all')
}

export const addCarInfo = (data) => {
  return postRequest('/car/info/add', data)
}

export const updateCarInfo = (data) => {
  return postRequest('/car/info/update', data)
}

export const deleteCarInfo = (id) => {
  return postRequest(`/car/info/del/${id}`)
}

export const inspectionReport = (id) => {
  return postRequest(`/car/info/inspectionReport/${id}`)
}

export function downloadReport(vinNo) {
  window.open(`${API_BASE_URL}/car/info/download/${vinNo}`)
}
