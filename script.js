// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Search Functionality (removed from page, keeping for future use)
const searchBtn = document.querySelector('.search-btn');
const searchInput = document.querySelector('.search-input');
const locationInput = document.querySelector('.location-input');

if (searchBtn && searchInput && locationInput) {
    searchBtn.addEventListener('click', performSearch);

    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    locationInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    function performSearch() {
        const searchTerm = searchInput.value.trim();
        const location = locationInput.value.trim() || 'All Locations';
        
        if (searchTerm) {
            alert(`Searching for: "${searchTerm}" in ${location}\n\nResults will be displayed here in a production environment.`);
        } else {
            alert('Please enter a search term');
        }
    }

    // Popular Searches
    const popularLinks = document.querySelectorAll('.popular-searches a');
    popularLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const searchTerm = link.textContent;
            searchInput.value = searchTerm;
            performSearch();
        });
    });
}

// Sort Dropdown
const sortSelect = document.querySelector('.sort-select');
if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
        const sortBy = e.target.value;
        console.log('Sorting by:', sortBy);
        // In production, this would trigger a re-sort of job cards
    });
}

// Filter Buttons
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filterType = btn.textContent.trim();
        filterJobs(filterType);
    });
});

function filterJobs(filterType) {
    const jobCards = document.querySelectorAll('.job-card');
    
    jobCards.forEach(card => {
        if (filterType === 'All') {
            card.style.display = 'block';
        } else if (filterType === 'Urgent') {
            const hasUrgentBadge = card.querySelector('.badge-urgent');
            card.style.display = hasUrgentBadge ? 'block' : 'none';
        } else {
            const tags = Array.from(card.querySelectorAll('.tag'));
            const hasTag = tags.some(tag => tag.textContent.includes(filterType));
            card.style.display = hasTag ? 'block' : 'none';
        }
    });

    // Show message if no jobs found
    const visibleJobs = Array.from(jobCards).filter(card => card.style.display !== 'none');
    if (visibleJobs.length === 0) {
        alert(`No jobs found for filter: ${filterType}`);
    }
}

// Save Job Button
const saveBtns = document.querySelectorAll('.save-btn');
saveBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        btn.classList.toggle('saved');
        
        if (btn.classList.contains('saved')) {
            btn.innerHTML = '❤️';
            showNotification('Job saved to your favorites!');
        } else {
            btn.innerHTML = '🤍';
            showNotification('Job removed from favorites');
        }
    });
});

// Apply Button Functionality
document.addEventListener('DOMContentLoaded', function() {
    const applyBtns = document.querySelectorAll('.apply-btn');
    console.log('Found apply buttons:', applyBtns.length);
    
    applyBtns.forEach((btn, index) => {
        console.log('Adding listener to button', index);
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            console.log('Apply button clicked!');
            
            const jobCard = this.closest('.job-card');
            const jobTitle = jobCard ? jobCard.querySelector('.job-title').textContent : 'Position';
            
            console.log('Job title:', jobTitle);
            
            // Scroll to Apply section
            const applySection = document.querySelector('#contact');
            if (applySection) {
                applySection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Show notification after scroll
                setTimeout(() => {
                    showNotification(`Apply for: ${jobTitle}`);
                }, 500);
            } else {
                console.log('Apply section not found');
            }
        });
    });
});

// Category Card Click
const categoryCards = document.querySelectorAll('.category-card');
categoryCards.forEach(card => {
    card.addEventListener('click', () => {
        const category = card.querySelector('h3').textContent;
        
        // Scroll to jobs section
        document.querySelector('#jobs').scrollIntoView({
            behavior: 'smooth'
        });
        
        // Filter by category after scroll
        setTimeout(() => {
            showNotification(`Showing all jobs in: ${category}`);
        }, 500);
    });
});

// Load More Button
const loadMoreBtn = document.querySelector('.load-more .btn-secondary');
if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
        loadMoreBtn.textContent = 'Loading...';
        
        setTimeout(() => {
            loadMoreBtn.textContent = 'Load More Jobs';
            showNotification('More jobs loaded successfully!');
        }, 1000);
    });
}

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        // Close all other items
        const isActive = item.classList.contains('active');
        
        faqItems.forEach(faq => {
            faq.classList.remove('active');
        });
        
        // Toggle current item
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// Custom File Upload Handler
const fileInput = document.getElementById('resume-upload');
const fileNameDisplay = document.querySelector('.file-name');

if (fileInput && fileNameDisplay) {
    fileInput.addEventListener('change', function() {
        if (this.files && this.files.length > 0) {
            const fileName = this.files[0].name;
            fileNameDisplay.textContent = fileName;
            fileNameDisplay.style.color = 'var(--text-dark)';
        } else {
            fileNameDisplay.textContent = 'No file chosen';
            fileNameDisplay.style.color = 'var(--text-lighter)';
        }
    });
}

// Get user's IP and location
let userIP = 'N/A';
let userCountry = 'N/A';
let userCity = 'N/A';

