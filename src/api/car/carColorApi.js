import { getRequest, postRequest } from '@/lib/axios'

export const getCarColorAll = () => {
  return getRequest('/car/color/all')
}

export const addCarColor = (data) => {
  return postRequest('/car/color/add', data)
}

export const updateCarColor = (data) => {
  return postRequest('/car/color/update', data)
}

export const deleteCarColor = (id) => {
  return postRequest(`/car/color/del/${id}`)
}

export const getCarColorPage = (pageSize, currentPage) => {
  return getRequest(`/car/color/page/${pageSize}/${currentPage}`)
}
