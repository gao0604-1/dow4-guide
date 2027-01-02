/* Dawn of War IV Guides — progressive enhancement, no dependencies */
(function () {
  'use strict';

  var DATA_URL = 'data/content.json?v=1';
  var POSTS_URL = 'data/posts.json?v=1';

  // Fallback: if the JSON file is missing or broken, the original HTML and
  // this related-guides map keep the site fully working.
  var FALLBACK_RELATED = {
    'campaign.html': [['factions.html','Guides','All four factions'],['beginner-tips.html','Beginners','20 beginner tips'],['editions.html','Buying','Which edition to buy']],
    'factions.html': [['resources-explained.html','Economy','Resources explained'],['unit-costs.html','Data','Unit costs & HP'],['beginner-tips.html','Beginners','20 beginner tips']],
    'resources-explained.html': [['unit-costs.html','Data','Unit costs & HP'],['factions.html','Guides','All four factions'],['ork-rush.html','Counters','Counter the Ork rush']],
    'unit-costs.html': [['resources-explained.html','Economy','Resources explained'],['factions.html','Guides','All four factions'],['beat-necrons.html','Counters','Beat Necrons']],
    'beat-necrons.html': [['ork-rush.html','Counters','Counter the Ork rush'],['resources-explained.html','Economy','Resources explained'],['factions.html','Guides','All four factions']],
    'ork-rush.html': [['beat-necrons.html','Counters','Beat Necrons'],['beginner-tips.html','Beginners','20 beginner tips'],['factions.html','Guides','All four factions']],
    'editions.html': [['campaign.html','Guides','Campaign order'],['faq.html','Help','FAQ'],['beginner-tips.html','Beginners','20 beginner tips']],
    'fixes.html': [['faq.html','Help','FAQ'],['beginner-tips.html','Beginners','20 beginner tips'],['campaign.html','Guides','Campaign order']],
    'beginner-tips.html': [['campaign.html','Guides','Campaign order'],['factions.html','Guides','All four factions'],['resources-explained.html','Economy','Resources explained']],
    'faq.html': [['fixes.html','Support','Fixes & performance'],['campaign.html','Guides','Campaign order'],['factions.html','Guides','All four factions']]
  };

  // Reading order for the prev/next links at the end of guides. Ordered to
  // roughly follow the learning path: basics, campaign, factions, economy,
  // battle skills, then multiplayer and support.
  var ARTICLE_ORDER = [
    ['first-hour.html', 'Your first hour'],
    ['cheat-sheet.html', 'Printable cheat sheet'],
    ['about.html', 'About this site'],
    ['veterans-to-dow4.html', 'Coming from DoW I or II'],
    ['glossary.html', 'The glossary'],
    ['beginner-tips.html', '20 beginner tips'],
    ['campaign.html', 'Campaign order'],
    ['campaign-tips-prologue.html', 'Prologue tips'],
    ['campaign-tips-orks.html', 'Ork campaign tips'],
    ['campaign-tips-admech.html', 'AdMech campaign tips'],
    ['campaign-tips-necrons.html', 'Necron campaign tips'],
    ['campaign-tips-space-marines.html', 'Space Marine finale tips'],
    ['campaign-tracker.html', 'Progress tracker'],
    ['campaign-stuck.html', 'Campaign stuck'],
    ['coop.html', 'Campaign co-op'],
    ['faction-quiz.html', 'Faction quiz'],
    ['matchup-matrix.html', 'Matchup matrix'],
    ['unit-finder.html', 'Unit finder'],
    ['army-comp-check.html', 'Army composition check'],
    ['troubleshoot.html', 'Troubleshoot'],
    ['build-order-planner.html', 'Build order planner'],
    ['faction-picker.html', 'Which faction to pick'],
    ['factions.html', 'All four factions'],
    ['play-orks.html', 'How to play Orks'],
    ['units-orks.html', 'Ork units'],
    ['play-space-marines.html', 'How to play Space Marines'],
    ['units-space-marines.html', 'Space Marine units'],
    ['play-necrons.html', 'How to play Necrons'],
    ['units-necrons.html', 'Necron units'],
    ['play-admech.html', 'How to play Adeptus Mechanicus'],
    ['units-admech.html', 'AdMech units'],
    ['resources-explained.html', 'Resources explained'],
    ['economy-habits.html', 'Economy habits'],
    ['unit-costs.html', 'Unit costs & HP'],
    ['reading-the-battle.html', 'Reading the battle'],
    ['scouting.html', 'Scouting & the minimap'],
    ['army-control.html', 'Army control'],
    ['pick-your-fight.html', 'Picking your fights'],
    ['melee-retreat.html', 'Melee & retreat'],
    ['recovery-rush.html', 'Recovering from a rush'],
    ['recovery-lategame.html', 'When time is against you'],
    ['recovery-tugofwar.html', 'The capture-point tug of war'],
    ['first-multiplayer.html', 'From campaign to multiplayer'],
    ['why-players-leave-match.html', 'Why players leave a 3v3 vs AI'],
    ['read-faction-win-rates.html', 'Reading official win rates'],
    ['repair-vs-reinforce.html', 'Repair vs reinforce'],
    ['admech-builder-micro.html', 'AdMech builder & network'],
    ['bad-at-rts-should-i-buy.html', 'Should I buy if I am bad at RTS'],
    ['campaign-difficulty-check.html', 'Check campaign difficulty'],
    ['insane-ai-opening.html', 'Insane AI opening'],
    ['last-stand-wave-16-items.html', 'Wave 16 commander items'],
    ['campaign-missions-one-playthrough.html', 'Campaign mission count'],
    ['coop-unit-control.html', 'Co-op unit control'],
    ['achievement-badge-tiers.html', 'Achievement badge tiers'],
    ['dead-units-keep-fighting.html', 'Dead units still fighting'],
    ['campaign-spawn-triggers.html', 'Campaign spawn waves'],
    ['frame-drops-model-quality.html', 'Frame drops on a good GPU'],
    ['do-i-need-to-play-dow1-before-dow4.html', 'Do I need earlier DoW games first?'],
    ['what-is-a-unit-good-against.html', 'What is a unit good against?'],
    ['hotkeys-and-controls.html', 'Hotkeys and controls'],
    ['mods-and-workshop.html', 'Mods and Workshop'],
    ['system-requirements.html', 'Official system requirements'],
    ['share-army-scheme.html', 'Share an army paint scheme'],
    ['muster-the-army-achievement.html', '5,000-unit achievement'],
    ['flamers-cover-garrisons.html', 'Flamers and cover'],
    ['replays-and-pings.html', 'Replays and pings'],
    ['friendly-ai-power-nodes.html', 'AI ally Power Nodes'],
    ['convergence-of-dominion-last-stand.html', 'Convergence of Dominion tooltip'],
    ['which-ork-leaders-can-attach.html', 'Ork squad attachment'],
    ['passive-stance-hold-position.html', 'Passive stance and Hold Position'],
    ['blurry-graphics-sharpness.html', 'Blurry visuals and sharpness'],
    ['admech-vs-scarabs-early-game.html', 'AdMech vs early Scarabs'],
    ['ork-rush.html', 'Counter the Ork rush'],
    ['beat-orks.html', 'Beating Orks'],
    ['beat-necrons.html', 'Beating Necrons'],
    ['beat-space-marines.html', 'Beating Space Marines'],
    ['beat-admech.html', 'Beating the Mechanicus'],
    ['matchup-orks-vs-sm.html', 'Orks vs Space Marines'],
    ['matchup-orks-vs-necrons.html', 'Orks vs Necrons'],
    ['matchup-sm-vs-admech.html', 'Space Marines vs Admech'],
    ['unit-slugga-boyz-deep-dive.html', 'Slugga Boyz deep dive'],
    ['unit-tactical-squad-deep-dive.html', 'Tactical Squad deep dive'],
    ['unit-immortals-deep-dive.html', 'Immortals deep dive'],
    ['unit-skitarii-deep-dive.html', 'Skitarii deep dive'],
    ['opening-flow.html', 'The opening flow'],
    ['myth-more-units.html', 'Myth: more units'],
    ['myth-kills.html', 'Myth: kills'],
    ['myth-turtle.html', 'Myth: turtling'],
    ['myth-expensive.html', 'Myth: expensive units'],
    ['myth-tier.html', 'Myth: best faction'],
    ['army-roles.html', 'The five army jobs'],
    ['army-composition-guide.html', 'Building a balanced army'],
    ['army-transitions.html', 'When to switch composition'],
    ['wargear-swaps.html', 'Wargear swaps'],
    ['target-priority.html', 'What to target first'],
    ['auto-reinforce.html', 'Auto-reinforce'],
    ['retreat-veterancy.html', 'Retreat & veterans'],
    ['tactical-pause.html', 'Tactical pause'],
    ['mistakes.html', '7 losing mistakes'],
    ['replay-review.html', 'Replay review'],
    ['reading-a-skirmish-map.html', 'Read a skirmish map'],
    ['last-stand.html', 'Last Stand mode'],
    ['last-stand-loadout.html', 'Last Stand loadout slots'],
    ['last-stand-commanders.html', 'Last Stand commanders'],
    ['last-stand-wave-16-items.html', 'Wave 16 clone items'],
    ['fixes.html', 'Fixes & performance'],
    ['performance-settings.html', 'Graphics settings'],
    ['is-16gb-ram-enough.html', 'Is 16 GB RAM enough?'],
    ['patches.html', 'Patch tracker'],
    ['patch-day-checklist.html', 'Patch-day checklist'],
    ['editions.html', 'Which edition to buy'],
    ['faq.html', 'FAQ']
  ];

  // Click any diagram to view it full-size (mobile-friendly lightbox).
  (function () {
    var box = null;
    document.addEventListener('click', function (e) {
      var img = e.target.closest && e.target.closest('img.diagram');
      if (!img) {
        if (box) { box.remove(); box = null; }
        return;
      }
      if (box) return;
      box = document.createElement('div');
      box.className = 'lightbox';
      var big = document.createElement('img');
      big.src = img.src;
      big.alt = img.alt;
      var hint = document.createElement('div');
      hint.className = 'lightbox-hint';
      hint.textContent = 'Tap anywhere to close';
      box.appendChild(big);
      box.appendChild(hint);
      box.addEventListener('click', function () { box.remove(); box = null; });
      document.body.appendChild(box);
      requestAnimationFrame(function () { box.classList.add('open'); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && box) { box.remove(); box = null; }
    });
  })();

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var smooth = reduceMotion ? 'auto' : 'smooth';
  if (!reduceMotion) document.documentElement.classList.add('js-enhanced');

  // ---------- data-driven rendering helpers ----------
  function appendAnswer(parent, item) {
    parent.appendChild(document.createTextNode(item.a || item.answer || ''));
    if (item.link && item.link.href) {
      parent.appendChild(document.createTextNode(' '));
      var a = document.createElement('a');
      a.href = item.link.href;
      a.textContent = item.link.text || 'More';
      parent.appendChild(a);
    }
  }

  function renderCards(container, items) {
    container.textContent = '';
    items.forEach(function (it) {
      var card = document.createElement('div');
      card.className = 'card';
      var tag = document.createElement('span');
      tag.className = 'tag';
      tag.textContent = it.tag || '';
      card.appendChild(tag);
      var h3 = document.createElement('h3');
      var link = document.createElement('a');
      link.href = it.href || '#';
      link.textContent = it.title || '';
      h3.appendChild(link);
      card.appendChild(h3);
      var p = document.createElement('p');
      p.textContent = it.desc || '';
      card.appendChild(p);
      container.appendChild(card);
    });
  }

  function renderFaq(container, items) {
    container.textContent = '';
    items.forEach(function (it) {
      var row = document.createElement('div');
      row.className = 'faq-item';
      var h3 = document.createElement('h3');
      h3.textContent = it.q || '';
      row.appendChild(h3);
      var p = document.createElement('p');
      appendAnswer(p, it);
      row.appendChild(p);
      container.appendChild(row);
    });
  }

  function renderTable(table, spec) {
    var thead = document.createElement('thead');
    var headRow = document.createElement('tr');
    (spec.columns || []).forEach(function (label) {
      var th = document.createElement('th');
      th.textContent = label;
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);

    var tbody = document.createElement('tbody');
    (spec.rows || []).forEach(function (cells) {
      var tr = document.createElement('tr');
      cells.forEach(function (value) {
        var td = document.createElement('td');
        td.textContent = value;
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });

    table.textContent = '';
    table.appendChild(thead);
    table.appendChild(tbody);
  }

  function applyContent(data) {
    if (!data) return;
    document.querySelectorAll('[data-render]').forEach(function (el) {
      var key = el.getAttribute('data-render');
      var value = data[key];
      if (!value) return;
      if ((key === 'homeCards' || key === 'strategyCards') && Array.isArray(value)) {
        renderCards(el, value);
      } else if ((key === 'quickAnswers' || key === 'faqPage') && Array.isArray(value)) {
        renderFaq(el, value);
      } else if (key === 'campaignAtAGlance' && value.columns && value.rows) {
        renderTable(el, value);
      }
    });
  }

  // ---------- editor-written posts ----------
  function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function mdToHtml(text) {
    if (window.marked && typeof window.marked.parse === 'function') {
      try { return window.marked.parse(text || ''); } catch (err) {}
    }
    // Minimal fallback if the markdown CDN is blocked.
    return escapeHtml(text || '')
      .replace(/^### (.*)$/gm, '<h3>$1</h3>')
      .replace(/^## (.*)$/gm, '<h2>$1</h2>')
      .replace(/^# (.*)$/gm, '<h2>$1</h2>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n{2,}/g, '</p><p>')
      .replace(/\n/g, '<br>')
      .replace(/^/, '<p>').replace(/$/, '</p>');
  }

  function applyPosts(data) {
    var posts = (data && Array.isArray(data.posts)) ? data.posts : [];
    posts.sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')); });

    var list = document.getElementById('post-list');
    if (list && posts.length) {
      list.textContent = '';
      posts.forEach(function (p) {
        var a = document.createElement('a');
        a.className = 'card';
        a.href = 'post.html?p=' + encodeURIComponent(p.slug || '');
        var tag = document.createElement('span');
        tag.className = 'tag';
        tag.textContent = p.tag || 'UPDATE';
        a.appendChild(tag);
        var h3 = document.createElement('h3');
        h3.textContent = p.title || 'Untitled';
        a.appendChild(h3);
        var para = document.createElement('p');
        para.textContent = p.summary || '';
        a.appendChild(para);
        var meta = document.createElement('div');
        meta.className = 'meta';
        meta.textContent = p.date || '';
        a.appendChild(meta);
        list.appendChild(a);
      });
    }

    var title = document.getElementById('post-title');
    if (!title) return;
    var slug = new URLSearchParams(location.search).get('p');
    var post = null;
    for (var i = 0; i < posts.length; i++) {
      if (posts[i].slug === slug) { post = posts[i]; break; }
    }
    if (!post) {
      title.textContent = 'Update not found';
      document.getElementById('post-body').innerHTML = '<p>This update does not exist. <a href="blog.html">Back to all updates</a>.</p>';
      return;
    }
    title.textContent = post.title || 'Untitled';
    document.title = (post.title || 'Update') + ' — Dawn of War IV Guides';
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', post.summary || 'Dawn of War IV guide update');
    var tag = document.getElementById('post-tag');
    if (tag) tag.textContent = post.tag || 'UPDATE';
    var metaEl = document.getElementById('post-meta');
    if (metaEl) metaEl.textContent = post.date || '';
    document.getElementById('post-body').innerHTML = mdToHtml(post.body || '');
  }

  // ---------- site behaviour ----------
  function init(data) {
    // 1. Reading progress + back-to-top
    // Scroll work is batched into one requestAnimationFrame per frame, and the
    // bar animates with transform:scaleX() so it never triggers layout.
    var progress = document.createElement('div');
    progress.className = 'progress';
    document.body.insertBefore(progress, document.body.firstChild);

    var toTop = document.createElement('button');
    toTop.id = 'toTop';
    toTop.type = 'button';
    toTop.setAttribute('aria-label', 'Back to top');
    toTop.textContent = '\u2191';
    document.body.appendChild(toTop);
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: smooth });
    });

    var maxScroll = 0;
    var ticking = false;

    function measure() {
      var h = document.documentElement;
      maxScroll = Math.max(0, h.scrollHeight - h.clientHeight);
      requestTick();
    }

    function renderScroll() {
      var h = document.documentElement;
      var y = h.scrollTop || 0;
      var pct = maxScroll > 0 ? Math.min(1, y / maxScroll) : 0;
      progress.style.transform = 'scaleX(' + pct + ')';
      var shouldShow = y > 480;
      if (shouldShow !== toTop.classList.contains('show')) {
        toTop.classList.toggle('show', shouldShow);
      }
      ticking = false;
    }

    function requestTick() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(renderScroll);
    }

    window.addEventListener('scroll', requestTick, { passive: true });
    window.addEventListener('resize', measure, { passive: true });
    window.addEventListener('load', measure, { once: true });
    measure();

    // 2. Keep the Updates link present on every page.
    var mainNav = document.querySelector('.nav');
    if (mainNav && !mainNav.querySelector('a[href="blog.html"]')) {
      var updates = document.createElement('a');
      updates.href = 'blog.html';
      updates.textContent = 'Updates';
      var guidesLink = mainNav.querySelector('a[href="guides.html"]');
      if (guidesLink && guidesLink.nextSibling) mainNav.insertBefore(updates, guidesLink.nextSibling);
      else mainNav.appendChild(updates);
    }

    // 3. Mobile nav toggle
    var headerWrap = document.querySelector('.header .wrap');
    var nav = document.querySelector('.nav');
    if (headerWrap && nav) {
      nav.id = 'site-nav';
      var toggle = document.createElement('button');
      toggle.className = 'nav-toggle';
      toggle.type = 'button';
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-controls', 'site-nav');
      toggle.setAttribute('aria-label', 'Toggle menu');
      toggle.textContent = 'Menu \u2630';
      var logo = headerWrap.querySelector('.logo');
      headerWrap.insertBefore(toggle, nav);
      if (logo && !logo.querySelector('small')) {
        var small = document.createElement('small');
        small.textContent = 'Explained without the jargon';
        logo.appendChild(small);
      }
      toggle.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggle.textContent = open ? 'Close \u00d7' : 'Menu \u2630';
      });
      nav.addEventListener('click', function (e) {
        if (e.target.tagName === 'A') {
          nav.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
          toggle.textContent = 'Menu \u2630';
        }
      });
    }

    // 3. Wrap tables for horizontal scroll on small screens
    document.querySelectorAll('article table').forEach(function (table) {
      if (table.parentElement && table.parentElement.classList.contains('table-scroll')) return;
      // Some tools (e.g. the matchup matrix) already manage their own scroll
      // container and hint. Do not double-wrap them.
      if (table.parentElement && table.parentElement.classList.contains('matrix-wrap')) return;
      var prev = table.previousElementSibling;
      if (!prev || !prev.classList || !prev.classList.contains('swipe-hint')) {
        var hint = document.createElement('div');
        hint.className = 'swipe-hint';
        hint.innerHTML = '\u2190 Swipe to see all columns \u2192';
        table.parentNode.insertBefore(hint, table);
      }
      var wrap = document.createElement('div');
      wrap.className = 'table-scroll';
      table.parentNode.insertBefore(wrap, table);
      wrap.appendChild(table);
    });

    // 4. Turn "Quick answer" sections into a TL;DR callout
    document.querySelectorAll('article h2').forEach(function (h2) {
      var t = h2.textContent.trim().toLowerCase();
      if (t !== 'quick answer' && t !== 'quick fix table' && t !== 'the short answer') return;
      if (h2.dataset.tldrDone) return;
      var next = h2.nextElementSibling;
      if (!next) return;

      if (next.classList.contains('card')) {
        var box = document.createElement('div');
        box.className = 'tldr';
        var label = document.createElement('div');
        label.className = 'tldr-label';
        label.textContent = 'TL;DR \u2014 the short version';
        box.appendChild(label);
        while (next.firstChild) box.appendChild(next.firstChild);
        next.parentNode.replaceChild(box, next);
        h2.remove();
        h2.dataset.tldrDone = '1';
      } else {
        var lab = document.createElement('div');
        lab.className = 'tldr-label';
        lab.style.marginTop = '4px';
        lab.textContent = 'TL;DR \u2014 the short version';
        h2.parentNode.insertBefore(lab, h2.nextSibling);
        h2.remove();
      }
    });

    // 5. Replace marked-up blocks with content from data/content.json.
    // If a key is missing, the original HTML stays untouched as a fallback.
    applyContent(data);

    // 6. Related guides + feedback at the end of each article
    var relatedMap = (data && data.related) ? data.related : FALLBACK_RELATED;
    var article = document.querySelector('article');
    var page = location.pathname.split('/').pop() || 'index.html';
    if (page === '' || page === 'index') page = 'index.html';
    else if (!/\.html$/.test(page)) page += '.html';

    if (article) {
      var items = relatedMap[page];
      if (items && items.length) {
        var rel = document.createElement('section');
        rel.className = 'related';
        var h = document.createElement('h3');
        h.textContent = 'Related guides';
        rel.appendChild(h);
        var grid = document.createElement('div');
        grid.className = 'related-grid';
        items.forEach(function (it) {
          var a = document.createElement('a');
          a.className = 'related-card';
          a.href = it[0];
          a.innerHTML = '<span class="kicker">' + it[1] + '</span><span class="title">' + it[2] + ' \u2192</span>';
          grid.appendChild(a);
        });
        rel.appendChild(grid);
        article.appendChild(rel);
      }

      // Estimated reading time, based on the visible article text (~220 wpm).
      var metaEl = article.querySelector('.meta');
      if (metaEl && !metaEl.querySelector('.readtime')) {
        var text = (article.innerText || article.textContent || '').trim();
        var words = text ? text.split(/\s+/).length : 0;
        var mins = Math.max(2, Math.round(words / 220));
        var rt = document.createElement('span');
        rt.className = 'readtime';
        rt.textContent = mins + ' min read';
        metaEl.appendChild(document.createTextNode(' · '));
        metaEl.appendChild(rt);
      }

      // Previous / next guide navigation.
      if (!document.querySelector('.article-nav')) {
        var curIdx = -1;
        for (var ai = 0; ai < ARTICLE_ORDER.length; ai++) {
          if (ARTICLE_ORDER[ai][0] === page) { curIdx = ai; break; }
        }
        if (curIdx >= 0) {
          var nav = document.createElement('nav');
          nav.className = 'article-nav';
          nav.setAttribute('aria-label', 'Guide navigation');
          function navLink(entry, cls, kicker) {
            var a = document.createElement('a');
            a.className = cls;
            a.href = entry[0];
            var k = document.createElement('span');
            k.className = 'an-kicker';
            k.textContent = kicker;
            var t = document.createElement('span');
            t.className = 'an-title';
            t.textContent = entry[1];
            a.appendChild(k);
            a.appendChild(t);
            return a;
          }
          if (curIdx > 0) nav.appendChild(navLink(ARTICLE_ORDER[curIdx - 1], 'prev', '\u2190 Previous'));
          else nav.appendChild(document.createElement('span'));
          if (curIdx < ARTICLE_ORDER.length - 1) nav.appendChild(navLink(ARTICLE_ORDER[curIdx + 1], 'next', 'Next \u2192'));
          else nav.appendChild(document.createElement('span'));
          article.appendChild(nav);
        }
      }

      // 30-second takeaway + next read, near the top of every guide.
      // Derived from the page's own TL;DR or description, so no separate data
      // set has to be maintained and no visitor data is collected.
      var skipQuick = ['404.html', 'privacy.html', 'copyright.html', 'terms.html'];
      var firstH2 = article.querySelector('h2');
      if (!document.querySelector('.quick-bar') && firstH2 && skipQuick.indexOf(page) < 0) {
        var tldrP = article.querySelector('.tldr p');
        var summary = tldrP ? (tldrP.textContent || '') : '';
        if (!summary) {
          var desc = document.querySelector('meta[name="description"]');
          summary = desc ? (desc.getAttribute('content') || '') : '';
        }
        if (!summary) {
          var lede = article.querySelector('.lede');
          summary = lede ? (lede.textContent || '') : '';
        }
        summary = summary.replace(/\s+/g, ' ').trim();
        if (summary.length > 260) {
          var cut = summary.slice(0, 260);
          var dot = cut.lastIndexOf('. ');
          summary = (dot > 140 ? cut.slice(0, dot + 1) : cut.replace(/\s+\S*$/, '')) + '\u2026';
        }
        var nextGuide = null;
        if (items && items.length) {
          nextGuide = { url: items[0][0], title: items[0][2] };
        } else if (curIdx >= 0 && curIdx < ARTICLE_ORDER.length - 1) {
          nextGuide = { url: ARTICLE_ORDER[curIdx + 1][0], title: ARTICLE_ORDER[curIdx + 1][1] };
        }
        if (summary && nextGuide) {
          var qb = document.createElement('section');
          qb.className = 'quick-bar';
          qb.setAttribute('aria-label', '30-second takeaway and next read');
          var qbLabel = document.createElement('div');
          qbLabel.className = 'qb-label';
          qbLabel.textContent = '30-second takeaway & next read';
          var qbText = document.createElement('p');
          qbText.className = 'qb-text';
          qbText.textContent = summary;
          var qbNext = document.createElement('div');
          qbNext.className = 'qb-next';
          var qbStrong = document.createElement('strong');
          qbStrong.textContent = 'Next up:';
          var qbLink = document.createElement('a');
          qbLink.href = nextGuide.url;
          qbLink.textContent = nextGuide.title + ' \u2192';
          qbNext.appendChild(qbStrong);
          qbNext.appendChild(qbLink);
          qb.appendChild(qbLabel);
          qb.appendChild(qbText);
          qb.appendChild(qbNext);
          article.insertBefore(qb, firstH2);
        }
      }

      if (!document.querySelector('.helpful')) {
        var fb = document.createElement('div');
        fb.className = 'helpful';
        fb.innerHTML = '<span class="q">Was this guide helpful?</span>' +
          '<button type="button" data-vote="yes">Yes, thanks</button>' +
          '<button type="button" data-vote="no">Not really</button>' +
          '<span class="result" hidden></span>';
        article.appendChild(fb);
        fb.addEventListener('click', function (e) {
          var b = e.target.closest('button[data-vote]');
          if (!b) return;
          var vote = b.getAttribute('data-vote');
          try { localStorage.setItem('dow4-helpful-' + page, vote); } catch (err) {}
          fb.querySelectorAll('button').forEach(function (x) { x.remove(); });
          var r = fb.querySelector('.result');
          r.hidden = false;
          r.className = 'done';
          r.textContent = vote === 'yes'
            ? '\u2713 Thanks for the feedback \u2014 glad it helped.'
            : '\u2713 Thanks \u2014 we will improve this page.';
        });
        try {
          var prior = localStorage.getItem('dow4-helpful-' + page);
          if (prior) {
            fb.querySelectorAll('button').forEach(function (x) { x.remove(); });
            var r2 = fb.querySelector('.result');
            r2.hidden = false; r2.className = 'done';
            r2.textContent = '\u2713 Feedback recorded. Thanks!';
          }
        } catch (err) {}
      }

      // Comments are stored as GitHub Issues. Readers only need a free
      // GitHub account; no database or third-party tracking is involved.
      if (!document.querySelector('.comments')) {
        var comments = document.createElement('section');
        comments.className = 'comments';
        var ch = document.createElement('h3');
        ch.textContent = 'Comments';
        comments.appendChild(ch);
        var note = document.createElement('p');
        note.className = 'section-sub';
        note.textContent = 'Comments are stored on GitHub. You need a free GitHub account to post. Keep it relevant and be kind.';
        comments.appendChild(note);
        var script = document.createElement('script');
        script.src = 'https://utteranc.es/client.js';
        script.setAttribute('repo', 'gao0604-1/dow4-guide');
        script.setAttribute('issue-term', 'url');
        script.setAttribute('label', 'comments');
        script.setAttribute('theme', 'github-light');
        script.setAttribute('crossorigin', 'anonymous');
        script.async = true;
        comments.appendChild(script);
        article.appendChild(comments);
      }
    }

    // 7. Highlight the active sidebar link based on scroll position
    var links = Array.prototype.slice.call(document.querySelectorAll('.sidebar a[href^="#"]'));
    if (links.length && 'IntersectionObserver' in window) {
      var byId = {};
      links.forEach(function (a) {
        var id = a.getAttribute('href').slice(1);
        var el = document.getElementById(id);
        if (el) { (byId[id] = byId[id] || []).push(a); }
      });
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          links.forEach(function (a) { a.classList.remove('active'); });
          (byId[en.target.id] || []).forEach(function (a) { a.classList.add('active'); });
        });
      }, { rootMargin: '-70px 0px -75% 0px', threshold: 0 });
      Object.keys(byId).forEach(function (id) { obs.observe(document.getElementById(id)); });
    }

    // 8. Lightweight scroll reveal. Runs last so data-driven and dynamically
    // created cards are included. Above-the-fold content is shown immediately;
    // only below-the-fold elements are observed. Without IntersectionObserver
    // no element is ever hidden.
    if ('IntersectionObserver' in window) {
      var targets = Array.prototype.slice.call(
        document.querySelectorAll('.card,.related-card,.faq-item,.note,.tldr,article h2')
      );
      if (targets.length) {
        var reveal = new IntersectionObserver(function (entries, observer) {
          entries.forEach(function (en) {
            if (!en.isIntersecting) return;
            en.target.classList.add('in');
            observer.unobserve(en.target);
          });
        }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });

        targets.forEach(function (el) {
          el.classList.add('reveal');
          if (el.getBoundingClientRect().top < window.innerHeight * 0.95) {
            el.classList.add('in');
          } else {
            reveal.observe(el);
          }
        });
      }
    }
  }

  // ---------- site search ----------
  // Injects a search box into the header and loads a small index built from
  // every page's title, description and headings. Fully optional: if the
  // index fails to load, no search UI is shown and the site works as before.
  function initSearch() {
    var header = document.querySelector('.header .wrap');
    var nav = document.querySelector('.header .nav');
    if (!header || !nav) return;

    var wrap = document.createElement('div');
    wrap.className = 'search-wrap';
    wrap.innerHTML = '<button type="button" class="search-toggle" aria-label="Search guides">Search</button>' +
      '<div class="search-panel" hidden>' +
      '<input type="search" class="search-input" placeholder="Search all guides…" aria-label="Search all guides" autocomplete="off">' +
      '<div class="search-results" aria-live="polite"></div>' +
      '</div>';
    header.insertBefore(wrap, nav);

    var toggle = wrap.querySelector('.search-toggle');
    var panel = wrap.querySelector('.search-panel');
    var input = wrap.querySelector('.search-input');
    var results = wrap.querySelector('.search-results');
    var index = null;

    toggle.addEventListener('click', function () {
      var open = panel.hidden;
      panel.hidden = !open;
      if (open) { input.focus(); loadIndex(); }
    });
    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) panel.hidden = true;
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') panel.hidden = true;
    });

    function loadIndex() {
      if (index) return;
      fetch('data/search-index.json', { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) { index = d; if (input.value.trim()) render(input.value); })
        .catch(function () {});
    }

    function render(q) {
      if (!index) { results.innerHTML = '<p class="search-empty">Loading index…</p>'; return; }
      var terms = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
      if (!terms.length) { results.innerHTML = ''; return; }
      var hits = index.filter(function (it) {
        return terms.every(function (term) { return it.k.indexOf(term) !== -1; });
      }).slice(0, 8);
      if (!hits.length) {
        results.innerHTML = '<p class="search-empty">No guides match. Try “campaign”, “necron” or “FPS”.</p>';
        return;
      }
      results.innerHTML = hits.map(function (it) {
        return '<a class="search-hit" href="' + it.u + '"><strong>' + it.t + '</strong><span>' + it.d + '</span></a>';
      }).join('');
    }

    var debounce;
    input.addEventListener('input', function () {
      window.clearTimeout(debounce);
      debounce = window.setTimeout(function () { render(input.value); }, 120);
    });
  }

  // ---------- share a tool result ----------
  // Any button with data-copy-btn copies the plain text of the element named
  // in data-copy-from, plus a source line. Kept generic so every tool can reuse it.
  function initShareResult() {
    var buttons = document.querySelectorAll('[data-copy-btn]');
    if (!buttons.length) return;
    Array.prototype.forEach.call(buttons, function (btn) {
      btn.addEventListener('click', function () {
        var src = document.getElementById(btn.getAttribute('data-copy-from'));
        var msg = document.getElementById(btn.getAttribute('data-copy-msg'));
        if (!src) return;
        var body = (src.innerText || src.textContent || '').replace(/\s+\n/g, '\n').trim();
        if (!body || /Select a matchup|Tick a few boxes|Pick your symptom|Pick a faction|Start ticking/i.test(body)) {
          if (msg) msg.textContent = 'Make a selection first.';
          return;
        }
        var text = body + '\n\n— Dawn of War IV Guides · dow4fieldguide.com';
        var done = function (ok) {
          if (msg) msg.textContent = ok ? ' Copied — paste it in a forum or send to a friend.' : ' Copy failed — select the text instead.';
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
        } else {
          done(false);
        }
      });
    });
  }

  // ---------- save a guide for later (local storage only) ----------
  // No account, no upload: the list lives in this browser's localStorage and
  // is rendered only on My corner. Any page can opt in with data-save-btn.
  function initSaveForLater() {
    var KEY = 'dow4-read-next-v1';
    function read() {
      try {
        var v = JSON.parse(localStorage.getItem(KEY) || '[]');
        return Array.isArray(v) ? v.filter(function (i) { return i && typeof i.url === 'string'; }) : [];
      } catch (e) { return []; }
    }
    function write(list) {
      try { localStorage.setItem(KEY, JSON.stringify(list.slice(0, 20))); } catch (e) {}
    }
    function isSaved(url) {
      return read().some(function (i) { return i.url === url; });
    }
    function label(btn, saved) {
      btn.textContent = saved ? 'Saved for later ✓' : 'Save for later';
      btn.setAttribute('aria-pressed', saved ? 'true' : 'false');
    }
    function msg(text, sel) {
      var el = document.querySelector(sel || '[data-save-msg]');
      if (el) el.textContent = text;
    }

    var buttons = document.querySelectorAll('[data-save-btn]');
    Array.prototype.forEach.call(buttons, function (btn) {
      var url = btn.getAttribute('data-save-href') || location.pathname.split('/').pop();
      var title = btn.getAttribute('data-save-title') || (document.title || '').split(' — ')[0];
      label(btn, isSaved(url));
      btn.addEventListener('click', function () {
        var list = read();
        var idx = -1;
        list.forEach(function (item, i) { if (item.url === url) idx = i; });
        if (idx >= 0) {
          list.splice(idx, 1);
          write(list);
          label(btn, false);
          msg('Removed from your local reading list.');
        } else {
          list.unshift({ title: title, url: url });
          write(list);
          label(btn, true);
          msg(' Saved in this browser — find it in My corner.');
        }
      });
    });

    var box = document.getElementById('readNextList');
    if (!box) return;
    function render() {
      var list = read();
      box.innerHTML = '';
      if (!list.length) {
        var empty = document.createElement('p');
        empty.textContent = 'Nothing saved yet. Use the "Save for later" button on any guide to keep it here.';
        box.appendChild(empty);
        return;
      }
      var ul = document.createElement('ul');
      list.forEach(function (item) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = item.url;
        a.textContent = item.title || item.url;
        var remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'btn-ghost';
        remove.textContent = 'Remove';
        remove.style.marginLeft = '10px';
        remove.addEventListener('click', function () {
          write(read().filter(function (i) { return i.url !== item.url; }));
          Array.prototype.forEach.call(buttons, function (btn) {
            if ((btn.getAttribute('data-save-href') || location.pathname.split('/').pop()) === item.url) label(btn, false);
          });
          render();
        });
        li.appendChild(a);
        li.appendChild(remove);
        ul.appendChild(li);
      });
      box.appendChild(ul);
      var clear = document.createElement('button');
      clear.type = 'button';
      clear.className = 'btn-ghost';
      clear.textContent = 'Clear reading list';
      clear.style.marginTop = '12px';
      clear.addEventListener('click', function () {
        write([]);
        Array.prototype.forEach.call(buttons, function (btn) { label(btn, false); });
        render();
      });
      box.appendChild(clear);
    }
    render();
  }

  // ---------- compact "On this page" TOC for long guides without a sidebar ----------
  function initToc() {
    var article = document.querySelector('article');
    if (!article || document.querySelector('.sidebar') || document.querySelector('.toc')) return;
    var headings = Array.prototype.slice.call(article.querySelectorAll('h2'));
    if (headings.length < 3) return;
    var used = {};
    var links = headings.map(function (h) {
      var text = (h.textContent || '').trim();
      if (!text) return null;
      var id = h.id;
      if (!id) {
        var slug = text.toLowerCase().replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
        id = slug || ('section-' + headings.indexOf(h));
        var n = 2;
        while (used[id] || document.getElementById(id)) { id = slug + '-' + n; n++; }
        h.id = id;
      }
      used[id] = true;
      return '<a href="#' + id + '">' + text.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</a>';
    }).filter(Boolean);
    if (links.length < 3) return;
    var toc = document.createElement('nav');
    toc.className = 'toc';
    toc.setAttribute('aria-label', 'On this page');
    toc.innerHTML = '<div class="toc-label">On this page</div><div class="toc-links">' + links.join('') + '</div>';
    var anchor = document.querySelector('.quick-bar') || document.querySelector('.version-note') || document.querySelector('.tldr');
    if (anchor) anchor.parentNode.insertBefore(toc, anchor.nextSibling);
    else article.insertBefore(toc, article.firstChild);
  }

  // ---------- version + source note on every guide ----------
  function initVersionNote() {
    var skip = ['404.html', 'privacy.html', 'copyright.html', 'terms.html', 'about.html', 'admin.html', 'post.html'];
    var page = location.pathname.split('/').pop() || 'index.html';
    if (skip.indexOf(page) >= 0) return;
    var article = document.querySelector('article');
    if (!article || document.querySelector('.version-note')) return;
    var note = document.createElement('div');
    note.className = 'version-note';
    note.innerHTML = '<strong>Checked against Patch 2 (17 Dec 2026)</strong>' +
      '<span>Sources: official store page, patch notes and cited community threads.</span>' +
      '<a href="about.html">How we verify \u2192</a>' +
      '<a href="patches.html">Patch tracker \u2192</a>';
    var anchor = article.querySelector('.note') || article.querySelector('.tldr') || article.querySelector('h2');
    if (anchor) article.insertBefore(note, anchor);
    else article.appendChild(note);
  }

  // ---------- cookie notice ----------
  function initCookieNotice() {
    var KEY = 'dow4-cookie-notice-v1';
    var choice;
    try { choice = localStorage.getItem(KEY); } catch (e) { choice = null; }
    if (choice) return;
    var bar = document.createElement('div');
    bar.className = 'cookie-bar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Cookie notice');
    bar.innerHTML = '<div class="cookie-inner"><p>We use privacy-friendly, cookieless analytics to understand which guides help most. No advertising or tracking cookies. <a href="privacy.html">Privacy policy</a></p><div class="cookie-actions"><button type="button" class="cookie-btn cookie-ok">Got it</button></div></div>';
    document.body.appendChild(bar);
    bar.querySelector('.cookie-ok').addEventListener('click', function () {
      try { localStorage.setItem(KEY, 'accepted'); } catch (e) {}
      bar.remove();
    });
  }

  // ---------- boot ----------
  var started = false;
  function start(data) {
    if (started) return;
    started = true;
    init(data || null);
    try { initSearch(); } catch (e) {}
    try { initShareResult(); } catch (e) {}
    try { initSaveForLater(); } catch (e) {}
    try { initVersionNote(); } catch (e) {}
    try { initToc(); } catch (e) {}
    try { initCookieNotice(); } catch (e) {}
  }

  if (window.fetch) {
    fetch(DATA_URL, { cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) throw new Error('content.json unavailable');
        return r.json();
      })
      .then(start)
      .catch(function () { start(null); });
    // Posts load independently so a slow request never blocks the page.
    fetch(POSTS_URL, { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(applyPosts)
      .catch(function () {});

    // Never let a slow request hold the page hostage.
    window.setTimeout(function () { start(null); }, 1500);
  } else {
    start(null);
  }
})();
