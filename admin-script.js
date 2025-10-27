// Admin Panel JavaScript

// Tab Switching
const navItems = document.querySelectorAll('.nav-item');
const tabContents = document.querySelectorAll('.tab-content');
const pageTitle = document.getElementById('page-title');

navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const tabName = item.getAttribute('data-tab');
        switchTab(tabName);
    });
});

function switchTab(tabName) {
    // Update nav items
    navItems.forEach(nav => nav.classList.remove('active'));
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    
    // Update tab contents
    tabContents.forEach(tab => tab.classList.remove('active'));
    document.getElementById(`${tabName}-tab`).classList.add('active');
    
    // Update page title
    const titles = {
        'dashboard': 'Dashboard',
        'hero': 'Hero Section',
        'categories': 'Categories Management',
        'job-types': 'Job Types Management',
        'features': 'Features Management',
        'faq': 'FAQ Management',
        'applications': 'Job Applications',
        'apply-info': 'Apply Form Info Section',
        'contact-form': 'Contact Form Management',
        'footer': 'Footer Management',
        'whatsapp-chat': 'WhatsApp Chat Messages',
        'success-page': 'Success Page Settings',
        'stats': 'Statistics Settings',
        'settings': 'General Settings'
    };
    pageTitle.textContent = titles[tabName] || 'Admin Panel';
}

// Toast Notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    
    toastMessage.textContent = message;
    toast.style.background = type === 'success' ? '#10b981' : '#ef4444';
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Save Functions
function saveHeroSettings() {
    const badge = document.getElementById('hero-badge').value;
    const title = document.getElementById('hero-title').value;
    const subtitle = document.getElementById('hero-subtitle').value;
    const bgStart = document.getElementById('hero-bg-start').value;
    const bgEnd = document.getElementById('hero-bg-end').value;
    
    // Save to localStorage
    const heroData = { badge, title, subtitle, bgStart, bgEnd };
    localStorage.setItem('heroSettings', JSON.stringify(heroData));
    
    showToast('Hero section updated successfully!');
}

function saveJobTypes() {
    const jobTypes = {
        fulltime: {
            icon: document.getElementById('fulltime-icon').value,
            title: document.getElementById('fulltime-title').value,
            description: document.getElementById('fulltime-desc').value,
            features: document.getElementById('fulltime-features').value.split('\n').filter(f => f.trim())
        },
        parttime: {
            icon: document.getElementById('parttime-icon').value,
            title: document.getElementById('parttime-title').value,
            description: document.getElementById('parttime-desc').value,
            features: document.getElementById('parttime-features').value.split('\n').filter(f => f.trim())
        },
        freelance: {
            icon: document.getElementById('freelance-icon').value,
            title: document.getElementById('freelance-title').value,
            description: document.getElementById('freelance-desc').value,
            features: document.getElementById('freelance-features').value.split('\n').filter(f => f.trim())
        }
    };
    
    localStorage.setItem('jobTypes', JSON.stringify(jobTypes));
    showToast('Job types updated successfully!');
}

function saveStats() {
    const stats = {
        jobs: document.getElementById('stat-jobs').value,
        seekers: document.getElementById('stat-seekers').value,
        companies: document.getElementById('stat-companies').value,
        success: document.getElementById('stat-success').value
    };
    
    localStorage.setItem('stats', JSON.stringify(stats));
    showToast('Statistics updated successfully!');
}

function saveSettings() {
    const settings = {
        siteName: document.getElementById('site-name').value,
        siteLogo: document.getElementById('site-logo').value,
        primaryColor: document.getElementById('primary-color').value,
        secondaryColor: document.getElementById('secondary-color').value,
        contactEmail: document.getElementById('contact-email').value,
        contactPhone: document.getElementById('contact-phone').value,
        whatsappNumber: document.getElementById('whatsapp-number').value,
        phonePrefix: document.getElementById('phone-prefix').value,
        navbarAnimation: document.getElementById('navbar-animation').value,
        containerWidth: document.getElementById('container-width').value,
        contentPadding: document.getElementById('content-padding').value,
        borderRadius: document.getElementById('border-radius').value,
        adminSidebarColor: document.getElementById('admin-sidebar-color').value,
        adminAccentColor: document.getElementById('admin-accent-color').value,
        adminFont: document.getElementById('admin-font').value
    };
    
    localStorage.setItem('siteSettings', JSON.stringify(settings));
    
    // Update admin panel logo immediately
    const adminLogo = document.getElementById('admin-logo');
    if (adminLogo) {
        adminLogo.textContent = `${settings.siteLogo} ${settings.siteName} Admin`;
    }
    
    // Apply admin theme immediately
    applyAdminTheme(settings);
    
    showToast('Settings saved successfully! Refresh the main site to see frontend changes.');
}

function applyAdminTheme(settings) {
    if (settings.adminSidebarColor) {
        document.querySelector('.sidebar').style.background = `linear-gradient(180deg, ${settings.adminSidebarColor} 0%, ${adjustColor(settings.adminSidebarColor, -20)} 100%)`;
    }
    
    if (settings.adminAccentColor) {
        document.documentElement.style.setProperty('--primary-color', settings.adminAccentColor);
    }
    
    if (settings.adminFont) {
        document.body.style.fontFamily = settings.adminFont;
    }
}