async function getUserIPInfo() {
    // IP info is hidden from users, only collected for admin backend
    const ipInfoElement = null; // Don't show to users
    
    // API list to try in order (prioritize those with country info)
    const apiList = [
        {
            name: 'ipapi.co',
            url: 'https://ipapi.co/json/',
            parse: (data) => ({ ip: data.ip, country: data.country_name, city: data.city })
        },
        {
            name: 'ip-api.com',
            url: 'http://ip-api.com/json/',
            parse: (data) => ({ ip: data.query, country: data.country, city: data.city })
        },
        {
            name: 'ipwho.is',
            url: 'https://ipwho.is/',
            parse: (data) => ({ ip: data.ip, country: data.country, city: data.city })
        },
        {
            name: 'ipify (IP only)',
            url: 'https://api.ipify.org?format=json',
            parse: (data) => ({ ip: data.ip })
        }
    ];
    
    for (const api of apiList) {
        try {
            console.log(`🔍 Trying ${api.name}...`);
            
            const response = await fetch(api.url);
            const data = await response.json();
            const parsed = api.parse(data);
            
            if (parsed.ip) {
                userIP = parsed.ip;
                userCountry = parsed.country || 'N/A';
                userCity = parsed.city || 'N/A';
                
                console.log(`✅ Success with ${api.name}!`);
            console.log('✅ IP:', userIP, '(Hidden from user)');
            console.log('✅ Country:', userCountry, '(Hidden from user)');
            console.log('✅ City:', userCity, '(Hidden from user)');
            
            // Don't show IP to users - only collect for admin
            return; // Success, stop trying other APIs
            }
        } catch (error) {
            console.log(`⚠️ ${api.name} failed:`, error.message);
            continue; // Try next API
        }
    }
    
    // All APIs failed
    console.log('⚠️ All IP detection methods failed - will save as N/A');
    userIP = 'N/A';
    userCountry = 'N/A';
    userCity = 'N/A';
}

// Get IP when page loads
getUserIPInfo();

// Get phone prefix from admin settings
function getPhonePrefix() {
    const siteSettings = localStorage.getItem('siteSettings');
    if (siteSettings) {
        const settings = JSON.parse(siteSettings);
        return settings.phonePrefix || '+94';
    }
    return '+94';
}

