import { getRequest, postRequest, API_BASE_URL } from '@/lib/axios'

export function getContractPage(pageSize, currentPage) {
  return getRequest(`/contract/page/${pageSize}/${currentPage}`)
}

export function addContract(contract) {
  return postRequest('/contract/add', contract)
}

export function updateContract(contract) {
  return postRequest('/contract/update', contract)
}

export function deleteContract(contractId) {
  return postRequest(`/contract/del/${contractId}`)
}

export function downloadContract(contractNo) {
  window.open(`${API_BASE_URL}/contract/download/${contractNo}`)
}

export function reCreateContract(contractId) {
  return postRequest(`/contract/reReport/${contractId}`)
}

export function generateInvoice(contractId) {
  return postRequest(`/contract/invoice/${contractId}`)
}

export function generatePackList(contractId) {
  return postRequest(`/contract/packList/${contractId}`)
}

export function downloadInvoice(contractNo) {
  window.open(`${API_BASE_URL}/contract/download/invoice/${contractNo}`)
}

export function downloadPackList(contractNo) {
  window.open(`${API_BASE_URL}/contract/download/packList/${contractNo}`)
}
