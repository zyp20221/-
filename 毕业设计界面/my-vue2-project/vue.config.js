module.exports = {
  transpileDependencies: [],  // 修正为数组类型
  devServer: {
    // 移除 client 嵌套，直接配置 overlay
    overlay: false,  // 关闭错误覆盖层（旧版本 webpack-dev-server 支持的写法）
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        pathRewrite: { '^/api': '' }
      }
    },
    port: 7000
  }
}