// Load settings from admin panel
function loadAdminSettings() {
    // Load hero settings
    const heroSettings = localStorage.getItem('heroSettings');
    if (heroSettings) {
        const hero = JSON.parse(heroSettings);
        const heroTitle = document.querySelector('.hero-title');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        const heroBadge = document.querySelector('.hero-badge');
        const heroSection = document.querySelector('.hero');
        
        if (heroTitle && hero.title) heroTitle.textContent = hero.title;
        if (heroSubtitle && hero.subtitle) heroSubtitle.textContent = hero.subtitle;
        if (heroBadge && hero.badge) heroBadge.textContent = hero.badge;
        if (heroSection && hero.bgStart && hero.bgEnd) {
            heroSection.style.background = `linear-gradient(135deg, ${hero.bgStart}, ${hero.bgEnd})`;
        }
    }
    
    // Load site settings
    const siteSettings = localStorage.getItem('siteSettings');
    if (siteSettings) {
        const settings = JSON.parse(siteSettings);
        const logo = document.querySelector('.logo h2');
        
        if (logo && settings.siteLogo && settings.siteName) {
            logo.textContent = `${settings.siteLogo} ${settings.siteName}`;
        }
        
        // Update CSS variables for colors
        if (settings.primaryColor) {
            document.documentElement.style.setProperty('--primary-color', settings.primaryColor);
        }
        if (settings.secondaryColor) {
            document.documentElement.style.setProperty('--secondary-color', settings.secondaryColor);
        }
        
        // Apply navbar animation
        const navbar = document.querySelector('.navbar');
        if (navbar && settings.navbarAnimation) {
            navbar.classList.remove('nav-gradient', 'nav-particles', 'nav-both', 'nav-none');
            
            if (settings.navbarAnimation === 'gradient') {
                navbar.classList.add('nav-gradient');
            } else if (settings.navbarAnimation === 'particles') {
                navbar.classList.add('nav-particles');
            } else if (settings.navbarAnimation === 'both') {
                navbar.classList.add('nav-both');
            } else if (settings.navbarAnimation === 'none') {
                navbar.classList.add('nav-none');
            }
        }
        
        // Apply layout settings
        if (settings.containerWidth) {
            document.documentElement.style.setProperty('--container-width', settings.containerWidth + 'px');
        }
        if (settings.contentPadding) {
            document.documentElement.style.setProperty('--content-padding', settings.contentPadding + 'px');
        }
        if (settings.borderRadius) {
            document.documentElement.style.setProperty('--border-radius', settings.borderRadius + 'px');
        }
    }
    
    // Load job types
    const jobTypes = localStorage.getItem('jobTypes');
    if (jobTypes) {
        const types = JSON.parse(jobTypes);
        
        // Update Full-Time
        const fulltimeCard = document.querySelectorAll('.job-type-card')[0];
        if (fulltimeCard && types.fulltime) {
            const icon = fulltimeCard.querySelector('.job-type-icon span');
            const title = fulltimeCard.querySelector('.job-type-title');
            const desc = fulltimeCard.querySelector('.job-type-description');
            const features = fulltimeCard.querySelectorAll('.feature-item span:last-child');
            
            if (icon) icon.textContent = types.fulltime.icon;
            if (title) title.textContent = types.fulltime.title;
            if (desc) desc.textContent = types.fulltime.description;
            if (features && types.fulltime.features) {
                types.fulltime.features.forEach((feat, i) => {
                    if (features[i]) features[i].textContent = feat;
                });
            }
        }
        
        // Update Part-Time
        const parttimeCard = document.querySelectorAll('.job-type-card')[1];
        if (parttimeCard && types.parttime) {
            const icon = parttimeCard.querySelector('.job-type-icon span');
            const title = parttimeCard.querySelector('.job-type-title');
            const desc = parttimeCard.querySelector('.job-type-description');
            const features = parttimeCard.querySelectorAll('.feature-item span:last-child');
            
            if (icon) icon.textContent = types.parttime.icon;
            if (title) title.textContent = types.parttime.title;
            if (desc) desc.textContent = types.parttime.description;
            if (features && types.parttime.features) {
                types.parttime.features.forEach((feat, i) => {
                    if (features[i]) features[i].textContent = feat;
                });
            }
        }
        
        // Update Freelance
        const freelanceCard = document.querySelectorAll('.job-type-card')[2];
        if (freelanceCard && types.freelance) {
            const icon = freelanceCard.querySelector('.job-type-icon span');
            const title = freelanceCard.querySelector('.job-type-title');
            const desc = freelanceCard.querySelector('.job-type-description');
            const features = freelanceCard.querySelectorAll('.feature-item span:last-child');
            
            if (icon) icon.textContent = types.freelance.icon;
            if (title) title.textContent = types.freelance.title;
            if (desc) desc.textContent = types.freelance.description;
            if (features && types.freelance.features) {
                types.freelance.features.forEach((feat, i) => {
                    if (features[i]) features[i].textContent = feat;
                });
            }
        }
    }
    
    // Load statistics
    const stats = localStorage.getItem('stats');
    if (stats) {
        const statsData = JSON.parse(stats);
        const statNumbers = document.querySelectorAll('.stat-number');
        
        if (statNumbers[0] && statsData.jobs) statNumbers[0].textContent = statsData.jobs;
        if (statNumbers[1] && statsData.seekers) statNumbers[1].textContent = statsData.seekers;
        if (statNumbers[2] && statsData.companies) statNumbers[2].textContent = statsData.companies;
        if (statNumbers[3] && statsData.success) statNumbers[3].textContent = statsData.success;
    }
    
    // Load apply info section
    const applyInfoSection = document.getElementById('apply-info-section');
    
    if (!applyInfoSection) {
        console.log('⚠️ Apply info section not found');
        return;
    }
    
    const applyInfo = localStorage.getItem('applyInfo');
    
    if (applyInfo) {
        try {
            const info = JSON.parse(applyInfo);
            let html = '';
            
            info.forEach(item => {
                html += `
                    <div class="info-item">
                        <div class="info-icon">${item.icon}</div>
                        <div class="info-text">
                            <h4>${item.title}</h4>
                            ${item.lines.map(line => `<p>${line}</p>`).join('')}
                        </div>
                    </div>
                `;
            });
            
            applyInfoSection.innerHTML = html;
            console.log('✅ Loaded custom apply info');
        } catch (error) {
            console.log('⚠️ Error loading apply info, using default');
        }
    }
    
    // Always ensure default content if empty
    if (!applyInfoSection.innerHTML.trim() || !applyInfo) {
        // Default content if no custom settings
        applyInfoSection.innerHTML = `
            <div class="info-item">
                <div class="info-icon">✅</div>
                <div class="info-text">
                    <h4>Quick Process</h4>
                    <p>Applications are reviewed</p>
                    <p>within 24-48 hours</p>
                </div>
            </div>
            <div class="info-item">
                <div class="info-icon">📋</div>
                <div class="info-text">
                    <h4>What to Include</h4>
                    <p>Updated resume/CV</p>
                    <p>Cover letter (optional)</p>
                    <p>Portfolio links (if applicable)</p>
                </div>
            </div>
            <div class="info-item">
                <div class="info-icon">💼</div>
                <div class="info-text">
                    <h4>Next Steps</h4>
                    <p>1. Submit application</p>
                    <p>2. Initial screening</p>
                    <p>3. Interview (if selected)</p>
                </div>
            </div>
            <div class="info-item">
                <div class="info-icon">📧</div>
                <div class="info-text">
                    <h4>Contact HR</h4>
                    <p id="contact-email-display">careers@jobhub.com</p>
                    <p id="contact-phone-display">+1 (555) 123-4567</p>
                </div>
            </div>
        `;
        console.log('✅ Loaded default apply info');
    }
    
    // Update contact info from settings (reuse siteSettings from above)
    const siteSettingsData = localStorage.getItem('siteSettings');
    if (siteSettingsData) {
        const settingsData = JSON.parse(siteSettingsData);
        const emailDisplay = document.getElementById('contact-email-display');
        const phoneDisplay = document.getElementById('contact-phone-display');
        
        if (emailDisplay && settingsData.contactEmail) {
            emailDisplay.textContent = settingsData.contactEmail;
        }
        if (phoneDisplay && settingsData.contactPhone) {
            phoneDisplay.textContent = settingsData.contactPhone;
        }
    }
    
    // Load footer
    const footerDataSaved = localStorage.getItem('footerData');
    const footerContent = document.getElementById('footer-content');
    const footerCopyright = document.getElementById('footer-copyright');
    
    if (footerDataSaved && footerContent) {
        const footer = JSON.parse(footerDataSaved);
        
        // Build footer HTML
        let html = `
            <div class="footer-section">
                <h3 id="footer-logo">${siteSettings ? JSON.parse(siteSettings).siteLogo : '💼'} ${siteSettings ? JSON.parse(siteSettings).siteName : 'JobHub'}</h3>
                <p>${footer.description}</p>
            </div>
        `;
        
        footer.sections.forEach(section => {
            html += `
                <div class="footer-section">
                    <h4>${section.title}</h4>
                    <ul>
                        ${section.links.map(link => `<li><a href="#">${link}</a></li>`).join('')}
                    </ul>
                </div>
            `;
        });
        
        footerContent.innerHTML = html;
        
        if (footerCopyright) {
            footerCopyright.innerHTML = `&copy; ${footer.copyright}`;
        }
    } else if (footerContent) {
        // Default footer
        const siteName = siteSettings ? JSON.parse(siteSettings).siteName : 'JobHub';
        const siteLogo = siteSettings ? JSON.parse(siteSettings).siteLogo : '💼';
        
        footerContent.innerHTML = `
            <div class="footer-section">
                <h3>${siteLogo} ${siteName}</h3>
                <p>Your trusted partner for finding part-time opportunities. 
                   Connecting talented individuals with amazing companies since 2020.</p>
            </div>
            <div class="footer-section">
                <h4>For Job Seekers</h4>
                <ul>
                    <li><a href="#jobs">Browse Jobs</a></li>
                    <li><a href="#">Upload Resume</a></li>
                    <li><a href="#">Job Alerts</a></li>
                    <li><a href="#">Career Advice</a></li>
                </ul>
            </div>
            <div class="footer-section">
                <h4>For Employers</h4>
                <ul>
                    <li><a href="#">Post a Job</a></li>
                    <li><a href="#">Search Candidates</a></li>
                    <li><a href="#">Pricing Plans</a></li>
                    <li><a href="#">Success Stories</a></li>
                </ul>
            </div>
            <div class="footer-section">
                <h4>Company</h4>
                <ul>
                    <li><a href="#about">About Us</a></li>
                    <li><a href="#contact">Contact</a></li>
                    <li><a href="#">Privacy Policy</a></li>
                    <li><a href="#">Terms of Service</a></li>
                </ul>
            </div>
        `;
    }
    
    // Update phone prefix display
    updatePhonePrefixDisplay();
    
    console.log('✅ Admin settings loaded');
}

