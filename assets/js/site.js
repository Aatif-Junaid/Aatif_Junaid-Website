(function () {
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Paper is often narrower than 769px, so the phone media query can flip while a page prints.
  // The print handlers further down own every fold from beforeprint to afterprint.
  var printing = false;

  // Restore a reader's disclosure choices when returning to either layout.
  var folds = document.querySelectorAll('details.fold');
  if (folds.length) {
    var phone = window.matchMedia('(max-width: 768px)');
    var compact = phone.matches;
    var compactStates = new WeakMap();
    var desktopStates = new WeakMap();
    folds.forEach(function (fold) {
      fold.open = compact ? fold.hasAttribute('data-phone-open') : !fold.classList.contains('fold--always') && !fold.hasAttribute('data-closed');
    });
    function applyFolds() {
      if (printing) return;
      var nextCompact = phone.matches;
      if (nextCompact === compact) return;
      var previousStates = compact ? compactStates : desktopStates;
      var nextStates = nextCompact ? compactStates : desktopStates;
      folds.forEach(function (fold) {
        if (fold.classList.contains('fold--always')) return;
        previousStates.set(fold, fold.open);
        fold.open = nextStates.has(fold) ? nextStates.get(fold) : (nextCompact ? fold.hasAttribute('data-phone-open') : !fold.hasAttribute('data-closed'));
      });
      compact = nextCompact;
    }
    if (phone.addEventListener) phone.addEventListener('change', applyFolds); else phone.addListener(applyFolds);

    // A long open fold ends with Close, so a phone reader does not scroll back up to its summary.
    folds.forEach(function (fold) {
      var summary = fold.querySelector('summary');
      if (!summary) return;
      var close = document.createElement('button');
      close.type = 'button';
      close.className = 'fold__close';
      close.textContent = 'Close';
      close.hidden = true;
      fold.appendChild(close);
      function sync() { close.hidden = !fold.open || fold.offsetHeight < window.innerHeight * 0.7; }
      fold.addEventListener('toggle', sync);
      window.addEventListener('resize', sync);
      close.addEventListener('click', function () {
        fold.open = false;
        summary.scrollIntoView({ block: 'center', behavior: 'instant' });
        summary.focus({ preventScroll: true });
      });
      sync();
    });

    // A link to something inside a closed fold opens that fold on arrival.
    function openForHash() {
      var id = '';
      // A hash with broken percent-encoding is not a target; it must not stop the rest of this file.
      try { id = decodeURIComponent(window.location.hash.slice(1)); } catch (error) { return; }
      var target = id ? document.getElementById(id) : null;
      var fold = target ? target.closest('details') : null;
      if (!fold) return;
      while (fold) { fold.open = true; fold = fold.parentElement ? fold.parentElement.closest('details') : null; }
      target.scrollIntoView();
    }
    openForHash();
    window.addEventListener('hashchange', openForHash);

  }

  // Build tracks: show the first two nodes, the rest behind a See more control.
  // Without this script every node renders, so nothing depends on it.
  document.querySelectorAll('ol.eng-steps').forEach(function (list, index) {
    var total = list.querySelectorAll('li').length;
    // A list inside a fold that starts closed is already one click away, so it opens in full.
    if (total <= 2 || list.closest('details[data-closed]')) return;
    if (!list.id) list.id = 'eng-steps-' + (index + 1);
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'eng-more';
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', list.id);
    var label = function (open) { button.textContent = open ? 'Show less' : 'Show ' + (total - 2) + ' more'; };
    label(false);
    list.classList.add('is-clipped');
    list.insertAdjacentElement('afterend', button);
    button.addEventListener('click', function () {
      var open = list.classList.toggle('is-clipped') === false;
      button.setAttribute('aria-expanded', String(open));
      label(open);
    });
  });

  // Printing shows every section: closed ones open for the print and close again after it.
  var openedForPrint = [];
  window.addEventListener('beforeprint', function () {
    printing = true;
    // Some browsers fire this twice (preview, then print), so the list only grows until afterprint.
    Array.prototype.forEach.call(document.querySelectorAll('details'), function (d) {
      if (!d.open) { d.open = true; openedForPrint.push(d); }
    });
  });
  window.addEventListener('afterprint', function () {
    openedForPrint.forEach(function (d) { d.open = false; });
    openedForPrint = [];
    printing = false;
  });

  var motionButton = document.querySelector('.motion-toggle');
  if (motionButton) motionButton.addEventListener('click', function () {
    var paused = document.documentElement.classList.toggle('animations-paused');
    motionButton.textContent = paused ? 'Play the comet' : 'Pause the comet';
  });

  document.querySelectorAll('.logo-chip img').forEach(function (image) {
    image.addEventListener('error', function () {
      image.style.display = 'none';
    });
  });

  // Mobile Safari applies :active only once a touch listener exists.
  document.addEventListener('touchstart', function () {}, { passive: true });

  // In-page links scroll smoothly only after load, so a page opened on a #hash lands at once.
  function allowSmoothScroll() {
    requestAnimationFrame(function () { document.documentElement.classList.add('is-loaded'); });
  }
  if (document.readyState === 'complete') allowSmoothScroll();
  else window.addEventListener('load', allowSmoothScroll, { once: true });

  var header = document.querySelector('.site-header');
  if (header) {
    var readerMoved = false;
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (type) {
      window.addEventListener(type, function () { readerMoved = true; }, { passive: true, once: true });
    });
    var measureHeader = function () {
      var root = document.documentElement;
      var before = root.style.getPropertyValue('--site-header-height');
      var now = header.offsetHeight + 'px';
      if (before === now) return;
      root.style.setProperty('--site-header-height', now);
      // The header can be taller for a moment while the fonts load. A page opened on a #hash
      // lands again once the height settles, unless the reader has already moved.
      if (!before || readerMoved || window.location.hash.length < 2) return;
      var target = null;
      try { target = document.getElementById(decodeURIComponent(window.location.hash.slice(1))); } catch (error) { return; }
      if (target) target.scrollIntoView({ behavior: 'instant' });
    };
    measureHeader();
    if (window.ResizeObserver) new ResizeObserver(measureHeader).observe(header);
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      var target = document.getElementById(this.hash.slice(1));
      // Make the destination focusable without intercepting fragment navigation or Back.
      if (target && target.tabIndex < 0 && !target.hasAttribute('tabindex')) {
        target.setAttribute('tabindex', '-1');
      }
    });
  });

  /* Autoplay demo clips in view when motion is allowed. Native play and pause
     controls remain available with either motion preference. */
  var clips = document.querySelectorAll('video[data-autoloop]');
  if (clips.length) {
    var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    var observeVisibility = 'IntersectionObserver' in window;
    clips.forEach(function (clip) {
      var inView = !observeVisibility;
      var viewerIntent = null;
      var automaticPlayback = false;
      var pausingAutomatically = false;
      clip.controls = true;

      function playInView() {
        if (motion.matches || !inView || viewerIntent === 'pause' || !clip.paused || automaticPlayback) return;
        automaticPlayback = true;
        clip.play().catch(function () { automaticPlayback = false; });
      }

      function pauseForPage() {
        if (clip.paused) return;
        pausingAutomatically = true;
        clip.pause();
      }

      function syncMotion() {
        if (!motion.matches) playInView();
        else {
          clip.removeAttribute('autoplay');
          if (automaticPlayback && viewerIntent !== 'play') pauseForPage();
        }
      }

      // Media events also fire for calls the page makes. Only a viewer's
      // own Play or Pause should change their preference.
      clip.addEventListener('pause', function () {
        var pagePaused = pausingAutomatically;
        pausingAutomatically = false;
        automaticPlayback = false;
        if (pagePaused) playInView();
        else if (!clip.ended) viewerIntent = 'pause';
      });
      clip.addEventListener('play', function () {
        if (!automaticPlayback) viewerIntent = 'play';
        else if (!inView || (motion.matches && viewerIntent !== 'play')) pauseForPage();
      });
      if (observeVisibility) {
        var watcher = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            inView = entry.intersectionRatio >= 0.25;
            if (inView) playInView();
            else pauseForPage();
          });
        }, { threshold: 0.25 });
        watcher.observe(clip);
      }
      if (motion.addEventListener) motion.addEventListener('change', syncMotion);
      else motion.addListener(syncMotion);
      syncMotion();
    });
  }
})();
