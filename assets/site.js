{
  const $ = (id) => document.getElementById(id);
  const slug = document.body.dataset.slug;
  const titles = window.TITLES ?? {};
  const slugs = Object.keys(titles);
  const courses = window.COURSES ?? {};

  // 접힌 목차를 제목 자료로 채운다
  document.querySelectorAll('#toc details').forEach((d, i) => {
    const list = d.querySelector('ul');
    if (list.children.length) return;
    list.append(...(window.SECTIONS?.[i] ?? []).map((s) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = `${s}.html`;
      a.dataset.page = s;
      a.textContent = titles[s];
      li.append(a);
      return li;
    }));
  });

  // 저장이 막힌 브라우저에서도 페이지는 정상 동작해야 한다.
  const load = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  };
  const save = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* 저장하지 않음 */ }
  };

  let done = load('guide-done', []);
  const showDone = () => {
    for (const a of document.querySelectorAll('[data-page]')) a.classList.toggle('is-done', done.includes(a.dataset.page));
    for (const c of document.querySelectorAll('[data-count]')) {
      const list = c.dataset.count.split(' ');
      c.textContent = `${list.filter((s) => done.includes(s)).length} / ${list.length}`;
    }
    const button = $('done');
    if (button) {
      const on = done.includes(slug);
      button.setAttribute('aria-pressed', on);
      button.textContent = on ? '완료함 (누르면 취소)' : '이 페이지 완료';
    }
    const state = {};
    for (const [name, days] of Object.entries(courses)) {
      state[name] = { days, at: days.findIndex((d) => !done.includes(d)), count: days.filter((d) => done.includes(d)).length };
    }
    for (const a of document.querySelectorAll('[data-course]')) {
      const { at, count } = state[a.dataset.course];
      a.querySelector('span').textContent = at < 0 ? ' 완료' : count ? ` ${at + 1}일째` : '';
    }
    if ($('tomorrow')) $('tomorrow').hidden = !done.includes(slug);

    // 홈: 마지막으로 완료한 페이지가 속한 과정을 이어서 한다
    const lastDone = done.findLast((s) => Object.values(courses).some((days) => days.includes(s)));
    const last = Object.values(state).find((c) => c.days.includes(lastDone));
    if ($('progress') && last) {
      $('progress').textContent = `게임 과정 ${state.year.count}일, 수학·코테 ${state['year-code'].count}일 완료`;
      if (last.at >= 0) {
        $('resume').textContent = `${last.at + 1}일째: ${titles[last.days[last.at]]}`;
        $('resume').href = `${last.days[last.at]}.html`;
      }
    }
    const today = $('today');
    if (today) {
      const { days, at, count } = state[slug];
      today.textContent = at < 0 ? '모두 완료' : `${at + 1}일째 ${at ? '이어서 하기' : '시작'}`;
      today.href = `${days[Math.max(at, 0)]}.html`;
      $('year-count').textContent = `365일 중 ${count}일 완료`;
    }
  };
  $('done')?.addEventListener('click', () => {
    done = done.includes(slug) ? done.filter((s) => s !== slug) : [...done, slug];
    save('guide-done', done);
    showDone();
  });
  showDone();

  const checked = load(`guide-check-${slug}`, []);
  for (const box of document.querySelectorAll('[data-check]')) {
    box.checked = checked.includes(box.dataset.check);
    box.addEventListener('change', () => save(`guide-check-${slug}`,
      [...document.querySelectorAll('[data-check]:checked')].map((b) => b.dataset.check)));
  }

  for (const button of document.querySelectorAll('.copy')) {
    button.addEventListener('click', async () => {
      const code = button.closest('.code').querySelector('code');
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = '복사됨';
      } catch {
        getSelection().selectAllChildren(code);
        button.textContent = 'Ctrl+C를 누르세요';
      }
      setTimeout(() => { button.textContent = '복사'; }, 1800);
    });
  }

  const setMenu = (open) => {
    document.body.classList.toggle('menu-open', open);
    $('menu').setAttribute('aria-expanded', open);
  };
  $('menu').addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // 본문 자료는 검색 칸을 쓸 때 한 번만 읽는다
  let pages = null;
  let loading = false;
  const loadPages = () => {
    if (pages || loading) return;
    loading = true;
    const script = document.createElement('script');
    script.src = window.SEARCH;
    script.onload = () => { pages = window.PAGES; search(); };
    script.onerror = () => { loading = false; script.remove(); search('검색 자료를 읽지 못했습니다. 인터넷 연결을 확인하고 다시 입력하세요.'); };
    document.head.append(script);
  };
  const showMessage = (text) => {
    const p = document.createElement('p');
    p.textContent = text;
    $('results').replaceChildren(p);
  };
  const search = (problem) => {
    const phrase = $('q').value.trim().toLowerCase();
    const words = phrase.split(/\s+/).filter(Boolean);
    $('toc').hidden = words.length > 0;
    $('results').hidden = words.length === 0;
    document.querySelector('.task-link').hidden = words.length > 0;
    if (!words.length) return;
    if (!pages) return showMessage(problem ?? '찾는 중입니다.');
    const score = (p) => {
      const title = p.title.toLowerCase();
      const all = `${title} ${p.summary} ${p.text}`.toLowerCase();
      if (!words.every((w) => all.includes(w))) return 0;
      return words.reduce((n, w) => n + (title === w ? 100 : p.names.some(([n]) => n === w) ? 80 : title.includes(w) && !p.slug.startsWith('dict-') || (p.slug === 'errors' && /^cs\d/.test(w)) ? 50 : 0) + Math.min(all.split(w).length - 1, 20), words.length > 1 && title.includes(phrase) ? 101 : title.startsWith(phrase) ? 26 : 1);
    };
    const found = pages.map((p) => [score(p), p]).filter(([n]) => n).sort((a, b) => b[0] - a[0]).slice(0, 12);
    $('results').replaceChildren(...found.map(([, p]) => {
      const a = document.createElement('a');
      const small = document.createElement('small');
      const id = p.names.find(([n]) => n === words[0])?.[1];
      a.href = `${p.slug}.html${id ? `#${encodeURIComponent(id)}` : ''}`;
      small.textContent = `${p.section} · ${p.summary}`;
      a.append(p.title, small);
      return a;
    }));
    if (!found.length) showMessage('결과가 없습니다. 더 짧은 단어로 검색해 보세요.');
  };
  $('q').addEventListener('focus', loadPages);
  $('q').addEventListener('input', () => {
    loadPages();
    $('side').scrollTop = 0;   // 가장 맞는 결과가 가려지지 않게 한다
    search();
  });

  // 검색: / 로 이동, 방향키로 고르기
  addEventListener('keydown', (e) => {
    const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName);
    if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      if (getComputedStyle($('menu')).display !== 'none') setMenu(true);
      $('q').focus();
      $('q').select();
    }
  });
  $('side').addEventListener('keydown', (e) => {
    const links = [...$('results').querySelectorAll('a')];
    if ($('results').hidden || !links.length) return;
    const at = links.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); links[Math.min(at + 1, links.length - 1)].focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); (at > 0 ? links[at - 1] : $('q')).focus(); }
    if (e.key === 'Enter' && document.activeElement === $('q') && !e.isComposing) location.href = links[0].href;
  });

  // 코드 속 이름의 뜻 보여 주기
  const tip = $('tip');
  let pinned = null;
  let closing = 0;
  const hideTip = () => { tip.hidden = true; pinned?.classList.remove('on'); pinned = null; };
  const showTip = (el) => {
    clearTimeout(closing);
    const [name, short, href] = window.TERMS[el.dataset.t];
    const title = document.createElement('strong');
    const text = document.createElement('p');
    const link = document.createElement('a');
    title.textContent = name;
    text.textContent = short.replace(/[`*]/g, '');
    link.href = href;
    link.textContent = '자세히 보기';
    tip.replaceChildren(title, text, link);
    tip.hidden = false;
    const r = el.getBoundingClientRect();
    const left = Math.max(12, Math.min(r.left, document.documentElement.clientWidth - tip.offsetWidth - 12));
    const below = r.bottom + 6 + tip.offsetHeight < innerHeight;
    tip.style.left = `${left + scrollX}px`;
    tip.style.top = `${(below ? r.bottom + 6 : r.top - tip.offsetHeight - 6) + scrollY}px`;
  };
  document.addEventListener('pointerover', (e) => {
    if (e.pointerType !== 'mouse' || pinned) return;
    const el = e.target.closest('.t');
    if (el) showTip(el);
    else {
      clearTimeout(closing);   // 창으로 마우스를 옮길 시간을 준다
      if (!e.target.closest('#tip')) closing = setTimeout(() => { if (!pinned) hideTip(); }, 250);
    }
  });
  document.addEventListener('click', (e) => {
    const el = e.target.closest('.t');
    if (el && getSelection().isCollapsed) {
      const same = el === pinned;
      hideTip();
      if (!same) { showTip(el); pinned = el; el.classList.add('on'); }
    } else if (!e.target.closest('#tip')) hideTip();
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') hideTip(); });

  // "이 코드에 나온 것"을 접으면 다른 예제와 페이지에서도 접힌 상태를 유지한다.
  const explains = [...document.querySelectorAll('.explain.full')];
  if (load('guide-explain-closed', false)) for (const d of explains) d.open = false;
  for (const d of explains) {
    d.querySelector('summary').addEventListener('click', (e) => {
      e.preventDefault();
      const open = !d.open;
      const before = d.getBoundingClientRect().top;
      for (const other of explains) other.open = open;
      scrollBy(0, d.getBoundingClientRect().top - before);
      save('guide-explain-closed', !open);
    });
  }

  // 완료 표시를 코드로 바꿔 다른 기기로 옮긴다
  if ($('save-out')) {
    const note = (text) => { $('save-note').textContent = text; };
    const CHECK = 'guide-check-';
    $('save-out').addEventListener('click', async () => {
      const checks = {};
      for (const s of slugs) {
        const list = load(CHECK + s, []);
        if (list.length) checks[s] = list;
      }
      const code = `guide1.${btoa(JSON.stringify({ done: done.filter((s) => slugs.includes(s)), checks }))}`;
      try {
        await navigator.clipboard.writeText(code);
        note(`복사했습니다. 완료한 페이지 ${done.length}개가 들어 있습니다.`);
      } catch {
        $('save-code').value = code;
        $('save-code').select();
        note('아래 칸의 코드를 직접 복사하세요.');
      }
    });
    $('save-in').addEventListener('click', () => {
      try {
        const [, body] = $('save-code').value.replace(/\s/g, '').match(/^guide1\.([\w+/=]+)$/);
        const data = JSON.parse(atob(body));
        const added = data.done.filter((s) => slugs.includes(s) && !done.includes(s));
        done = [...done, ...added];
        save('guide-done', done);
        for (const s of slugs) {
          const list = data.checks[s];
          if (Array.isArray(list)) save(CHECK + s, [...new Set([...load(CHECK + s, []), ...list.map(String)])]);
        }
        $('save-code').value = '';
        showDone();
        note(`불러왔습니다. 완료한 페이지가 ${added.length}개 늘었습니다.`);
      } catch {
        note('코드가 맞지 않습니다. guide1로 시작하는 글자를 처음부터 끝까지 붙여 넣으세요.');
      }
    });
  }

  // 페이지 맨 위의 목록이 화면을 벗어나면 고정 바로 바꿔 보여 준다.
  const index = $('index');
  if (index) {
    const bar = document.createElement('nav');
    bar.className = 'bar';
    bar.setAttribute('aria-label', '페이지 안 이동');
    bar.innerHTML = '<div><ul></ul><button type="button" aria-expanded="false">전체 목록</button></div><div><ul></ul></div>';
    const [groupRow, itemRow] = bar.querySelectorAll('ul');
    const toggle = bar.querySelector('button');
    const full = index.cloneNode(true);
    full.removeAttribute('id');
    full.querySelector('p').remove();
    full.hidden = true;
    bar.append(full);

    // 목록이 화면을 거의 다 차지하면 접어 둔다
    if (index.offsetHeight > innerHeight * 0.75 && !location.hash) {
      const more = document.createElement('button');
      more.type = 'button';
      more.textContent = '목록 모두 펼치기';
      more.addEventListener('click', () => { index.classList.remove('short'); more.remove(); });
      index.classList.add('short');
      index.append(more);
    }

    const linkIn = (row, a) => {
      const li = document.createElement('li');
      const link = a.cloneNode(true);
      li.append(link);
      row.append(li);
      return link;
    };
    const target = (a) => document.getElementById(decodeURIComponent(a.hash.slice(1)));
    const groups = [...index.querySelectorAll(':scope > ul > li')].map((li) => {
      const [first, ...items] = li.querySelectorAll('a');
      return { head: target(first), link: linkIn(groupRow, first), items: items.map((a) => ({ a, head: target(a) })) };
    });
    itemRow.parentElement.hidden = !groups.some((g) => g.items.length);
    $('main').before(bar);
    // 줄의 높이를 고정해 묶음이 바뀌어도 바가 흔들리지 않게 한다
    itemRow.style.minHeight = `${groupRow.offsetHeight}px`;
    const barHeight = bar.offsetHeight;
    const line = 60 + barHeight + 14;   // 이동한 제목이 고정 바에 가리지 않는 위치
    document.documentElement.style.scrollPaddingTop = `${line}px`;

    const center = (row, link) => { row.scrollLeft = link.offsetLeft - row.offsetLeft - (row.clientWidth - link.offsetWidth) / 2; };
    const setFull = (on) => {
      full.hidden = !on;
      toggle.setAttribute('aria-expanded', on);
      toggle.textContent = on ? '닫기' : '전체 목록';
    };
    let group;
    let item;
    const mark = () => {
      const show = index.getBoundingClientRect().bottom < line;
      if (!show && !bar.hidden) setFull(false);
      bar.hidden = !show;
      if (!show) return;

      // 페이지 끝에서는 더 내려갈 수 없으므로, 이동한 제목이나 마지막 제목을 기준으로 한다
      let limit = line + 8;
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) {
        const top = location.hash ? target(location)?.getBoundingClientRect().top : undefined;
        limit = top >= line - 8 && top < innerHeight ? top + 1 : innerHeight;
      }
      const passed = (x) => !x.head.closest('details:not([open])') && x.head.getBoundingClientRect().top <= limit;
      const nowGroup = groups.findLast(passed) ?? groups[0];
      if (nowGroup !== group) {
        group = nowGroup;
        item = null;
        for (const g of groups) g.link.classList.toggle('now', g === group);
        itemRow.replaceChildren();
        for (const x of group.items) x.link = linkIn(itemRow, x.a);
        itemRow.scrollLeft = 0;
        center(groupRow, group.link);
      }
      const nowItem = group.items.findLast(passed);
      if (nowItem !== item) {
        item = nowItem;
        for (const x of group.items) x.link.classList.toggle('now', x === item);
        if (item) center(itemRow, item.link);
      }
    };
    toggle.addEventListener('click', () => setFull(full.hidden));
    full.addEventListener('click', (e) => { if (e.target.closest('a')) setFull(false); });
    document.addEventListener('click', (e) => { if (!e.target.closest('.bar')) setFull(false); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape') setFull(false); });
    addEventListener('scroll', mark, { passive: true });
    addEventListener('resize', mark);
    // 접힌 풀이 안의 제목으로 이동하면 풀이를 연다
    const reveal = () => {
      const head = location.hash && target(location);
      if (!head) return;
      for (let d = head.closest('details'); d; d = d.parentElement.closest('details')) d.open = true;
      head.scrollIntoView();
    };
    addEventListener('hashchange', () => { reveal(); mark(); });
    mark();
    reveal();
  }

  document.querySelector('#side [aria-current]')?.scrollIntoView({ block: 'center' });

  // 홈의 접힌 묶음을 주소로 열기
  const openSection = () => {
    const d = document.querySelector('.map') && location.hash && document.getElementById(location.hash.slice(1));
    if (d) { d.open = true; d.scrollIntoView(); }
  };
  addEventListener('hashchange', openSection);
  openSection();

  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
