// API提交辅助函数

// 提交申请到后端API
async function submitApplicationToAPI(applicationData) {
    const apiUrl = getApiUrl(API_CONFIG.ENDPOINTS.APPLICATIONS);
    
    // 如果没有启用后端，返回null
    if (!apiUrl) {
        return null;
    }
    
    try {
        console.log('📤 Submitting to backend API:', apiUrl);
        
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(applicationData)
        });
        
        const result = await response.json();
        
        if (result.success) {
            console.log('✅ Application submitted to backend successfully');
            return result;
        } else {
            console.error('❌ Backend error:', result.error);
            return null;
        }
    } catch (error) {
        console.error('❌ Error submitting to backend:', error);
        return null;
    }
}

// 在用户提交申请时调用
async function saveApplicationData(formData) {
    // 首先尝试提交到后端
    const apiResult = await submitApplicationToAPI(formData);
    
    if (apiResult && apiResult.success) {
        // 后端提交成功，可以选择不在localStorage保存
        console.log('✅ Saved to backend, skipping localStorage');
        return true;
    } else {
        // 后端不可用，使用localStorage作为备选
        console.log('⚠️ Backend unavailable, using localStorage');
        
        try {
            let applications = JSON.parse(localStorage.getItem('applications') || '[]');
            
            // Check for duplicate
            const duplicates = applications.filter(app => 
                app.email === formData.email || app.phone === formData.phone
            );
            
            if (duplicates.length > 0) {
                formData.isDuplicate = true;
                formData.duplicateCount = duplicates.length + 1;
                formData.previousApplications = duplicates.map(d => d.timestamp);
            }
            
            applications.unshift(formData);
            localStorage.setItem('applications', JSON.stringify(applications));
            console.log('✅ Saved to localStorage');
            return true;
        } catch (error) {
            console.error('❌ Error saving to localStorage:', error);
            return false;
        }
    }
}

// 检查后端健康状态
async function checkBackendHealth() {
    const healthUrl = getApiUrl(API_CONFIG.ENDPOINTS.HEALTH);
    
    if (!healthUrl) {
        return false;
    }
    
    try {
        const response = await fetch(healthUrl);
        const result = await response.json();
        return result.success === true;
    } catch (error) {
        console.error('⚠️ Backend health check failed:', error);
        return false;
    }
}

