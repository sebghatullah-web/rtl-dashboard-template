// RTL Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle functionality
    const toggleButton = document.createElement('button');
    toggleButton.innerHTML = '<i class="fas fa-bars"></i>';
    toggleButton.className = 'mobile-menu-toggle';
    toggleButton.onclick = toggleSidebar;
    
    document.querySelector('.header-container').appendChild(toggleButton);

    // Add mobile menu toggle styles
    const style = document.createElement('style');
    style.textContent = `
        .mobile-menu-toggle {
            display: none;
            background: none;
            border: none;
            color: var(--text-color);
            font-size: 1.5rem;
            cursor: pointer;
            padding: 10px;
            border-radius: 8px;
            transition: background-color 0.3s ease;
        }
        
        .mobile-menu-toggle:hover {
            background-color: var(--bg-color);
        }
        
        @media (max-width: 768px) {
            .mobile-menu-toggle {
                display: block;
            }
        }
    `;
    document.head.appendChild(style);

    // Sidebar navigation active state
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Remove active class from all links
            navLinks.forEach(l => l.parentElement.classList.remove('active'));
            // Add active class to clicked link
            this.parentElement.classList.add('active');
        });
    });

    // Search functionality
    const searchInput = document.querySelector('.search-box input');
    searchInput.addEventListener('keyup', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        if (searchTerm.length > 0) {
            // Simple search highlighting (for demo purposes)
            console.log('Searching for:', searchTerm);
        }
    });

    // Chart placeholder interaction
    const chartPlaceholder = document.querySelector('.chart-placeholder');
    chartPlaceholder.addEventListener('click', function() {
        this.innerHTML = '<p>رسم بياني تفاعلي قيد التطوير...</p>';
        setTimeout(() => {
            this.innerHTML = '<p>مساحة الرسم البياني</p>';
        }, 2000);
    });

    // Status update simulation
    setInterval(updateStatus, 10000);
});

function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('active');
}

function updateStatus() {
    const statuses = document.querySelectorAll('.status');
    statuses.forEach(status => {
        const currentStatus = status.textContent;
        if (currentStatus === 'نشط') {
            status.textContent = 'معلق';
            status.className = 'status pending';
        } else if (currentStatus === 'معلق') {
            status.textContent = 'غير نشط';
            status.className = 'status inactive';
        } else {
            status.textContent = 'نشط';
            status.className = 'status active';
        }
    });
}

// RTL language switcher (demo functionality)
function switchLanguage(lang) {
    const html = document.documentElement;
    if (lang === 'ar') {
        html.lang = 'ar';
        html.dir = 'rtl';
        updateTextContent('ar');
    } else {
        html.lang = 'en';
        html.dir = 'ltr';
        updateTextContent('en');
    }
}

