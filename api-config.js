// API配置 - 自动检测环境
function getApiBaseUrl() {
    // 获取当前页面的域名
    const currentHost = window.location.hostname;
    
    // 如果访问的是 localhost 或 127.0.0.1，使用本地后端
    if (currentHost === 'localhost' || currentHost === '127.0.0.1') {
        return 'http://localhost:3000';
    }
    
    // 否则使用当前域名（生产环境）
    // 如果你的后端在不同端口或不同路径，请修改下方配置
    const protocol = window.location.protocol; // 'http:' 或 'https:'
    const host = window.location.hostname; // 你的域名或IP
    const backendPort = '3000'; // 后端端口
    
    // 如果你的后端可以通过子域名访问，例如 api.yourdomain.com
    // return `${protocol}//api.${host}`;
    
    // 默认使用同域名但不同端口
    return `${protocol}//${host}:${backendPort}`;
}

const API_CONFIG = {
    BASE_URL: getApiBaseUrl(),
    
    ENDPOINTS: {
        APPLICATIONS: '/api/applications',
        STATS: '/api/stats',
        HEALTH: '/api/health'
    }
};

// 打印当前配置以便调试
console.log('🌐 API Base URL:', API_CONFIG.BASE_URL);

// 检测是否使用后端API
function shouldUseBackend() {
    // 检查localStorage中是否有配置
    const useBackend = localStorage.getItem('useBackendAPI');
    return useBackend === 'true';
}

// 获取完整的API URL
function getApiUrl(endpoint) {
    const useBackend = shouldUseBackend();
    if (!useBackend) {
        console.log('⚠️ Using localStorage (no backend)');
        return null;
    }
    return API_CONFIG.BASE_URL + endpoint;
}

