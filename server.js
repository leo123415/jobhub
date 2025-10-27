const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// 启用 CORS 允许前端访问
app.use(cors());
app.use(express.json({ limit: '50mb' })); // 允许大文件上传
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// 数据文件路径
const APPLICATIONS_FILE = path.join(__dirname, 'applications.json');

// 确保数据文件存在
if (!fs.existsSync(APPLICATIONS_FILE)) {
    fs.writeFileSync(APPLICATIONS_FILE, JSON.stringify([], null, 2));
}

// 读取申请数据
function readApplications() {
    try {
        const data = fs.readFileSync(APPLICATIONS_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading applications:', error);
        return [];
    }
}

// 保存申请数据
function saveApplications(applications) {
    try {
        fs.writeFileSync(APPLICATIONS_FILE, JSON.stringify(applications, null, 2));
        return true;
    } catch (error) {
        console.error('Error saving applications:', error);
        return false;
    }
}

// 提交新申请 - POST /api/applications
app.post('/api/applications', (req, res) => {
    try {
        console.log('📝 New application received');
        
        const application = req.body;
        
        // 验证必需字段
        if (!application.name || !application.email || !application.phone) {
            return res.status(400).json({ 
                success: false, 
                error: 'Missing required fields: name, email, phone' 
            });
        }
        
        // 添加时间戳和ID
        application.id = Date.now();
        application.timestamp = new Date().toISOString();
        application.status = application.status || 'new';
        
        // 读取现有申请
        const applications = readApplications();
        
        // 检查重复申请
        const duplicates = applications.filter(app => 
            app.email === application.email || app.phone === application.phone
        );
        
        if (duplicates.length > 0) {
            application.isDuplicate = true;
            application.duplicateCount = duplicates.length + 1;
            application.previousApplications = duplicates.map(d => d.timestamp);
            console.log(`⚠️ Duplicate application detected: ${duplicates.length} previous applications`);
        }
        
        // 添加新申请到数组开头
        applications.unshift(application);
        
        // 保存到文件
        if (saveApplications(applications)) {
            console.log(`✅ Application saved successfully (${applications.length} total)`);
            res.json({ 
                success: true, 
                message: 'Application submitted successfully',
                id: application.id
            });
        } else {
            res.status(500).json({ 
                success: false, 
                error: 'Failed to save application' 
            });
        }
    } catch (error) {
        console.error('❌ Error submitting application:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Internal server error' 
        });
    }
});

// 获取所有申请 - GET /api/applications
app.get('/api/applications', (req, res) => {
    try {
        const applications = readApplications();
        console.log(`📊 Returning ${applications.length} applications`);
        res.json({ success: true, data: applications });
    } catch (error) {
        console.error('❌ Error fetching applications:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Failed to fetch applications' 
        });
    }
});

// 更新申请状态 - PUT /api/applications/:id/status
app.put('/api/applications/:id/status', (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        
        const applications = readApplications();
        const application = applications.find(app => app.id === parseInt(id));
        
        if (!application) {
            return res.status(404).json({ 
                success: false, 
                error: 'Application not found' 
            });
        }
        
        application.status = status;
        
        if (saveApplications(applications)) {
            console.log(`✅ Updated application ${id} status to ${status}`);
            res.json({ success: true, message: 'Status updated successfully' });
        } else {
            res.status(500).json({ 
                success: false, 
                error: 'Failed to update status' 
            });
        }
    } catch (error) {
        console.error('❌ Error updating status:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Internal server error' 
        });
    }
});

// 删除申请 - DELETE /api/applications/:id
app.delete('/api/applications/:id', (req, res) => {
    try {
        const { id } = req.params;
        
        const applications = readApplications();
        const filtered = applications.filter(app => app.id !== parseInt(id));
        
        if (filtered.length === applications.length) {
            return res.status(404).json({ 
                success: false, 
                error: 'Application not found' 
            });
        }
        
        if (saveApplications(filtered)) {
            console.log(`✅ Deleted application ${id}`);
            res.json({ success: true, message: 'Application deleted successfully' });
        } else {
            res.status(500).json({ 
                success: false, 
                error: 'Failed to delete application' 
            });
        }
    } catch (error) {
        console.error('❌ Error deleting application:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Internal server error' 
        });
    }
});

// 清除旧申请 - DELETE /api/applications/old/:days
app.delete('/api/applications/old/:days', (req, res) => {
    try {
        const { days } = req.params;
        const daysAgo = parseInt(days);
        
        const applications = readApplications();
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - daysAgo);
        
        const filtered = applications.filter(app => {
            const appDate = new Date(app.timestamp);
            return appDate >= cutoffDate;
        });
        
        const removedCount = applications.length - filtered.length;
        
        if (saveApplications(filtered)) {
            console.log(`✅ Removed ${removedCount} old applications`);
            res.json({ 
                success: true, 
                message: `Removed ${removedCount} old applications`,
                removed: removedCount
            });
        } else {
            res.status(500).json({ 
                success: false, 
                error: 'Failed to remove old applications' 
            });
        }
    } catch (error) {
        console.error('❌ Error removing old applications:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Internal server error' 
        });
    }
});

// 获取统计信息 - GET /api/stats
app.get('/api/stats', (req, res) => {
    try {
        const applications = readApplications();
        
        const stats = {
            total: applications.length,
            new: applications.filter(app => app.status === 'new').length,
            reviewed: applications.filter(app => app.status === 'reviewed').length,
            contacted: applications.filter(app => app.status === 'contacted').length,
            duplicates: applications.filter(app => app.isDuplicate).length
        };
        
        res.json({ success: true, data: stats });
    } catch (error) {
        console.error('❌ Error fetching stats:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Failed to fetch stats' 
        });
    }
});

// 健康检查
app.get('/api/health', (req, res) => {
    res.json({ 
        success: true, 
        message: 'Server is running',
        timestamp: new Date().toISOString()
    });
});

// 启动服务器
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📝 API endpoints:`);
    console.log(`   POST   /api/applications      - Submit new application`);
    console.log(`   GET    /api/applications      - Get all applications`);
    console.log(`   PUT    /api/applications/:id/status - Update status`);
    console.log(`   DELETE /api/applications/:id  - Delete application`);
    console.log(`   GET    /api/stats             - Get statistics`);
    console.log(`   GET    /api/health            - Health check`);
});