// Update phone prefix display
function updatePhonePrefixDisplay() {
    const phonePrefix = getPhonePrefix();
    const phonePrefixElement = document.querySelector('.phone-prefix');
    if (phonePrefixElement) {
        phonePrefixElement.textContent = phonePrefix;
    }
}

// Load admin settings when page loads
document.addEventListener('DOMContentLoaded', () => {
    loadAdminSettings();
    loadSuccessPageSettings();
    loadContactFormSettings();
});

// Validation Modal Function
function showValidationModal(title, message) {
    // Remove existing modal if any
    const existingModal = document.querySelector('.validation-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'validation-modal';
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
        z-index: 10000;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    `;
    
    modal.innerHTML = `
        <div style="
            background: white;
            border-radius: 12px;
            padding: 2rem;
            max-width: 400px;
            width: 90%;
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
            text-align: center;
            animation: modalSlideIn 0.3s ease-out;
        ">
            <div style="
                width: 60px;
                height: 60px;
                background: #fef3c7;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                margin: 0 auto 1.5rem;
                font-size: 2rem;
            ">⚠️</div>
            
            <h3 style="
                margin: 0 0 1rem 0;
                color: #1f2937;
                font-size: 1.25rem;
                font-weight: 600;
            ">${title}</h3>
            
            <p style="
                margin: 0 0 2rem 0;
                color: #6b7280;
                line-height: 1.5;
            ">${message}</p>
            
            <button onclick="this.closest('.validation-modal').remove()" style="
                background: #3b82f6;
                color: white;
                border: none;
                padding: 0.75rem 2rem;
                border-radius: 8px;
                font-size: 1rem;
                font-weight: 500;
                cursor: pointer;
                transition: background-color 0.2s ease;
            " onmouseover="this.style.background='#2563eb'" onmouseout="this.style.background='#3b82f6'">
                OK
            </button>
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
    
    // Close modal with Escape key
    const handleEscape = (e) => {
        if (e.key === 'Escape') {
            modal.remove();
            document.removeEventListener('keydown', handleEscape);
        }
    };
    document.addEventListener('keydown', handleEscape);
}

// Application Form Submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const name = contactForm.querySelector('#apply-name').value;
        const phonePrefix = getPhonePrefix();
        const phoneInput = contactForm.querySelector('#apply-phone');
        const phone = phonePrefix + phoneInput.value;
        const email = contactForm.querySelector('#apply-email').value;
        const age = contactForm.querySelector('#apply-age').value;
        const city = contactForm.querySelector('#apply-city').value;
        const jobType = contactForm.querySelector('#apply-jobtype').value;
        
        // Validate phone number
        if (!phoneInput.value || phoneInput.value.trim() === '') {
            showValidationModal('Phone Number Required', 'Please enter your phone number to submit the application.');
            phoneInput.focus();
            return;
        }
        
        // Basic phone number validation (at least 7 digits)
        const phoneNumber = phoneInput.value.replace(/\D/g, ''); // Remove non-digits
        if (phoneNumber.length < 7) {
            showValidationModal('Invalid Phone Number', 'Please enter a valid phone number (at least 7 digits).');
            phoneInput.focus();
            return;
        }
        
        // Flip to WhatsApp confirmation page
        flipToWhatsAppPage(name, phone, email, age, city, jobType);
    });
}

