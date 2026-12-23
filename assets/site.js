{
  const $ = (id) => document.getElementById(id);
  const slug = document.body.dataset.slug;
  const pages = window.PAGES ?? [];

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
    const button = $('done');
    if (button) {
      const on = done.includes(slug);
      button.setAttribute('aria-pressed', on);
      button.textContent = on ? '완료함 (누르면 취소)' : '이 페이지 완료';
    }
    const count = pages.filter((p) => done.includes(p.slug)).length;
    if ($('progress') && count) {
      $('progress').textContent = `${pages.length}개 중 ${count}개 완료`;
      const next = pages.find((p) => !done.includes(p.slug));
      if (next) {
        $('resume').textContent = '이어서 보기';
        $('resume').href = `${next.slug}.html`;
      }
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

  $('q').addEventListener('input', () => {
    const words = $('q').value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    $('toc').hidden = words.length > 0;
    $('results').hidden = words.length === 0;
    if (!words.length) return;
    const score = (p) => {
      const title = p.title.toLowerCase();
      const all = `${title} ${p.summary} ${p.text}`.toLowerCase();
      if (!words.every((w) => all.includes(w))) return 0;
      return words.reduce((n, w) => n + (title === w ? 100 : p.names.some(([n]) => n === w) ? 80 : title.includes(w) || (p.slug === 'errors' && /^cs\d/.test(w)) ? 50 : 0) + Math.min(all.split(w).length - 1, 20), 1);
    };
    const found = pages.map((p) => [score(p), p]).filter(([n]) => n).sort((a, b) => b[0] - a[0]).slice(0, 12);
    $('results').replaceChildren(...found.map(([, p]) => {
      const a = document.createElement('a');
      const small = document.createElement('small');
      const id = p.names.find(([n]) => n === words[0])?.[1];
      a.href = `${p.slug}.html${id ? `#${encodeURIComponent(id)}` : ''}`;
      small.textContent = p.summary;
      a.append(p.title, small);
      return a;
    }));
    if (!found.length) {
      const p = document.createElement('p');
      p.textContent = '결과가 없습니다. 더 짧은 단어로 검색해 보세요.';
      $('results').append(p);
    }
  });

  document.querySelector('#side [aria-current]')?.scrollIntoView({ block: 'center' });
}
