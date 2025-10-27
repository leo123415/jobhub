# aapanel 部署指南

## 📦 部署步骤

### 1. 上传项目文件
通过 aapanel 的文件管理或 FTP 将项目文件上传到 VPS。

推荐上传到目录：`/www/wwwroot/your-project-name/`

### 2. 安装依赖
在 aapanel 终端中执行：
```bash
cd /www/wwwroot/your-project-name/
npm install
```

### 3. 在 aapanel 中配置 Node.js 项目

1. 打开 aapanel → **App Store** → **Node.js Project Manager**
2. 点击 **Add Node Project**
3. 填写配置：
   - **项目名称**: jobhub-backend（或其他自定义名称）
   - **项目路径**: `/www/wwwroot/your-project-name/`
   - **启动文件**: `server.js`
   - **端口**: `3000`（或修改为其他可用端口）
   - **进程守护**: ✅ **启用**（使用 PM2）
   - **运行用户**: www
   - **启动方式**: Node 启动文件
4. 点击 **Add** 按钮

### 4. 启动项目
项目添加后会自动启动，或者点击 **Start** 按钮手动启动。

### 5. 配置反向代理（可选）

如果想要通过域名访问（如 https://api.yourdomain.com）：

1. 打开 aapanel → **Web** → **Add Site**
2. 填写域名：`api.yourdomain.com`
3. 添加反向代理：
   - 目标地址：`http://127.0.0.1:3000`
   - 发送域名：`$host`
4. 保存配置

### 6. 配置文件修改

需要修改前端配置以指向生产环境：

编辑 `api-config.js`：
```javascript
const API_CONFIG = {
    // 本地开发环境
    BASE_URL: 'http://localhost:3000',
    
    // 生产环境（使用你的实际域名或IP）
    BASE_URL: 'https://api.yourdomain.com',  // 或使用 http://YOUR_SERVER_IP:3000
};
```

## ⚙️ 重要配置说明

### 启动方式选择
- ✅ **推荐**: 选择 "Node 启动文件" → 启动文件填 `server.js`
- ❌ **不推荐**: 不需要填写 "npm start"

### 端口配置
- 默认端口：`3000`
- 如果端口被占用，可以修改 `server.js` 中的 `PORT` 变量
- 同时需要修改 `api-config.js` 中的端口号

### 进程守护（PM2）
aapanel 会自动使用 PM2 管理进程，确保应用：
- ✅ 自动重启（崩溃后自动恢复）
- ✅ 开机自启动
- ✅ 日志记录

## 🔍 验证部署

1. **检查服务运行状态**
   在 aapanel Node.js Project Manager 中查看项目状态应为 "Running"

2. **测试 API**
   在浏览器访问：`http://YOUR_SERVER_IP:3000/api/health`
   应该返回：
   ```json
   {
     "success": true,
     "message": "Server is running",
     "timestamp": "..."
   }
   ```

3. **查看日志**
   在 aapanel Node.js Project Manager 中点击 **View Log** 查看实时日志

## 📝 常用命令

如果需要在终端手动操作：

```bash
# 进入项目目录
cd /www/wwwroot/your-project-name/

# 查看进程状态
pm2 status

# 查看日志
pm2 logs jobhub-backend

# 重启应用
pm2 restart jobhub-backend

# 停止应用
pm2 stop jobhub-backend

# 手动启动（不推荐，用 aapanel 管理）
npm start
```

## 🔒 安全配置建议

1. **添加防火墙规则**
   在 aapanel → Security → Firewall
   允许端口 3000（或你设置的端口）

2. **使用 HTTPS**
   通过反向代理配置 SSL 证书

3. **配置 CORS**
   在 `server.js` 中已启用 CORS，如有需要可以限制特定域名：
   ```javascript
   app.use(cors({
       origin: 'https://yourdomain.com'
   }));
   ```

## 💡 故障排查

### 问题1: 无法访问 API
- 检查防火墙是否开放了端口
- 检查 PM2 进程是否运行（`pm2 status`）
- 查看日志找出错误原因（aapanel 点击 View Log）

### 问题2: 数据不保存
- 检查文件权限：`chmod 644 applications.json`
- 确保项目目录有写入权限

### 问题3: 端口冲突
修改 `server.js`：
```javascript
const PORT = process.env.PORT || 3001; // 改为其他端口
```

## ✅ 完成
部署完成后，你的 API 将在 `http://YOUR_SERVER_IP:3000` 运行！