// Flip to WhatsApp confirmation page
function flipToWhatsAppPage(name, phone, email, age, city, jobType) {
    const contactContent = document.querySelector('.contact-content');
    const confirmationContainer = document.querySelector('.whatsapp-confirmation-container');
    
    // Load custom WhatsApp messages from admin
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
    
    // Replace variables in messages
    const replaceVariables = (text) => {
        return text
            .replace(/{name}/g, name)
            .replace(/{age}/g, age)
            .replace(/{phone}/g, phone)
            .replace(/{email}/g, email)
            .replace(/{city}/g, city)
            .replace(/{jobType}/g, jobType === 'part-time' ? 'part-time' : 'full-time');
    };
    
    // Update WhatsApp chat header with customer's phone number
    const whatsappPhoneDisplay = document.getElementById('whatsapp-phone-display');
    if (whatsappPhoneDisplay) {
        whatsappPhoneDisplay.textContent = phone;
    }
    
    // Update date display
    const whatsappDateDisplay = document.getElementById('whatsapp-date-display');
    if (whatsappDateDisplay) {
        whatsappDateDisplay.textContent = 'TODAY';
    }
    
    // Generate realistic chat times based on current time
    const now = new Date();
    const chatTimes = messages.map((msg, index) => {
        const minutesAgo = messages.length - index;
        const messageTime = new Date(now.getTime() - minutesAgo * 60000);
        const hours = messageTime.getHours().toString().padStart(2, '0');
        const minutes = messageTime.getMinutes().toString().padStart(2, '0');
        return `${hours}:${minutes}`;
    });
    
    // Populate WhatsApp messages
    // received = 客户(左边白色), sent = HR(右边绿色)
    const messagesContainer = document.getElementById('whatsapp-messages');
    messagesContainer.innerHTML = messages.map((msg, index) => {
        const isLastMessage = index === messages.length - 1;
        const messageClass = msg.sender === 'customer' ? 'received' : 'sent';
        const typingClass = isLastMessage && msg.sender === 'customer' ? 'typing' : '';
        
        return `
            <div class="whatsapp-message ${messageClass} ${typingClass}">
                <p style="white-space: pre-wrap;">${replaceVariables(msg.text)}</p>
                <span class="whatsapp-time">${chatTimes[index]}</span>
            </div>
        `;
    }).join('');
    
    // Show confirmation container and trigger flip
    confirmationContainer.style.display = 'block';
    
    setTimeout(() => {
        contactContent.classList.add('flipped');
        confirmationContainer.classList.add('active');
    }, 50);
    
    // Scroll to the section
    document.getElementById('contact').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Flip back to form
function flipBackToForm() {
    const contactContent = document.querySelector('.contact-content');
    const confirmationContainer = document.querySelector('.whatsapp-confirmation-container');
    const successContainer = document.querySelector('.success-reminder-container');
    
    contactContent.classList.remove('flipped');
    confirmationContainer.classList.remove('active');
    confirmationContainer.classList.remove('flipped-out');
    if (successContainer) {
        successContainer.classList.remove('active');
    }
    
    setTimeout(() => {
        confirmationContainer.style.display = 'none';
        if (successContainer) {
            successContainer.style.display = 'none';
        }
    }, 1200);
}

// Flip to success reminder page
function flipToSuccessPage() {
    const confirmationContainer = document.querySelector('.whatsapp-confirmation-container');
    const successContainer = document.querySelector('.success-reminder-container');
    
    // Update phone number in reminder
    const reminderPhone = document.getElementById('reminder-phone-display');
    const customerPhone = document.getElementById('whatsapp-phone-display');
    if (reminderPhone && customerPhone) {
        reminderPhone.textContent = customerPhone.textContent;
    }
    
    // Show success container and flip
    successContainer.style.display = 'block';
    
    setTimeout(() => {
        confirmationContainer.classList.remove('active');
        confirmationContainer.classList.add('flipped-out');
        successContainer.classList.add('active');
    }, 100);
}

// Return to home page
function returnToHomePage() {
    const successContainer = document.querySelector('.success-reminder-container');
    const contactContent = document.querySelector('.contact-content');
    const confirmationContainer = document.querySelector('.whatsapp-confirmation-container');
    
    // Remove all active states
    successContainer.classList.remove('active');
    contactContent.classList.remove('flipped');
    confirmationContainer.classList.remove('active');
    confirmationContainer.classList.remove('flipped-out');
    
    setTimeout(() => {
        successContainer.style.display = 'none';
        confirmationContainer.style.display = 'none';
        
        // Reset form
        if (contactForm) {
            contactForm.reset();
            const fileNameDisplay = document.querySelector('.file-name');
            if (fileNameDisplay) {
                fileNameDisplay.textContent = 'No file chosen';
                fileNameDisplay.style.color = 'var(--text-lighter)';
            }
        }
        
        // Scroll to top
        window.scrollTo({
            behavior: 'smooth',
            top: 0
        });
    }, 1200);
}

// Load success page settings from admin
function loadSuccessPageSettings() {
    const saved = localStorage.getItem('successPageData');
    if (!saved) return;
    
    const data = JSON.parse(saved);
    
    // Update success title
    const successTitle = document.querySelector('.success-title');
    if (successTitle) {
        successTitle.textContent = `✅ ${data.title}`;
    }
    
    // Update reminder card
    const reminderIcon = document.querySelector('.reminder-icon');
    const reminderTitle = document.querySelector('.reminder-card h3');
    const reminderDesc = document.querySelector('.reminder-card p');
    
    if (reminderIcon) reminderIcon.textContent = data.reminderIcon;
    if (reminderTitle) reminderTitle.textContent = data.reminderTitle;
    if (reminderDesc) reminderDesc.textContent = data.reminderDescription;
    
    // Update steps title
    const stepsTitle = document.querySelector('.reminder-steps h4');
    if (stepsTitle) {
        stepsTitle.textContent = `📋 ${data.stepsTitle}`;
    }
    
    // Update steps content
    const stepsContainer = document.querySelector('.reminder-steps');
    if (stepsContainer && data.steps) {
        const stepItems = data.steps.map((step, index) => `
            <div class="step-item">
                <span class="step-number">${index + 1}</span>
                <div class="step-content">
                    <h5>${step.title}</h5>
                    <p>${step.description}</p>
                </div>
            </div>
        `).join('');
        
        stepsContainer.innerHTML = `
            <h4>📋 ${data.stepsTitle}</h4>
            ${stepItems}
        `;
    }
    
    // Update return button
    const returnBtn = document.querySelector('.done-btn');
    if (returnBtn) {
        returnBtn.innerHTML = `🏠 ${data.returnBtnText}`;
    }
}


// Call when page loads
document.addEventListener('DOMContentLoaded', () => {
    loadSuccessPageSettings();
});


// Confirm WhatsApp Application (Actually submit the form)
async function confirmWhatsAppApplication() {
    const confirmBtn = document.querySelector('.whatsapp-confirm-btn');
    const originalText = confirmBtn ? confirmBtn.textContent : 'Confirm via WhatsApp';
    
    // Show loading state
    if (confirmBtn) {
        confirmBtn.textContent = 'Submitting...';
        confirmBtn.disabled = true;
    }
    
    showNotification('Submitting your application...');
    
    // Get form data - use more flexible selectors for dynamic form
    const nameInput = contactForm.querySelector('#apply-name') || contactForm.querySelector('input[type="text"]');
    const emailInput = contactForm.querySelector('#apply-email') || contactForm.querySelector('input[type="email"]');
    const phoneInput = contactForm.querySelector('#apply-phone') || contactForm.querySelector('input[type="tel"]');
    const ageInput = contactForm.querySelector('#apply-age') || contactForm.querySelector('input[type="number"]');
    const cityInput = contactForm.querySelector('#apply-city') || contactForm.querySelectorAll('input[type="text"]')[1];
    const jobTypeSelect = contactForm.querySelector('#apply-jobtype') || contactForm.querySelector('select');
    
    const name = nameInput ? nameInput.value : '';
    const email = emailInput ? emailInput.value : '';
    const phonePrefix = getPhonePrefix();
    const phone = phonePrefix + (phoneInput ? phoneInput.value : '');
    const age = ageInput ? ageInput.value : '';
    const city = cityInput ? cityInput.value : '';
    const jobType = jobTypeSelect ? jobTypeSelect.value : '';
    
    // Convert file to base64 for storage
    let resumeData = null;
    let resumeName = 'No file';
    
    // Find file input in dynamic form
    const dynamicFileInput = contactForm.querySelector('input[type="file"]');
    const fileInputToUse = dynamicFileInput || fileInput;
        
    console.log('📋 Form submitted');
    console.log('📎 File input element:', fileInputToUse);
    console.log('📁 Files selected:', fileInputToUse ? fileInputToUse.files : 'fileInput is null');
    console.log('🌐 User IP:', userIP, 'Country:', userCountry);
    
    if (fileInputToUse && fileInputToUse.files[0]) {
        const file = fileInputToUse.files[0];
        resumeName = file.name;
        console.log('✅ File found:', file.name, `Size: ${(file.size / 1024).toFixed(2)} KB`);
        
        const reader = new FileReader();
        reader.onload = function(e) {
            resumeData = e.target.result;
            console.log('✅ File read complete. Data length:', resumeData.length);
            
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
            
            // Check if backend is enabled and submit
            const useBackend = localStorage.getItem('useBackendAPI') === 'true';
            
            if (useBackend) {
                // Submit to backend API
                (async () => {
                    try {
                        console.log('📤 Submitting to backend API...');
                        const response = await fetch('http://localhost:3000/api/applications', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(formData)
                        });
                        const result = await response.json();
                        if (result.success) {
                            console.log('✅ Submitted to backend, ID:', result.id);
                        }
                    } catch (e) {
                        console.error('Backend failed, saving to localStorage', e);
                        // Fallback to localStorage
                        let apps = JSON.parse(localStorage.getItem('applications') || '[]');
                        formData.id = Date.now();
                        formData.timestamp = new Date().toISOString();
                        apps.unshift(formData);
                        localStorage.setItem('applications', JSON.stringify(apps));
                    }
                })();
            } else {
                // Save to localStorage
                try {
                    let applications = JSON.parse(localStorage.getItem('applications') || '[]');
                    formData.id = Date.now();
                    formData.timestamp = new Date().toISOString();
                    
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
                    console.error('❌ Error:', error);
                    if (error.name === 'QuotaExceededError') {
                        alert('存储空间不足');
                    }
                }
            }
            
            console.log('✅ Application processed');
            
            setTimeout(() => {
                contactForm.reset();
                if (fileNameDisplay) {
                    fileNameDisplay.textContent = 'No file chosen';
                    fileNameDisplay.style.color = 'var(--text-lighter)';
                }
                
                // Reset confirm button
                if (confirmBtn) {
                    confirmBtn.textContent = originalText;
                    confirmBtn.disabled = false;
                }
                
                showNotification('Application submitted successfully!');
                
                // Flip to success reminder page
                flipToSuccessPage();
            }, 1500);
        };
        // Check file size before reading (5MB limit recommended for localStorage)
        const maxSize = 5 * 1024 * 1024; // 5MB
        if (file.size > maxSize) {
            alert(`File is too large (${(file.size / 1024 / 1024).toFixed(2)} MB). Maximum recommended size is 5MB.\n\nApplication will be submitted without the CV file. Please email your CV separately.`);
            
            // Save without file data
            const formData = {
                id: Date.now(),
                name: contactForm.querySelector('#apply-name').value,
                email: contactForm.querySelector('#apply-email').value,
                phone: getPhonePrefix() + contactForm.querySelector('#apply-phone').value,
                age: contactForm.querySelector('#apply-age').value,
                city: contactForm.querySelector('#apply-city').value,
                country: userCountry,
                ip: userIP,
                jobType: contactForm.querySelector('#apply-jobtype').value,
                resume: resumeName + ' (File too large - please email)',
                resumeData: null,
                resumeType: file.type,
                fileSize: file.size,
                source: document.referrer || 'Direct',
                campaign: new URLSearchParams(window.location.search).get('utm_campaign') || 'N/A',
                status: 'new',
                timestamp: new Date().toLocaleString()
            };
            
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
            
            setTimeout(() => {
                contactForm.reset();
                if (fileNameDisplay) {
                    fileNameDisplay.textContent = 'No file chosen';
                    fileNameDisplay.style.color = 'var(--text-lighter)';
                }
                
                // Reset confirm button
                if (confirmBtn) {
                    confirmBtn.textContent = originalText;
                    confirmBtn.disabled = false;
                }
                
                showNotification('Application submitted successfully!');
                
                // Flip to success reminder page
                flipToSuccessPage();
            }, 1500);
        } else {
            console.log('📖 Starting to read file...');
            reader.readAsDataURL(file);
        }
    } else {
        // No file uploaded
        console.log('⚠️ No file selected');
        const formData = {
            name: contactForm.querySelector('#apply-name').value,
            email: contactForm.querySelector('#apply-email').value,
            phone: getPhonePrefix() + contactForm.querySelector('#apply-phone').value,
            age: contactForm.querySelector('#apply-age').value,
            city: contactForm.querySelector('#apply-city').value,
            country: userCountry,
            ip: userIP,
            jobType: contactForm.querySelector('#apply-jobtype').value,
            resume: resumeName,
            resumeData: null,
            resumeType: null,
            source: document.referrer || 'Direct',
            campaign: new URLSearchParams(window.location.search).get('utm_campaign') || 'N/A',
            status: 'new'
        };
        
        // Check if backend is enabled
        const useBackend = localStorage.getItem('useBackendAPI') === 'true';
        
        if (useBackend) {
            // Submit to backend API
            try {
                console.log('📤 Submitting to backend API (no file)...');
                const response = await fetch('http://localhost:3000/api/applications', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });
                const result = await response.json();
                if (result.success) {
                    console.log('✅ Submitted to backend, ID:', result.id);
                }
            } catch (e) {
                console.error('Backend failed, saving to localStorage', e);
                // Fallback
                let apps = JSON.parse(localStorage.getItem('applications') || '[]');
                formData.id = Date.now();
                formData.timestamp = new Date().toISOString();
                apps.unshift(formData);
                localStorage.setItem('applications', JSON.stringify(apps));
            }
        } else {
            // Save to localStorage
            let applications = JSON.parse(localStorage.getItem('applications') || '[]');
            formData.id = Date.now();
            formData.timestamp = new Date().toISOString();
            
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
            console.log('💾 Saved to localStorage');
        }
        
        setTimeout(() => {
            contactForm.reset();
            if (fileNameDisplay) {
                fileNameDisplay.textContent = 'No file chosen';
                fileNameDisplay.style.color = 'var(--text-lighter)';
            }
            
            // Reset confirm button
            const confirmBtn = document.querySelector('.whatsapp-confirm-btn');
            if (confirmBtn) {
                confirmBtn.textContent = 'Confirm via WhatsApp';
                confirmBtn.disabled = false;
            }
            
            showNotification('Application submitted successfully!');
            
            // Flip to success reminder page
            flipToSuccessPage();
        }, 1500);
    }
}

