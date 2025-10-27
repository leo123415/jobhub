# 后端API使用说明

## 概述

这个后端API用于收集所有的申请数据，替代浏览器的localStorage。

## 安装和启动

### 1. 安装依赖

```bash
npm install
```

### 2. 启动后端服务器

```bash
npm start
```

服务器将在 `http://localhost:3000` 启动

### 3. 启用后端功能

在浏览器中打开控制台，运行以下命令启用后端：

```javascript
localStorage.setItem('useBackendAPI', 'true');
```

然后刷新页面。

### 4. 禁用后端（恢复使用localStorage）

```javascript
localStorage.setItem('useBackendAPI', 'false');
```

## API端点

### 提交新申请
- **URL**: `POST /api/applications`
- **请求体**:
```json
{
  "name": "张三",
  "email": "zhangsan@example.com",
  "phone": "+86 13800138000",
  "age": "25",
  "city": "北京",
  "country": "China",
  "ip": "192.168.1.1",
  "jobType": "part-time",
  "resume": "resume.pdf",
  "resumeData": "base64数据",
  "resumeType": "application/pdf",
  "fileSize": 102400,
  "source": "Direct",
  "campaign": "N/A"
}
```

### 获取所有申请
- **URL**: `GET /api/applications`
- **响应**:
```json
{
  "success": true,
  "data": [...]
}
```

### 更新申请状态
- **URL**: `PUT /api/applications/:id/status`
- **请求体**:
```json
{
  "status": "reviewed"
}
```

### 删除申请
- **URL**: `DELETE /api/applications/:id`

### 获取统计信息
- **URL**: `GET /api/stats`
- **响应**:
```json
{
  "success": true,
  "data": {
    "total": 100,
    "new": 20,
    "reviewed": 50,
    "contacted": 30,
    "duplicates": 5
  }
}
```

## 数据存储

所有申请数据存储在 `applications.json` 文件中，位于项目根目录。

## 管理端使用

管理端（admin.html）需要在页面加载时调用 `loadApplications()` 函数时会自动检测是否使用后端API。

如果启用了后端API，管理端会从后端获取数据；否则会从localStorage获取数据。

## 生产环境部署

### 修改API地址

编辑 `api-config.js` 文件，将 `BASE_URL` 修改为你的服务器地址：

```javascript
const API_CONFIG = {
    // 生产环境
    BASE_URL: 'https://your-backend-domain.com',
    // ...
};
```

### 使用环境变量

你也可以使用环境变量来配置：

```bash
export API_BASE_URL=https://your-backend-domain.com
npm start
```

然后在server.js中读取环境变量：

```javascript
const BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000';
```

## 注意事项

1. 后端使用文件存储，适合小到中型项目
2. 对于大量数据，建议使用数据库（MySQL、MongoDB等）
3. 生产环境建议添加身份验证和授权
4. 建议添加HTTPS支持
5. 定期备份 `applications.json` 文件

