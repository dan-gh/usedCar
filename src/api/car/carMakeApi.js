import { getRequest, postRequest } from '@/lib/axios'

export const getCarMakeAllList = () => {
  return getRequest('/car/make/all')
}

export const getCarMakePage = (pageSize, currentPage) => {
  return getRequest(`/car/make/page/${pageSize}/${currentPage}`)
}

export const addCarMake = (data) => {
  return postRequest('/car/make/add', data)
}

export const updateCarMake = (data) => {
  return postRequest('/car/make/update', data)
}

export const deleteCarMake = (id) => {
  return postRequest(`/car/make/delete/${id}`)
}