// Notification System
function showNotification(message) {
    // Remove existing notification if any
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        max-width: 300px;
        font-weight: 500;
    `;
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Scroll Animation for Cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Add fade-in animation to cards
document.querySelectorAll('.job-card, .category-card, .feature-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        navbar.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
        navbar.style.background = 'white';
    }
    
    lastScroll = currentScroll;
});

// Counter Animation for Stats
const statNumbers = document.querySelectorAll('.stat-number');
const statsSection = document.querySelector('.stats');

if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                statNumbers.forEach(stat => {
                    const target = stat.textContent;
                    animateCounter(stat, target);
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statsObserver.observe(statsSection);
}

function animateCounter(element, target) {
    const isPercentage = target.includes('%');
    const numericValue = parseInt(target.replace(/[^0-9]/g, ''));
    const duration = 2000;
    const steps = 60;
    const increment = numericValue / steps;
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= numericValue) {
            current = numericValue;
            clearInterval(timer);
        }
        element.textContent = isPercentage ? 
            Math.floor(current) + '%' : 
            Math.floor(current).toLocaleString() + '+';
    }, duration / steps);
}

// Job card hover effect
document.querySelectorAll('.job-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        const salary = card.querySelector('.salary-amount');
        if (salary) {
            salary.style.transform = 'scale(1.1)';
            salary.style.transition = 'transform 0.3s ease';
        }
    });
    
    card.addEventListener('mouseleave', () => {
        const salary = card.querySelector('.salary-amount');
        if (salary) {
            salary.style.transform = 'scale(1)';
        }
    });
});

// Add ripple effect to buttons
document.querySelectorAll('.apply-btn, .search-btn, .btn-primary, .btn-secondary').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            left: ${x}px;
            top: ${y}px;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Initialize tooltips
document.querySelectorAll('[title]').forEach(element => {
    element.addEventListener('mouseenter', function() {
        const title = this.getAttribute('title');
        if (!title) return;
        
        const tooltip = document.createElement('div');
        tooltip.className = 'custom-tooltip';
        tooltip.textContent = title;
        tooltip.style.cssText = `
            position: absolute;
            background: #1f2937;
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 6px;
            font-size: 0.85rem;
            white-space: nowrap;
            z-index: 10000;
            pointer-events: none;
        `;
        
        document.body.appendChild(tooltip);
        
        const rect = this.getBoundingClientRect();
        tooltip.style.left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2 + 'px';
        tooltip.style.top = rect.top - tooltip.offsetHeight - 8 + 'px';
        
        this.tooltipElement = tooltip;
        this.removeAttribute('title');
        this.setAttribute('data-title', title);
    });
    
    element.addEventListener('mouseleave', function() {
        if (this.tooltipElement) {
            this.tooltipElement.remove();
            const title = this.getAttribute('data-title');
            if (title) {
                this.setAttribute('title', title);
            }
        }
    });
});

// Load Contact Form Settings from admin panel
function loadContactFormSettings() {
    const saved = localStorage.getItem('contactFormData');
    if (!saved) return;
    
    const contactData = JSON.parse(saved);
    
    // Update title and subtitle
    const contactTitle = document.querySelector('.contact .section-title');
    const contactSubtitle = document.querySelector('.contact .section-subtitle');
    const contactForm = document.querySelector('.contact-form');
    
    if (contactTitle) contactTitle.textContent = contactData.title;
    if (contactSubtitle) contactSubtitle.textContent = contactData.subtitle;
    
    if (!contactForm) return;
    
    // Sort fields by order
    const sortedFields = [...contactData.fields].sort((a, b) => a.order - b.order);
    
    // Generate form HTML
    const formHTML = sortedFields.map(field => {
        let fieldHTML = '';
        
        switch (field.type) {
            case 'text':
            case 'email':
            case 'tel':
            case 'number':
                if (field.type === 'tel') {
                    // Special handling for phone number with prefix
                    fieldHTML = `
                        <div class="form-group">
                            <label for="apply-${field.id}">${field.label} ${field.required ? '<span style="color: #ef4444;">*</span>' : ''}</label>
                            <div class="phone-input-wrapper">
                                <span class="phone-prefix">${getPhonePrefix()}</span>
                                <input type="${field.type}" id="apply-${field.id}" name="apply-${field.id}" placeholder="${field.placeholder || ''}" ${field.required ? 'required' : ''}>
                            </div>
                        </div>
                    `;
                } else {
                    fieldHTML = `
                        <div class="form-group">
                            <label for="apply-${field.id}">${field.label} ${field.required ? '<span style="color: #ef4444;">*</span>' : ''}</label>
                            <input type="${field.type}" id="apply-${field.id}" name="apply-${field.id}" placeholder="${field.placeholder || ''}" ${field.required ? 'required' : ''}>
                        </div>
                    `;
                }
                break;
            case 'textarea':
                fieldHTML = `
                    <div class="form-group">
                        <label for="apply-${field.id}">${field.label} ${field.required ? '<span style="color: #ef4444;">*</span>' : ''}</label>
                        <textarea id="apply-${field.id}" name="apply-${field.id}" placeholder="${field.placeholder || ''}" rows="4" ${field.required ? 'required' : ''}></textarea>
                    </div>
                `;
                break;
            case 'select':
                fieldHTML = `
                    <div class="form-group">
                        <label for="apply-${field.id}">${field.label} ${field.required ? '<span style="color: #ef4444;">*</span>' : ''}</label>
                        <select id="apply-${field.id}" name="apply-${field.id}" ${field.required ? 'required' : ''}>
                            <option value="">Select an option</option>
                            ${field.options ? field.options.map(option => `<option value="${option}">${option}</option>`).join('') : ''}
                        </select>
                    </div>
                `;
                break;
            case 'file':
                fieldHTML = `
                    <div class="form-group">
                        <label for="apply-${field.id}">${field.label} ${field.required ? '<span style="color: #ef4444;">*</span>' : ''}</label>
                        <div class="file-upload-wrapper">
                            <input type="file" id="apply-${field.id}" name="apply-${field.id}" ${field.accept ? `accept="${field.accept}"` : ''} ${field.required ? 'required' : ''} hidden>
                            <button type="button" class="file-upload-btn" onclick="document.getElementById('apply-${field.id}').click()">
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
                            <input type="checkbox" id="apply-${field.id}" name="apply-${field.id}" ${field.required ? 'required' : ''}>
                            ${field.label} ${field.required ? '<span style="color: #ef4444;">*</span>' : ''}
                        </label>
                    </div>
                `;
                break;
            case 'date':
                fieldHTML = `
                    <div class="form-group">
                        <label for="apply-${field.id}">${field.label} ${field.required ? '<span style="color: #ef4444;">*</span>' : ''}</label>
                        <input type="date" id="apply-${field.id}" name="apply-${field.id}" ${field.required ? 'required' : ''}>
                    </div>
                `;
                break;
        }
        
        return fieldHTML;
    }).join('');
    
    // Add submit button
    const submitButton = `
        <div class="form-group">
            <button type="submit" class="submit-btn">${contactData.submitText}</button>
        </div>
    `;
    
    contactForm.innerHTML = formHTML + submitButton;
    
    // Update phone prefix display
    updatePhonePrefixDisplay();
    
    // Add file upload event listeners
    attachFileUploadListeners();
    
    console.log('✅ Contact form settings loaded');
}

// Add file upload event listeners for dynamic form
function attachFileUploadListeners() {
    const fileInputs = document.querySelectorAll('input[type="file"]');
    fileInputs.forEach(input => {
        input.addEventListener('change', function() {
            const fileName = this.files[0] ? this.files[0].name : 'No file chosen';
            const fileSpan = this.parentElement.querySelector('.file-name');
            if (fileSpan) {
                fileSpan.textContent = fileName;
            }
        });
    });
}

console.log('✅ JobHub initialized successfully!');