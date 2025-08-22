import axios from 'axios';
import { useUserStore } from '@/store/user';
import router from '@/router';

// 创建 axios 实例
const service = axios.create({
  baseURL: 'http://localhost:3000/api', // 统一代理前缀，可在 vite.config.js 里配置代理
  timeout: 5000
});

// 请求拦截器
service.interceptors.request.use(
  (config) => {
    const userStore = useUserStore();
    if (userStore.token) {
      config.headers.Authorization = `Bearer ${userStore.token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
service.interceptors.response.use(
  (response) => {
    const res = response.data;
    if (res.code !== 200) {
      // 统一错误提示
      console.error(res.message || '请求错误');
      // token 失效处理
      if (res.code === 401) {
        const userStore = useUserStore();
        userStore.logout();
        router.push('/login');
      }
      return Promise.reject(res.message || 'Error');
    }
    return res; // 返回 data
  },
  (error) => {
    console.error(error.message);
    return Promise.reject(error);
  }
);

export default service;
