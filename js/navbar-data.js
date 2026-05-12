// 导航栏HTML内容 - 直接嵌入避免加载问题
window.navbarHTML = `
<nav id="shared-navbar" class="fixed w-full z-50 top-0 transition-all duration-300 glass-panel border-x-0 border-t-0 rounded-none">
    <style>
        .nav-active {
            color: #ff1445 !important;
            font-weight: 600;
            position: relative;
        }
        .nav-active::after {
            content: '';
            position: absolute;
            left: 0;
            bottom: -0.25rem;
            width: 100%;
            height: 2px;
            background-color: #ff1445;
        }
        @keyframes ringing {
            0% { transform: rotate(0); }
            10% { transform: rotate(15deg); }
            20% { transform: rotate(-15deg); }
            30% { transform: rotate(15deg); }
            40% { transform: rotate(-15deg); }
            50% { transform: rotate(0); }
            100% { transform: rotate(0); }
        }
        .animate-ringing {
            animation: ringing 2s ease-in-out infinite;
            display: inline-block;
        }
    </style>
    <div class="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        <a href="index.html" class="flex items-center space-x-1">
            <img src="51logo.png" alt="51CTO" class="h-10">
            <span class="text-xl font-bold text-[#ff1445]">企业学院</span>
        </a>
        <div class="hidden lg:flex items-center space-x-6 text-sm font-medium text-gray-700">
            <a href="index.html" data-nav="index" class="hover:text-[#ff1445] transition-colors">首页</a>
            <a href="ai-talent.html" data-nav="ai-talent" class="hover:text-[#ff1445] transition-colors">AI人才</a>
            <a href="consulting.html" data-nav="consulting" class="hover:text-[#ff1445] transition-colors">人才咨询</a>
            <a href="assessment.html" data-nav="assessment" class="hover:text-[#ff1445] transition-colors">AI测评</a>
            <div class="relative group">
                <a href="#" data-nav="online-learning" class="hover:text-[#ff1445] transition-colors flex items-center gap-1 py-4">
                    在线学习 <i class="fas fa-chevron-down text-xs transition-transform group-hover:rotate-180"></i>
                </a>
                <div class="dropdown-menu fixed left-0 right-0 top-[72px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-40">
                    <div class="bg-white shadow-xl border-t border-gray-100 py-8">
                        <div class="max-w-5xl mx-auto px-6">
                            <div class="flex justify-center gap-4">
                                <a href="#" class="flex flex-col items-center p-4 rounded-xl hover:bg-red-50 transition-colors group/item min-w-[140px]">
                                    <div class="w-14 h-14 rounded-xl bg-red-50 flex items-center justify-center text-[#ff1445] mb-3 group-hover/item:bg-[#ff1445] group-hover/item:text-white transition-colors">
                                        <i class="fas fa-book-open text-xl"></i>
                                    </div>
                                    <span class="text-sm font-medium text-gray-800">在线课程内容</span>
                                </a>
                                <a href="#" class="flex flex-col items-center p-4 rounded-xl hover:bg-red-50 transition-colors group/item min-w-[140px]">
                                    <div class="w-14 h-14 rounded-xl bg-red-50 flex items-center justify-center text-[#ff1445] mb-3 group-hover/item:bg-[#ff1445] group-hover/item:text-white transition-colors">
                                        <i class="fas fa-chart-line text-xl"></i>
                                    </div>
                                    <span class="text-sm font-medium text-gray-800">在线运营服务</span>
                                </a>
                                <a href="#" class="flex flex-col items-center p-4 rounded-xl hover:bg-red-50 transition-colors group/item min-w-[140px]">
                                    <div class="w-14 h-14 rounded-xl bg-red-50 flex items-center justify-center text-[#ff1445] mb-3 group-hover/item:bg-[#ff1445] group-hover/item:text-white transition-colors">
                                        <i class="fas fa-briefcase text-xl"></i>
                                    </div>
                                    <span class="text-sm font-medium text-gray-800">客户案例</span>
                                </a>
                                <a href="#" class="flex flex-col items-center p-4 rounded-xl hover:bg-red-50 transition-colors group/item min-w-[140px]">
                                    <div class="w-14 h-14 rounded-xl bg-red-50 flex items-center justify-center text-[#ff1445] mb-3 group-hover/item:bg-[#ff1445] group-hover/item:text-white transition-colors">
                                        <i class="fas fa-graduation-cap text-xl"></i>
                                    </div>
                                    <span class="text-sm font-medium text-gray-800">在线训练营</span>
                                </a>
                                <a href="#" class="flex flex-col items-center p-4 rounded-xl hover:bg-red-50 transition-colors group/item min-w-[140px]">
                                    <div class="w-14 h-14 rounded-xl bg-red-50 flex items-center justify-center text-[#ff1445] mb-3 group-hover/item:bg-[#ff1445] group-hover/item:text-white transition-colors">
                                        <i class="fas fa-certificate text-xl"></i>
                                    </div>
                                    <span class="text-sm font-medium text-gray-800">IT职业认证</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="relative group">
                <a href="javascript:void(0);" data-nav="course" class="hover:text-[#ff1445] transition-colors flex items-center gap-1 py-4">
                    定制课程 <i class="fas fa-chevron-down text-xs transition-transform group-hover:rotate-180"></i>
                </a>
                <div class="dropdown-menu fixed left-0 right-0 top-[72px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-40">
                    <div class="bg-white shadow-xl border-t border-gray-100 py-8">
                        <div class="max-w-3xl mx-auto px-6">
                            <div class="flex justify-center gap-4">
                                <a href="course.html" class="flex flex-col items-center p-4 rounded-xl hover:bg-red-50 transition-colors group/item min-w-[140px]">
                                    <div class="w-14 h-14 rounded-xl bg-red-50 flex items-center justify-center text-[#ff1445] mb-3 group-hover/item:bg-[#ff1445] group-hover/item:text-white transition-colors">
                                        <i class="fas fa-laptop-code text-xl"></i>
                                    </div>
                                    <span class="text-sm font-medium text-gray-800">实战课程</span>
                                </a>
                                <a href="pro-certification.html" class="flex flex-col items-center p-4 rounded-xl hover:bg-red-50 transition-colors group/item min-w-[140px]">
                                    <div class="w-14 h-14 rounded-xl bg-red-50 flex items-center justify-center text-[#ff1445] mb-3 group-hover/item:bg-[#ff1445] group-hover/item:text-white transition-colors">
                                        <i class="fas fa-award text-xl"></i>
                                    </div>
                                    <span class="text-sm font-medium text-gray-800">职业认证课程</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <a href="ai-research.html" data-nav="ai-research" class="hover:text-[#ff1445] transition-colors">AI智研会</a>
            <a href="cases.html" data-nav="cases" class="hover:text-[#ff1445] transition-colors">客户案例</a>
            <a href="about.html" data-nav="about" class="hover:text-[#ff1445] transition-colors">关于我们</a>
        </div>
        <div class="hidden lg:flex items-center space-x-4">
            <div class="flex items-center text-sm font-medium text-gray-700 border border-[#ff1445] rounded px-3 py-1.5">
                <i class="fas fa-phone-alt mr-2 text-[#ff1445] text-xs animate-ringing"></i>
                <span>400-101-1651</span>
            </div>
            <a href="#" class="bg-[#ff1445] text-white hover:shadow-[0_0_20px_rgba(255,20,69,0.4)] transition-all hover:-translate-y-0.5 px-6 py-2 rounded-md font-semibold text-sm">申请试用</a>
            <div class="relative group">
                <a href="#" class="text-sm font-medium text-gray-500 hover:text-[#ff1445] transition-colors flex items-center gap-1 py-4">
                    51CTO <i class="fas fa-chevron-down text-xs transition-transform group-hover:rotate-180"></i>
                </a>
                <div class="dropdown-menu absolute right-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div class="bg-white rounded-xl py-3 min-w-[160px] shadow-xl border border-gray-100">
                        <a href="#" class="block px-5 py-3 text-base font-medium text-gray-800 hover:text-[#ff1445] hover:bg-red-50 transition-colors text-center">51CTO学堂</a>
                        <a href="#" class="block px-5 py-3 text-base font-medium text-gray-800 hover:text-[#ff1445] hover:bg-red-50 transition-colors text-center">51CTO精培</a>
                        <a href="#" class="block px-5 py-3 text-base font-medium text-gray-800 hover:text-[#ff1445] hover:bg-red-50 transition-colors text-center">51CTO媒体</a>
                        <a href="#" class="block px-5 py-3 text-base font-medium text-gray-800 hover:text-[#ff1445] hover:bg-red-50 transition-colors text-center">51CTO博客</a>
                    </div>
                </div>
            </div>
        </div>
        <button id="mobileMenuBtn" class="lg:hidden p-2 text-gray-700 hover:text-[#ff1445] transition-colors">
            <i class="fas fa-bars text-xl"></i>
        </button>
    </div>
</nav>
`;
