import request from './request'; // axios 封装

export function getMenuListApi() {
  return request.get('/menus');
}
