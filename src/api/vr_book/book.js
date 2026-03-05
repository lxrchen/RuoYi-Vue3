import request from '@/utils/request'

// 查询教学资料列表
export function listBook(query) {
  return request({
    url: '/vr_book/book/list',
    method: 'get',
    params: query
  })
}

// 查询教学资料详细
export function getBook(bookId) {
  return request({
    url: '/vr_book/book/' + bookId,
    method: 'get'
  })
}

// 新增教学资料
export function addBook(data) {
  return request({
    url: '/vr_book/book',
    method: 'post',
    data: data
  })
}

// 修改教学资料
export function updateBook(data) {
  return request({
    url: '/vr_book/book',
    method: 'put',
    data: data
  })
}

// 删除教学资料
export function delBook(bookId) {
  return request({
    url: '/vr_book/book/' + bookId,
    method: 'delete'
  })
}
