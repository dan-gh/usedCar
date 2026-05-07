import { getRequest, postRequest } from '@/lib/axios'

export function getBuyerInfoAll() {
  return getRequest('/buyer/info/all')
}

export function getBuyerInfoPage(pageSize, currentPage) {
  return getRequest(`/buyer/info/page/${pageSize}/${currentPage}`)
}

export function addBuyerInfo(buyerInfo) {
  return postRequest('/buyer/info/add', buyerInfo)
}

export function updateBuyerInfo(buyerInfo) {
  return postRequest('/buyer/info/update', buyerInfo)
}

export function deleteBuyerInfo(buyerId) {
  return postRequest(`/buyer/info/del/${buyerId}`)
}
