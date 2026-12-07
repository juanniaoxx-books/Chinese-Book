(function () {
    'use strict';

    if (window.__academicCollapsibleInit) return;
    window.__academicCollapsibleInit = true;

    /**
     * 初始化所有可折叠卡片
     * 支持动态添加内容后重新调用 initCollapsibles()
     */
    function initCollapsibles() {
        document.querySelectorAll('.collapsible').forEach(function (el) {
            // 避免重复绑定
            if (el.dataset.academicInitialized === 'true') return;
            
            var header = el.querySelector('.collapsible-header');
            var toggle = el.querySelector('.collapsible-toggle');
            var content = el.querySelector('.collapsible-content');

            if (!header || !content) return;

            // 初始计算并设置max-height
            var setInitialHeight = function() {
                if (!content.classList.contains('collapsed')) {
                    content.style.maxHeight = content.scrollHeight + 'px';
                } else {
                    content.style.maxHeight = '0px';
                }
            };
            
            // 延迟执行以确保内容渲染完成
            setTimeout(setInitialHeight, 0);

            // 折叠功能
            function collapse() {
                content.classList.add('collapsed');
                content.style.maxHeight = '0px';
                if (toggle) {
                    toggle.classList.add('collapsed');
                    var span = toggle.querySelector('span:first-child');
                    if (span) span.textContent = '展开';
                }
            }

            // 展开功能
            function expand() {
                content.classList.remove('collapsed');
                // 强制重绘后设置高度
                content.style.maxHeight = content.scrollHeight + 'px';
                if (toggle) {
                    toggle.classList.remove('collapsed');
                    var span = toggle.querySelector('span:first-child');
                    if (span) span.textContent = '收起';
                }
            }

            // 监听header点击
            header.addEventListener('click', function (e) {
                // 防止点击toggle时触发两次
                if (toggle && toggle.contains(e.target)) return;
                
                if (content.classList.contains('collapsed')) {
                    expand();
                } else {
                    collapse();
                }
            });

            // 监听toggle按钮点击
            if (toggle) {
                toggle.addEventListener('click', function (e) {
                    e.stopPropagation();
                    if (content.classList.contains('collapsed')) {
                        expand();
                    } else {
                        collapse();
                    }
                });
            }
            
            // 标记已初始化
            el.dataset.academicInitialized = 'true';
        });
    }

    // 监听窗口resize时重新计算展开内容的高度
    function handleResize() {
        document.querySelectorAll('.collapsible-content:not(.collapsed)').forEach(function(content) {
            content.style.maxHeight = content.scrollHeight + 'px';
        });
    }

    // 导出全局方法，供动态添加内容后重新初始化
    window.initAcademicCollapsibles = initCollapsibles;
    window.refreshCollapsibleHeights = handleResize;

    // DOM加载完成后初始化
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCollapsibles);
        window.addEventListener('resize', handleResize);
    } else {
        initCollapsibles();
        window.addEventListener('resize', handleResize);
    }
})();