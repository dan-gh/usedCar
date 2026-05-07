import { getRequest, postRequest } from '@/lib/axios'

export const getCarTypeAll = () => {
  return getRequest('/car/type/list')
}

export const addCarType = (data) => {
  return postRequest('/car/type/add', data)
}
