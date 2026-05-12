// 导航栏加载器 - 直接插入预存的导航栏HTML
(function() {
    function insertNavbar() {
        var container = document.getElementById('navbar-container');
        if (!container) {
            console.error('Navbar container not found');
            return;
        }
        
        // 直接插入预存的HTML（不需要外部加载）
        if (window.navbarHTML) {
            container.innerHTML = window.navbarHTML;
            console.log('Navbar inserted successfully');
            
            // 处理导航栏的激活状态
            var currentPage = window.location.pathname.split('/').pop() || 'index.html';
            var navMap = {
                'index.html': 'index',
                'assessment.html': 'assessment',
                'course.html': 'course',
                'cases.html': 'cases',
                'about.html': 'about',
                'ai-research.html': 'ai-research',
                'ai-talent.html': 'ai-talent',
                'consulting.html': 'consulting'
            };
            var currentNav = navMap[currentPage];
            if (currentNav) {
                var navItems = document.querySelectorAll('[data-nav]');
                navItems.forEach(function(item) {
                    if (item.getAttribute('data-nav') === currentNav) {
                        item.classList.add('nav-active');
                        item.classList.remove('hover:text-[#ff1445]');
                    }
                });
            }
        } else {
            console.error('Navbar HTML not found in window.navbarHTML');
            container.innerHTML = '<div style="padding: 15px; background: #ffebee; text-align: center; color: #c62828;">导航栏加载失败，请刷新页面</div>';
        }
    }
    
    // 立即执行
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', insertNavbar);
    } else {
        insertNavbar();
    }
})();