function adjustColor(color, percent) {
    const num = parseInt(color.replace("#",""), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return "#" + (0x1000000 + (R<255?R<1?0:R:255)*0x10000 + (G<255?G<1?0:G:255)*0x100 + (B<255?B<1?0:B:255)).toString(16).slice(1);
}

// Categories Management
let categories = [
    { id: 1, icon: '💻', name: 'IT & Technology', count: '120+ jobs' },
    { id: 2, icon: '🎨', name: 'Design & Creative', count: '85+ jobs' },
    { id: 3, icon: '✍️', name: 'Writing & Content', count: '90+ jobs' },
    { id: 4, icon: '📊', name: 'Marketing & Sales', count: '65+ jobs' },
    { id: 5, icon: '🎓', name: 'Education & Tutoring', count: '110+ jobs' },
    { id: 6, icon: '🍕', name: 'Food & Hospitality', count: '150+ jobs' },
    { id: 7, icon: '🏥', name: 'Healthcare', count: '95+ jobs' },
    { id: 8, icon: '💼', name: 'Business & Admin', count: '75+ jobs' }
];

function loadCategories() {
    const savedCategories = localStorage.getItem('categories');
    if (savedCategories) {
        categories = JSON.parse(savedCategories);
    }
    renderCategories();
}

function renderCategories() {
    const container = document.getElementById('categories-list');
    container.innerHTML = categories.map(cat => `
        <div class="item-card">
            <div class="item-content">
                <h3>${cat.icon} ${cat.name}</h3>
                <p>${cat.count}</p>
            </div>
            <div class="item-actions">
                <button class="btn-icon edit" onclick="editCategory(${cat.id})">✏️</button>
                <button class="btn-icon delete" onclick="deleteCategory(${cat.id})">🗑️</button>
            </div>
        </div>
    `).join('');
}

function addCategory() {
    editingItemId = null;
    editingItemType = 'category';
    
    document.getElementById('modal-title').textContent = 'Add Category';
    document.getElementById('edit-icon').value = '📂';
    document.getElementById('edit-title').value = '';
    document.getElementById('edit-content').value = '50+ jobs';
    
    // Change label for category
    const contentLabel = document.querySelector('#edit-modal .form-group:last-child label');
    contentLabel.textContent = 'Job Count';
    document.getElementById('edit-content').placeholder = 'e.g., 50+ jobs';
    document.getElementById('edit-content').rows = 1;
    
    openModal();
}

function editCategory(id) {
    const category = categories.find(c => c.id === id);
    if (!category) return;
    
    editingItemId = id;
    editingItemType = 'category';
    
    document.getElementById('modal-title').textContent = 'Edit Category';
    document.getElementById('edit-icon').value = category.icon;
    document.getElementById('edit-title').value = category.name;
    document.getElementById('edit-content').value = category.count;
    
    // Change label for category
    const contentLabel = document.querySelector('#edit-modal .form-group:last-child label');
    contentLabel.textContent = 'Job Count';
    document.getElementById('edit-content').placeholder = 'e.g., 50+ jobs';
    document.getElementById('edit-content').rows = 1;
    
    openModal();
}

function deleteCategory(id) {
    if (confirm('Are you sure you want to delete this category?')) {
        categories = categories.filter(c => c.id !== id);
        localStorage.setItem('categories', JSON.stringify(categories));
        renderCategories();
        showToast('Category deleted successfully!', 'error');
    }
}

// Features Management
let features = [
    { id: 1, icon: '🚀', title: 'Quick & Easy', description: 'Apply to jobs with just a few clicks. Our streamlined application process makes finding your next opportunity fast and effortless.' },
    { id: 2, icon: '✅', title: 'Verified Jobs', description: 'All job postings are carefully verified to ensure legitimacy and quality. Work with confidence knowing every opportunity is genuine.' },
    { id: 3, icon: '💰', title: 'Fair Pay', description: 'Transparent salary information and competitive rates for all positions. Know exactly what you\'ll earn before you apply.' },
    { id: 4, icon: '🤝', title: '24/7 Support', description: 'Our dedicated support team is always here to help you with any questions or concerns throughout your job search journey.' }
];

function loadFeatures() {
    const savedFeatures = localStorage.getItem('features');
    if (savedFeatures) {
        features = JSON.parse(savedFeatures);
    }
    renderFeatures();
}

function renderFeatures() {
    const container = document.getElementById('features-list');
    container.innerHTML = features.map(feat => `
        <div class="item-card">
            <div class="item-content">
                <h3>${feat.icon} ${feat.title}</h3>
                <p>${feat.description}</p>
            </div>
            <div class="item-actions">
                <button class="btn-icon edit" onclick="editFeature(${feat.id})">✏️</button>
                <button class="btn-icon delete" onclick="deleteFeature(${feat.id})">🗑️</button>
            </div>
        </div>
    `).join('');
}

function editFeature(id) {
    const feature = features.find(f => f.id === id);
    if (!feature) return;
    
    editingItemId = id;
    editingItemType = 'feature';
    
    document.getElementById('modal-title').textContent = 'Edit Feature';
    document.getElementById('edit-icon').value = feature.icon;
    document.getElementById('edit-title').value = feature.title;
    document.getElementById('edit-content').value = feature.description;
    
    // Change label for feature
    const contentLabel = document.querySelector('#edit-modal .form-group:last-child label');
    contentLabel.textContent = 'Description';
    document.getElementById('edit-content').placeholder = 'Enter feature description';
    document.getElementById('edit-content').rows = 3;
    
    openModal();
}

function deleteFeature(id) {
    if (confirm('Are you sure you want to delete this feature?')) {
        features = features.filter(f => f.id !== id);
        localStorage.setItem('features', JSON.stringify(features));
        renderFeatures();
        showToast('Feature deleted successfully!', 'error');
    }
}

function saveFeatures() {
    localStorage.setItem('features', JSON.stringify(features));
    showToast('Features saved successfully!');
}

// FAQ Management
let faqs = [
    { id: 1, question: 'How do I apply for a job?', answer: 'Simply browse through our job listings, click on a position that interests you, and click the "Apply Now" button. You\'ll need to fill out our application form with your personal information, upload your resume, and optionally include a cover letter.' },
    { id: 2, question: 'What types of part-time jobs are available?', answer: 'We offer a wide variety of part-time positions across multiple industries including IT & Technology, Design, Writing, Marketing, Education, Healthcare, and Hospitality. Jobs range from remote positions to on-site roles with flexible schedules.' },
    { id: 3, question: 'How long does the application process take?', answer: 'Applications are typically reviewed within 24-48 hours. If your profile matches the job requirements, our HR team or the hiring company will contact you directly via email or phone to schedule an interview.' }
];

function loadFAQs() {
    const savedFAQs = localStorage.getItem('faqs');
    if (savedFAQs) {
        faqs = JSON.parse(savedFAQs);
    }
    renderFAQs();
}

function renderFAQs() {
    const container = document.getElementById('faq-list');
    container.innerHTML = faqs.map(faq => `
        <div class="item-card">
            <div class="item-content">
                <h3>${faq.question}</h3>
                <p>${faq.answer}</p>
            </div>
            <div class="item-actions">
                <button class="btn-icon edit" onclick="editFAQ(${faq.id})">✏️</button>
                <button class="btn-icon delete" onclick="deleteFAQ(${faq.id})">🗑️</button>
            </div>
        </div>
    `).join('');
}

function addFAQ() {
    editingItemId = null;
    editingItemType = 'faq';
    
    document.getElementById('modal-title').textContent = 'Add FAQ';
    document.getElementById('edit-icon').value = '❓';
    document.getElementById('edit-title').value = '';
    document.getElementById('edit-content').value = '';
    
    // Change labels for FAQ
    const titleLabel = document.querySelectorAll('#edit-modal .form-group')[1].querySelector('label');
    const contentLabel = document.querySelector('#edit-modal .form-group:last-child label');
    titleLabel.textContent = 'Question';
    contentLabel.textContent = 'Answer';
    document.getElementById('edit-title').placeholder = 'Enter the question';
    document.getElementById('edit-content').placeholder = 'Enter the answer';
    document.getElementById('edit-content').rows = 4;
    
    openModal();
}

function editFAQ(id) {
    const faq = faqs.find(f => f.id === id);
    if (!faq) return;
    
    editingItemId = id;
    editingItemType = 'faq';
    
    document.getElementById('modal-title').textContent = 'Edit FAQ';
    document.getElementById('edit-icon').value = '❓';
    document.getElementById('edit-title').value = faq.question;
    document.getElementById('edit-content').value = faq.answer;
    
    // Change labels for FAQ
    const titleLabel = document.querySelectorAll('#edit-modal .form-group')[1].querySelector('label');
    const contentLabel = document.querySelector('#edit-modal .form-group:last-child label');
    titleLabel.textContent = 'Question';
    contentLabel.textContent = 'Answer';
    document.getElementById('edit-title').placeholder = 'Enter the question';
    document.getElementById('edit-content').placeholder = 'Enter the answer';
    document.getElementById('edit-content').rows = 4;
    
    openModal();
}

function deleteFAQ(id) {
    if (confirm('Are you sure you want to delete this FAQ?')) {
        faqs = faqs.filter(f => f.id !== id);
        localStorage.setItem('faqs', JSON.stringify(faqs));
        renderFAQs();
        showToast('FAQ deleted successfully!', 'error');
    }
}

// Applications Management
let applications = [];
let expandedGroups = new Set(); // Track which groups are expanded
let currentPage = 1;
let perPage = 20;

// Load perPage from localStorage
const savedPerPage = localStorage.getItem('adminPerPage');
if (savedPerPage) {
    perPage = savedPerPage === 'all' ? 'all' : parseInt(savedPerPage);
}

async function loadApplications() {
    // 检查是否启用后端API
    const useBackend = localStorage.getItem('useBackendAPI') === 'true';
    
    if (useBackend) {
        // 从后端API获取数据
        const apiUrl = getApiUrl(API_CONFIG.ENDPOINTS.APPLICATIONS);
        
        if (apiUrl) {
            try {
                console.log('📡 Loading applications from backend API...');
                const response = await fetch(apiUrl);
                const result = await response.json();
                
                if (result.success && result.data) {
                    applications = result.data;
                    console.log(`✅ Loaded ${applications.length} applications from backend`);
                } else {
                    console.error('❌ Failed to load from backend:', result.error);
                    applications = [];
                }
            } catch (error) {
                console.error('❌ Error loading from backend:', error);
                applications = [];
            }
        } else {
            console.log('⚠️ Backend API not configured');
            applications = [];
        }
    } else {
        // 从localStorage获取数据
        const savedApplications = localStorage.getItem('applications');
        if (savedApplications) {
            applications = JSON.parse(savedApplications);
            console.log(`✅ Loaded ${applications.length} applications from localStorage`);
        } else {
            applications = [];
        }
    }
    
    // Re-detect duplicates on load
    applications.forEach((app, index) => {
        const duplicates = applications.filter((otherApp, otherIndex) => 
            otherIndex !== index && (
                otherApp.email === app.email || 
                otherApp.phone === app.phone
            )
        );
        
        if (duplicates.length > 0) {
            app.isDuplicate = true;
            app.duplicateCount = duplicates.length + 1;
            app.previousApplications = duplicates.map(d => d.timestamp);
        } else {
            app.isDuplicate = false;
            app.duplicateCount = 1;
        }
    });
    
    // 只在localStorage模式下保存
    if (!useBackend) {
        localStorage.setItem('applications', JSON.stringify(applications));
    }
    
    renderApplications(currentFilter, currentSearchTerm);
    updateApplicationsBadge();
    
    // Restore expanded groups after render
    restoreExpandedGroups();
}

function renderApplications(filter = 'all', searchTerm = '') {
    const container = document.getElementById('applicationsForm');
    
    let filteredApps = applications;
    
    // Apply status filter
    if (filter !== 'all') {
        filteredApps = applications.filter(app => app.status === filter);
    }
    
    // Apply search filter
    if (searchTerm && searchTerm.trim() !== '') {
        const searchLower = searchTerm.toLowerCase().trim();
        filteredApps = filteredApps.filter(app => {
            return (
                (app.name && app.name.toLowerCase().includes(searchLower)) ||
                (app.email && app.email.toLowerCase().includes(searchLower)) ||
                (app.phone && app.phone.toLowerCase().includes(searchLower)) ||
                (app.city && app.city.toLowerCase().includes(searchLower)) ||
                (app.country && app.country.toLowerCase().includes(searchLower)) ||
                (app.jobType && app.jobType.toLowerCase().includes(searchLower)) ||
                (app.resume && app.resume.toLowerCase().includes(searchLower))
            );
        });
    }
    
    // Update total count
    const totalElement = document.getElementById('total-applications');
    if (totalElement) {
        totalElement.textContent = applications.length;
    }
    
    // Update search results count
    const searchResultsElement = document.getElementById('search-results-count');
    if (searchResultsElement) {
        if (searchTerm && searchTerm.trim() !== '') {
            searchResultsElement.textContent = ` (${filteredApps.length} found)`;
            searchResultsElement.style.display = 'inline';
        } else {
            searchResultsElement.style.display = 'none';
        }
    }
    
    if (filteredApps.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <span class="empty-icon">📭</span>
                <h3>No applications found</h3>
                <p>No applications match your filter</p>
            </div>
        `;
        document.getElementById('pagination-container').style.display = 'none';
        return;
    }
    
    // Group duplicates together
    const grouped = [];
    const processed = new Set();
    
    filteredApps.forEach(app => {
        if (processed.has(app.id)) return;
        
        // Find all applications with same email or phone
        const group = filteredApps.filter(a => 
            a.email === app.email || a.phone === app.phone
        );
        
        if (group.length > 1) {
            // This is a duplicate group
            grouped.push({
                isDuplicateGroup: true,
                applications: group,
                email: app.email,
                phone: app.phone,
                count: group.length,
                // Get other properties from the first application
                age: app.age,
                city: app.city,
                jobType: app.jobType,
                country: app.country,
                ip: app.ip,
                resume: app.resume,
                resumeData: app.resumeData,
                fileSize: app.fileSize,
                timestamp: app.timestamp,
                source: app.source,
                campaign: app.campaign,
                status: app.status
            });
            group.forEach(a => processed.add(a.id));
        } else {
            // Single application
            grouped.push(app);
            processed.add(app.id);
        }
    });
    
    // Pagination
    const totalFiltered = grouped.length;
    const totalPages = perPage === 'all' ? 1 : Math.ceil(totalFiltered / perPage);
    currentPage = Math.min(currentPage, Math.max(1, totalPages));
    
    let paginatedGroups = grouped;
    if (perPage !== 'all') {
        const startIndex = (currentPage - 1) * perPage;
        const endIndex = startIndex + perPage;
        paginatedGroups = grouped.slice(startIndex, endIndex);
    }
    
    // Update pagination info
    updatePaginationUI(totalFiltered, paginatedGroups.length, totalPages);
    
    // Table view
    container.innerHTML = `
        <div class="table-wrapper">
            <table class="applications-table">
                <thead>
                    <tr>
                        <th>Phone</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Age</th>
                        <th>City</th>
                        <th>Job Type</th>
                        <th>Country</th>
                        <th>IP</th>
                        <th>CV</th>
                        <th>Created</th>
                        <th>Source</th>
                        <th>Campaign</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${paginatedGroups.map(item => {
                        if (item.isDuplicateGroup) {
                            // Duplicate group - show collapsed view
                            return `
                                <tr class="duplicate-group-header" onclick="handleDuplicateGroupClick(event, '${item.applications[0].id}', ${item.count}, '${item.email || 'N/A'}', '${item.phone || 'N/A'}')">
                                    <td>${item.phone || 'N/A'}</td>
                                    <td>
                                        <strong>🔴 DUPLICATE GROUP (${item.count} applications)</strong>
                                        <br><span style="font-size: 0.8rem; color: #6b7280;">Email: ${item.email || 'N/A'}</span>
                                    </td>
                                    <td>${item.email || 'N/A'}</td>
                                    <td>${item.age || 'N/A'}</td>
                                    <td>${item.city || 'N/A'}</td>
                                    <td>
                                        <span style="
                                            padding: 0.25rem 0.5rem;
                                            border-radius: 4px;
                                            font-size: 0.8rem;
                                            background: ${item.jobType === 'full-time' ? '#dbeafe' : '#fef3c7'};
                                            color: ${item.jobType === 'full-time' ? '#1e40af' : '#d97706'};
                                        ">${item.jobType === 'full-time' ? 'Full Time' : 'Part Time'}</span>
                                    </td>
                                    <td>${getCountryFlag(item.country)} ${item.country || 'N/A'}</td>
                                    <td>${item.ip || 'N/A'}</td>
                                    <td>
                                        ${item.resumeData ? 
                                            `<button onclick="downloadCV(${item.applications[0]?.id || 'unknown'})" style="
                                                background: #10b981;
                                                color: white;
                                                border: none;
                                                padding: 0.25rem 0.5rem;
                                                border-radius: 4px;
                                                cursor: pointer;
                                                font-size: 0.8rem;
                                            ">📥 ${item.resume}${item.fileSize ? ` (${(item.fileSize / 1024).toFixed(0)}KB)` : ''}</button>` 
                                            : (item.resume && item.resume !== 'No file' ? 
                                                `<span style="
                                                    padding: 0.25rem 0.5rem;
                                                    border-radius: 4px;
                                                    font-size: 0.8rem;
                                                    background: #fef3c7;
                                                    color: #d97706;
                                                ">📄 ${item.resume}</span>` 
                                                : `<span style="
                                                    padding: 0.25rem 0.5rem;
                                                    border-radius: 4px;
                                                    font-size: 0.8rem;
                                                    background: #f3f4f6;
                                                    color: #6b7280;
                                                ">No file</span>`)
                                        }
                                    </td>
                                    <td>${item.timestamp}</td>
                                    <td>${item.source || 'Direct'}</td>
                                    <td>${item.campaign || 'N/A'}</td>
                                    <td>
                                        <select class="status-select" onchange="updateDuplicateGroupStatus('${item.applications[0].id}', this.value, '${item.email}', '${item.phone}')" style="
                                            padding: 0.25rem 0.5rem;
                                            border-radius: 4px;
                                            font-size: 0.8rem;
                                            border: 1px solid #d1d5db;
                                            background: white;
                                            cursor: pointer;
                                        ">
                                            <option value="new" ${item.status === 'new' ? 'selected' : ''}>New</option>
                                            <option value="reviewed" ${item.status === 'reviewed' ? 'selected' : ''}>Reviewed</option>
                                            <option value="contacted" ${item.status === 'contacted' ? 'selected' : ''}>Contacted</option>
                                        </select>
                                    </td>
                                    <td>
                                        <button onclick="showDuplicateModal('${item.applications[0]?.id || 'unknown'}', ${item.count}, '${item.email || 'N/A'}', '${item.phone || 'N/A'}')" style="
                                            background: #6366f1;
                                            color: white;
                                            border: none;
                                            padding: 0.25rem 0.5rem;
                                            border-radius: 4px;
                                            cursor: pointer;
                                            font-size: 0.8rem;
                                            margin-right: 0.25rem;
                                        ">👁️ View All</button>
                                        <button onclick="deleteDuplicateGroup('${item.applications[0]?.id || 'unknown'}', '${item.email || 'N/A'}', '${item.phone || 'N/A'}')" class="btn-icon-sm delete" style="
                                            background: #ef4444;
                                            color: white;
                                            border: none;
                                            padding: 0.25rem 0.5rem;
                                            border-radius: 4px;
                                            cursor: pointer;
                                            font-size: 0.8rem;
                                        ">🗑️ Delete All</button>
                                    </td>
                                </tr>
                                <tbody id="group-${item.applications[0].id}" class="duplicate-group" style="display: none;">
                                    ${item.applications.map((app, index) => `
                                        <tr class="app-row duplicate ${app.status}">
                                            <td>${highlightSearchTerm(app.phone || 'N/A', searchTerm)}</td>
                                            <td>
                                                <strong>${highlightSearchTerm(app.name, searchTerm)}</strong>
                                                <br><span class="duplicate-index">#${index + 1} of ${item.count}</span>
                                            </td>
                                            <td>${highlightSearchTerm(app.email, searchTerm)}</td>
                                            <td>${app.age}</td>
                                            <td>📍 ${highlightSearchTerm(app.city || 'N/A', searchTerm)}</td>
                                            <td><span class="job-type-badge ${app.jobType === 'full-time' ? 'fulltime' : 'parttime'}">${app.jobType === 'full-time' ? 'Full Time' : 'Part Time'}</span></td>
                                            <td>${getCountryFlag(app.country)} ${app.country || 'N/A'}</td>
                                            <td>${app.ip || 'N/A'}</td>
                                            <td>
                                                ${app.resumeData ? 
                                                    `<button class="cv-download-btn" onclick="downloadCV(${app.id})" title="Click to download CV">📥 ${app.resume}${app.fileSize ? ` (${(app.fileSize / 1024).toFixed(0)}KB)` : ''}</button>` 
                                                    : (app.resume && app.resume !== 'No file' ? 
                                                        `<span class="cv-badge unavailable" title="File not available">📄 ${app.resume}</span>` 
                                                        : `<span class="cv-badge">No file</span>`)
                                                }
                                            </td>
                                            <td>${app.timestamp}</td>
                                            <td>${app.source || 'Direct'}</td>
                                            <td>${app.campaign || 'N/A'}</td>
                                            <td>
                                                <select class="status-select" onchange="updateStatus(${app.id}, this.value)">
                                                    <option value="new" ${app.status === 'new' ? 'selected' : ''}>New</option>
                                                    <option value="reviewed" ${app.status === 'reviewed' ? 'selected' : ''}>Reviewed</option>
                                                    <option value="contacted" ${app.status === 'contacted' ? 'selected' : ''}>Contacted</option>
                                                </select>
                                            </td>
                                            <td class="actions-cell">
                                                <button class="btn-icon-sm view" onclick="viewApplication(${app.id})" title="View">👁️</button>
                                                <button class="btn-icon-sm delete" onclick="deleteApplication(${app.id})" title="Delete">🗑️</button>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            `;
                        } else {
                            // Single application
                            const app = item;
                            return `
                                <tr class="app-row ${app.status}">
                                    <td>${highlightSearchTerm(app.phone || 'N/A', searchTerm)}</td>
                                    <td><strong>${highlightSearchTerm(app.name, searchTerm)}</strong></td>
                                    <td>${highlightSearchTerm(app.email, searchTerm)}</td>
                                    <td>${app.age}</td>
                                    <td>📍 ${highlightSearchTerm(app.city || 'N/A', searchTerm)}</td>
                                    <td><span class="job-type-badge ${app.jobType === 'full-time' ? 'fulltime' : 'parttime'}">${app.jobType === 'full-time' ? 'Full Time' : 'Part Time'}</span></td>
                                    <td>${getCountryFlag(app.country)} ${app.country || 'N/A'}</td>
                                    <td>${app.ip || 'N/A'}</td>
                                    <td>
                                        ${app.resumeData ? 
                                            `<button class="cv-download-btn" onclick="downloadCV(${app.id})" title="Click to download CV">📥 ${app.resume}${app.fileSize ? ` (${(app.fileSize / 1024).toFixed(0)}KB)` : ''}</button>` 
                                            : (app.resume && app.resume !== 'No file' ? 
                                                `<span class="cv-badge unavailable" title="File not available">📄 ${app.resume}</span>` 
                                                : `<span class="cv-badge">No file</span>`)
                                        }
                                    </td>
                                    <td>${app.timestamp}</td>
                                    <td>${app.source || 'Direct'}</td>
                                    <td>${app.campaign || 'N/A'}</td>
                                    <td>
                                        <select class="status-select" onchange="updateStatus(${app.id}, this.value)">
                                            <option value="new" ${app.status === 'new' ? 'selected' : ''}>New</option>
                                            <option value="reviewed" ${app.status === 'reviewed' ? 'selected' : ''}>Reviewed</option>
                                            <option value="contacted" ${app.status === 'contacted' ? 'selected' : ''}>Contacted</option>
                                        </select>
                                    </td>
                                    <td class="actions-cell">
                                        <button class="btn-icon-sm view" onclick="viewApplication(${app.id})" title="View">👁️</button>
                                        <button class="btn-icon-sm delete" onclick="deleteApplication(${app.id})" title="Delete">🗑️</button>
                                    </td>
                                </tr>
                            `;
                        }
                    }).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function updateApplicationsBadge() {
    const newCount = applications.filter(app => app.status === 'new').length;
    const badge = document.getElementById('applications-badge');
    if (badge) {
        badge.textContent = newCount;
        badge.style.display = newCount > 0 ? 'block' : 'none';
    }
}

function viewApplication(id) {
    const app = applications.find(a => a.id === id);
    if (!app) return;
    
    // Create a beautiful modal to display application details
    const modal = document.createElement('div');
    modal.className = 'modal show';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 700px;">
            <div class="modal-header">
                <h3>📋 Application Details</h3>
                <button class="modal-close" onclick="this.closest('.modal').remove()">&times;</button>
            </div>
            <div class="modal-body" style="max-height: 70vh; overflow-y: auto;">
                ${app.isDuplicate ? `
                    <div style="background: #fee2e2; border-left: 4px solid #ef4444; padding: 1rem; margin-bottom: 1.5rem; border-radius: 8px;">
                        <h4 style="color: #dc2626; margin: 0 0 0.5rem 0;">⚠️ DUPLICATE APPLICATION</h4>
                        <p style="margin: 0; color: #991b1b;">This user has submitted <strong>${app.duplicateCount}</strong> applications</p>
                        <p style="margin: 0.3rem 0 0 0; font-size: 0.9rem; color: #991b1b;">Previous: ${app.previousApplications ? app.previousApplications.join(', ') : 'N/A'}</p>
                    </div>
                ` : ''}
                
                <div class="application-detail-card">
                    <h4 style="color: var(--primary-color); margin-bottom: 1rem; border-bottom: 2px solid var(--primary-color); padding-bottom: 0.5rem;">
                        👤 Personal Information
                    </h4>
                    <div class="detail-grid">
                        <div class="detail-item">
                            <span class="detail-label">Full Name</span>
                            <span class="detail-value">${app.name}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">Age</span>
                            <span class="detail-value">${app.age} years old</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">Email</span>
                            <span class="detail-value">${app.email}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">Phone</span>
                            <span class="detail-value">${app.phone || 'N/A'}</span>
                        </div>
                    </div>
                </div>
                
                <div class="application-detail-card">
                    <h4 style="color: var(--secondary-color); margin-bottom: 1rem; border-bottom: 2px solid var(--secondary-color); padding-bottom: 0.5rem;">
                        💼 Job Application
                    </h4>
                    <div class="detail-grid">
                        <div class="detail-item">
                            <span class="detail-label">Job Type</span>
                            <span class="detail-value" style="text-transform: capitalize;">${app.jobType}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">Status</span>
                            <span class="detail-value">
                                <span class="status-badge ${app.status}">${app.status.toUpperCase()}</span>
                            </span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">Resume/CV</span>
                            <span class="detail-value">
                                ${app.resumeData ? 
                                    `<button class="cv-download-btn" onclick="downloadCV(${app.id})" style="padding: 0.4rem 0.8rem; font-size: 0.85rem;">📥 ${app.resume}</button>` 
                                    : (app.resume && app.resume !== 'No file' ? `📄 ${app.resume}` : 'No file uploaded')
                                }
                            </span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">File Size</span>
                            <span class="detail-value">${app.fileSize ? (app.fileSize / 1024).toFixed(0) + ' KB' : 'N/A'}</span>
                        </div>
                    </div>
                </div>
                
                <div class="application-detail-card">
                    <h4 style="color: #10b981; margin-bottom: 1rem; border-bottom: 2px solid #10b981; padding-bottom: 0.5rem;">
                        🌐 Location & Source
                    </h4>
                    <div class="detail-grid">
                        <div class="detail-item">
                            <span class="detail-label">City</span>
                            <span class="detail-value">📍 ${app.city || 'N/A'}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">Country</span>
                            <span class="detail-value">${getCountryFlag(app.country)} ${app.country || 'N/A'}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">IP Address</span>
                            <span class="detail-value">${app.ip || 'N/A'}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">Source</span>
                            <span class="detail-value">${app.source || 'Direct'}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">Campaign</span>
                            <span class="detail-value">${app.campaign || 'N/A'}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">Submitted On</span>
                            <span class="detail-value">🕐 ${app.timestamp}</span>
                        </div>
                    </div>
                </div>
                
                <div class="application-detail-card">
                    <h4 style="color: #25D366; margin-bottom: 1rem; border-bottom: 2px solid #25D366; padding-bottom: 0.5rem; display: flex; justify-content: space-between; align-items: center;">
                        <span>💬 WhatsApp Chat Preview</span>
                        <button class="btn-secondary" onclick="viewWhatsAppFullscreen(${app.id})" style="font-size: 0.9rem; padding: 0.5rem 1rem;">
                            🔍 View Fullscreen
                        </button>
                    </h4>
                    <div class="whatsapp-preview-in-modal">
                        <div class="whatsapp-chat-header">
                            <div class="whatsapp-title">
                                <h4>${app.phone || 'Customer'}</h4>
                                <span class="whatsapp-status">Online</span>
                            </div>
                        </div>
                        <div class="whatsapp-date-separator">
                            <span>TODAY</span>
                        </div>
                        <div class="whatsapp-chat-body" id="modal-whatsapp-messages-${app.id}"></div>
                    </div>
                    <p style="margin-top: 1rem; font-size: 0.9rem; color: #6b7280; text-align: center;">
                        💡 Click "View Fullscreen" to see the chat in a larger window
                    </p>
                </div>
            </div>
            <div class="modal-footer">
                ${app.resumeData ? 
                    `<button class="btn-primary" onclick="downloadCV(${app.id})">📥 Download CV</button>` 
                    : ''
                }
                <button class="btn-secondary" onclick="this.closest('.modal').remove()">Close</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Populate WhatsApp chat preview
    populateWhatsAppPreview(app);
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Populate WhatsApp chat preview in modal
function populateWhatsAppPreview(app) {
    const messagesContainer = document.getElementById(`modal-whatsapp-messages-${app.id}`);
    if (!messagesContainer) return;
    
    // Load WhatsApp messages from localStorage
    const savedMessages = localStorage.getItem('whatsappMessages');
    let messages = [];
    
    if (savedMessages) {
        messages = JSON.parse(savedMessages);
    } else {
        // Default messages
        messages = [
            { id: 1, sender: 'customer', text: 'Hello! I would like to apply for a {jobType} position', time: '14:23' },
            { id: 2, sender: 'hr', text: 'Hi there! Welcome to JobHub 👋\nI\'m from the HR team, happy to help you', time: '14:23' },
            { id: 3, sender: 'customer', text: 'Here is my information:\nName: {name}\nAge: {age}\nPhone: {phone}\nEmail: {email}', time: '14:24' },
            { id: 4, sender: 'hr', text: 'Received! ✅\nWe have recorded your application\nIs the information above correct?', time: '14:24' },
            { id: 5, sender: 'customer', text: 'Yes, the information is correct ✓', time: '14:25' },
            { id: 6, sender: 'hr', text: 'Great! 😊\nOur HR team will contact you within 24 hours\nPlease click the button below to complete the confirmation', time: '14:25' }
        ];
    }
    
    // Replace variables with actual customer data
    const replaceVariables = (text) => {
        return text
            .replace(/{name}/g, app.name)
            .replace(/{age}/g, app.age)
            .replace(/{phone}/g, app.phone)
            .replace(/{email}/g, app.email)
            .replace(/{city}/g, app.city || 'N/A')
            .replace(/{jobType}/g, app.jobType === 'part-time' ? 'part-time' : 'full-time');
    };
    
    // Render messages
    messagesContainer.innerHTML = messages.map(msg => `
        <div class="whatsapp-message ${msg.sender === 'customer' ? 'received' : 'sent'}">
            <p style="white-space: pre-wrap;">${replaceVariables(msg.text)}</p>
            <span class="whatsapp-time">${msg.time}</span>
        </div>
    `).join('');
}

// View WhatsApp chat in fullscreen
function viewWhatsAppFullscreen(appId) {
    const app = applications.find(a => a.id === appId);
    if (!app) return;
    
    // Create fullscreen WhatsApp modal
    const fullscreenModal = document.createElement('div');
    fullscreenModal.className = 'whatsapp-fullscreen-modal';
    fullscreenModal.innerHTML = `
        <div class="whatsapp-fullscreen-content">
            <div class="whatsapp-fullscreen-header">
                <h3>💬 WhatsApp Chat Conversation - ${app.name}</h3>
                <button class="modal-close" onclick="this.closest('.whatsapp-fullscreen-modal').remove()">&times;</button>
            </div>
            <div class="whatsapp-fullscreen-body">
                    <div class="whatsapp-preview-fullscreen">
                        <div class="whatsapp-chat-header">
                            <div class="whatsapp-title">
                                <h4>${app.phone || 'Customer'}</h4>
                                <span class="whatsapp-status">Online</span>
                            </div>
                        </div>
                        <div class="whatsapp-date-separator">
                            <span>TODAY</span>
                        </div>
                        <div class="whatsapp-chat-body" id="fullscreen-whatsapp-messages-${app.id}"></div>
                    </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(fullscreenModal);
    
    // Populate messages
    populateWhatsAppPreviewFullscreen(app);
    
    // Show modal
    setTimeout(() => fullscreenModal.classList.add('show'), 10);
    
    // Close when clicking outside
    fullscreenModal.addEventListener('click', (e) => {
        if (e.target === fullscreenModal) {
            fullscreenModal.classList.remove('show');
            setTimeout(() => fullscreenModal.remove(), 300);
        }
    });
}

// Populate WhatsApp fullscreen preview
function populateWhatsAppPreviewFullscreen(app) {
    const messagesContainer = document.getElementById(`fullscreen-whatsapp-messages-${app.id}`);
    if (!messagesContainer) return;
    
    // Load WhatsApp messages from localStorage
    const savedMessages = localStorage.getItem('whatsappMessages');
    let messages = [];
    
    if (savedMessages) {
        messages = JSON.parse(savedMessages);
    } else {
        // Default messages
        messages = [
            { id: 1, sender: 'customer', text: 'Hello! I would like to apply for a {jobType} position', time: '14:23' },
            { id: 2, sender: 'hr', text: 'Hi there! Welcome to JobHub 👋\nI\'m from the HR team, happy to help you', time: '14:23' },
            { id: 3, sender: 'customer', text: 'Here is my information:\nName: {name}\nAge: {age}\nPhone: {phone}\nEmail: {email}', time: '14:24' },
            { id: 4, sender: 'hr', text: 'Received! ✅\nWe have recorded your application\nIs the information above correct?', time: '14:24' },
            { id: 5, sender: 'customer', text: 'Yes, the information is correct ✓', time: '14:25' },
            { id: 6, sender: 'hr', text: 'Great! 😊\nOur HR team will contact you within 24 hours\nPlease click the button below to complete the confirmation', time: '14:25' }
        ];
    }
    
    // Replace variables with actual customer data
    const replaceVariables = (text) => {
        return text
            .replace(/{name}/g, app.name)
            .replace(/{age}/g, app.age)
            .replace(/{phone}/g, app.phone)
            .replace(/{email}/g, app.email)
            .replace(/{city}/g, app.city || 'N/A')
            .replace(/{jobType}/g, app.jobType === 'part-time' ? 'part-time' : 'full-time');
    };
    
    // Render messages
    messagesContainer.innerHTML = messages.map(msg => `
        <div class="whatsapp-message ${msg.sender === 'customer' ? 'received' : 'sent'}">
            <p style="white-space: pre-wrap;">${replaceVariables(msg.text)}</p>
            <span class="whatsapp-time">${msg.time}</span>
        </div>
    `).join('');
}

function viewDuplicates(email, phone) {
    const duplicateApps = applications.filter(app => 
        app.email === email || app.phone === phone
    );
    
    if (duplicateApps.length === 0) {
        alert('No duplicate applications found');
        return;
    }
    
    let message = `🔴 Duplicate Applications Found: ${duplicateApps.length}\n\n`;
    message += `Email: ${email}\nPhone: ${phone}\n\n`;
    message += 'All Applications:\n' + '─'.repeat(50) + '\n\n';
    
    duplicateApps.forEach((app, index) => {
        message += `${index + 1}. Submitted: ${app.timestamp}\n`;
        message += `   Job Type: ${app.jobType}\n`;
        message += `   Status: ${app.status.toUpperCase()}\n`;
        message += `   Resume: ${app.resume}\n\n`;
    });
    
    alert(message);
}

function downloadCV(id) {
    const app = applications.find(a => a.id === id);
    if (!app || !app.resumeData) {
        showToast('No CV file available for download', 'error');
        return;
    }
    
    // Create a download link
    const link = document.createElement('a');
    link.href = app.resumeData;
    link.download = app.resume;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showToast(`Downloading ${app.resume}...`);
}

function updateStatus(id, status) {
    const app = applications.find(a => a.id === id);
    if (app) {
        app.status = status;
        localStorage.setItem('applications', JSON.stringify(applications));
        renderApplications(currentFilter, currentSearchTerm);
        updateApplicationsBadge();
        showToast(`Application marked as ${status}!`);
    }
}

function updateDuplicateGroupStatus(firstAppId, newStatus, email, phone) {
    console.log('🔄 updateDuplicateGroupStatus called:', { firstAppId, newStatus, email, phone });
    
    // Find all applications with same email or phone
    const duplicateApps = applications.filter(app => 
        app.email === email || app.phone === phone
    );
    console.log('📊 Found duplicate apps:', duplicateApps.length);
    
    if (duplicateApps.length === 0) {
        console.log('❌ No duplicate apps found');
        return;
    }
    
    // Update status for all duplicate applications
    duplicateApps.forEach(app => {
        app.status = newStatus;
        console.log(`🔄 Updated app ${app.id} to status: ${newStatus}`);
    });
    
    // Save and refresh
    localStorage.setItem('applications', JSON.stringify(applications));
    updateApplicationsBadge();
    
    console.log(`✅ Updated ${duplicateApps.length} duplicate applications to status: ${newStatus}`);
    showToast(`Updated ${duplicateApps.length} duplicate applications to ${newStatus}!`);
    
    // Don't re-render immediately to prevent dropdown reset
    // The change will be visible on next manual refresh or when the 5-second auto-refresh runs
}

function handleDuplicateGroupClick(event, firstAppId, count, email, phone) {
    // Prevent event bubbling if clicking on interactive elements
    const target = event.target;
    
    // If clicking on select, button, or their children, don't open modal
    if (target.tagName === 'SELECT' || 
        target.tagName === 'BUTTON' || 
        target.closest('select') || 
        target.closest('button')) {
        return;
    }
    
    // Otherwise, open the duplicate modal
    showDuplicateModal(firstAppId, count, email, phone);
}

function deleteDuplicateGroup(firstAppId, email, phone) {
    // Find all applications with same email or phone
    const duplicateApps = applications.filter(app => 
        app.email === email || app.phone === phone
    );
    
    if (duplicateApps.length === 0) {
        console.log('❌ No duplicate apps found to delete');
        return;
    }
    
    // Show confirmation modal
    const confirmMessage = `Are you sure you want to delete ALL ${duplicateApps.length} duplicate applications?\n\nThis action cannot be undone.`;
    
    if (confirm(confirmMessage)) {
        // Get IDs of all duplicate applications
        const duplicateIds = duplicateApps.map(app => app.id);
        
        // Remove all duplicate applications
        applications = applications.filter(app => !duplicateIds.includes(app.id));
        
        // Save and refresh
        localStorage.setItem('applications', JSON.stringify(applications));
        renderApplications(currentFilter, currentSearchTerm);
        updateApplicationsBadge();
        
        console.log(`✅ Deleted ${duplicateIds.length} duplicate applications`);
        showToast(`Deleted ${duplicateIds.length} duplicate applications!`);
    }
}

function deleteApplication(id) {
    if (confirm('Are you sure you want to delete this application?')) {
        applications = applications.filter(a => a.id !== id);
        localStorage.setItem('applications', JSON.stringify(applications));
        renderApplications(currentFilter, currentSearchTerm);
        updateApplicationsBadge();
        showToast('Application deleted!', 'error');
    }
}

function clearAllApplications() {
    if (confirm('Are you sure you want to delete ALL applications? This cannot be undone!')) {
        applications = [];
        localStorage.setItem('applications', JSON.stringify(applications));
        renderApplications(currentFilter, currentSearchTerm);
        updateApplicationsBadge();
        showToast('All applications cleared!', 'error');
    }
}

// Remove old applications without file data
function removeOldApplications() {
    const oldCount = applications.length;
    applications = applications.filter(app => app.resumeData || app.resume === 'No file');
    const removedCount = oldCount - applications.length;
    
    if (removedCount > 0) {
        localStorage.setItem('applications', JSON.stringify(applications));
        renderApplications(currentFilter, currentSearchTerm);
        updateApplicationsBadge();
        showToast(`Removed ${removedCount} old application(s) without file data`);
    } else {
        showToast('No old applications to remove');
    }
}

// Search functionality
let currentSearchTerm = localStorage.getItem('adminSearchTerm') || '';
let currentFilter = localStorage.getItem('adminFilter') || 'all';

function initializeSearch() {
    const searchInput = document.getElementById('application-search');
    const clearBtn = document.querySelector('.search-clear-btn');
    
    if (searchInput) {
        // Set initial value from localStorage
        searchInput.value = currentSearchTerm;
        updateSearchUI();
        
        searchInput.addEventListener('input', function() {
            currentSearchTerm = this.value;
            // Save to localStorage
            localStorage.setItem('adminSearchTerm', currentSearchTerm);
            updateSearchUI();
            renderApplications(currentFilter, currentSearchTerm);
        });
        
        searchInput.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                clearSearch();
            }
        });
    }
    
    if (clearBtn) {
        clearBtn.addEventListener('click', clearSearch);
    }
}

function updateSearchUI() {
    const searchInput = document.getElementById('application-search');
    const clearBtn = document.querySelector('.search-clear-btn');
    
    if (searchInput && clearBtn) {
        if (currentSearchTerm.trim() !== '') {
            clearBtn.style.display = 'block';
            searchInput.style.borderColor = 'var(--primary-color)';
        } else {
            clearBtn.style.display = 'none';
            searchInput.style.borderColor = '#e5e7eb';
        }
    }
}

function clearSearch() {
    const searchInput = document.getElementById('application-search');
    if (searchInput) {
        searchInput.value = '';
        currentSearchTerm = '';
        // Clear from localStorage
        localStorage.removeItem('adminSearchTerm');
        updateSearchUI();
        renderApplications(currentFilter, currentSearchTerm);
    }
}

// Highlight search terms in text
function highlightSearchTerm(text, searchTerm) {
    if (!searchTerm || !text) return text;
    
    const regex = new RegExp(`(${searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.replace(regex, '<mark style="background: #fef3c7; color: #d97706; padding: 0.1rem 0.2rem; border-radius: 3px; font-weight: 600;">$1</mark>');
}

// Add test application with CV
function addTestApplication() {
    // Create a simple test PDF data (base64)
    const testPDFData = 'data:application/pdf;base64,JVBERi0xLjQKJeLjz9MKMyAwIG9iago8PC9UeXBlIC9QYWdlCi9QYXJlbnQgMSAwIFIKL01lZGlhQm94IFswIDAgNjEyIDc5Ml0KL0NvbnRlbnRzIDQgMCBSCi9SZXNvdXJjZXMgPDwKL1Byb2NGc2V0IFsvUERGIC9UZXh0XQovRm9udCA8PAovRjEgNSAwIFIKPj4KPj4KPj4KZW5kb2JqCjQgMCBvYmoKPDwvTGVuZ3RoIDQ0Pj4Kc3RyZWFtCkJUCi9GMSAxMiBUZgoxMDAgNzAwIFRkCihUZXN0IFJFU1VNRSkgVGoKRVQKZW5kc3RyZWFtCmVuZG9iago=';
    
    const testApplication = {
        id: Date.now(),
        name: 'John Doe (Test)',
        email: 'john.doe@example.com',
        phone: '+1 (555) 123-4567',
        age: 28,
        country: 'USA',
        ip: '192.168.1.1',
        jobType: 'part-time',
        resume: 'john_doe_resume.pdf',
        resumeData: testPDFData,
        resumeType: 'application/pdf',
        source: 'Direct',
        campaign: 'Test Campaign',
        status: 'new',
        timestamp: new Date().toLocaleString()
    };
    
    applications.unshift(testApplication);
    localStorage.setItem('applications', JSON.stringify(applications));
    renderApplications(currentFilter, currentSearchTerm);
    updateApplicationsBadge();
    showToast('Test application with CV added!');
}

// Get country flag with flag-icons library
function getCountryFlag(countryName) {
    if (!countryName || countryName === 'N/A' || countryName === 'Unable to detect') {
        return '<span class="fi fi-xx" style="width: 20px; height: 15px; display: inline-block; margin-right: 8px;" title="Unknown"></span>';
    }
    
    // Map country names to ISO 3166-1 alpha-2 codes
    const countryCodeMap = {
        'United States': 'us',
        'USA': 'us',
        'United Kingdom': 'gb',
        'UK': 'gb',
        'Canada': 'ca',
        'Australia': 'au',
        'Germany': 'de',
        'France': 'fr',
        'Spain': 'es',
        'Italy': 'it',
        'Japan': 'jp',
        'China': 'cn',
        'India': 'in',
        'Brazil': 'br',
        'Mexico': 'mx',
        'Russia': 'ru',
        'South Korea': 'kr',
        'Netherlands': 'nl',
        'Sweden': 'se',
        'Norway': 'no',
        'Denmark': 'dk',
        'Finland': 'fi',
        'Poland': 'pl',
        'Turkey': 'tr',
        'Saudi Arabia': 'sa',
        'UAE': 'ae',
        'Singapore': 'sg',
        'Malaysia': 'my',
        'Thailand': 'th',
        'Vietnam': 'vn',
        'Philippines': 'ph',
        'Indonesia': 'id',
        'Pakistan': 'pk',
        'Bangladesh': 'bd',
        'Nigeria': 'ng',
        'South Africa': 'za',
        'Egypt': 'eg',
        'Argentina': 'ar',
        'Chile': 'cl',
        'Colombia': 'co',
        'Peru': 'pe',
        'Portugal': 'pt',
        'Greece': 'gr',
        'Switzerland': 'ch',
        'Austria': 'at',
        'Belgium': 'be',
        'Ireland': 'ie',
        'New Zealand': 'nz',
        'Israel': 'il',
        'Ukraine': 'ua',
        'Czech Republic': 'cz',
        'Romania': 'ro',
        'Hungary': 'hu',
        'Latvia': 'lv',
        'Lithuania': 'lt',
        'Estonia': 'ee',
        'Slovakia': 'sk',
        'Slovenia': 'si',
        'Croatia': 'hr',
        'Serbia': 'rs',
        'Bulgaria': 'bg',
        'Iceland': 'is',
        'Luxembourg': 'lu',
        'Malta': 'mt',
        'Cyprus': 'cy',
        'Cambodia': 'kh',
        'Laos': 'la',
        'Myanmar': 'mm',
        'Brunei': 'bn',
        'Hong Kong': 'hk',
        'Taiwan': 'tw',
        'Macau': 'mo',
        'Mongolia': 'mn',
        'Kazakhstan': 'kz',
        'Uzbekistan': 'uz',
        'Turkmenistan': 'tm',
        'Kyrgyzstan': 'kg',
        'Tajikistan': 'tj',
        'Afghanistan': 'af',
        'Iran': 'ir',
        'Iraq': 'iq',
        'Syria': 'sy',
        'Lebanon': 'lb',
        'Jordan': 'jo',
        'Kuwait': 'kw',
        'Bahrain': 'bh',
        'Qatar': 'qa',
        'Oman': 'om',
        'Yemen': 'ye',
        'Morocco': 'ma',
        'Algeria': 'dz',
        'Tunisia': 'tn',
        'Libya': 'ly',
        'Sudan': 'sd',
        'Ethiopia': 'et',
        'Kenya': 'ke',
        'Uganda': 'ug',
        'Tanzania': 'tz',
        'Ghana': 'gh',
        'Ivory Coast': 'ci',
        'Senegal': 'sn',
        'Cameroon': 'cm',
        'Zimbabwe': 'zw',
        'Zambia': 'zm',
        'Mozambique': 'mz',
        'Angola': 'ao',
        'Venezuela': 've',
        'Ecuador': 'ec',
        'Bolivia': 'bo',
        'Paraguay': 'py',
        'Uruguay': 'uy',
        'Costa Rica': 'cr',
        'Panama': 'pa',
        'Guatemala': 'gt',
        'Honduras': 'hn',
        'Nicaragua': 'ni',
        'El Salvador': 'sv',
        'Dominican Republic': 'do',
        'Cuba': 'cu',
        'Jamaica': 'jm',
        'Trinidad and Tobago': 'tt',
        'Sri Lanka': 'lk',
        'Nepal': 'np',
        'Maldives': 'mv',
        'Bhutan': 'bt',
        'North Korea': 'kp',
        'Albania': 'al',
        'Bosnia and Herzegovina': 'ba',
        'North Macedonia': 'mk',
        'Montenegro': 'me',
        'Kosovo': 'xk',
        'Moldova': 'md',
        'Belarus': 'by',
        'Armenia': 'am',
        'Georgia': 'ge',
        'Azerbaijan': 'az'
    };
    
    // Direct match
    let countryCode = countryCodeMap[countryName];
    
    // If no direct match, try case-insensitive match
    if (!countryCode) {
        const lowerCountryName = countryName.toLowerCase();
        for (const [key, value] of Object.entries(countryCodeMap)) {
            if (key.toLowerCase() === lowerCountryName) {
                countryCode = value;
                break;
            }
        }
    }
    
    if (countryCode) {
        return `<span class="fi fi-${countryCode}" style="width: 20px; height: 15px; display: inline-block; margin-right: 8px; vertical-align: middle;" title="${countryName}"></span>`;
    }
    
    // If country not in map, show country name with globe icon and log it
    console.log(`⚠️ Country flag not found for: "${countryName}"`);
    return '<span style="margin-right: 8px;">🌐</span>';
}

// Show duplicate applications modal
function showDuplicateModal(groupId, count, email, phone) {
    console.log('🔄 Show duplicate modal:', groupId, 'count:', count);
    
    // Find duplicate applications from global applications array
    const duplicateApplications = applications.filter(app => 
        app.email === email || app.phone === phone
    );
    
    console.log('📊 Found duplicate applications:', duplicateApplications.length);
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'modal show';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
    `;
    
    modal.innerHTML = `
        <div style="
            background: white;
            border-radius: 16px;
            padding: 2rem;
            max-width: 90vw;
            max-height: 90vh;
            width: 1000px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
            overflow-y: auto;
            animation: modalSlideIn 0.3s ease-out;
        ">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; border-bottom: 2px solid #fee2e2; padding-bottom: 1rem;">
                <div>
                    <h2 style="color: #dc2626; margin: 0; font-size: 1.5rem;">🔴 Duplicate Applications</h2>
                    <p style="color: #6b7280; margin: 0.5rem 0 0 0;">Found ${count} duplicate applications</p>
                </div>
                <button onclick="this.closest('.modal').remove()" style="
                    background: #f3f4f6;
                    border: none;
                    border-radius: 8px;
                    width: 40px;
                    height: 40px;
                    cursor: pointer;
                    font-size: 1.2rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                ">✕</button>
            </div>
            
            <div style="margin-bottom: 1.5rem; padding: 1rem; background: #fef2f2; border-radius: 8px; border-left: 4px solid #ef4444;">
                <h3 style="color: #dc2626; margin: 0 0 0.5rem 0;">📧 Contact Information</h3>
                <p style="margin: 0; color: #374151;"><strong>Email:</strong> ${email}</p>
                <p style="margin: 0.3rem 0 0 0; color: #374151;"><strong>Phone:</strong> ${phone}</p>
            </div>
            
            <div style="overflow-x: auto;">
                <table style="width: 100%; border-collapse: collapse; font-size: 0.85rem;">
                    <thead>
                        <tr style="background: #f9fafb;">
                            <th style="padding: 0.5rem; text-align: left; border-bottom: 1px solid #e5e7eb; font-size: 0.8rem;">#</th>
                            <th style="padding: 0.5rem; text-align: left; border-bottom: 1px solid #e5e7eb; font-size: 0.8rem;">Phone</th>
                            <th style="padding: 0.5rem; text-align: left; border-bottom: 1px solid #e5e7eb; font-size: 0.8rem;">Name</th>
                            <th style="padding: 0.5rem; text-align: left; border-bottom: 1px solid #e5e7eb; font-size: 0.8rem;">Email</th>
                            <th style="padding: 0.5rem; text-align: left; border-bottom: 1px solid #e5e7eb; font-size: 0.8rem;">Age</th>
                            <th style="padding: 0.5rem; text-align: left; border-bottom: 1px solid #e5e7eb; font-size: 0.8rem;">City</th>
                            <th style="padding: 0.5rem; text-align: left; border-bottom: 1px solid #e5e7eb; font-size: 0.8rem;">Job Type</th>
                            <th style="padding: 0.5rem; text-align: left; border-bottom: 1px solid #e5e7eb; font-size: 0.8rem;">Country</th>
                            <th style="padding: 0.5rem; text-align: left; border-bottom: 1px solid #e5e7eb; font-size: 0.8rem;">IP</th>
                            <th style="padding: 0.5rem; text-align: left; border-bottom: 1px solid #e5e7eb; font-size: 0.8rem;">CV</th>
                            <th style="padding: 0.5rem; text-align: left; border-bottom: 1px solid #e5e7eb; font-size: 0.8rem;">Created</th>
                            <th style="padding: 0.5rem; text-align: left; border-bottom: 1px solid #e5e7eb; font-size: 0.8rem;">Source</th>
                            <th style="padding: 0.5rem; text-align: left; border-bottom: 1px solid #e5e7eb; font-size: 0.8rem;">Campaign</th>
                            <th style="padding: 0.5rem; text-align: left; border-bottom: 1px solid #e5e7eb; font-size: 0.8rem;">Status</th>
                            <th style="padding: 0.5rem; text-align: left; border-bottom: 1px solid #e5e7eb; font-size: 0.8rem;">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${duplicateApplications.map((app, index) => `
                            <tr style="border-bottom: 1px solid #f3f4f6;">
                                <td style="padding: 0.5rem; color: #6b7280; font-size: 0.8rem;">${index + 1}</td>
                                <td style="padding: 0.5rem; font-size: 0.8rem;">${app.phone || 'N/A'}</td>
                                <td style="padding: 0.5rem; font-size: 0.8rem;"><strong>${app.name}</strong></td>
                                <td style="padding: 0.5rem; font-size: 0.8rem;">${app.email}</td>
                                <td style="padding: 0.5rem; font-size: 0.8rem;">${app.age}</td>
                                <td style="padding: 0.5rem; font-size: 0.8rem;">${app.city || 'N/A'}</td>
                                <td style="padding: 0.5rem; font-size: 0.8rem;">
                                    <span style="
                                        padding: 0.2rem 0.4rem;
                                        border-radius: 3px;
                                        font-size: 0.7rem;
                                        background: ${app.jobType === 'full-time' ? '#dbeafe' : '#fef3c7'};
                                        color: ${app.jobType === 'full-time' ? '#1e40af' : '#d97706'};
                                    ">${app.jobType === 'full-time' ? 'Full Time' : 'Part Time'}</span>
                                </td>
                                <td style="padding: 0.5rem; font-size: 0.8rem;">${getCountryFlag(app.country)} ${app.country || 'N/A'}</td>
                                <td style="padding: 0.5rem; font-size: 0.8rem;">${app.ip || 'N/A'}</td>
                                <td style="padding: 0.5rem; font-size: 0.8rem;">
                                    ${app.resumeData ? 
                                        `<button onclick="downloadCV(${app.id})" style="
                                            background: #10b981;
                                            color: white;
                                            border: none;
                                            padding: 0.2rem 0.4rem;
                                            border-radius: 3px;
                                            cursor: pointer;
                                            font-size: 0.7rem;
                                        ">📥 ${app.resume}${app.fileSize ? ` (${(app.fileSize / 1024).toFixed(0)}KB)` : ''}</button>` 
                                        : (app.resume && app.resume !== 'No file' ? 
                                            `<span style="
                                                padding: 0.2rem 0.4rem;
                                                border-radius: 3px;
                                                font-size: 0.7rem;
                                                background: #fef3c7;
                                                color: #d97706;
                                            ">📄 ${app.resume}</span>` 
                                            : `<span style="
                                                padding: 0.2rem 0.4rem;
                                                border-radius: 3px;
                                                font-size: 0.7rem;
                                                background: #f3f4f6;
                                                color: #6b7280;
                                            ">No file</span>`)
                                    }
                                </td>
                                <td style="padding: 0.5rem; color: #6b7280; font-size: 0.8rem;">${app.timestamp}</td>
                                <td style="padding: 0.5rem; font-size: 0.8rem;">${app.source || 'Direct'}</td>
                                <td style="padding: 0.5rem; font-size: 0.8rem;">${app.campaign || 'N/A'}</td>
                                <td style="padding: 0.5rem; font-size: 0.8rem;">
                                    <span style="
                                        padding: 0.2rem 0.4rem;
                                        border-radius: 3px;
                                        font-size: 0.7rem;
                                        background: ${app.status === 'new' ? '#dbeafe' : app.status === 'reviewed' ? '#fef3c7' : '#d1fae5'};
                                        color: ${app.status === 'new' ? '#1e40af' : app.status === 'reviewed' ? '#d97706' : '#065f46'};
                                    ">${(app.status || 'new').charAt(0).toUpperCase() + (app.status || 'new').slice(1)}</span>
                                </td>
                                <td style="padding: 0.5rem; font-size: 0.8rem;">
                                    <button onclick="viewApplication(${app.id})" style="
                                        background: #6366f1;
                                        color: white;
                                        border: none;
                                        padding: 0.2rem 0.4rem;
                                        border-radius: 3px;
                                        cursor: pointer;
                                        font-size: 0.7rem;
                                        margin-right: 0.2rem;
                                    ">👁️</button>
                                    <button onclick="deleteApplication(${app.id})" style="
                                        background: #ef4444;
                                        color: white;
                                        border: none;
                                        padding: 0.2rem 0.4rem;
                                        border-radius: 3px;
                                        cursor: pointer;
                                        font-size: 0.7rem;
                                    ">🗑️</button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            
            <div style="margin-top: 2rem; padding-top: 1rem; border-top: 1px solid #e5e7eb; text-align: center;">
                <button onclick="this.closest('.modal').remove()" style="
                    background: #6b7280;
                    color: white;
                    border: none;
                    padding: 0.75rem 2rem;
                    border-radius: 8px;
                    cursor: pointer;
                    font-size: 1rem;
                ">Close</button>
            </div>
        </div>
        
        <style>
            @keyframes modalSlideIn {
                from {
                    opacity: 0;
                    transform: scale(0.9) translateY(-20px);
                }
                to {
                    opacity: 1;
                    transform: scale(1) translateY(0);
                }
            }
        </style>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Restore expanded groups after re-render
function restoreExpandedGroups() {
    expandedGroups.forEach(groupId => {
        const group = document.getElementById(groupId);
        const headerRow = document.querySelector(`tr[onclick*="${groupId}"]`);
        const arrow = headerRow ? headerRow.querySelector('span[style*="float"]') : null;
        
        if (group) {
            group.style.display = 'table-row-group';
            if (arrow) arrow.textContent = '▲ Click to collapse';
        }
    });
}

// Pagination functions
function updatePaginationUI(totalFiltered, showing, totalPages) {
    const paginationContainer = document.getElementById('pagination-container');
    const showingRange = document.getElementById('showing-range');
    const totalFilteredElement = document.getElementById('total-filtered');
    const pageNumbers = document.getElementById('page-numbers');
    
    if (perPage === 'all' || totalFiltered <= perPage) {
        paginationContainer.style.display = 'none';
        return;
    }
    
    paginationContainer.style.display = 'flex';
    
    const start = (currentPage - 1) * perPage + 1;
    const end = Math.min(currentPage * perPage, totalFiltered);
    
    showingRange.textContent = `${start}-${end}`;
    totalFilteredElement.textContent = totalFiltered;
    
    // Generate page numbers
    let pagesHTML = '';
    const maxButtons = 5;
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, startPage + maxButtons - 1);
    
    if (endPage - startPage < maxButtons - 1) {
        startPage = Math.max(1, endPage - maxButtons + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
        pagesHTML += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
    }
    
    pageNumbers.innerHTML = pagesHTML;
    
    // Enable/disable buttons
    document.getElementById('first-page').disabled = currentPage === 1;
    document.getElementById('prev-page').disabled = currentPage === 1;
    document.getElementById('next-page').disabled = currentPage === totalPages;
    document.getElementById('last-page').disabled = currentPage === totalPages;
}

function goToPage(page) {
    currentPage = page;
    renderApplications(currentFilter, currentSearchTerm);
}

function previousPage() {
    if (currentPage > 1) {
        currentPage--;
        renderApplications(currentFilter, currentSearchTerm);
    }
}

function nextPage() {
    currentPage++;
    renderApplications(currentFilter, currentSearchTerm);
}

function goToLastPage() {
    let filteredApps = applications;
    if (currentFilter !== 'all') {
        filteredApps = applications.filter(app => app.status === currentFilter);
    }
    
    // Apply search filter
    if (currentSearchTerm && currentSearchTerm.trim() !== '') {
        const searchLower = currentSearchTerm.toLowerCase().trim();
        filteredApps = filteredApps.filter(app => {
            return (
                (app.name && app.name.toLowerCase().includes(searchLower)) ||
                (app.email && app.email.toLowerCase().includes(searchLower)) ||
                (app.phone && app.phone.toLowerCase().includes(searchLower)) ||
                (app.city && app.city.toLowerCase().includes(searchLower)) ||
                (app.country && app.country.toLowerCase().includes(searchLower)) ||
                (app.jobType && app.jobType.toLowerCase().includes(searchLower)) ||
                (app.resume && app.resume.toLowerCase().includes(searchLower))
            );
        });
    }
    
    const totalPages = Math.ceil(filteredApps.length / perPage);
    currentPage = totalPages;
    renderApplications(currentFilter, currentSearchTerm);
}

// Filter applications
document.addEventListener('DOMContentLoaded', () => {
    const filterSelect = document.getElementById('application-filter');
    if (filterSelect) {
        // Load saved filter
        const savedFilter = localStorage.getItem('adminFilter') || 'all';
        currentFilter = savedFilter;
        filterSelect.value = savedFilter;
        
        console.log('🔄 初始化filter:', currentFilter, 'dropdown:', filterSelect.value);
        
        filterSelect.addEventListener('change', (e) => {
            currentPage = 1; // Reset to first page
            currentFilter = e.target.value;
            // Save to localStorage
            localStorage.setItem('adminFilter', currentFilter);
            console.log('💾 保存filter:', currentFilter);
            renderApplications(currentFilter, currentSearchTerm);
        });
    }
    
    const perPageSelect = document.getElementById('per-page-select');
    if (perPageSelect) {
        // Load saved perPage
        const savedPerPage = localStorage.getItem('adminPerPage') || '20';
        perPage = savedPerPage === 'all' ? 'all' : parseInt(savedPerPage);
        perPageSelect.value = savedPerPage;
        
        console.log('🔄 初始化perPage:', perPage, 'dropdown:', perPageSelect.value);
        
        perPageSelect.addEventListener('change', (e) => {
            perPage = e.target.value === 'all' ? 'all' : parseInt(e.target.value);
            // Save to localStorage
            localStorage.setItem('adminPerPage', e.target.value);
            console.log('💾 保存perPage:', perPage);
            currentPage = 1; // Reset to first page
            renderApplications(currentFilter, currentSearchTerm);
        });
    }
    
    // Initialize search functionality
    initializeSearch();
});

// Load site settings for admin panel
function loadAdminPanelSettings() {
    const siteSettings = localStorage.getItem('siteSettings');
    if (siteSettings) {
        const settings = JSON.parse(siteSettings);
        const adminLogo = document.getElementById('admin-logo');
        
        if (adminLogo && settings.siteLogo && settings.siteName) {
            adminLogo.textContent = `${settings.siteLogo} ${settings.siteName} Admin`;
        }
        
        // Update all input fields with saved values
        if (document.getElementById('site-name')) {
            document.getElementById('site-name').value = settings.siteName || 'JobHub';
            document.getElementById('site-logo').value = settings.siteLogo || '💼';
            document.getElementById('primary-color').value = settings.primaryColor || '#6366f1';
            document.getElementById('secondary-color').value = settings.secondaryColor || '#8b5cf6';
            document.getElementById('contact-email').value = settings.contactEmail || 'careers@jobhub.com';
            document.getElementById('contact-phone').value = settings.contactPhone || '+1 (555) 123-4567';
            document.getElementById('whatsapp-number').value = settings.whatsappNumber || '';
            document.getElementById('phone-prefix').value = settings.phonePrefix || '+94';
            
            if (document.getElementById('admin-sidebar-color')) {
                document.getElementById('admin-sidebar-color').value = settings.adminSidebarColor || '#1f2937';
            }
            if (document.getElementById('admin-accent-color')) {
                document.getElementById('admin-accent-color').value = settings.adminAccentColor || '#6366f1';
            }
            if (document.getElementById('admin-font')) {
                document.getElementById('admin-font').value = settings.adminFont || "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif";
            }
            if (document.getElementById('navbar-animation')) {
                document.getElementById('navbar-animation').value = settings.navbarAnimation || 'both';
            }
            if (document.getElementById('container-width')) {
                document.getElementById('container-width').value = settings.containerWidth || '1200';
            }
            if (document.getElementById('content-padding')) {
                document.getElementById('content-padding').value = settings.contentPadding || '20';
            }
            if (document.getElementById('border-radius')) {
                document.getElementById('border-radius').value = settings.borderRadius || '12';
            }
        }
        
        // Apply admin theme
        applyAdminTheme(settings);
    }
}

// Apply Info Management
let applyInfoItems = [
    { id: 1, icon: '✅', title: 'Quick Process', lines: ['Applications are reviewed', 'within 24-48 hours'] },
    { id: 2, icon: '📋', title: 'What to Include', lines: ['Updated resume/CV', 'Cover letter (optional)', 'Portfolio links (if applicable)'] },
    { id: 3, icon: '💼', title: 'Next Steps', lines: ['1. Submit application', '2. Initial screening', '3. Interview (if selected)'] },
    { id: 4, icon: '📧', title: 'Contact HR', lines: ['careers@jobhub.com', '+1 (555) 123-4567'] }
];

function loadApplyInfo() {
    const savedInfo = localStorage.getItem('applyInfo');
    if (savedInfo) {
        applyInfoItems = JSON.parse(savedInfo);
    }
    renderApplyInfo();
}

function renderApplyInfo() {
    const container = document.getElementById('apply-info-list');
    if (!container) return;
    
    container.innerHTML = applyInfoItems.map(item => `
        <div class="item-card">
            <div class="item-content">
                <h3>${item.icon} ${item.title}</h3>
                ${item.lines.map(line => `<p>${line}</p>`).join('')}
            </div>
            <div class="item-actions">
                <button class="btn-icon edit" onclick="editApplyInfoItem(${item.id})">✏️</button>
                <button class="btn-icon delete" onclick="deleteApplyInfoItem(${item.id})">🗑️</button>
            </div>
        </div>
    `).join('');
}

let editingItemId = null;
let editingItemType = null;

function addApplyInfoItem() {
    editingItemId = null;
    editingItemType = 'applyInfo';
    
    document.getElementById('modal-title').textContent = 'Add Info Item';
    document.getElementById('edit-icon').value = '✨';
    document.getElementById('edit-title').value = '';
    document.getElementById('edit-content').value = '';
    
    openModal();
}

function editApplyInfoItem(id) {
    const item = applyInfoItems.find(i => i.id === id);
    if (!item) return;
    
    editingItemId = id;
    editingItemType = 'applyInfo';
    
    document.getElementById('modal-title').textContent = 'Edit Info Item';
    document.getElementById('edit-icon').value = item.icon;
    document.getElementById('edit-title').value = item.title;
    document.getElementById('edit-content').value = item.lines.join('\n');
    
    openModal();
}

function deleteApplyInfoItem(id) {
    if (confirm('Delete this info item?')) {
        applyInfoItems = applyInfoItems.filter(i => i.id !== id);
        saveApplyInfo();
        renderApplyInfo();
        showToast('Info item deleted!', 'error');
    }
}

function openModal() {
    document.getElementById('edit-modal').classList.add('show');
}

function closeModal() {
    document.getElementById('edit-modal').classList.remove('show');
    
    // Reset edit-sender back to edit-icon if it exists
    const senderSelect = document.getElementById('edit-sender');
    if (senderSelect) {
        const iconHTML = `<input type="text" id="edit-icon" maxlength="3" placeholder="Enter emoji">`;
        senderSelect.outerHTML = iconHTML;
    }
    
    editingItemId = null;
    editingItemType = null;
}

function saveModalEdit() {
    const iconInput = document.getElementById('edit-icon');
    const senderSelect = document.getElementById('edit-sender');
    const icon = iconInput ? iconInput.value.trim() : '';
    const title = document.getElementById('edit-title').value.trim();
    const content = document.getElementById('edit-content').value.trim();
    
    // For WhatsApp messages, validate differently
    if (editingItemType === 'whatsappMessage') {
        if (!senderSelect || !title || !content) {
            alert('Please fill in all fields');
            return;
        }
    } else {
        if (!title || !content) {
            alert('Please fill in all fields');
            return;
        }
    }
    
    if (editingItemType === 'category') {
        // Category editing
        if (editingItemId) {
            const category = categories.find(c => c.id === editingItemId);
            if (category) {
                category.icon = icon;
                category.name = title;
                category.count = content;
            }
        } else {
            categories.push({
                id: Date.now(),
                icon,
                name: title,
                count: content
            });
        }
        localStorage.setItem('categories', JSON.stringify(categories));
        renderCategories();
        showToast(editingItemId ? 'Category updated!' : 'Category added!');
        
    } else if (editingItemType === 'feature') {
        // Feature editing
        if (editingItemId) {
            const feature = features.find(f => f.id === editingItemId);
            if (feature) {
                feature.icon = icon;
                feature.title = title;
                feature.description = content;
            }
        }
        localStorage.setItem('features', JSON.stringify(features));
        renderFeatures();
        showToast('Feature updated!');
        
    } else if (editingItemType === 'faq') {
        // FAQ editing
        if (editingItemId) {
            const faq = faqs.find(f => f.id === editingItemId);
            if (faq) {
                faq.question = title;
                faq.answer = content;
            }
        } else {
            faqs.push({
                id: Date.now(),
                question: title,
                answer: content
            });
        }
        localStorage.setItem('faqs', JSON.stringify(faqs));
        renderFAQs();
        showToast(editingItemId ? 'FAQ updated!' : 'FAQ added!');
        
    } else if (editingItemType === 'applyInfo') {
        // Apply Info editing
        const lines = content.split('\n').map(l => l.trim()).filter(l => l);
        
        if (editingItemId) {
            const item = applyInfoItems.find(i => i.id === editingItemId);
            if (item) {
                item.icon = icon;
                item.title = title;
                item.lines = lines;
            }
        } else {
            applyInfoItems.push({
                id: Date.now(),
                icon,
                title,
                lines
            });
        }
        saveApplyInfo();
        renderApplyInfo();
        showToast(editingItemId ? 'Info item updated!' : 'Info item added!');
        
    } else if (editingItemType === 'footerSection') {
        // Footer section editing
        const links = content.split('\n').map(l => l.trim()).filter(l => l);
        
        if (editingItemId) {
            const section = footerData.sections.find(s => s.id === editingItemId);
            if (section) {
                section.title = title;
                section.links = links;
            }
        } else {
            footerData.sections.push({
                id: Date.now(),
                title,
                links
            });
        }
        saveFooter();
        renderFooterLinks();
        showToast(editingItemId ? 'Footer section updated!' : 'Footer section added!');
        
    } else if (editingItemType === 'whatsappMessage') {
        // WhatsApp message editing
        const senderSelectElement = document.getElementById('edit-sender');
        if (!senderSelectElement) {
            alert('Error: Sender field not found');
            return;
        }
        const sender = senderSelectElement.value;
        const time = title; // Using title field for time
        const text = content;
        
        if (editingItemId) {
            const msg = whatsappMessages.find(m => m.id === editingItemId);
            if (msg) {
                msg.sender = sender;
                msg.time = time;
                msg.text = text;
            }
        } else {
            whatsappMessages.push({
                id: Date.now(),
                sender,
                time,
                text
            });
        }
        saveWhatsAppChat();
        renderWhatsAppMessages();
        previewWhatsAppChat();
        showToast(editingItemId ? '消息已更新!' : '消息已添加!');
        
    } else if (editingItemType === 'successStep') {
        // Success step editing
        if (editingItemId) {
            const step = successPageData.steps.find(s => s.id === editingItemId);
            if (step) {
                step.title = title;
                step.description = content;
            }
        } else {
            successPageData.steps.push({
                id: Date.now(),
                title,
                description: content
            });
        }
        saveSuccessPage();
        renderSuccessSteps();
        showToast(editingItemId ? 'Step updated!' : 'Step added!');
        
    } else if (editingItemType === 'contactField') {
        // Contact field editing
        const senderSelectElement = document.getElementById('edit-sender');
        if (!senderSelectElement) {
            alert('Error: Field type not found');
            return;
        }
        const fieldType = senderSelectElement.value;
        
        let fieldConfig;
        try {
            fieldConfig = JSON.parse(content);
        } catch (error) {
            alert('Error: Invalid JSON configuration');
            return;
        }
        
        if (editingItemId) {
            const field = contactFormData.fields.find(f => f.id == editingItemId);
            if (field) {
                field.type = fieldType;
                field.label = title;
                field.placeholder = fieldConfig.placeholder || '';
                field.required = fieldConfig.required || false;
                field.options = fieldConfig.options || [];
                field.accept = fieldConfig.accept || '';
                // Keep existing order if it exists, otherwise set it
                if (field.order === undefined) {
                    field.order = contactFormData.fields.length + 1;
                }
            }
        } else {
            const newField = {
                id: Date.now(),
                type: fieldType,
                label: title,
                placeholder: fieldConfig.placeholder || '',
                required: fieldConfig.required || false,
                options: fieldConfig.options || [],
                accept: fieldConfig.accept || '',
                order: contactFormData.fields.length + 1
            };
            contactFormData.fields.push(newField);
        }
        saveContactForm();
        renderContactFields();
        previewContactForm();
        showToast(editingItemId ? '字段已更新!' : '字段已添加!');
    }
    
    closeModal();
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    const modal = document.getElementById('edit-modal');
    if (e.target === modal) {
        closeModal();
    }
});

function saveApplyInfo() {
    localStorage.setItem('applyInfo', JSON.stringify(applyInfoItems));
}

// Footer Management
let footerData = {
    description: 'Your trusted partner for finding part-time opportunities. Connecting talented individuals with amazing companies since 2020.',
    copyright: '2025 JobHub - Part-Time Job Platform. All rights reserved.',
    sections: [
        { id: 1, title: 'For Job Seekers', links: ['Browse Jobs', 'Upload Resume', 'Job Alerts', 'Career Advice'] },
        { id: 2, title: 'For Employers', links: ['Post a Job', 'Search Candidates', 'Pricing Plans', 'Success Stories'] },
        { id: 3, title: 'Company', links: ['About Us', 'Contact', 'Privacy Policy', 'Terms of Service'] }
    ]
};

function loadFooter() {
    const saved = localStorage.getItem('footerData');
    if (saved) {
        footerData = JSON.parse(saved);
    }
    
    // Load into form fields
    if (document.getElementById('footer-description')) {
        document.getElementById('footer-description').value = footerData.description;
        document.getElementById('footer-copyright').value = footerData.copyright;
    }
    
    renderFooterLinks();
}

function renderFooterLinks() {
    const container = document.getElementById('footer-links-list');
    if (!container) return;
    
    container.innerHTML = footerData.sections.map((section, index) => `
        <div class="item-card">
            <div class="item-content">
                <h3>${section.title}</h3>
                <p>${section.links.join(', ')}</p>
            </div>
            <div class="item-actions">
                <button class="btn-icon move-up" onclick="moveFooterSection(${section.id}, 'up')" ${index === 0 ? 'disabled' : ''} title="向上移动">⬆️</button>
                <button class="btn-icon move-down" onclick="moveFooterSection(${section.id}, 'down')" ${index === footerData.sections.length - 1 ? 'disabled' : ''} title="向下移动">⬇️</button>
                <button class="btn-icon edit" onclick="editFooterSection(${section.id})">✏️</button>
                <button class="btn-icon delete" onclick="deleteFooterSection(${section.id})">🗑️</button>
            </div>
        </div>
    `).join('');
}

function addFooterLink() {
    editingItemId = null;
    editingItemType = 'footerSection';
    
    document.getElementById('modal-title').textContent = 'Add Footer Section';
    document.getElementById('edit-icon').value = '📌';
    document.getElementById('edit-title').value = '';
    document.getElementById('edit-content').value = '';
    
    const titleLabel = document.querySelectorAll('#edit-modal .form-group')[1].querySelector('label');
    const contentLabel = document.querySelector('#edit-modal .form-group:last-child label');
    titleLabel.textContent = 'Section Title';
    contentLabel.textContent = 'Links (one per line)';
    document.getElementById('edit-title').placeholder = 'e.g., Quick Links';
    document.getElementById('edit-content').placeholder = 'Link 1\nLink 2\nLink 3';
    document.getElementById('edit-content').rows = 5;
    
    openModal();
}

function editFooterSection(id) {
    const section = footerData.sections.find(s => s.id === id);
    if (!section) return;
    
    editingItemId = id;
    editingItemType = 'footerSection';
    
    document.getElementById('modal-title').textContent = 'Edit Footer Section';
    document.getElementById('edit-icon').value = '📌';
    document.getElementById('edit-title').value = section.title;
    document.getElementById('edit-content').value = section.links.join('\n');
    
    const titleLabel = document.querySelectorAll('#edit-modal .form-group')[1].querySelector('label');
    const contentLabel = document.querySelector('#edit-modal .form-group:last-child label');
    titleLabel.textContent = 'Section Title';
    contentLabel.textContent = 'Links (one per line)';
    document.getElementById('edit-content').rows = 5;
    
    openModal();
}

function deleteFooterSection(id) {
    if (confirm('Delete this footer section?')) {
        footerData.sections = footerData.sections.filter(s => s.id !== id);
        saveFooter();
        renderFooterLinks();
        showToast('Footer section deleted!', 'error');
    }
}

function moveFooterSection(id, direction) {
    const index = footerData.sections.findIndex(s => s.id === id);
    if (index === -1) return;
    
    if (direction === 'up' && index > 0) {
        // 向上移动 - 与前一个元素交换位置
        [footerData.sections[index - 1], footerData.sections[index]] = 
        [footerData.sections[index], footerData.sections[index - 1]];
        saveFooter();
        renderFooterLinks();
        showToast('Footer section moved up!');
    } else if (direction === 'down' && index < footerData.sections.length - 1) {
        // 向下移动 - 与后一个元素交换位置
        [footerData.sections[index], footerData.sections[index + 1]] = 
        [footerData.sections[index + 1], footerData.sections[index]];
        saveFooter();
        renderFooterLinks();
        showToast('Footer section moved down!');
    }
}

function saveFooter() {
    footerData.description = document.getElementById('footer-description').value;
    footerData.copyright = document.getElementById('footer-copyright').value;
    localStorage.setItem('footerData', JSON.stringify(footerData));
    showToast('Footer saved successfully! Refresh the main site to see changes.');
}

// WhatsApp Chat Messages Management
let whatsappMessages = [
    { id: 1, sender: 'customer', text: 'Hello! I would like to apply for a {jobType} position', time: '14:23' },
    { id: 2, sender: 'hr', text: 'Hi there! Welcome to JobHub 👋\nI\'m from the HR team, happy to help you', time: '14:23' },
    { id: 3, sender: 'customer', text: 'Here is my information:\nName: {name}\nAge: {age}\nPhone: {phone}\nEmail: {email}', time: '14:24' },
    { id: 4, sender: 'hr', text: 'Received! ✅\nWe have recorded your application\nIs the information above correct?', time: '14:24' },
    { id: 5, sender: 'customer', text: 'Yes, the information is correct ✓', time: '14:25' },
    { id: 6, sender: 'hr', text: 'Great! 😊\nOur HR team will contact you within 24 hours\nPlease click the button below to complete the confirmation', time: '14:25' }
];

function loadWhatsAppChat() {
    const saved = localStorage.getItem('whatsappMessages');
    if (saved) {
        whatsappMessages = JSON.parse(saved);
    }
    renderWhatsAppMessages();
    previewWhatsAppChat();
}

function renderWhatsAppMessages() {
    const container = document.getElementById('whatsapp-messages-list');
    if (!container) return;
    
    container.innerHTML = whatsappMessages.map((msg, index) => `
        <div class="item-card">
            <div class="item-content">
                <h3>${msg.sender === 'customer' ? '👤 客户' : '💼 HR Team'} - ${msg.time}</h3>
                <p style="white-space: pre-wrap;">${msg.text}</p>
            </div>
            <div class="item-actions">
                <button class="btn-icon move-up" onclick="moveWhatsAppMessage(${msg.id}, 'up')" ${index === 0 ? 'disabled' : ''} title="向上移动">⬆️</button>
                <button class="btn-icon move-down" onclick="moveWhatsAppMessage(${msg.id}, 'down')" ${index === whatsappMessages.length - 1 ? 'disabled' : ''} title="向下移动">⬇️</button>
                <button class="btn-icon edit" onclick="editWhatsAppMessage(${msg.id})">✏️</button>
                <button class="btn-icon delete" onclick="deleteWhatsAppMessage(${msg.id})">🗑️</button>
            </div>
        </div>
    `).join('');
}

function previewWhatsAppChat() {
    const preview = document.getElementById('whatsapp-preview-messages');
    if (!preview) return;
    
    // Update date display
    const dateDisplay = document.getElementById('admin-preview-date');
    if (dateDisplay) {
        dateDisplay.textContent = 'TODAY';
    }
    
    preview.innerHTML = whatsappMessages.map(msg => `
        <div class="whatsapp-message ${msg.sender === 'customer' ? 'received' : 'sent'}">
            <p style="white-space: pre-wrap;">${msg.text.replace(/\{[\w]+\}/g, match => {
                const field = match.slice(1, -1);
                const placeholders = {
                    'name': 'John Doe',
                    'age': '25',
                    'phone': '+60123456789',
                    'email': 'example@email.com',
                    'city': 'Kuala Lumpur',
                    'country': 'Malaysia',
                    'jobType': 'part-time'
                };
                return placeholders[field] || match;
            })}</p>
            <span class="whatsapp-time">${msg.time}</span>
        </div>
    `).join('');
}

function addWhatsAppMessage() {
    editingItemId = null;
    editingItemType = 'whatsappMessage';
    
    document.getElementById('modal-title').textContent = '添加WhatsApp消息';
    
    const iconLabel = document.querySelectorAll('#edit-modal .form-group')[0].querySelector('label');
    const titleLabel = document.querySelectorAll('#edit-modal .form-group')[1].querySelector('label');
    const contentLabel = document.querySelector('#edit-modal .form-group:last-child label');
    
    iconLabel.textContent = '发送者';
    titleLabel.textContent = '时间';
    contentLabel.textContent = '消息内容';
    
    // Replace icon input with select (check if already replaced)
    let senderSelect = document.getElementById('edit-sender');
    if (!senderSelect) {
        const iconInput = document.getElementById('edit-icon');
        if (iconInput) {
            const selectHTML = `<select id="edit-sender" style="width: 100%; padding: 0.8rem 1rem; border: 2px solid var(--border-color); border-radius: 8px; font-size: 1rem;">
                <option value="customer">👤 客户</option>
                <option value="hr">💼 HR Team</option>
            </select>`;
            iconInput.outerHTML = selectHTML;
        }
    } else {
        // Reset to default
        senderSelect.value = 'customer';
    }
    
    document.getElementById('edit-title').value = '14:26';
    document.getElementById('edit-title').placeholder = '例如: 14:26';
    document.getElementById('edit-content').value = '';
    document.getElementById('edit-content').placeholder = '输入消息内容\n可以使用变量: {name} {age} {phone} {email} {city} {jobType}\n换行请直接按Enter';
    document.getElementById('edit-content').rows = 5;
    
    openModal();
}

function editWhatsAppMessage(id) {
    const msg = whatsappMessages.find(m => m.id === id);
    if (!msg) return;
    
    editingItemId = id;
    editingItemType = 'whatsappMessage';
    
    document.getElementById('modal-title').textContent = '编辑WhatsApp消息';
    
    const iconLabel = document.querySelectorAll('#edit-modal .form-group')[0].querySelector('label');
    const titleLabel = document.querySelectorAll('#edit-modal .form-group')[1].querySelector('label');
    const contentLabel = document.querySelector('#edit-modal .form-group:last-child label');
    
    iconLabel.textContent = '发送者';
    titleLabel.textContent = '时间';
    contentLabel.textContent = '消息内容';
    
    // Replace icon input with select (check if already replaced)
    let senderSelect = document.getElementById('edit-sender');
    if (!senderSelect) {
        const iconInput = document.getElementById('edit-icon');
        if (iconInput) {
            const selectHTML = `<select id="edit-sender" style="width: 100%; padding: 0.8rem 1rem; border: 2px solid var(--border-color); border-radius: 8px; font-size: 1rem;">
                <option value="customer" ${msg.sender === 'customer' ? 'selected' : ''}>👤 客户</option>
                <option value="hr" ${msg.sender === 'hr' ? 'selected' : ''}>💼 HR Team</option>
            </select>`;
            iconInput.outerHTML = selectHTML;
        }
    } else {
        // Update existing select
        senderSelect.value = msg.sender;
    }
    
    document.getElementById('edit-title').value = msg.time;
    document.getElementById('edit-content').value = msg.text;
    document.getElementById('edit-content').rows = 5;
    
    openModal();
}

function deleteWhatsAppMessage(id) {
    if (confirm('确定要删除这条消息吗？')) {
        whatsappMessages = whatsappMessages.filter(m => m.id !== id);
        saveWhatsAppChat();
        renderWhatsAppMessages();
        previewWhatsAppChat();
        showToast('消息已删除!', 'error');
    }
}

function moveWhatsAppMessage(id, direction) {
    const index = whatsappMessages.findIndex(m => m.id === id);
    if (index === -1) return;
    
    if (direction === 'up' && index > 0) {
        [whatsappMessages[index - 1], whatsappMessages[index]] = 
        [whatsappMessages[index], whatsappMessages[index - 1]];
        saveWhatsAppChat();
        renderWhatsAppMessages();
        previewWhatsAppChat();
        showToast('消息已向上移动!');
    } else if (direction === 'down' && index < whatsappMessages.length - 1) {
        [whatsappMessages[index], whatsappMessages[index + 1]] = 
        [whatsappMessages[index + 1], whatsappMessages[index]];
        saveWhatsAppChat();
        renderWhatsAppMessages();
        previewWhatsAppChat();
        showToast('消息已向下移动!');
    }
}

function saveWhatsAppChat() {
    localStorage.setItem('whatsappMessages', JSON.stringify(whatsappMessages));
    showToast('WhatsApp聊天记录已保存! 前端页面会自动使用新的对话内容。');
}

// Success Page Management
let successPageData = {
    title: 'Application Submitted Successfully!',
    reminderIcon: '💬',
    reminderTitle: 'Please Check Your WhatsApp',
    reminderDescription: 'Our HR team will contact you via WhatsApp within 24 hours',
    stepsTitle: 'What Happens Next:',
    steps: [
        { id: 1, title: 'Keep Your WhatsApp Active', description: 'Make sure you can receive messages on WhatsApp' },
        { id: 2, title: 'Wait for HR Contact', description: 'Our team will reach out within 24 hours' },
        { id: 3, title: 'Prepare for Interview', description: 'Have your documents ready when we contact you' }
    ],
    returnBtnText: 'Return to Home'
};

function loadSuccessPage() {
    const saved = localStorage.getItem('successPageData');
    if (saved) {
        successPageData = JSON.parse(saved);
    }
    
    // Load into form fields
    if (document.getElementById('success-title')) {
        document.getElementById('success-title').value = successPageData.title;
        document.getElementById('reminder-icon').value = successPageData.reminderIcon;
        document.getElementById('reminder-title').value = successPageData.reminderTitle;
        document.getElementById('reminder-description').value = successPageData.reminderDescription;
        document.getElementById('steps-title').value = successPageData.stepsTitle;
        document.getElementById('return-btn-text').value = successPageData.returnBtnText;
    }
    
    renderSuccessSteps();
}

function renderSuccessSteps() {
    const container = document.getElementById('success-steps-list');
    if (!container) return;
    
    container.innerHTML = successPageData.steps.map((step, index) => `
        <div class="item-card">
            <div class="item-content">
                <h3>Step ${index + 1}: ${step.title}</h3>
                <p>${step.description}</p>
            </div>
            <div class="item-actions">
                <button class="btn-icon move-up" onclick="moveSuccessStep(${step.id}, 'up')" ${index === 0 ? 'disabled' : ''} title="向上移动">⬆️</button>
                <button class="btn-icon move-down" onclick="moveSuccessStep(${step.id}, 'down')" ${index === successPageData.steps.length - 1 ? 'disabled' : ''} title="向下移动">⬇️</button>
                <button class="btn-icon edit" onclick="editSuccessStep(${step.id})">✏️</button>
                <button class="btn-icon delete" onclick="deleteSuccessStep(${step.id})">🗑️</button>
            </div>
        </div>
    `).join('');
}

function addSuccessStep() {
    editingItemId = null;
    editingItemType = 'successStep';
    
    document.getElementById('modal-title').textContent = 'Add Step';
    document.getElementById('edit-icon').value = '📌';
    document.getElementById('edit-title').value = '';
    document.getElementById('edit-content').value = '';
    
    const titleLabel = document.querySelectorAll('#edit-modal .form-group')[1].querySelector('label');
    const contentLabel = document.querySelector('#edit-modal .form-group:last-child label');
    titleLabel.textContent = 'Step Title';
    contentLabel.textContent = 'Step Description';
    document.getElementById('edit-content').rows = 2;
    
    openModal();
}

function editSuccessStep(id) {
    const step = successPageData.steps.find(s => s.id === id);
    if (!step) return;
    
    editingItemId = id;
    editingItemType = 'successStep';
    
    document.getElementById('modal-title').textContent = 'Edit Step';
    document.getElementById('edit-icon').value = '📌';
    document.getElementById('edit-title').value = step.title;
    document.getElementById('edit-content').value = step.description;
    
    const titleLabel = document.querySelectorAll('#edit-modal .form-group')[1].querySelector('label');
    const contentLabel = document.querySelector('#edit-modal .form-group:last-child label');
    titleLabel.textContent = 'Step Title';
    contentLabel.textContent = 'Step Description';
    document.getElementById('edit-content').rows = 2;
    
    openModal();
}

function deleteSuccessStep(id) {
    if (confirm('Delete this step?')) {
        successPageData.steps = successPageData.steps.filter(s => s.id !== id);
        saveSuccessPage();
        renderSuccessSteps();
        showToast('Step deleted!', 'error');
    }
}

function moveSuccessStep(id, direction) {
    const index = successPageData.steps.findIndex(s => s.id === id);
    if (index === -1) return;
    
    if (direction === 'up' && index > 0) {
        [successPageData.steps[index - 1], successPageData.steps[index]] = 
        [successPageData.steps[index], successPageData.steps[index - 1]];
        saveSuccessPage();
        renderSuccessSteps();
        showToast('Step moved up!');
    } else if (direction === 'down' && index < successPageData.steps.length - 1) {
        [successPageData.steps[index], successPageData.steps[index + 1]] = 
        [successPageData.steps[index + 1], successPageData.steps[index]];
        saveSuccessPage();
        renderSuccessSteps();
        showToast('Step moved down!');
    }
}

function saveSuccessPage() {
    successPageData.title = document.getElementById('success-title').value;
    successPageData.reminderIcon = document.getElementById('reminder-icon').value;
    successPageData.reminderTitle = document.getElementById('reminder-title').value;
    successPageData.reminderDescription = document.getElementById('reminder-description').value;
    successPageData.stepsTitle = document.getElementById('steps-title').value;
    successPageData.returnBtnText = document.getElementById('return-btn-text').value;
    
    localStorage.setItem('successPageData', JSON.stringify(successPageData));
    showToast('Success page saved! Changes will appear on the frontend.');
}

// Contact Form Management
let contactFormData = {
    title: 'Apply For A Job',
    subtitle: 'Fill out the form below to submit your application',
    submitText: 'Submit Application',
    fields: [
        { id: 1, type: 'text', label: 'Full Name', placeholder: 'Enter your full name', required: true, order: 1 },
        { id: 2, type: 'email', label: 'Email Address', placeholder: 'Enter your email', required: true, order: 2 },
        { id: 3, type: 'tel', label: 'Phone Number', placeholder: 'Enter your phone number', required: true, order: 3 },
        { id: 4, type: 'number', label: 'Age', placeholder: 'Enter your age', required: true, order: 4 },
        { id: 5, type: 'text', label: 'City', placeholder: 'Enter your city', required: true, order: 5 },
        { id: 6, type: 'select', label: 'Job Type', options: ['Part-Time', 'Full-Time'], required: true, order: 6 },
        { id: 7, type: 'file', label: 'Resume / CV (Optional)', accept: '.pdf,.doc,.docx', required: false, order: 7 }
    ]
};

function loadContactForm() {
    const saved = localStorage.getItem('contactFormData');
    if (saved) {
        contactFormData = JSON.parse(saved);
    }
    
    // Load into form fields
    if (document.getElementById('contact-form-title')) {
        document.getElementById('contact-form-title').value = contactFormData.title;
        document.getElementById('contact-form-subtitle').value = contactFormData.subtitle;
        document.getElementById('contact-submit-text').value = contactFormData.submitText;
    }
    
    renderContactFields();
    previewContactForm();
}

function renderContactFields() {
    const container = document.getElementById('contact-fields-list');
    if (!container) return;
    
    // Sort fields by order (handle undefined orders)
    const sortedFields = [...contactFormData.fields].sort((a, b) => {
        const orderA = a.order || 999;
        const orderB = b.order || 999;
        return orderA - orderB;
    });
    
    container.innerHTML = sortedFields.map((field, index) => `
        <div class="item-card">
            <div class="item-content">
                <h3>${getContactFieldTypeIcon(field.type)} ${field.label} ${field.required ? '<span style="color: #ef4444;">*</span>' : ''}</h3>
                <p>Type: ${field.type} | Order: ${field.order || 'N/A'} | ${field.required ? 'Required' : 'Optional'}</p>
                ${field.placeholder ? `<p style="color: #6b7280; font-size: 0.9rem;">Placeholder: ${field.placeholder}</p>` : ''}
                ${field.options && field.options.length > 0 ? `<p style="color: #6b7280; font-size: 0.9rem;">Options: ${Array.isArray(field.options) ? field.options.join(', ') : JSON.stringify(field.options)}</p>` : ''}
            </div>
            <div class="item-actions">
                <button class="btn-icon move-up" onclick="moveContactField('${field.id}', 'up')" ${index === 0 ? 'disabled' : ''} title="向上移动">⬆️</button>
                <button class="btn-icon move-down" onclick="moveContactField('${field.id}', 'down')" ${index === sortedFields.length - 1 ? 'disabled' : ''} title="向下移动">⬇️</button>
                <button class="btn-icon edit" onclick="editContactField('${field.id}')">✏️</button>
                <button class="btn-icon delete" onclick="deleteContactField('${field.id}')">🗑️</button>
            </div>
        </div>
    `).join('');
}

function getContactFieldTypeIcon(type) {
    const icons = {
        'text': '📝',
        'email': '📧',
        'tel': '📞',
        'number': '🔢',
        'select': '📋',
        'textarea': '📄',
        'file': '📁',
        'checkbox': '☑️',
        'radio': '🔘',
        'date': '📅'
    };
    return icons[type] || '📝';
}

function addContactField() {
    editingItemId = null;
    editingItemType = 'contactField';
    createContactFieldModal();
    openModal();
}

function createContactFieldModal() {
    const modal = document.getElementById('edit-modal');
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3 id="modal-title">${editingItemId ? '编辑表单字段' : '添加表单字段'}</h3>
                <button class="modal-close" onclick="closeModal()">&times;</button>
            </div>
            <div class="modal-body">
                <div class="form-group">
                    <label>字段类型</label>
                    <select id="contact-field-type" style="width: 100%; padding: 0.8rem 1rem; border: 2px solid var(--border-color); border-radius: 8px; font-size: 1rem;">
                        <option value="text">📝 文本输入</option>
                        <option value="email">📧 邮箱</option>
                        <option value="tel">📞 电话</option>
                        <option value="number">🔢 数字</option>
                        <option value="select">📋 下拉选择</option>
                        <option value="textarea">📄 多行文本</option>
                        <option value="file">📁 文件上传</option>
                        <option value="checkbox">☑️ 复选框</option>
                        <option value="radio">🔘 单选框</option>
                        <option value="date">📅 日期</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>字段标签</label>
                    <input type="text" id="contact-field-label" placeholder="例如: 姓名" style="width: 100%; padding: 0.8rem 1rem; border: 2px solid var(--border-color); border-radius: 8px; font-size: 1rem;">
                </div>
                <div class="form-group">
                    <label>占位符文本</label>
                    <input type="text" id="contact-field-placeholder" placeholder="例如: 请输入您的姓名" style="width: 100%; padding: 0.8rem 1rem; border: 2px solid var(--border-color); border-radius: 8px; font-size: 1rem;">
                </div>
                <div class="form-group">
                    <label>
                        <input type="checkbox" id="contact-field-required" style="margin-right: 0.5rem;">
                        必填字段
                    </label>
                </div>
                <div class="form-group" id="contact-field-options-group" style="display: none;">
                    <label>选项列表 (每行一个选项)</label>
                    <textarea id="contact-field-options" rows="4" placeholder="选项1&#10;选项2&#10;选项3" style="width: 100%; padding: 0.8rem 1rem; border: 2px solid var(--border-color); border-radius: 8px; font-size: 1rem;"></textarea>
                </div>
                <div class="form-group" id="contact-field-accept-group" style="display: none;">
                    <label>允许的文件类型</label>
                    <input type="text" id="contact-field-accept" placeholder="例如: .pdf,.doc,.docx" style="width: 100%; padding: 0.8rem 1rem; border: 2px solid var(--border-color); border-radius: 8px; font-size: 1rem;">
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn-secondary" onclick="closeModal()">取消</button>
                <button class="btn-primary" onclick="saveContactFieldModal()">保存</button>
            </div>
        </div>
    `;
    
    // Add event listener for field type change
    const fieldTypeElement = document.getElementById('contact-field-type');
    if (fieldTypeElement) {
        fieldTypeElement.addEventListener('change', function() {
        const fieldType = this.value;
        const optionsGroup = document.getElementById('contact-field-options-group');
        const acceptGroup = document.getElementById('contact-field-accept-group');
        
        if (fieldType === 'select' || fieldType === 'radio') {
            optionsGroup.style.display = 'block';
            acceptGroup.style.display = 'none';
        } else if (fieldType === 'file') {
            optionsGroup.style.display = 'none';
            acceptGroup.style.display = 'block';
        } else {
            optionsGroup.style.display = 'none';
            acceptGroup.style.display = 'none';
        }
        });
    }
    
    // Load existing data if editing
    if (editingItemId) {
        const field = contactFormData.fields.find(f => f.id == editingItemId);
        if (field) {
            document.getElementById('contact-field-type').value = field.type;
            document.getElementById('contact-field-label').value = field.label;
            document.getElementById('contact-field-placeholder').value = field.placeholder || '';
            document.getElementById('contact-field-required').checked = field.required || false;
            document.getElementById('contact-field-options').value = field.options ? field.options.join('\n') : '';
            document.getElementById('contact-field-accept').value = field.accept || '';
            
            // Trigger change event to show/hide appropriate groups
            document.getElementById('contact-field-type').dispatchEvent(new Event('change'));
        }
    }
}

function saveContactFieldModal() {
    const fieldType = document.getElementById('contact-field-type').value;
    const label = document.getElementById('contact-field-label').value;
    const placeholder = document.getElementById('contact-field-placeholder').value;
    const required = document.getElementById('contact-field-required').checked;
    const optionsText = document.getElementById('contact-field-options').value;
    const accept = document.getElementById('contact-field-accept').value;
    
    if (!label.trim()) {
        alert('请输入字段标签');
        return;
    }
    
    const options = optionsText ? optionsText.split('\n').filter(opt => opt.trim()) : [];
    
    if (editingItemId) {
        // Edit existing field
        const field = contactFormData.fields.find(f => f.id == editingItemId);
        if (field) {
            field.type = fieldType;
            field.label = label;
            field.placeholder = placeholder;
            field.required = required;
            field.options = options;
            field.accept = accept;
        }
    } else {
        // Add new field
        const newField = {
            id: Date.now(),
            type: fieldType,
            label: label,
            placeholder: placeholder,
            required: required,
            options: options,
            accept: accept,
            order: contactFormData.fields.length + 1
        };
        contactFormData.fields.push(newField);
    }
    
    saveContactForm();
    renderContactFields();
    previewContactForm();
    showToast(editingItemId ? '字段已更新!' : '字段已添加!');
    closeModal();
}

function editContactField(id) {
    const field = contactFormData.fields.find(f => f.id == id);
    if (!field) return;
    
    editingItemId = id;
    editingItemType = 'contactField';
    createContactFieldModal();
    openModal();
}

function deleteContactField(id) {
    if (confirm('确定要删除这个字段吗？')) {
        contactFormData.fields = contactFormData.fields.filter(f => f.id != id);
        saveContactForm();
        renderContactFields();
        previewContactForm();
        showToast('字段已删除!', 'error');
    }
}

function moveContactField(id, direction) {
    const index = contactFormData.fields.findIndex(f => f.id == id);
    if (index === -1) return;
    
    if (direction === 'up' && index > 0) {
        [contactFormData.fields[index - 1], contactFormData.fields[index]] = 
        [contactFormData.fields[index], contactFormData.fields[index - 1]];
        saveContactForm();
        renderContactFields();
        previewContactForm();
        showToast('字段已向上移动!');
    } else if (direction === 'down' && index < contactFormData.fields.length - 1) {
        [contactFormData.fields[index], contactFormData.fields[index + 1]] = 
        [contactFormData.fields[index + 1], contactFormData.fields[index]];
        saveContactForm();
        renderContactFields();
        previewContactForm();
        showToast('字段已向下移动!');
    }
}

function previewContactForm() {
    const previewContainer = document.getElementById('contact-form-preview');
    const previewTitle = document.getElementById('preview-contact-title');
    const previewSubtitle = document.getElementById('preview-contact-subtitle');
    const previewSubmitBtn = document.getElementById('preview-contact-submit-btn');
    
    if (!previewContainer) return;
    
    // Update title and subtitle
    if (previewTitle) previewTitle.textContent = contactFormData.title;
    if (previewSubtitle) previewSubtitle.textContent = contactFormData.subtitle;
    if (previewSubmitBtn) previewSubmitBtn.textContent = contactFormData.submitText;
    
    // Sort fields by order
    const sortedFields = [...contactFormData.fields].sort((a, b) => a.order - b.order);
    
    // Generate form HTML
    const formHTML = sortedFields.map(field => {
        let fieldHTML = '';
        
        switch (field.type) {
            case 'text':
            case 'email':
            case 'tel':
            case 'number':
                fieldHTML = `
                    <div class="form-group">
                        <label>${field.label} ${field.required ? '<span style="color: #ef4444;">*</span>' : ''}</label>
                        <input type="${field.type}" placeholder="${field.placeholder || ''}" ${field.required ? 'required' : ''}>
                    </div>
                `;
                break;
            case 'textarea':
                fieldHTML = `
                    <div class="form-group">
                        <label>${field.label} ${field.required ? '<span style="color: #ef4444;">*</span>' : ''}</label>
                        <textarea placeholder="${field.placeholder || ''}" rows="4" ${field.required ? 'required' : ''}></textarea>
                    </div>
                `;
                break;
            case 'select':
                fieldHTML = `
                    <div class="form-group">
                        <label>${field.label} ${field.required ? '<span style="color: #ef4444;">*</span>' : ''}</label>
                        <select ${field.required ? 'required' : ''}>
                            <option value="">Select an option</option>
                            ${field.options ? field.options.map(option => `<option value="${option}">${option}</option>`).join('') : ''}
                        </select>
                    </div>
                `;
                break;
            case 'file':
                fieldHTML = `
                    <div class="form-group">
                        <label>${field.label} ${field.required ? '<span style="color: #ef4444;">*</span>' : ''}</label>
                        <div class="file-upload-wrapper">
                            <input type="file" ${field.accept ? `accept="${field.accept}"` : ''} ${field.required ? 'required' : ''} hidden>
                            <button type="button" class="file-upload-btn" onclick="this.previousElementSibling.click()">
                                📁 Choose File
                            </button>
                            <span class="file-name">No file chosen</span>
                        </div>
                    </div>
                `;
                break;
            case 'checkbox':
                fieldHTML = `
                    <div class="form-group">
                        <label>
                            <input type="checkbox" ${field.required ? 'required' : ''}>
                            ${field.label} ${field.required ? '<span style="color: #ef4444;">*</span>' : ''}
                        </label>
                    </div>
                `;
                break;
            case 'date':
                fieldHTML = `
                    <div class="form-group">
                        <label>${field.label} ${field.required ? '<span style="color: #ef4444;">*</span>' : ''}</label>
                        <input type="date" ${field.required ? 'required' : ''}>
                    </div>
                `;
                break;
        }
        
        return fieldHTML;
    }).join('');
    
    previewContainer.innerHTML = formHTML;
}

function saveContactForm() {
    contactFormData.title = document.getElementById('contact-form-title').value;
    contactFormData.subtitle = document.getElementById('contact-form-subtitle').value;
    contactFormData.submitText = document.getElementById('contact-submit-text').value;
    
    localStorage.setItem('contactFormData', JSON.stringify(contactFormData));
    showToast('Contact form saved successfully!');
}

// Global variable for current time range
let currentTimeRange = 7;

// Update Dashboard with real data
function updateDashboard() {
    // Calculate real statistics
    const totalApplications = applications.length;
    const today = new Date().toDateString();
    const todayApplications = applications.filter(app => 
        new Date(app.timestamp).toDateString() === today
    ).length;
    
    const pendingApps = applications.filter(app => app.status === 'pending').length;
    const approvedApps = applications.filter(app => app.status === 'approved').length;
    const rejectedApps = applications.filter(app => app.status === 'rejected').length;
    
    // Calculate success rate
    const successRate = totalApplications > 0 ? Math.round((approvedApps / totalApplications) * 100) : 0;
    
    // Update daily chart first (at the top)
    updateDailyChart();
    
    // Update dashboard cards
    updateDashboardCard('total-visitors', totalApplications, '+0%');
    updateDashboardCard('applications', totalApplications, `+${todayApplications} today`);
    updateDashboardCard('active-jobs', `${pendingApps} Pending`, 'Real Data');
    updateDashboardCard('success-rate', `${successRate}%`, `${approvedApps} approved`);
    
    // Update detailed stats
    updateDetailedStats();
}

function updateDashboardCard(cardType, number, change) {
    const card = document.querySelector(`[data-card="${cardType}"]`);
    if (card) {
        const numberElement = card.querySelector('.stat-number');
        const changeElement = card.querySelector('.stat-change');
        
        if (numberElement) numberElement.textContent = number;
        if (changeElement) changeElement.textContent = change;
    }
}

function updateDetailedStats() {
    // Create detailed statistics section
    const dashboardTab = document.getElementById('dashboard-tab');
    if (!dashboardTab) return;
    
    // Remove existing detailed stats if any
    const existingStats = dashboardTab.querySelector('.detailed-stats');
    if (existingStats) {
        existingStats.remove();
    }
    
    // Create new detailed stats
    const detailedStatsHTML = `
        <div class="detailed-stats" style="margin-top: 2rem;">
            <h2>📊 详细统计</h2>
            <div class="stats-grid" style="grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-top: 1rem;">
                <div class="stat-card">
                    <div class="stat-icon blue">📝</div>
                    <div class="stat-info">
                        <h3>总申请数</h3>
                        <p class="stat-number">${applications.length}</p>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon green">✅</div>
                    <div class="stat-info">
                        <h3>已批准</h3>
                        <p class="stat-number">${applications.filter(app => app.status === 'approved').length}</p>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon orange">⏳</div>
                    <div class="stat-info">
                        <h3>待处理</h3>
                        <p class="stat-number">${applications.filter(app => app.status === 'pending').length}</p>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon red">❌</div>
                    <div class="stat-info">
                        <h3>已拒绝</h3>
                        <p class="stat-number">${applications.filter(app => app.status === 'rejected').length}</p>
                    </div>
                </div>
            </div>
            
            <div class="recent-applications" style="margin-top: 2rem;">
                <h3>📋 最近申请</h3>
                <div class="applications-list" style="background: white; border-radius: 8px; padding: 1rem; margin-top: 1rem; max-height: 300px; overflow-y: auto;">
                    ${applications.slice(0, 10).map(app => `
                        <div class="application-item" style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem; border-bottom: 1px solid #e5e7eb; border-radius: 4px; margin-bottom: 0.5rem;">
                            <div>
                                <strong>${app.name}</strong>
                                <span style="color: #6b7280; margin-left: 0.5rem;">${app.email}</span>
                            </div>
                            <div style="display: flex; align-items: center; gap: 0.5rem;">
                                <span class="job-type-badge ${(app.jobType || 'part-time') === 'full-time' ? 'fulltime' : 'parttime'}" style="font-size: 0.75rem; padding: 0.25rem 0.5rem;">
                                    ${(app.jobType || 'part-time') === 'full-time' ? 'Full Time' : 'Part Time'}
                                </span>
                                <span class="status-badge ${app.status || 'pending'}" style="padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.75rem; font-weight: 500;">
                                    ${(app.status || 'pending').toUpperCase()}
                                </span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    dashboardTab.insertAdjacentHTML('beforeend', detailedStatsHTML);
}

function updateDailyChart() {
    // Calculate data based on current time type
    let chartData;
    if (currentTimeType === 'hourly') {
        chartData = getHourlyData(currentTimeRange);
    } else {
        chartData = getDailyData(currentTimeRange);
    }
    // Store in global variable for click handler
    currentDailyData = chartData;
    
    // Create chart container
    const dashboardTab = document.getElementById('dashboard-tab');
    if (!dashboardTab) return;
    
    // Remove existing chart if any
    const existingChart = dashboardTab.querySelector('.daily-chart');
    if (existingChart) {
        existingChart.remove();
    }
    
    // Create chart HTML
    const chartHTML = `
        <div class="daily-chart" style="margin-top: 2rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                <h3>📈 ${currentTimeRange > 30 ? '每周申请趋势' : '每日申请趋势'}</h3>
                <div class="time-range-selector" style="display: flex; gap: 0.5rem;">
                    <button class="time-range-btn ${currentTimeRange === 7 ? 'active' : ''}" onclick="changeTimeRange(7)" style="
                        padding: 0.5rem 1rem; 
                        border: 2px solid #e5e7eb; 
                        border-radius: 6px; 
                        background: white; 
                        cursor: pointer; 
                        font-size: 0.875rem;
                        transition: all 0.2s ease;
                    ">7天</button>
                    <button class="time-range-btn ${currentTimeRange === 30 ? 'active' : ''}" onclick="changeTimeRange(30)" style="
                        padding: 0.5rem 1rem; 
                        border: 2px solid #e5e7eb; 
                        border-radius: 6px; 
                        background: white; 
                        cursor: pointer; 
                        font-size: 0.875rem;
                        transition: all 0.2s ease;
                    ">30天</button>
                    <button class="time-range-btn ${currentTimeRange === 60 ? 'active' : ''}" onclick="changeTimeRange(60)" style="
                        padding: 0.5rem 1rem; 
                        border: 2px solid #e5e7eb; 
                        border-radius: 6px; 
                        background: white; 
                        cursor: pointer; 
                        font-size: 0.875rem;
                        transition: all 0.2s ease;
                    ">2个月</button>
                    <button class="time-range-btn ${currentTimeRange === 90 ? 'active' : ''}" onclick="changeTimeRange(90)" style="
                        padding: 0.5rem 1rem; 
                        border: 2px solid #e5e7eb; 
                        border-radius: 6px; 
                        background: white; 
                        cursor: pointer; 
                        font-size: 0.875rem;
                        transition: all 0.2s ease;
                    ">3个月</button>
                </div>
            </div>
            <div class="finance-chart-card" style="
                background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
                border-radius: 16px;
                padding: 2rem;
                margin-top: 1.5rem;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
                border: 1px solid rgba(226, 232, 240, 0.8);
                position: relative;
                overflow: hidden;
            ">
                <!-- Card header -->
                <div class="chart-header" style="
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 2rem;
                    padding-bottom: 1rem;
                    border-bottom: 1px solid rgba(226, 232, 240, 0.6);
                ">
                    <div>
                        <h3 style="margin: 0; color: #1e293b; font-size: 1.25rem; font-weight: 600;">📈 申请趋势分析</h3>
                        <p style="margin: 0.5rem 0 0 0; color: #64748b; font-size: 0.875rem;">实时数据监控与趋势预测</p>
                    </div>
                    <div class="chart-controls" style="display: flex; gap: 0.5rem;">
                        <button class="control-btn active" style="
                            padding: 0.5rem 1rem;
                            background: #3b82f6;
                            color: white;
                            border: none;
                            border-radius: 8px;
                            font-size: 0.875rem;
                            font-weight: 500;
                            cursor: pointer;
                            transition: all 0.2s ease;
                        ">实时</button>
                    </div>
                </div>
                
                <!-- Chart container -->
                <div class="chart-container" style="
                    background: #ffffff;
                    border-radius: 12px;
                    padding: 1.5rem;
                    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
                    border: 1px solid rgba(226, 232, 240, 0.5);
                ">
                    <div class="chart-wrapper" style="display: flex; height: 250px;">
                        <!-- Y-axis labels -->
                        <div class="y-axis" style="
                            width: 50px; 
                            display: flex; 
                            flex-direction: column; 
                            justify-content: space-between; 
                            align-items: flex-end; 
                            padding-right: 1rem; 
                            font-size: 0.75rem; 
                            color: #64748b;
                            font-weight: 500;
                        ">
                            ${(() => {
                                const maxValue = Math.max(...chartData.map(d => d.count), 1);
                                const steps = 5;
                                const stepValue = maxValue / steps;
                                let labels = [];
                                for (let i = steps; i >= 0; i--) {
                                    labels.push(`<div style="transform: translateY(50%);">${Math.round(stepValue * i)}</div>`);
                                }
                                return labels.join('');
                            })()}
                        </div>
                        
                        <!-- Chart area -->
                        <div class="chart-line" style="
                            position: relative; 
                            flex: 1; 
                            height: 100%; 
                            background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
                            border-radius: 8px;
                            padding: 1rem;
                        " onclick="handleChartClick(event)" onmousemove="handleChartHover(event)" onmouseleave="hideCrosshair()">
                            <svg width="100%" height="100%" style="overflow: visible;">
                                ${createProfessionalChart(chartData)}
                            </svg>
                    
                    <!-- Crosshair lines -->
                    <div id="crosshair-vertical" style="
                        position: absolute;
                        top: 0;
                        width: 1px;
                        height: 100%;
                        background: #ef4444;
                        opacity: 0;
                        pointer-events: none;
                        z-index: 10;
                    "></div>
                    <div id="crosshair-horizontal" style="
                        position: absolute;
                        left: 0;
                        width: 100%;
                        height: 1px;
                        background: #ef4444;
                        opacity: 0;
                        pointer-events: none;
                        z-index: 10;
                    "></div>
                    
                    <!-- Active data point -->
                    <div id="active-point" style="
                        position: absolute;
                        width: 12px;
                        height: 12px;
                        background: #ef4444;
                        border: 3px solid white;
                        border-radius: 50%;
                        transform: translate(-50%, -50%);
                        opacity: 0;
                        pointer-events: none;
                        z-index: 15;
                        box-shadow: 0 4px 8px rgba(239, 68, 68, 0.3);
                    "></div>
                    
                    <div class="chart-points" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none;">
                        ${chartData.map((item, index) => {
                            const x = (index / (chartData.length - 1)) * 100;
                            const y = 100 - (item.count / Math.max(...chartData.map(d => d.count), 1)) * 80;
                            const displayLabel = currentTimeType === 'hourly' ? item.displayTime : item.dayName;
                            return `
                                <div class="chart-point" style="
                                    position: absolute;
                                    left: ${x}%;
                                    top: ${y}%;
                                    transform: translate(-50%, -50%);
                                    width: 8px;
                                    height: 8px;
                                    background: #3b82f6;
                                    border: 2px solid white;
                                    border-radius: 50%;
                                    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                                    cursor: pointer;
                                    transition: all 0.2s ease;
                                " 
                                onmouseover="showDataTooltip(event, '${item.date}', ${item.count}, '${displayLabel}')"
                                onmouseout="hideDataTooltip()">
                                </div>
                            `;
                        }).join('')}
                    </div>
                    
                    <!-- Data info panel -->
                    <div id="data-info-panel" style="
                        position: absolute;
                        top: 1rem;
                        right: 1rem;
                        background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
                        color: white;
                        padding: 1.25rem 1.5rem;
                        border-radius: 12px;
                        font-size: 0.875rem;
                        opacity: 0;
                        transform: translateY(-10px);
                        transition: all 0.3s ease;
                        z-index: 20;
                        backdrop-filter: blur(20px);
                        box-shadow: 0 8px 32px rgba(0,0,0,0.2);
                        max-width: 320px;
                        white-space: pre-line;
                        border: 1px solid rgba(255, 255, 255, 0.1);
                    ">
                        <div style="
                            display: flex;
                            align-items: center;
                            gap: 0.5rem;
                            margin-bottom: 0.75rem;
                        ">
                            <div style="
                                width: 8px;
                                height: 8px;
                                background: #3b82f6;
                                border-radius: 50%;
                                animation: pulse 2s infinite;
                            "></div>
                            <div style="font-weight: 600; font-size: 0.9rem;" id="info-date">选择日期</div>
                        </div>
                        <div style="
                            color: #60a5fa; 
                            font-size: 1.5rem; 
                            font-weight: 700; 
                            margin-bottom: 0.5rem;
                            text-shadow: 0 1px 2px rgba(0,0,0,0.3);
                        " id="info-count">0 申请</div>
                        <div style="
                            color: #cbd5e1; 
                            font-size: 0.8rem; 
                            line-height: 1.6;
                            background: rgba(255, 255, 255, 0.05);
                            padding: 0.75rem;
                            border-radius: 8px;
                            border: 1px solid rgba(255, 255, 255, 0.1);
                            max-height: 200px;
                            overflow-y: auto;
                        " id="info-trend">移动鼠标查看数据</div>
                    </div>
                    </div>
                    
                    <!-- Chart footer -->
                    <div class="chart-footer" style="
                        margin-top: 1.5rem;
                        padding-top: 1rem;
                        border-top: 1px solid rgba(226, 232, 240, 0.6);
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                    ">
                        <div class="chart-labels" style="display: flex; justify-content: space-between; flex: 1; margin-right: 2rem;">
                            ${chartData.map(item => `
                                <div class="chart-label" style="
                                    font-size: 0.75rem; 
                                    color: #64748b; 
                                    text-align: center;
                                    font-weight: 500;
                                    padding: 0.25rem 0.5rem;
                                    border-radius: 4px;
                                    transition: all 0.2s ease;
                                ">${item.isWeekly ? item.dayName : (currentTimeType === 'hourly' ? item.displayTime : item.dayName)}</div>
                            `).join('')}
                        </div>
                        <div class="chart-legend" style="
                            display: flex;
                            align-items: center;
                            gap: 1rem;
                            font-size: 0.75rem;
                            color: #64748b;
                        ">
                            <div style="display: flex; align-items: center; gap: 0.5rem;">
                                <div style="width: 12px; height: 2px; background: #3b82f6; border-radius: 1px;"></div>
                                <span>申请趋势</span>
                            </div>
                            <div style="display: flex; align-items: center; gap: 0.5rem;">
                                <div style="width: 8px; height: 8px; background: #3b82f6; border-radius: 50%;"></div>
                                <span>数据点</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Chart summary cards -->
                <div class="chart-summary" style="
                    margin-top: 1.5rem;
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
                    gap: 1rem;
                ">
                    <div class="summary-card" style="
                        background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
                        padding: 1rem;
                        border-radius: 12px;
                        text-align: center;
                        border: 1px solid rgba(226, 232, 240, 0.5);
                        box-shadow: 0 2px 4px rgba(0,0,0,0.02);
                    ">
                        <div style="font-size: 0.75rem; color: #64748b; margin-bottom: 0.5rem;">总申请</div>
                        <div style="font-size: 1.5rem; font-weight: 700; color: #1e293b;">${chartData.reduce((sum, item) => sum + item.count, 0)}</div>
                    </div>
                    <div class="summary-card" style="
                        background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
                        padding: 1rem;
                        border-radius: 12px;
                        text-align: center;
                        border: 1px solid rgba(226, 232, 240, 0.5);
                        box-shadow: 0 2px 4px rgba(0,0,0,0.02);
                    ">
                        <div style="font-size: 0.75rem; color: #64748b; margin-bottom: 0.5rem;">${currentTimeRange > 30 ? '平均每周' : '平均每日'}</div>
                        <div style="font-size: 1.5rem; font-weight: 700; color: #1e293b;">${Math.round(chartData.reduce((sum, item) => sum + item.count, 0) / chartData.length)}</div>
                    </div>
                    <div class="summary-card" style="
                        background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
                        padding: 1rem;
                        border-radius: 12px;
                        text-align: center;
                        border: 1px solid rgba(226, 232, 240, 0.5);
                        box-shadow: 0 2px 4px rgba(0,0,0,0.02);
                    ">
                        <div style="font-size: 0.75rem; color: #64748b; margin-bottom: 0.5rem;">最高单日</div>
                        <div style="font-size: 1.5rem; font-weight: 700; color: #1e293b;">${Math.max(...chartData.map(d => d.count))}</div>
                    </div>
                    <div class="summary-card" style="
                        background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
                        padding: 1rem;
                        border-radius: 12px;
                        text-align: center;
                        border: 1px solid rgba(226, 232, 240, 0.5);
                        box-shadow: 0 2px 4px rgba(0,0,0,0.02);
                    ">
                        <div style="font-size: 0.75rem; color: #64748b; margin-bottom: 0.5rem;">今日申请</div>
                        <div style="font-size: 1.5rem; font-weight: 700; color: #10b981;">${chartData[chartData.length - 1].count}</div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Insert chart at the top, after the stats-grid
    const statsGrid = dashboardTab.querySelector('.stats-grid');
    if (statsGrid) {
        statsGrid.insertAdjacentHTML('afterend', chartHTML);
    } else {
        dashboardTab.insertAdjacentHTML('afterbegin', chartHTML);
    }
}

function getDailyData(days) {
    const dailyData = [];
    const today = new Date();
    
    // For longer periods, use weekly aggregation
    if (days > 30) {
        const weeks = Math.ceil(days / 7);
        for (let i = weeks - 1; i >= 0; i--) {
            const weekStart = new Date(today);
            weekStart.setDate(today.getDate() - (i * 7) - 6);
            const weekEnd = new Date(today);
            weekEnd.setDate(today.getDate() - (i * 7));
            
            const weekApplications = applications.filter(app => {
                const appDate = new Date(app.timestamp);
                return appDate >= weekStart && appDate <= weekEnd;
            });
            
            dailyData.push({
                date: weekStart.toDateString(),
                dayName: `第${weeks - i}周`,
                count: weekApplications.length,
                applications: weekApplications,
                isWeekly: true
            });
        }
    } else {
        // For shorter periods, use daily data
        for (let i = days - 1; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateString = date.toDateString();
            
            const dayApplications = applications.filter(app => 
                new Date(app.timestamp).toDateString() === dateString
            );
            
            dailyData.push({
                date: dateString,
                dayName: date.toLocaleDateString('zh-CN', { weekday: 'short' }),
                count: dayApplications.length,
                applications: dayApplications,
                isWeekly: false
            });
        }
    }
    
    return dailyData;
}

// Get hourly data for the specified number of hours
function getHourlyData(hours) {
    const hourlyData = [];
    const now = new Date();
    
    for (let i = hours - 1; i >= 0; i--) {
        const date = new Date(now);
        date.setHours(date.getHours() - i);
        const hourString = date.toISOString().slice(0, 13); // YYYY-MM-DDTHH
        
        const hourApplications = applications.filter(app => {
            const appDate = new Date(app.timestamp);
            const appHourString = appDate.toISOString().slice(0, 13);
            return appHourString === hourString;
        });
        
        hourlyData.push({
            date: hourString,
            displayTime: date.toLocaleTimeString('zh-CN', { 
                hour: '2-digit', 
                minute: '2-digit',
                hour12: false 
            }),
            count: hourApplications.length,
            applications: hourApplications
        });
    }
    
    return hourlyData;
}

// Switch between daily and hourly view
function switchTimeType(type) {
    currentTimeType = type;
    if (type === 'hourly') {
        currentTimeRange = 24; // Default to 24 hours
    } else {
        currentTimeRange = 7; // Default to 7 days
    }
    updateDailyChart();
}

// Change time range for the chart
function changeTimeRange(days) {
    currentTimeRange = days;
    updateDailyChart();
    
    // Update button states
    document.querySelectorAll('.time-range-btn').forEach(btn => {
        btn.classList.remove('active');
        btn.style.background = 'white';
        btn.style.borderColor = '#e5e7eb';
        btn.style.color = '#374151';
    });
    
    // Highlight active button
    const activeBtn = event.target;
    activeBtn.classList.add('active');
    activeBtn.style.background = '#3b82f6';
    activeBtn.style.borderColor = '#3b82f6';
    activeBtn.style.color = 'white';
}

// Create SVG trend line
function createTrendLine(dailyData) {
    if (dailyData.length < 2) return '';
    
    const maxValue = Math.max(...dailyData.map(d => d.count), 1);
    const points = dailyData.map((day, index) => {
        const x = (index / (dailyData.length - 1)) * 100;
        const y = 100 - (day.count / maxValue) * 80;
        return `${x},${y}`;
    }).join(' ');
    
    // Create gradient for the line
    const gradientId = `gradient-${Date.now()}`;
    
    return `
        <defs>
            <linearGradient id="${gradientId}" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style="stop-color:#3b82f6;stop-opacity:0.4" />
                <stop offset="100%" style="stop-color:#3b82f6;stop-opacity:0.1" />
            </linearGradient>
            <filter id="glow-${Date.now()}" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                <feMerge> 
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                </feMerge>
            </filter>
        </defs>
        <!-- Area fill -->
        <polygon
            points="0,100 ${points} 100,100"
            fill="url(#${gradientId})"
        />
        <!-- Smooth trend line -->
        <polyline
            points="${points}"
            fill="none"
            stroke="#3b82f6"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
            filter="url(#glow-${Date.now()})"
        />
        <!-- Data points -->
        ${dailyData.map((day, index) => {
            const x = (index / (dailyData.length - 1)) * 100;
            const y = 100 - (day.count / maxValue) * 80;
            return `
                <circle 
                    cx="${x}" 
                    cy="${y}" 
                    r="4" 
                    fill="#3b82f6" 
                    stroke="white" 
                    stroke-width="2" 
                    opacity="0.9"
                    class="data-point"
                />
            `;
        }).join('')}
    `;
}

// Create professional chart like Recharts
function createProfessionalChart(dailyData) {
    if (dailyData.length < 2) return '';
    
    const maxValue = Math.max(...dailyData.map(d => d.count), 1);
    const minValue = Math.min(...dailyData.map(d => d.count), 0);
    const valueRange = maxValue - minValue || 1;
    
    // Calculate points with proper scaling
    const points = dailyData.map((day, index) => {
        const x = (index / Math.max(dailyData.length - 1, 1)) * 100;
        const y = 100 - ((day.count - minValue) / valueRange) * 80;
        return { x, y, value: day.count };
    });
    
    // Create gradient for area fill
    const gradientId = `gradient-${Date.now()}`;
    
    // Create grid lines
    const gridLines = [];
    for (let i = 0; i <= 5; i++) {
        const y = 20 + (i * 60 / 5);
        gridLines.push(`<line x1="0" y1="${y}" x2="100" y2="${y}" stroke="#e5e7eb" stroke-width="1" opacity="0.5" />`);
    }
    
    return `
        <defs>
            <linearGradient id="${gradientId}" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style="stop-color:#3b82f6;stop-opacity:0.3" />
                <stop offset="100%" style="stop-color:#3b82f6;stop-opacity:0.05" />
            </linearGradient>
            <filter id="glow-${Date.now()}" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
                <feMerge> 
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                </feMerge>
            </filter>
        </defs>
        
        <!-- Grid lines -->
        ${gridLines.join('')}
        
        <!-- Area fill -->
        <polygon
            points="0,100 ${points.map(p => `${p.x},${p.y}`).join(' ')} 100,100"
            fill="url(#${gradientId})"
        />
        
        <!-- Trend line -->
        <polyline
            points="${points.map(p => `${p.x},${p.y}`).join(' ')}"
            fill="none"
            stroke="#3b82f6"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            filter="url(#glow-${Date.now()})"
        />
        
        <!-- Data points -->
        ${points.map((point, index) => `
            <circle 
                cx="${point.x}" 
                cy="${point.y}" 
                r="3" 
                fill="#3b82f6" 
                stroke="white" 
                stroke-width="2" 
                opacity="0.9"
                class="data-point"
                style="cursor: pointer; transition: all 0.2s ease;"
            />
        `).join('')}
    `;
}

// Show data tooltip on hover
function showDataTooltip(event, date, count, dayName) {
    const tooltip = document.getElementById('data-tooltip');
    const dateElement = document.getElementById('tooltip-date');
    const countElement = document.getElementById('tooltip-count');
    
    if (tooltip && dateElement && countElement) {
        // Format date for display
        const displayDate = new Date(date).toLocaleDateString('zh-CN', {
            month: 'short',
            day: 'numeric',
            weekday: 'short'
        });
        
        dateElement.textContent = displayDate;
        countElement.textContent = `${count} 申请`;
        
        // Position tooltip
        const rect = event.target.getBoundingClientRect();
        const chartContainer = event.target.closest('.chart-line');
        const containerRect = chartContainer.getBoundingClientRect();
        
        const x = rect.left - containerRect.left + (rect.width / 2);
        const y = rect.top - containerRect.top;
        
        tooltip.style.left = x + 'px';
        tooltip.style.top = y + 'px';
        tooltip.style.opacity = '1';
        tooltip.style.transform = 'translate(-50%, -120%)';
        
        // Highlight the point
        event.target.style.transform = 'translate(-50%, -50%) scale(1.5)';
        event.target.style.background = '#1d4ed8';
        event.target.style.boxShadow = '0 4px 8px rgba(29, 78, 216, 0.3)';
    }
}

// Hide data tooltip
function hideDataTooltip() {
    const tooltip = document.getElementById('data-tooltip');
    if (tooltip) {
        tooltip.style.opacity = '0';
        tooltip.style.transform = 'translate(-50%, -100%)';
    }
    
    // Reset all points
    document.querySelectorAll('.chart-point').forEach(point => {
        point.style.transform = 'translate(-50%, -50%) scale(1)';
        point.style.background = '#3b82f6';
        point.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
    });
}

// Global variable to store current daily data
let currentDailyData = [];
let currentTimeType = 'daily'; // 'daily' or 'hourly'

// Handle chart hover to show crosshair and hourly data
function handleChartHover(event) {
    const dailyData = currentDailyData;
    if (dailyData.length === 0) return;
    
    const chartContainer = event.currentTarget;
    const rect = chartContainer.getBoundingClientRect();
    const hoverX = event.clientX - rect.left;
    const hoverY = event.clientY - rect.top;
    
    // Calculate which data point is closest
    const chartWidth = rect.width;
    const hoverPercentX = (hoverX / chartWidth) * 100;
    
    // Find closest data point
    let closestIndex = 0;
    let minDistance = Infinity;
    
    dailyData.forEach((item, index) => {
        const dataX = (index / (dailyData.length - 1)) * 100;
        const distance = Math.abs(hoverPercentX - dataX);
        if (distance < minDistance) {
            minDistance = distance;
            closestIndex = index;
        }
    });
    
    const selectedItem = dailyData[closestIndex];
    const maxValue = Math.max(...dailyData.map(d => d.count), 1);
    const dataY = 100 - (selectedItem.count / maxValue) * 80;
    
    // Show crosshair
    const crosshairVertical = document.getElementById('crosshair-vertical');
    const crosshairHorizontal = document.getElementById('crosshair-horizontal');
    const activePoint = document.getElementById('active-point');
    const infoPanel = document.getElementById('data-info-panel');
    
    if (crosshairVertical && crosshairHorizontal && activePoint && infoPanel) {
        // Position crosshair
        crosshairVertical.style.left = `${(closestIndex / (dailyData.length - 1)) * 100}%`;
        crosshairVertical.style.opacity = '0.7';
        
        crosshairHorizontal.style.top = `${dataY}%`;
        crosshairHorizontal.style.opacity = '0.7';
        
        // Show active point
        activePoint.style.left = `${(closestIndex / (dailyData.length - 1)) * 100}%`;
        activePoint.style.top = `${dataY}%`;
        activePoint.style.opacity = '1';
        
        // Update info panel with hourly breakdown
        const selectedDate = new Date(selectedItem.date);
        const displayDate = selectedDate.toLocaleDateString('zh-CN', {
            month: 'short',
            day: 'numeric',
            weekday: 'short'
        });
        
        document.getElementById('info-date').textContent = displayDate;
        document.getElementById('info-count').textContent = `${selectedItem.count} 申请`;
        
        // Show hourly breakdown for the selected day
        const hourlyData = getHourlyDataForDate(selectedItem.date);
        
        let trendText = '';
        if (closestIndex > 0) {
            const prevCount = dailyData[closestIndex - 1].count;
            const currentCount = selectedItem.count;
            const change = currentCount - prevCount;
            
            if (change > 0) {
                trendText = `↗️ 比前一天 +${change}`;
            } else if (change < 0) {
                trendText = `↘️ 比前一天 ${change}`;
            } else {
                trendText = `➡️ 与前一天相同`;
            }
        } else {
            trendText = '📊 第一天数据';
        }
        
        // Add detailed hourly breakdown
        if (hourlyData.length > 0) {
            const activeHours = hourlyData.filter(hour => hour.count > 0);
            if (activeHours.length > 0) {
                trendText += `\n\n⏰ 小时分布详情:`;
                activeHours.forEach(hour => {
                    trendText += `\n${hour.displayTime}: ${hour.count} 申请`;
                });
                
                // Add peak hours analysis
                const maxHour = activeHours.reduce((max, hour) => hour.count > max.count ? hour : max, activeHours[0]);
                trendText += `\n\n📈 高峰时段: ${maxHour.displayTime} (${maxHour.count} 申请)`;
            } else {
                trendText += `\n\n⏰ 该日无申请记录`;
            }
        }
        
        document.getElementById('info-trend').textContent = trendText;
        
        // Show info panel
        infoPanel.style.opacity = '1';
        infoPanel.style.transform = 'translateY(0)';
    }
}

// Hide crosshair when mouse leaves
function hideCrosshair() {
    const crosshairVertical = document.getElementById('crosshair-vertical');
    const crosshairHorizontal = document.getElementById('crosshair-horizontal');
    const activePoint = document.getElementById('active-point');
    const infoPanel = document.getElementById('data-info-panel');
    
    if (crosshairVertical) crosshairVertical.style.opacity = '0';
    if (crosshairHorizontal) crosshairHorizontal.style.opacity = '0';
    if (activePoint) activePoint.style.opacity = '0';
    if (infoPanel) {
        infoPanel.style.opacity = '0';
        infoPanel.style.transform = 'translateY(-10px)';
    }
}

// Get hourly data for a specific date
function getHourlyDataForDate(dateString) {
    const targetDate = new Date(dateString);
    const hourlyData = [];
    
    for (let hour = 0; hour < 24; hour++) {
        const hourDate = new Date(targetDate);
        hourDate.setHours(hour);
        const hourString = hourDate.toISOString().slice(0, 13);
        
        const hourApplications = applications.filter(app => {
            const appDate = new Date(app.timestamp);
            const appHourString = appDate.toISOString().slice(0, 13);
            return appHourString === hourString;
        });
        
        hourlyData.push({
            displayTime: hourDate.toLocaleTimeString('zh-CN', { 
                hour: '2-digit', 
                minute: '2-digit',
                hour12: false 
            }),
            count: hourApplications.length
        });
    }
    
    return hourlyData;
}

// Handle chart click to show crosshair and data
function handleChartClick(event) {
    const dailyData = currentDailyData;
    
    const chartContainer = event.currentTarget;
    const rect = chartContainer.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const clickY = event.clientY - rect.top;
    
    // Calculate which data point is closest
    const chartWidth = rect.width;
    const chartHeight = rect.height;
    const clickPercentX = (clickX / chartWidth) * 100;
    
    // Find closest data point
    let closestIndex = 0;
    let minDistance = Infinity;
    
    dailyData.forEach((day, index) => {
        const dataX = (index / (dailyData.length - 1)) * 100;
        const distance = Math.abs(clickPercentX - dataX);
        if (distance < minDistance) {
            minDistance = distance;
            closestIndex = index;
        }
    });
    
    const selectedDay = dailyData[closestIndex];
    const maxValue = Math.max(...dailyData.map(d => d.count), 1);
    const dataY = 100 - (selectedDay.count / maxValue) * 80;
    
    // Position crosshair
    const crosshairVertical = document.getElementById('crosshair-vertical');
    const crosshairHorizontal = document.getElementById('crosshair-horizontal');
    const activePoint = document.getElementById('active-point');
    const infoPanel = document.getElementById('data-info-panel');
    
    if (crosshairVertical && crosshairHorizontal && activePoint && infoPanel) {
        // Show crosshair
        crosshairVertical.style.left = `${(closestIndex / (dailyData.length - 1)) * 100}%`;
        crosshairVertical.style.opacity = '1';
        
        crosshairHorizontal.style.top = `${dataY}%`;
        crosshairHorizontal.style.opacity = '1';
        
        // Show active point
        activePoint.style.left = `${(closestIndex / (dailyData.length - 1)) * 100}%`;
        activePoint.style.top = `${dataY}%`;
        activePoint.style.opacity = '1';
        
        // Update info panel
        const displayDate = new Date(selectedDay.date).toLocaleDateString('zh-CN', {
            month: 'short',
            day: 'numeric',
            weekday: 'short'
        });
        
        document.getElementById('info-date').textContent = displayDate;
        document.getElementById('info-count').textContent = `${selectedDay.count} 申请`;
        
        // Calculate trend
        let trendText = '';
        if (closestIndex > 0) {
            const prevCount = dailyData[closestIndex - 1].count;
            const currentCount = selectedDay.count;
            const change = currentCount - prevCount;
            
            if (change > 0) {
                trendText = `↗️ 比前一天 +${change}`;
            } else if (change < 0) {
                trendText = `↘️ 比前一天 ${change}`;
            } else {
                trendText = `➡️ 与前一天相同`;
            }
        } else {
            trendText = '📊 第一天数据';
        }
        
        document.getElementById('info-trend').textContent = trendText;
        
        // Show info panel
        infoPanel.style.opacity = '1';
        infoPanel.style.transform = 'translateY(0)';
    }
}


// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadCategories();
    loadFeatures();
    loadFAQs();
    loadApplications();
    loadApplyInfo();
    loadContactForm();
    loadFooter();
    loadWhatsAppChat();
    loadSuccessPage();
    loadAdminPanelSettings();
    updateDashboard();
    
    // Check for new applications every 5 seconds
    setInterval(() => {
        loadApplications();
        updateDashboard();
        // Re-render applications with current filter and search
        renderApplications(currentFilter, currentSearchTerm);
    }, 5000);
});


console.log('✅ Admin panel initialized successfully!');