function updateTextContent(lang) {
    const translations = {
        ar: {
            dashboard: 'لوحة التحكم',
            menu: 'القائمة',
            home: 'الرئيسية',
            users: 'المستخدمين',
            reports: 'التقارير',
            settings: 'الإعدادات',
            documents: 'المستندات',
            statistics: 'الإحصائيات',
            welcome: 'مرحباً بكم في لوحة التحكم الخاصة بكم',
            newUsers: 'المستخدمين الجدد',
            sales: 'المبيعات',
            revenue: 'الإيرادات',
            comments: 'التعليقات',
            siteStats: 'إحصائيات الموقع',
            recentActivity: 'أحدث النشاطات',
            name: 'الاسم',
            email: 'البريد الإلكتروني',
            date: 'التاريخ',
            status: 'الحالة',
            privacy: 'سياسة الخصوصية',
            terms: 'شروط الاستخدام',
            contact: 'اتصل بنا',
            copyright: 'جميع الحقوق محفوظة'
        },
        en: {
            dashboard: 'Dashboard',
            menu: 'Menu',
            home: 'Home',
            users: 'Users',
            reports: 'Reports',
            settings: 'Settings',
            documents: 'Documents',
            statistics: 'Statistics',
            welcome: 'Welcome to your dashboard',
            newUsers: 'New Users',
            sales: 'Sales',
            revenue: 'Revenue',
            comments: 'Comments',
            siteStats: 'Site Statistics',
            recentActivity: 'Recent Activity',
            name: 'Name',
            email: 'Email',
            date: 'Date',
            status: 'Status',
            privacy: 'Privacy Policy',
            terms: 'Terms of Use',
            contact: 'Contact Us',
            copyright: 'All rights reserved'
        }
    };

    if (lang === 'ar') {
        document.querySelector('.logo span').textContent = translations.ar.dashboard;
        document.querySelector('.sidebar-header h3').textContent = translations.ar.menu;
        document.querySelectorAll('.sidebar-nav a span')[0].textContent = translations.ar.home;
        document.querySelectorAll('.sidebar-nav a span')[1].textContent = translations.ar.users;
        document.querySelectorAll('.sidebar-nav a span')[2].textContent = translations.ar.reports;
        document.querySelectorAll('.sidebar-nav a span')[3].textContent = translations.ar.settings;
        document.querySelectorAll('.sidebar-nav a span')[4].textContent = translations.ar.documents;
        document.querySelectorAll('.sidebar-nav a span')[5].textContent = translations.ar.statistics;
        document.querySelector('.page-header h1').textContent = translations.ar.dashboard;
        document.querySelector('.page-header p').textContent = translations.ar.welcome;
        document.querySelectorAll('.card-content h3')[0].textContent = translations.ar.newUsers;
        document.querySelectorAll('.card-content h3')[1].textContent = translations.ar.sales;
        document.querySelectorAll('.card-content h3')[2].textContent = translations.ar.revenue;
        document.querySelectorAll('.card-content h3')[3].textContent = translations.ar.comments;
        document.querySelector('.chart-container h3').textContent = translations.ar.siteStats;
        document.querySelector('.table-container h3').textContent = translations.ar.recentActivity;
        document.querySelectorAll('th')[0].textContent = translations.ar.name;
        document.querySelectorAll('th')[1].textContent = translations.ar.email;
        document.querySelectorAll('th')[2].textContent = translations.ar.date;
        document.querySelectorAll('th')[3].textContent = translations.ar.status;
        document.querySelectorAll('.footer-links a')[0].textContent = translations.ar.privacy;
        document.querySelectorAll('.footer-links a')[1].textContent = translations.ar.terms;
        document.querySelectorAll('.footer-links a')[2].textContent = translations.ar.contact;
        document.querySelector('.footer p').innerHTML = '&copy; 2024 ' + translations.ar.dashboard + '. ' + translations.ar.copyright + '.';
    } else {
        document.querySelector('.logo span').textContent = translations.en.dashboard;
        document.querySelector('.sidebar-header h3').textContent = translations.en.menu;
        document.querySelectorAll('.sidebar-nav a span')[0].textContent = translations.en.home;
        document.querySelectorAll('.sidebar-nav a span')[1].textContent = translations.en.users;
        document.querySelectorAll('.sidebar-nav a span')[2].textContent = translations.en.reports;
        document.querySelectorAll('.sidebar-nav a span')[3].textContent = translations.en.settings;
        document.querySelectorAll('.sidebar-nav a span')[4].textContent = translations.en.documents;
        document.querySelectorAll('.sidebar-nav a span')[5].textContent = translations.en.statistics;
        document.querySelector('.page-header h1').textContent = translations.en.dashboard;
        document.querySelector('.page-header p').textContent = translations.en.welcome;
        document.querySelectorAll('.card-content h3')[0].textContent = translations.en.newUsers;
        document.querySelectorAll('.card-content h3')[1].textContent = translations.en.sales;
        document.querySelectorAll('.card-content h3')[2].textContent = translations.en.revenue;
        document.querySelectorAll('.card-content h3')[3].textContent = translations.en.comments;
        document.querySelector('.chart-container h3').textContent = translations.en.siteStats;
        document.querySelector('.table-container h3').textContent = translations.en.recentActivity;
        document.querySelectorAll('th')[0].textContent = translations.en.name;
        document.querySelectorAll('th')[1].textContent = translations.en.email;
        document.querySelectorAll('th')[2].textContent = translations.en.date;
        document.querySelectorAll('th')[3].textContent = translations.en.status;
        document.querySelectorAll('.footer-links a')[0].textContent = translations.en.privacy;
        document.querySelectorAll('.footer-links a')[1].textContent = translations.en.terms;
        document.querySelectorAll('.footer-links a')[2].textContent = translations.en.contact;
        document.querySelector('.footer p').innerHTML = '&copy; 2024 ' + translations.en.dashboard + '. ' + translations.en.copyright + '.';
    }
}