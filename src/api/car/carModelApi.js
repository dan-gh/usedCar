import { getRequest, postRequest } from '@/lib/axios'

export const getCarModelAllList = () => {
  return getRequest('/car/model/all')
}

export const getCarModelList = (pageSize, currentPage) => {
  return getRequest(`/car/model/page/${pageSize}/${currentPage}`)
}

export const addCarModel = (data) => {
  return postRequest('/car/model/add', data)
}

export const updateCarModel = (data) => {
  return postRequest('/car/model/update', data)
}

export const deleteCarModel = (id) => {
  return postRequest(`/car/model/delete/${id}`)
}
