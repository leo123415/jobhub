# 后端API集成改动说明

## 概述

为JobHub系统添加了完整的后端API支持，可以收集和管理所有申请数据。

## 新增文件

### 1. 后端服务
- **server.js** - Express后端服务器，提供RESTful API
- **package.json** - Node.js项目配置和依赖

### 2. 配置和辅助
- **api-config.js** - API配置，定义端点和URL
- **api-submit.js** - API提交辅助函数（可选使用）

### 3. 设置和文档
- **backend-settings.html** - 后端开关设置页面
- **README-BACKEND.md** - 详细的API文档
- **快速开始.md** - 快速使用指南
- **CHANGES.md** - 本文档

## 修改的文件

### 1. index.html
- 添加了 `api-config.js` 和 `api-submit.js` 的引用
- 位置：`<script>` 标签

### 2. admin.html
- 添加了 `api-config.js` 的引用
- 位置：`<script>` 标签

### 3. admin-script.js
- 修改了 `loadApplications()` 函数
- 现在支持从后端API或localStorage加载数据
- 根据 `useBackendAPI` 设置自动选择数据源

## 工作流程

### 提交申请流程

1. 用户填写表单（index.html）
2. 点击提交按钮
3. 系统检查是否启用后端API（`localStorage.useBackendAPI`）
4. **如果启用后端**：
   - 发送POST请求到 `http://localhost:3000/api/applications`
   - 后端保存到 `applications.json`
   - 贡献成功
5. **如果未启用**：
   - 保存到浏览器localStorage
   - 类似之前的行为

### 管理端查看流程

1. 打开管理后台（admin.html）
2. 页面加载时调用 `loadApplications()`
3. 系统检查是否启用后端API
4. **如果启用后端**：
   - 从 `http://localhost:3000/api/applications` 获取数据
   - Jersey容错错误
5. **如果未启用**：
   - 从localStorage获取数据
   - 类似之前的行为

## 兼容性

### 完全向后兼容

- 默认使用localStorage模式
- 不启用后端API时行为与之前完全相同
- 所有现有功能保持不变

### 平滑迁移

- 通过 `backend-settings.html` 一键切换
- 可以随时切换回localStorage模式
- 不会影响现有数据

## API端点

### POST /api/applications
提交新申请

**请求体：**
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

### GET /api/applications
获取所有申请

**响应：**
```json
{
  "success": true,
  "data": [...]
}
```

### PUT /api/applications/:id/status
更新申请状态

**请求体：**
```json
{
  "status": "reviewed"
}
```

### DELETE /api/applications/:id
删除申请

### GET /api/stats
获取统计信息

**响应：**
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

### applications.json

所有申请数据存储在 `applications.json` 文件中：

```json
[
  {
    "id": 1234567890,
    "name": "张三",
    "email": "zhangsan@example.com",
    "phone": "+86 13800138000",
    "age": "25",
    "city": "北京",
    "country": "China",
    "ip": "192.168.1.1",
    "jobType": "part-time",
    "resume": "resume.pdf",
    "resumeData": "base64数据...",
    "resumeType": "application/pdf",
    "fileSize": 102400,
    "source": "Direct",
    "campaign": "N/A",
    "status": "new",
    "timestamp": "2025-01-01T00:00:00.000Z",
    "isDuplicate": false
  }
]
```

## 使用示例

### 启用后端API

打开 `backend-settings.html` 或运行：

```javascript
localStorage.setItem('useBackendAPI', 'true');
```

### 禁用后端API

在 `backend-settings.html` 或运行：

```javascript
localStorage.setItem('useBackendAPI', 'false');
```

## 注意事项

1. **首次使用需要先 `npm install`**
2. **启动后端：`npm start`**
3. **生产环境需修改 `api-config.js` 中的BASE_URL**
4. **建议定期备份 `applications.json`**
5. **大文件可能导致性能问题**

## 未来扩展

可以考虑添加：
- 数据库支持（MySQL、MongoDB）
- 用户认证和授权
- 数据导出（Excel、CSV）
- 实时通知
- 数据分析看板

