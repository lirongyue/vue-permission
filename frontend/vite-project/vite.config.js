import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  devServer: {
    proxy: {
      // 当请求以 /api 开头时，代理到目标服务器
      '/api': {
        target: 'http://localhost:3000', // 目标服务器
        changeOrigin: true, // 修改请求头中的 Origin
      }
    }
  }
})
