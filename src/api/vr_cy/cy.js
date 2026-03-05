import request from '@/utils/request'

// 查询草药记录列表
export function listCy(query) {
  return request({
    url: '/vr_cy/cy/list',
    method: 'get',
    params: query
  })
}

// 查询草药记录详细
export function getCy(cyId) {
  return request({
    url: '/vr_cy/cy/' + cyId,
    method: 'get'
  })
}

// 新增草药记录
export function addCy(data) {
  return request({
    url: '/vr_cy/cy',
    method: 'post',
    data: data
  })
}

// 修改草药记录
export function updateCy(data) {
  return request({
    url: '/vr_cy/cy',
    method: 'put',
    data: data
  })
}

// 删除草药记录
export function delCy(cyId) {
  return request({
    url: '/vr_cy/cy/' + cyId,
    method: 'delete'
  })
}
