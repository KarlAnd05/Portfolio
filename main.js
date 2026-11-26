/* Karl Andraos — portfolio interactions (no libraries).
   Everything here is an enhancement: with scripts off, every job, project and tool is still on the page. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var hasIO = 'IntersectionObserver' in window;

  /* ---------- nav: mark the section being read ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.nav__plates a[href^="#"]'));
  var tabFor = {};
  tabs.forEach(function (a) { tabFor[a.getAttribute('href').slice(1)] = a; });

  function markTab(id) {
    tabs.forEach(function (a) { a.removeAttribute('aria-current'); });
    var a = tabFor[id];
    if (a) {
      a.setAttribute('aria-current', 'true');
      // keep the lit plate in view on phones, where the plates scroll sideways
      var strip = a.closest('nav');
      if (strip && strip.scrollWidth > strip.clientWidth) {
        var r = a.getBoundingClientRect(), s = strip.getBoundingClientRect();
        if (r.left < s.left || r.right > s.right) strip.scrollLeft += r.left - s.left - 8;
      }
    }
  }

  if (hasIO) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        // Proof belongs to no tab; the hero clears the marker
        markTab(e.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['work', 'experience', 'stack', 'proof', 'contact'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
    var hero = document.querySelector('.hero');
    if (hero) spy.observe(hero);
  }

  /* ---------- experience: the job list lights its stop and draws the route to it ---------- */
  var map = document.querySelector('[data-map]');
  var stations = Array.prototype.slice.call(document.querySelectorAll('.station'));
  if (map && stations.length) {
    var legs = Array.prototype.slice.call(map.querySelectorAll('.leg'));
    var pins = Array.prototype.slice.call(map.querySelectorAll('.pin'));
    var current = 2; // Brain SARL, today

    legs.forEach(function (leg) {
      var len = leg.getTotalLength();
      leg.dataset.len = String(len);
      leg.style.strokeDasharray = leg.classList.contains('leg--next') ? '' : len + ' ' + len;
    });

    function setLegs(index, animate) {
      legs.forEach(function (leg, i) {
        var next = leg.classList.contains('leg--next');
        leg.style.transition = animate && !reduceMotion.matches ? 'stroke-dashoffset .9s cubic-bezier(.16,1,.3,1), opacity .4s' : 'none';
        if (next) { leg.style.opacity = index >= 3 ? '1' : '.35'; return; }
        leg.style.strokeDashoffset = i < index ? '0' : leg.dataset.len;
      });
    }

    function showStop(index, animate) {
      current = index;
      stations.forEach(function (s, i) { s.classList.toggle('is-current', i === index); });
      pins.forEach(function (p, i) { p.classList.toggle('is-on', i === index); });
      setLegs(index, animate !== false);
    }

    // Today's stop stays lit; the route itself draws in the first time the map is seen.
    setLegs(0, false);
    var drawn = false;
    function firstDraw() {
      if (drawn) return;
      drawn = true;
      showStop(2, true);
    }
    if (hasIO) {
      new IntersectionObserver(function (entries, io) {
        if (entries.some(function (e) { return e.isIntersecting; })) { firstDraw(); io.disconnect(); }
      }, { threshold: 0.3 }).observe(map);
    } else {
      showStop(2, false);
    }

    stations.forEach(function (s, i) {
      s.addEventListener('mouseenter', function () { if (drawn && current !== i) showStop(i); });
      s.addEventListener('focusin', function () { if (current !== i) { drawn = true; showStop(i); } });
    });

    // Reading down the list moves the lit stop with you.
    if (hasIO) {
      var reader = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting || !drawn) return;
          var i = stations.indexOf(e.target);
          if (i !== -1 && i !== current) showStop(i);
        });
      }, { rootMargin: '-40% 0px -55% 0px' });
      stations.forEach(function (s) { reader.observe(s); });
    }
  }

  /* ---------- stack: pick a tool, see where it was used ---------- */
  var usage = document.getElementById('usage');
  var aside = document.querySelector('.stack__aside');
  var tools = Array.prototype.slice.call(document.querySelectorAll('.tool[data-tech]'));
  var narrow = window.matchMedia('(max-width: 900px)');

  function placeUsage(button) {
    if (!usage || !aside) return;
    if (narrow.matches) {
      var group = button ? button.closest('.toolgroup') : null;
      if (!group) {
        var pressed = document.querySelector('.tool[aria-pressed="true"]');
        group = pressed ? pressed.closest('.toolgroup') : document.querySelector('.toolgroup');
      }
      if (group && group.nextElementSibling !== usage) group.after(usage);
      usage.classList.add('usage--inline');
    } else {
      if (usage.parentElement !== aside) aside.appendChild(usage);
      usage.classList.remove('usage--inline');
    }
  }

  function showUsage(key) {
    var tpl = document.querySelector('.usage-data template[data-for="' + key + '"]');
    if (!tpl || !usage) return;
    usage.querySelector('[data-usage-name]').textContent = tpl.getAttribute('data-name');
    var list = usage.querySelector('[data-usage-list]');
    list.textContent = '';
    list.appendChild(tpl.content.cloneNode(true));
    usage.classList.remove('is-swapping');
    void usage.offsetWidth; // restart the settle animation
    usage.classList.add('is-swapping');
  }

  tools.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-tech');
      // SQL Server sits in two groups: both copies light together.
      tools.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-tech') === key)); });
      showUsage(key);
      placeUsage(btn);
    });
  });

  if (usage) {
    placeUsage(null);
    if (narrow.addEventListener) narrow.addEventListener('change', function () { placeUsage(null); });
  }

  /* ---------- the time in Mansourieh ---------- */
  var clock = document.querySelector('[data-clock]');
  if (clock && window.Intl) {
    var fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Beirut', hour: '2-digit', minute: '2-digit' });
    var tick = function () {
      var now = new Date();
      clock.textContent = '';
      clock.appendChild(document.createTextNode('It’s '));
      var t = document.createElement('time');
      t.dateTime = now.toISOString();
      t.textContent = fmt.format(now);
      clock.appendChild(t);
      clock.appendChild(document.createTextNode(' in Mansourieh.'));
    };
    tick();
    window.setInterval(tick, 30000);
  }
})();
