/**
 * Pea Wardrobe (豌豆衣柜) - 静态支持与法务站点轻量脚本
 * 仅用于：1) 复制联系邮箱提示；2) 技术支持页 FAQ 分类筛选
 */
(function () {
  'use strict';

  var toastTimer = null;

  function showToast(message) {
    var toast = document.getElementById('pea-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'pea-toast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    toastTimer = setTimeout(function () {
      toast.classList.remove('show');
    }, 2400);
  }

  function fallbackCopy(text) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(textarea);
    return ok;
  }

  function initCopyEmail() {
    var buttons = document.querySelectorAll('[data-copy-email]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var email = btn.getAttribute('data-copy-email') || '';
        if (!email) return;

        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(email).then(
            function () {
              showToast('已复制邮箱：' + email);
            },
            function () {
              if (fallbackCopy(email)) {
                showToast('已复制邮箱：' + email);
              } else {
                showToast('请手动复制邮箱：' + email);
              }
            }
          );
        } else if (fallbackCopy(email)) {
          showToast('已复制邮箱：' + email);
        } else {
          showToast('请手动复制邮箱：' + email);
        }
      });
    });
  }

  function initFaqFilter() {
    var filterButtons = document.querySelectorAll('[data-faq-filter]');
    var faqItems = document.querySelectorAll('.faq-item[data-category]');
    if (!filterButtons.length || !faqItems.length) return;

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var selected = btn.getAttribute('data-faq-filter') || 'all';

        filterButtons.forEach(function (other) {
          var isActive = other === btn;
          other.classList.toggle('active', isActive);
          other.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });

        faqItems.forEach(function (item) {
          var cat = item.getAttribute('data-category') || '';
          var visible = selected === 'all' || cat === selected;
          if (visible) {
            item.removeAttribute('hidden');
          } else {
            item.setAttribute('hidden', '');
          }
        });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initCopyEmail();
    initFaqFilter();
  });
})();
