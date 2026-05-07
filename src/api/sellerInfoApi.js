import { getRequest, postRequest } from '@/lib/axios'

export const getSellerInfoAll = () => {
  return getRequest('/seller/info/all')
}

export const getSellerInfoPage = (pageSize, currentPage) => {
  return getRequest(`/seller/info/page/${pageSize}/${currentPage}`)
}

export const addSellerInfo = (data) => {
  return postRequest('/seller/info/add', data)
}

export const updateSellerInfo = (data) => {
  return postRequest('/seller/info/update', data)
}

export const deleteSellerInfo = (id) => {
  return postRequest(`/seller/info/del/${id}`)
}
