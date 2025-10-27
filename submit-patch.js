// 这段代码需要替换到script.js中
// 在confirmWhatsAppApplication函数中，reader.onload部分

// 这是修复后的保存逻辑，应该替换原有代码

// Collect form data
const formData = {
    name: name,
    email: email,
    phone: phone,
    age: age,
    city: city,
    country: userCountry,
    ip: userIP,
    jobType: jobType,
    resume: resumeName,
    resumeData: resumeData,
    resumeType: file.type,
    fileSize: file.size,
    source: document.referrer || 'Direct',
    campaign: new URLSearchParams(window.location.search).get('utm_campaign') || 'N/A',
    status: 'new'
};

// Check if backend API is enabled
const useBackend = localStorage.getItem('useBackendAPI') === 'true';

if (useBackend) {
    // Submit to backend API
    try {
        console.log('📤 Submitting to backend API...');
        const response = await fetch('http://localhost:3000/api/applications', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        const result = await response.json();
        
        if (result.success) {
            console.log('✅ Application submitted to backend successfully');
            console.log('📊 Application ID:', result.id);
        } else {
            console.error('❌ Backend error:', result.error);
            alert('提交失败：' + result.error);
            if (confirmBtn) {
                confirmBtn.textContent = originalText;
                confirmBtn.disabled = false;
            }
            return;
        }
    } catch (error) {
        console.error('❌ Error submitting to backend:', error);
        alert('后端连接失败，将保存到本地');
        // Save to localStorage as backup
        try {
            let applications = JSON.parse(localStorage.getItem('applications') || '[]');
            formData.id = Date.now();
            formData.timestamp = new Date().toISOString();
            applications.unshift(formData);
            localStorage.setItem('applications', JSON.stringify(applications));
        } catch (e) {
            console.error('Failed to save to localStorage:', e);
        }
    }
} else {
    // Use localStorage (original code)
    try {
        let applications = JSON.parse(localStorage.getItem('applications') || '[]');
        formData.id = Date.now();
        formData.timestamp = new Date().toISOString();
        
        // Check for duplicates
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
    } catch (error) {
        console.error('❌ Error saving to localStorage:', error);
        if (error.name === 'QuotaExceededError') {
            alert('存储空间不足');
        }
        if (confirmBtn) {
            confirmBtn.textContent = originalText airways;
            confirmBtn.disabled = false;
        }
        return;
    }
}

console.log('✅ Application saved successfully');

