/* ==========================================================
   Noople Noodle House - script.js
   全站脚本：每个功能用一个立即执行函数包起来，
   当前页面没有对应元素时自动跳过。
========================================================== */

// ===== 占位链接（Order Now、社交图标等，暂未连接） =====
// 链接地址确定后，把 href="#" 换成正式网址即可，这里会自动不再拦截。
(function () {
  var links = document.querySelectorAll('a[href="#"]');

  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function (e) {
      e.preventDefault();
    });
  }
})();


// ===== 手机端导航栏（汉堡菜单） =====
(function () {
  var toggle = document.getElementById('nav_toggle');
  var mobile = document.getElementById('nav_mobile');
  if (!toggle || !mobile) return;

  var is_open = false;
  var desktop_query = window.matchMedia('(min-width: 1200px)');

  function setOpen(next) {
    is_open = next;
    mobile.classList.toggle('is_open', is_open);
    document.body.classList.toggle('is_locked', is_open);
    toggle.setAttribute('aria-expanded', is_open ? 'true' : 'false');
    toggle.setAttribute('aria-label', is_open ? 'Close menu' : 'Open menu');
  }

  toggle.addEventListener('click', function () {
    setOpen(!is_open);
  });

  // 点击菜单里的链接后自动关闭
  mobile.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });

  // 按 Esc 关闭
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && is_open) {
      setOpen(false);
      toggle.focus();
    }
  });

  // 屏幕变宽回到电脑端时自动关闭
  function onScreenChange() {
    if (desktop_query.matches && is_open) setOpen(false);
  }

  if (desktop_query.addEventListener) desktop_query.addEventListener('change', onScreenChange);
  else desktop_query.addListener(onScreenChange);
})();


// ===== 首页轮播 =====
(function () {
  var track = document.getElementById('hero_slider_track');
  if (!track) return;

  var slides = track.querySelectorAll('.hero_slide');
  var prev_btn = document.getElementById('hero_prev');
  var next_btn = document.getElementById('hero_next');
  var dots_box = document.getElementById('hero_dots');
  var section = document.getElementById('hero_section');

  var current = 0;
  var timer = null;
  var interval_ms = 5000;
  var dots = [];
  var reduce_motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (slides.length < 2) return;

  // 生成小圆点
  for (var i = 0; i < slides.length; i++) {
    var dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'hero_dot';
    dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
    dot.setAttribute('data-index', i);
    dots_box.appendChild(dot);
    dots.push(dot);
  }

  function goTo(index) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;

    slides[current].classList.remove('is_active');
    slides[current].setAttribute('aria-hidden', 'true');
    dots[current].classList.remove('is_active');

    current = index;

    slides[current].classList.add('is_active');
    slides[current].setAttribute('aria-hidden', 'false');
    dots[current].classList.add('is_active');
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  function restart() {
    stop();
    if (!reduce_motion) timer = setInterval(next, interval_ms);
  }

  if (next_btn) next_btn.addEventListener('click', function () { next(); restart(); });
  if (prev_btn) prev_btn.addEventListener('click', function () { prev(); restart(); });

  dots_box.addEventListener('click', function (e) {
    var target = e.target.closest('.hero_dot');
    if (!target) return;
    goTo(Number(target.getAttribute('data-index')));
    restart();
  });

  // 鼠标悬停时暂停
  section.addEventListener('mouseenter', stop);
  section.addEventListener('mouseleave', restart);

  // 手机端左右滑动
  var touch_x = null;

  section.addEventListener('touchstart', function (e) {
    touch_x = e.touches[0].clientX;
  }, { passive: true });

  section.addEventListener('touchend', function (e) {
    if (touch_x === null) return;
    var distance = e.changedTouches[0].clientX - touch_x;
    if (Math.abs(distance) > 40) {
      if (distance < 0) next();
      else prev();
      restart();
    }
    touch_x = null;
  });

  // 切换到其他标签页时暂停
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop();
    else restart();
  });

  for (var j = 0; j < slides.length; j++) {
    slides[j].setAttribute('aria-hidden', 'true');
  }

  slides[0].classList.remove('is_active');
  goTo(0);
  restart();
})();


// ===== 进入动画（滚动到可见区域时淡入） =====
(function () {
  var items = document.querySelectorAll('.fade_item');
  if (!items.length) return;

  function showAll() {
    for (var i = 0; i < items.length; i++) items[i].classList.add('is_visible');
  }

  if (!('IntersectionObserver' in window)) {
    showAll();
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].isIntersecting) {
        entries[i].target.classList.add('is_visible');
        observer.unobserve(entries[i].target);
      }
    }
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  for (var i = 0; i < items.length; i++) observer.observe(items[i]);
})();


// ===== 相册大图浏览 =====
(function () {
  var items = document.querySelectorAll('.photo_item');
  var box = document.getElementById('lightbox');
  if (!items.length || !box) return;

  var img = document.getElementById('lightbox_img');
  var counter = document.getElementById('lightbox_counter');
  var close_btn = document.getElementById('lightbox_close');
  var prev_btn = document.getElementById('lightbox_prev');
  var next_btn = document.getElementById('lightbox_next');

  var current = 0;
  var is_open = false;
  var last_focus = null;
  var touch_x = null;

  function show(index) {
    if (index < 0) index = items.length - 1;
    if (index >= items.length) index = 0;
    current = index;

    var source = items[current].querySelector('img');
    img.src = source.getAttribute('src');
    img.alt = source.alt;
    img.className = 'lightbox_img' + (source.classList.contains('is_placeholder') ? ' is_placeholder' : '');
    counter.textContent = (current + 1) + ' / ' + items.length;
  }

  function open(index) {
    last_focus = document.activeElement;
    show(index);
    is_open = true;
    box.classList.add('is_open');
    box.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is_locked');
    close_btn.focus();
  }

  function closeBox() {
    is_open = false;
    box.classList.remove('is_open');
    box.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is_locked');
    if (last_focus) last_focus.focus();
  }

  for (var i = 0; i < items.length; i++) {
    items[i].setAttribute('data-index', i);
    items[i].addEventListener('click', function () {
      open(Number(this.getAttribute('data-index')));
    });
  }

  close_btn.addEventListener('click', closeBox);
  prev_btn.addEventListener('click', function () { show(current - 1); });
  next_btn.addEventListener('click', function () { show(current + 1); });

  // 点击黑色背景关闭
  box.addEventListener('click', function (e) {
    if (e.target === box) closeBox();
  });

  // 键盘：Esc 关闭，左右键切换，Tab 不跑出大图
  document.addEventListener('keydown', function (e) {
    if (!is_open) return;

    if (e.key === 'Escape') closeBox();
    else if (e.key === 'ArrowLeft') show(current - 1);
    else if (e.key === 'ArrowRight') show(current + 1);
    else if (e.key === 'Tab') {
      var buttons = [close_btn, prev_btn, next_btn];
      var position = buttons.indexOf(document.activeElement);
      e.preventDefault();
      if (e.shiftKey) position = position <= 0 ? buttons.length - 1 : position - 1;
      else position = position >= buttons.length - 1 ? 0 : position + 1;
      buttons[position].focus();
    }
  });

  // 手机端左右滑动
  box.addEventListener('touchstart', function (e) {
    touch_x = e.touches[0].clientX;
  }, { passive: true });

  box.addEventListener('touchend', function (e) {
    if (touch_x === null) return;
    var distance = e.changedTouches[0].clientX - touch_x;
    if (Math.abs(distance) > 40) {
      if (distance < 0) show(current + 1);
      else show(current - 1);
    }
    touch_x = null;
  });
})();
