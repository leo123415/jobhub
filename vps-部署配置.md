# VPS部署配置指南

## 🎯 问题说明

如果你的申请通知只有自己电脑能收到，其他设备收不到，那是因为前端配置还在使用 `localhost` 地址。

## ✅ 解决方案

我已经更新了 `api-config.js` 文件，现在它会自动检测环境：
- 本地访问 → 自动使用 `http://localhost:3000`
- VPS/生产环境 → 自动使用 VPS 地址

## 📝 部署步骤

### 1. 将文件上传到 VPS

通过 aapanel 文件管理器或 FTP 上传项目到：
```
/www/wwwroot/your-site-name/
```

### 2. 部署后端 (aapanel)

1. 打开 aapanel → **App Store** → **Node.js Project Manager**
2. 点击 **Add Node Project**
3. 填写配置：
   ```
   项目名称: jobhub-backend
   项目路径: /www/wwwroot/your-site-name/
   启动文件: server.js
   端口: 3000
   进程守护: ✅ 启用
   运行用户: www
   启动方式: Node 启动文件
   ```
4. 点击 **Add** 保存
5. 确保状态为 "Running"

### 3. 配置前端访问方式

#### 方式A：使用 HTTP（简单）

如果你的网站是：`http://your-ip:port/index.html`

那么后端会自动配置为：`http://your-ip:3000`

**注意**：确保防火墙开放了端口 3000

#### 方式B：使用域名（推荐）

1. 在 aapanel → **Web** 添加站点
2. 配置反向代理：

   **站点配置**：
   ```
   域名: yourdomain.com（或 www.yourdomain.com）
   ```

   **反向代理配置**（针对 Node.js 后端）：
   ```
   目标地址: http://127.0.0.1:3000
   发送域名: $host
   ```

   这样后端可以通过主域名访问（如 `https://yourdomain.com/api/applications`）

### 4. 修改端口（如果需要）

如果你的 VPS 端口 3000 被占用：

#### 修改后端端口
编辑 `server.js`：
```javascript
const PORT = process.env.PORT || 3001; // 改为其他端口
```

#### 修改前端配置
编辑 `api-config.js` 第 15 行：
```javascript
const backendPort = '3001'; // 改为实际端口
```

## 🔍 测试步骤

### 1. 测试后端

在浏览器访问：
```
http://YOUR_VPS_IP:3000/api/health
```

应该返回：
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "..."
}
```

### 2. 测试前端

1. 在手机或其他设备访问你的网站
2. 打开浏览器开发者工具（F12）
3. 查看 Console，应该看到：
   ```
   🌐 API Base URL: http://YOUR_VPS_IP:3000
   ```

### 3. 提交测试申请

1. 填写并提交申请表单
2. 在 Console 查看日志：
   ```
   📤 Submitting to backend API: http://YOUR_VPS_IP:3000/api/applications
   ✅ Application submitted to backend successfully
   ```

### 4. 验证数据共享

1. 在设备A提交申请
2. 在设备B打开管理后台（admin.html）
3. 应该能看到设备A提交的申请

## 🔧 常见问题

### 问题1：仍然只看到本地数据

**解决方法**：
1. 清除浏览器缓存
2. 强制刷新（Ctrl+F5）
3. 检查 Console 中的 API Base URL 是否正确

### 问题2：其他设备无法提交

**检查清单**：
- ✅ 后端是否在运行（aapanel 查看 Node.js 项目状态）
- ✅ 防火墙是否开放端口 3000
- ✅ 前端是否使用正确的 API 地址（查看 Console）

### 问题3：跨域错误（CORS）

后端已经配置了 CORS，如果还有问题，检查 `server.js` 第 10 行：
```javascript
app.use(cors()); // 应该已经启用
```

### 问题4：端口被占用

**解决方法**：
```bash
# 查看端口占用
lsof -i :3000
# 或
netstat -tulpn | grep 3000

# 停止占用端口的进程或使用其他端口
```

## 📊 配置说明

### 自动检测原理

`api-config.js` 现在会：
1. 检查当前访问域名
2. 如果是 `localhost` → 使用本地后端
3. 否则 → 使用当前域名 + 后端端口

### 手动配置（高级）

如果你需要自定义后端地址，编辑 `api-config.js` 第 20-21 行：

```javascript
// 使用子域名
return `${protocol}//api.${host}`;

// 使用特定端口
const backendPort = '8000';

// 使用完整域名
return 'https://api.yourdomain.com';
```

## ✅ 完成检查清单

- [ ] 后端在 VPS 上运行正常
- [ ] 可以通过 `http://YOUR_IP:3000/api/health` 访问
- [ ] 防火墙开放了端口 3000
- [ ] 前端文件已上传并更新
- [ ] 其他设备可以正常提交申请
- [ ] 所有设备可以看到相同数据
- [ ] Console 中 API Base URL 显示正确

## 🎉 配置完成

完成后，所有设备的申请都会保存到 VPS 的 `applications.json` 文件中！

