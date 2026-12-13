/* =========================================================
 * 썰 백업 아카이브 — 빌더 (편집 화면)
 * 데이터는 브라우저 localStorage에 자동 저장됩니다.
 * ========================================================= */
(function () {
  'use strict';
  var R = window.SsulRender;
  var esc = R.esc;
  var STORE = 'ssul-archive-builder-v1';

  /* ---------- 예시 데이터 ---------- */
  var SAMPLE_IMG = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><g fill="none" stroke="#333" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="28" y="22" width="58" height="76" rx="4" fill="#fff" transform="rotate(-8 57 60)"/>' +
    '<rect x="36" y="20" width="58" height="76" rx="4" fill="#fff"/>' +
    '<path d="M46 38h38M46 48h38M46 58h28M46 68h34" stroke="#bbb"/>' +
    '<path d="M76 74c6-8 16-6 16 2 0 8-16 16-16 16s-16-8-16-16c0-8 10-10 16-2z" fill="#f4d9d9" stroke="#990000"/></g></svg>');

  function today() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }

  function sample() {
    return R.normalize({
      site: {
        rid: R.uid(),
        title: '썰 백업 아카이브',
        intro: '**썰 백업 | 오리지널 & 2차 | 18UP**\n편하게 풀어둔 썰들을 모아두는 곳입니다.\n==무단 전재 및 재배포 금지==\n\n트위터에 풀었던 썰들을 날짜순으로 백업하고 있어요. **카테고리**와 **태그**로 찾아보실 수 있습니다. {{(일부 썰은 수위가 있을 수 있어요)}}',
        image: SAMPLE_IMG,
        footer: '( Made with 썰 아카이브 )',
        defaultView: 'card',
        defaultSort: 'new',
        searchPlaceholder: '제목, 내용, #태그로 검색',
        menu: [
          { id: 'list', type: 'list', label: 'LIST', title: '썰 목록', content: '' },
          { id: 'search', type: 'search', label: 'SEARCH', title: '썰 검색', content: '' },
          { id: 'about', type: 'page', label: 'ABOUT', title: 'ABOUT...', content: '썰 백업용 페이지입니다. 원문은 트위터 타래로 올라갔던 글을 **조금 다듬어서** 옮겨두었어요.\n\n오탈자나 설정 오류가 있다면 편하게 말씀해 주세요.\n==2차 가공 및 무단 공유는 정중히 사양합니다.==\n\n---\n\n**NOTICE**\n\n카드 또는 리스트를 누르면 썰 전문을 볼 수 있어요.\n태그를 누르면 같은 태그의 썰만 모아볼 수 있습니다.\n{{(최근 업데이트: ' + today() + ')}}' }
        ]
      },
      categories: [
        { id: 'c1', name: '일상' }, { id: 'c2', name: '연애' }, { id: 'c3', name: 'AU' }, { id: 'c4', name: '단편' }
      ],
      posts: [
        { id: R.uid(), title: '비 오는 날 우산 하나', category: 'c2', date: '2026-11-02', tags: ['우산', '첫만남', '달달'], pinned: true, summary: '', content: '갑자기 쏟아진 소나기에 편의점 앞에서 발이 묶였는데, 옆에 서 있던 사람이 말없이 우산을 반쯤 기울여 주는 거야.\n\n"어디까지 가세요?"\n"…역이요."\n"저도요."\n\n사실 그 사람은 반대 방향이었다는 건 **세 번째 만남**에서야 알게 됨.' },
        { id: R.uid(), title: '편의점 알바와 단골손님', category: 'c1', date: '2026-10-18', tags: ['편의점', '일상', '단골'], pinned: false, summary: '', content: '매일 새벽 2시에 삼각김밥 두 개랑 바나나우유를 사가는 손님이 있음.\n\n어느 날 바나나우유가 다 떨어져서 딸기우유를 내밀었더니 엄청 진지하게 고민하다가 결국 아무것도 안 사고 나감.\n\n다음 날부터 알바생은 바나나우유 하나를 **카운터 밑에 몰래 빼두기** 시작함.' },
        { id: R.uid(), title: '마법학교 AU - 낙제생과 수석', category: 'c3', date: '2026-09-27', tags: ['마법학교', '라이벌', '장편예정'], pinned: false, summary: '물약학만 빼고 전부 수석인 애랑, 물약학만 수석인 애.', content: '물약학만 빼고 전부 수석인 애랑, 물약학만 수석인 애가 같은 조가 되는 이야기.\n\n> 너 이거 왜 끓어?\n> 원래 끓는 거야.\n> 교과서엔 안 끓는다며.\n\n결국 실험실 천장에 구멍이 하나 생겼고, 둘은 한 학기 내내 **같이 반성문을 쓰게 됨**.' },
        { id: R.uid(), title: '겨울 바다', category: 'c4', date: '2026-12-01', tags: ['바다', '새벽', '잔잔'], pinned: false, summary: '', content: '겨울 바다는 생각보다 조용했다.\n\n파도 소리만 일정하게 밀려왔다가 물러갔고, 둘은 아무 말도 하지 않은 채 모래 위에 나란히 앉아 있었다.\n\n---\n\n{{돌아오는 길에 누군가 먼저 손을 잡았는데, 누가 먼저였는지는 둘 다 끝까지 기억하지 못하는 척했다.}}' },
        { id: R.uid(), title: '이사 첫날 옆집', category: 'c1', date: '2026-08-09', tags: ['이웃', '일상', '달달'], pinned: false, summary: '', content: '이사 떡을 돌리러 갔는데 옆집 사람이 나보다 먼저 떡을 들고 서 있었음.\n\n같은 날 이사 온 거였음.\n\n그래서 우리는 서로의 떡을 교환하고 **조용히 문을 닫았다**.' }
      ]
    });
  }

  /* ---------- 상태 ---------- */
  var data = load() || sample();
  var ui = { tab: 'cover', postId: null, postQuery: '', postCat: '*', bulk: false, preview: '', device: 'desktop', embed: true };

  function load() {
    try { var s = localStorage.getItem(STORE); return s ? R.normalize(JSON.parse(s)) : null; } catch (e) { return null; }
  }
  var saveTimer, previewTimer;
  function save() {
    if (!data.site.rid) data.site.rid = R.uid();
    clearTimeout(saveTimer);
    $('#saveState').textContent = '저장 중…';
    saveTimer = setTimeout(function () {
      try { localStorage.setItem(STORE, JSON.stringify(data)); $('#saveState').textContent = '자동 저장됨 · ' + new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }); }
      catch (e) { $('#saveState').textContent = '⚠ 저장 실패 (용량 초과?) — 백업 저장을 눌러주세요'; }
    }, 300);
    schedulePreview();
  }

  /* ---------- DOM 도우미 ---------- */
  function $(s, el) { return (el || document).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
  function getPath(path) { return path.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, data); }
  function setPath(path, val) {
    var ks = path.split('.'), o = data;
    for (var i = 0; i < ks.length - 1; i++) { if (o[ks[i]] == null) o[ks[i]] = {}; o = o[ks[i]]; }
    o[ks[ks.length - 1]] = val;
  }
  function toast(msg) {
    var t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove('show'); }, 1800);
  }
  function download(name, text, type) {
    var blob = new Blob([text], { type: type || 'text/plain;charset=utf-8' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }
  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { toast('복사했어요!'); }, fallback);
    }
    fallback();
    function fallback() {
      var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toast('복사했어요!'); } catch (e) { toast('복사 실패 — 직접 선택해서 복사해 주세요'); }
      ta.remove();
    }
  }

  /* ---------- 입력 컴포넌트 ---------- */
  function text(label, path, o) {
    o = o || {};
    var v = getPath(path); if (v == null) v = '';
    return '<div class="field">' + (label ? '<label>' + label + '</label>' : '') +
      '<input type="' + (o.type || 'text') + '" data-bind="' + path + '" value="' + esc(v) + '" placeholder="' + esc(o.ph || '') + '">' +
      (o.hint ? '<p class="hint">' + o.hint + '</p>' : '') + '</div>';
  }
  function area(label, path, o) {
    o = o || {};
    var v = getPath(path); if (v == null) v = '';
    return '<div class="field">' + (label ? '<label>' + label + '</label>' : '') +
      '<textarea class="' + (o.cls || '') + '" data-bind="' + path + '" placeholder="' + esc(o.ph || '') + '" spellcheck="false">' + esc(v) + '</textarea>' +
      (o.hint ? '<p class="hint">' + o.hint + '</p>' : '') + '</div>';
  }
  function select(label, path, opts, o) {
    o = o || {};
    var v = getPath(path);
    return '<div class="field">' + (label ? '<label>' + label + '</label>' : '') + '<select data-bind="' + path + '"' + (o.rerender ? ' data-rerender' : '') + '>' +
      opts.map(function (x) { return '<option value="' + esc(x[0]) + '"' + (String(v) === String(x[0]) ? ' selected' : '') + '>' + esc(x[1]) + '</option>'; }).join('') +
      '</select>' + (o.hint ? '<p class="hint">' + o.hint + '</p>' : '') + '</div>';
  }
  function check(label, path) {
    return '<div class="field"><label class="check"><input type="checkbox" data-bind="' + path + '" data-kind="bool"' + (getPath(path) ? ' checked' : '') + '> ' + label + '</label></div>';
  }
  function range(label, path, min, max, step, unit) {
    var v = getPath(path);
    return '<div class="field"><label>' + label + (unit ? ' <span class="hint">(' + unit + ')</span>' : '') + '</label><div class="range-field">' +
      '<input type="range" min="' + min + '" max="' + max + '" step="' + step + '" data-bind="' + path + '" data-kind="num" value="' + esc(v) + '">' +
      '<input type="number" min="' + min + '" max="' + max + '" step="' + step + '" data-bind="' + path + '" data-kind="num" value="' + esc(v) + '"></div></div>';
  }
  function colorF(label, path) {
    var v = getPath(path) || '';
    var hex = /^#[0-9a-f]{6}$/i.test(v) ? v : (/^#[0-9a-f]{3}$/i.test(v) ? '#' + v.slice(1).split('').map(function (c) { return c + c; }).join('') : '#000000');
    return '<div class="field"><label>' + label + '</label><div class="color-field">' +
      '<input type="color" data-bind="' + path + '" value="' + hex + '"><input type="text" data-bind="' + path + '" value="' + esc(v) + '"></div></div>';
  }
  function fontF(label, path) {
    var v = getPath(path) || '';
    var inList = R.FONTS.some(function (f) { return f.name === v; });
    return '<div class="field"><label>' + label + '</label>' +
      '<select data-font="' + path + '">' + R.FONTS.map(function (f) {
        return '<option value="' + esc(f.name) + '"' + (f.name === v ? ' selected' : '') + ' style="font-family:\'' + esc(f.name) + '\'">' + esc(f.name) + '</option>';
      }).join('') + '<option value="__custom"' + (!inList ? ' selected' : '') + '>직접 입력…</option></select>' +
      (!inList ? '<input type="text" style="margin-top:6px" data-bind="' + path + '" value="' + esc(v) + '" placeholder="글꼴 이름 (예: KyoboHandwriting2019)">' : '') + '</div>';
  }

  /* ---------- 탭: 표지 ---------- */
  function tabCover() {
    var hasImg = !!data.site.image;
    return '<div class="group"><h3>소개 글</h3>' +
      area('', 'site.intro', { cls: 'tall', hint: '표지 카드 맨 위에 보이는 글이에요. 아래 서식을 쓸 수 있어요.' }) + cheat() + '</div>' +
      '<div class="group"><h3>이미지</h3>' +
      text('이미지 주소', 'site.image', { ph: 'https://… (비워두면 이미지 없음)', hint: '티스토리에 올린 이미지 주소나 외부 이미지 주소를 넣어주세요. 파일을 직접 올리면 작은 크기로 줄여서 코드 안에 함께 저장돼요.' }) +
      '<div class="row" style="margin:-4px 0 12px"><label class="btn small">이미지 파일 올리기<input type="file" accept="image/*" id="imgUpload" hidden></label>' +
      (hasImg ? '<button class="btn small danger" id="imgRemove">이미지 지우기</button>' : '<span></span>') + '</div>' +
      '<div class="grid2">' + select('이미지 위치', 'theme.imagePosition', [['right', '오른쪽'], ['left', '왼쪽'], ['top', '위쪽'], ['none', '숨김']]) +
      text('이미지 너비(px)', 'theme.imageSize', { type: 'number' }) + '</div></div>' +
      '<div class="group"><h3>기타</h3>' +
      text('페이지 제목 (브라우저 탭)', 'site.title') +
      text('맨 아래 문구', 'site.footer', { ph: '( Made with … )', hint: '비워두면 표시하지 않아요.' }) + '</div>';
  }
  function cheat() {
    return '<div class="cheat"><b>서식</b> &nbsp;<code>**굵게**</code> <code>==강조색==</code> <code>{{흐린 글씨}}</code> <code>*기울임*</code> <code>__밑줄__</code> <code>~~취소선~~</code><br>' +
      '<code>[글자](링크주소)</code> <code>![](이미지주소)</code> 줄에 <code>---</code>만 쓰면 구분선, <code>&gt; </code>로 시작하면 인용<br>빈 줄을 넣으면 문단이 나뉘어요.</div>';
  }

  /* ---------- 탭: 메뉴 ---------- */
  var TYPE_NAME = { list: '썰 목록', search: '검색', page: '텍스트 페이지' };
  function tabMenu() {
    var m = data.site.menu;
    return '<div class="group"><h3>메뉴 버튼 <button class="btn small" id="addPage">+ 텍스트 페이지 추가</button></h3>' +
      '<p class="hint" style="margin:-4px 0 12px">표지의 버튼들이에요. 버튼을 누르면 카드 아래로 해당 섹션이 펼쳐져요. (Carrd처럼)</p>' +
      m.map(function (it, i) {
        var p = 'site.menu.' + i;
        return '<div class="card-edit"><div class="head"><strong><span class="badge">' + TYPE_NAME[it.type] + '</span>' + esc(it.label || '') + '</strong><span>' +
          '<button class="icon-btn" data-menu-move="' + i + ':-1" title="위로">▲</button><button class="icon-btn" data-menu-move="' + i + ':1" title="아래로">▼</button>' +
          (it.type === 'page' ? '<button class="icon-btn danger" data-menu-del="' + i + '" title="삭제">✕</button>' : '') + '</span></div>' +
          '<div class="grid2">' + text('버튼 글자', p + '.label') + text('섹션 제목', p + '.title', { ph: '비우면 제목 없음' }) + '</div>' +
          area(it.type === 'page' ? '내용' : '위쪽 안내 문구 (선택)', p + '.content', { cls: it.type === 'page' ? 'tall' : '' }) +
          check('버튼 숨기기', p + '.hidden') + '</div>';
      }).join('') + cheat() + '</div>' +
      '<div class="group"><h3>목록 / 검색 설정</h3><div class="grid2">' +
      select('기본 보기', 'site.defaultView', [['card', '카드형'], ['list', '리스트형']]) +
      select('기본 정렬', 'site.defaultSort', [['new', '최신순'], ['old', '오래된순'], ['title', '제목순']]) + '</div>' +
      text('검색창 안내 문구', 'site.searchPlaceholder') +
      check('썰이 없는 카테고리도 표시', 'site.showEmptyCategories') + '</div>';
  }

  /* ---------- 탭: 썰 ---------- */
  function catOptions(withAll) {
    var o = data.categories.map(function (c) { return [c.id, c.name]; });
    o.push(['', '미분류']);
    if (withAll) o.unshift(['*', '전체 카테고리']);
    return o;
  }
  function catName(id) { var c = data.categories.filter(function (x) { return x.id === id; })[0]; return c ? c.name : '미분류'; }
  function tabPosts() {
    if (ui.bulk) return bulkForm();
    var idx = data.posts.findIndex(function (p) { return p.id === ui.postId; });
    if (idx >= 0) return postForm(idx);
    var q = ui.postQuery.toLowerCase();
    var list = data.posts.map(function (p, i) { return { p: p, i: i }; }).filter(function (x) {
      var p = x.p;
      var catOk = ui.postCat === '*' || (p.category || '') === ui.postCat || (ui.postCat === '' && !data.categories.some(function (c) { return c.id === p.category; }));
      return catOk && (!q || (p.title + ' ' + p.content + ' ' + (p.tags || []).join(' ')).toLowerCase().indexOf(q) >= 0);
    }).sort(function (a, b) { return String(b.p.date || '').localeCompare(String(a.p.date || '')) || a.i - b.i; });
    return '<div class="list-tools"><button class="btn primary" id="addPost">+ 새 썰</button><button class="btn" id="openBulk">여러 개 한번에 추가</button></div>' +
      '<div class="list-tools"><input type="search" id="postQuery" placeholder="썰 찾기" value="' + esc(ui.postQuery) + '">' +
      '<select id="postCat">' + catOptions(true).map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === ui.postCat ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select></div>' +
      '<p class="hint" style="margin:0 0 8px">총 ' + data.posts.length + '편' + (list.length !== data.posts.length ? ' · ' + list.length + '편 표시 중' : '') + '</p>' +
      '<div class="items">' + (list.length ? list.map(function (x) {
        var p = x.p;
        return '<div class="item" data-edit-post="' + esc(p.id) + '"><div class="main-col"><div class="t">' + (p.pinned ? '★ ' : '') + esc(p.title || '(제목 없음)') + '</div>' +
          '<div class="s"><span class="badge">' + esc(catName(p.category)) + '</span>' + esc(p.date || '') + ' ' + esc((p.tags || []).map(function (t) { return '#' + t; }).join(' ')) + '</div></div>' +
          '<div class="acts"><button class="icon-btn" data-dup-post="' + esc(p.id) + '" title="복제">⧉</button><button class="icon-btn danger" data-del-post="' + esc(p.id) + '" title="삭제">✕</button></div></div>';
      }).join('') : '<div class="empty-note">' + (data.posts.length ? '조건에 맞는 썰이 없어요.' : '아직 썰이 없어요. "+ 새 썰"을 눌러 시작해 보세요!') + '</div>') + '</div>';
  }
  function postForm(i) {
    var p = 'posts.' + i, post = data.posts[i];
    return '<button class="back-link" id="postBack">← 썰 목록</button>' +
      text('제목', p + '.title') +
      '<div class="grid2">' + select('카테고리', p + '.category', catOptions(false)) + text('날짜', p + '.date', { type: 'date' }) + '</div>' +
      '<div class="field"><label>태그</label><input type="text" data-bind="' + p + '.tags" data-kind="tags" value="' + esc((post.tags || []).join(', ')) + '" placeholder="쉼표로 구분 (예: 달달, 현대AU, 단편)"></div>' +
      check('목록 맨 위에 고정', p + '.pinned') +
      area('요약 (선택)', p + '.summary', { hint: '카드에 보이는 미리보기 문구예요. 비워두면 본문 앞부분이 자동으로 보여요.', cls: '' }) +
      area('본문', p + '.content', { cls: 'tall' }) + cheat() +
      '<div class="row" style="margin-top:14px"><button class="btn" id="postBack2">목록으로</button><button class="btn danger" data-del-post="' + esc(post.id) + '">이 썰 삭제</button></div>';
  }
  function bulkForm() {
    return '<button class="back-link" id="bulkBack">← 썰 목록</button>' +
      '<div class="group"><h3>여러 개 한번에 추가</h3>' +
      '<p class="hint" style="margin:-4px 0 10px">썰과 썰 사이를 <b>===</b> 한 줄로 구분해 붙여넣으세요.<br>· 첫 줄은 제목이 돼요.<br>· 둘째 줄이 <b>#태그 #태그</b> 형식이면 태그로 들어가요.<br>· 둘째 줄이 <b>@2026-12-01</b> 형식이면 날짜로 들어가요. (태그 줄 다음에 써도 돼요)</p>' +
      '<div class="field"><label>카테고리</label><select id="bulkCat">' + catOptions(false).map(function (o) { return '<option value="' + esc(o[0]) + '">' + esc(o[1]) + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><textarea id="bulkText" class="tall" placeholder="첫 번째 썰 제목\n#태그1 #태그2\n@2026-12-01\n본문을 여기에...\n===\n두 번째 썰 제목\n본문..."></textarea></div>' +
      '<button class="btn primary block" id="bulkAdd">추가하기</button></div>';
  }

  /* ---------- 탭: 카테고리 ---------- */
  function tabCats() {
    var counts = {};
    data.posts.forEach(function (p) { counts[p.category || ''] = (counts[p.category || ''] || 0) + 1; });
    return '<div class="group"><h3>카테고리</h3>' +
      '<div class="list-tools"><input type="text" id="newCat" placeholder="새 카테고리 이름"><button class="btn primary" id="addCat">추가</button></div>' +
      '<div class="items">' + (data.categories.length ? data.categories.map(function (c, i) {
        return '<div class="item" style="cursor:default"><div class="main-col"><input type="text" data-bind="categories.' + i + '.name" value="' + esc(c.name) + '"></div>' +
          '<span class="badge">' + (counts[c.id] || 0) + '편</span><div class="acts">' +
          '<button class="icon-btn" data-cat-move="' + i + ':-1" title="위로">▲</button><button class="icon-btn" data-cat-move="' + i + ':1" title="아래로">▼</button>' +
          '<button class="icon-btn danger" data-cat-del="' + i + '" title="삭제">✕</button></div></div>';
      }).join('') : '<div class="empty-note">카테고리가 없어요.</div>') + '</div>' +
      '<p class="hint">카테고리를 지우면 그 안의 썰은 “미분류”가 돼요. 순서는 목록 페이지의 버튼 순서와 같아요.</p></div>';
  }

  /* ---------- 탭: 디자인 ---------- */
  function tabDesign() {
    var P = R.PRESETS;
    return '<div class="group"><h3>프리셋 <button class="btn small" id="resetTheme">기본값으로</button></h3><div class="presets">' +
      Object.keys(P).map(function (k) {
        var t = Object.assign({}, R.DEFAULT_THEME, P[k].theme);
        return '<button class="preset" data-preset="' + k + '"><i style="background:' + t.bg + ';--c:' + t.cardBg + ';--b:' + t.accent + '"></i>' + esc(P[k].label) + '</button>';
      }).join('') + '</div><p class="hint">프리셋은 색상·글꼴만 바꾸고 나머지 설정은 유지해요.</p></div>' +

      '<div class="group"><h3>글씨체</h3>' +
      fontF('본문 글씨체', 'theme.fontBody') + fontF('제목 글씨체', 'theme.fontHeading') + fontF('버튼 글씨체', 'theme.fontButton') +
      area('웹폰트 CSS 직접 넣기 (선택)', 'theme.customFontCss', { cls: 'code', ph: "@font-face {\n  font-family: 'KyoboHandwriting2019';\n  src: url('https://…/KyoboHandwriting2019.woff') format('woff');\n}", hint: '눈누(noonnu.cc) 등에서 복사한 @font-face 코드를 붙여넣고, 위에서 “직접 입력…”을 골라 같은 글꼴 이름을 적어주세요.' }) + '</div>' +

      '<div class="group"><h3>글씨 크기</h3>' +
      range('본문', 'theme.baseSize', 10, 22, 0.5, 'px') +
      range('섹션 제목', 'theme.headingSize', 10, 30, 0.5, 'px') +
      range('썰 상세 제목', 'theme.postTitleSize', 12, 36, 0.5, 'px') +
      range('버튼 글자', 'theme.buttonSize', 10, 24, 0.5, 'px') +
      range('줄 간격', 'theme.lineHeight', 1.2, 2.6, 0.05) +
      range('자간', 'theme.letterSpacing', -0.1, 0.2, 0.005, 'em') +
      select('본문 정렬', 'theme.contentAlign', [['left', '왼쪽'], ['center', '가운데'], ['justify', '양쪽']]) + '</div>' +

      '<div class="group"><h3>색상</h3><div class="grid2">' +
      colorF('배경', 'theme.bg') + colorF('카드 배경', 'theme.cardBg') +
      colorF('카드 테두리', 'theme.cardBorder') + colorF('글자', 'theme.text') +
      colorF('흐린 글자', 'theme.muted') + colorF('강조색', 'theme.accent') +
      colorF('구분선', 'theme.line') + colorF('썰 카드 배경', 'theme.itemBg') +
      colorF('썰 카드 테두리', 'theme.itemBorder') + '<span></span>' +
      colorF('버튼 배경', 'theme.btnBg') + colorF('버튼 글자', 'theme.btnText') +
      colorF('버튼 테두리', 'theme.btnBorder') + '</div>' +
      text('배경 이미지 주소 (선택)', 'theme.bgImage', { ph: 'https://…' }) + '</div>' +

      '<div class="group"><h3>카드 / 버튼 모양</h3>' +
      range('카드 너비', 'theme.cardWidth', 360, 1000, 2, 'px') +
      range('카드 안쪽 여백', 'theme.cardPadding', 16, 90, 1, 'px') +
      range('카드 모서리', 'theme.cardRadius', 0, 30, 1, 'px') +
      range('위쪽 여백 (독립 HTML)', 'theme.topMargin', 0, 240, 2, 'px') +
      check('카드 그림자', 'theme.cardShadow') +
      range('버튼 너비', 'theme.btnWidth', 50, 200, 1, 'px') +
      range('버튼 높이', 'theme.btnHeight', 24, 70, 1, 'px') +
      range('버튼 모서리', 'theme.btnRadius', 0, 40, 1, 'px') +
      select('선택된 버튼 모양', 'theme.btnActive', [['fade', '흐리게 (Carrd)'], ['fill', '색 채우기']]) + '</div>';
  }

  /* ---------- 탭: 내보내기 ---------- */
  function tabExport() {
    return '<div class="export-box"><h4>① 티스토리 본문용 코드</h4>' +
      '<p>티스토리 글 안에 그대로 넣을 수 있는 코드예요. 스타일과 기능이 모두 이 코드 안에 들어 있어요.</p>' +
      '<ol><li>티스토리 글쓰기 → 오른쪽 위 <b>기본모드</b> → <b>HTML</b> 선택</li><li>아래 코드를 전부 붙여넣고 발행</li><li>썰을 고친 다음엔 코드를 다시 복사해서 통째로 바꿔주세요.</li></ol>' +
      '<label class="check" style="margin-bottom:8px"><input type="checkbox" id="embedData"' + (ui.embed ? ' checked' : '') + '> 백업 데이터도 함께 넣기 <span class="hint">(나중에 이 코드로 다시 불러와 편집 가능)</span></label>' +
      '<textarea class="code" id="snippetOut" readonly></textarea>' +
      '<div class="row"><button class="btn primary" id="copySnippet">코드 복사</button><button class="btn" id="dlSnippet">.txt로 저장</button></div>' +
      '<p class="hint" style="margin-top:8px">스킨이나 에디터 설정 때문에 스크립트가 지워지면, 검색·카테고리 버튼 없이 모든 썰이 펼쳐보기 형태로 표시돼요. (내용은 그대로 보여요)</p></div>' +

      '<div class="export-box"><h4>② 독립 HTML 파일</h4><p>파일 하나로 된 완성 페이지예요. GitHub Pages, Neocities, 개인 서버 등에 올리거나 그냥 보관용으로 저장하세요. 주소 뒤에 <code>#list</code>, <code>#post-…</code>로 바로 이동할 수 있어요.</p>' +
      '<div class="row"><button class="btn primary" id="dlHtml">HTML 파일 다운로드</button><button class="btn" id="openHtml">새 탭에서 보기</button></div></div>' +

      '<div class="export-box"><h4>③ 데이터 백업</h4><p>모든 썰·설정을 JSON 파일로 저장해요. 작업 내용은 이 브라우저에만 저장되니까, 가끔 백업해 두세요! 위 ①·②로 내보낸 파일도 “불러오기”로 다시 열 수 있어요.</p>' +
      '<div class="row"><button class="btn" id="dlJson">JSON 백업 저장</button><label class="btn">불러오기<input type="file" class="fileImport2" accept=".json,.html,.htm,.txt" hidden></label></div>' +
      '<div class="row"><button class="btn danger" id="resetAll">전체 초기화 (예시로 되돌리기)</button><button class="btn danger" id="clearAll">빈 상태로 시작</button></div></div>';
  }

  /* ---------- 렌더 ---------- */
  var TABS = { cover: tabCover, menu: tabMenu, posts: tabPosts, cats: tabCats, design: tabDesign, export: tabExport };
  function renderPanel() {
    var panel = $('#panel'), st = panel.scrollTop;
    panel.innerHTML = TABS[ui.tab]();
    $$('#tabs button').forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-tab') === ui.tab); });
    if (ui.tab === 'export') fillExport();
    panel.scrollTop = st;
  }
  function fillExport() {
    var out = $('#snippetOut');
    if (out) out.value = R.renderSite(data, { mode: 'snippet', rid: data.site.rid, embedData: ui.embed });
  }
  function previewTabs() {
    var btns = [['', '표지']].concat(data.site.menu.filter(function (m) { return !m.hidden; }).map(function (m) { return [m.id, m.label || TYPE_NAME[m.type]]; }));
    if (ui.preview.indexOf('post:') === 0) btns.push([ui.preview, '이 썰']);
    $('#previewSection').innerHTML = btns.map(function (b) { return '<button data-pv="' + esc(b[0]) + '"' + (b[0] === ui.preview ? ' class="is-active"' : '') + '>' + esc(b[1]) + '</button>'; }).join('');
  }
  function schedulePreview() { clearTimeout(previewTimer); previewTimer = setTimeout(renderPreview, 250); }
  function renderPreview() {
    var f = $('#preview');
    var y = 0; try { y = f.contentWindow.scrollY; } catch (e) {}
    var listId = (data.site.menu.filter(function (m) { return m.type === 'list'; })[0] || {}).id || '';
    var start = ui.preview;
    if (start.indexOf('post:') === 0 && !data.posts.some(function (p) { return 'post:' + p.id === start; })) start = ui.preview = listId;
    if (start && start.indexOf('post:') !== 0 && !data.site.menu.some(function (m) { return m.id === start && !m.hidden; })) start = ui.preview = '';
    f.onload = function () { try { f.contentWindow.scrollTo(0, y); } catch (e) {} };
    f.srcdoc = R.renderSite(data, { mode: 'preview', rid: data.site.rid, start: start, from: listId, embedData: false });
    previewTabs();
  }
  function listMenuId() { return (data.site.menu.filter(function (m) { return m.type === 'list' && !m.hidden; })[0] || {}).id || ''; }

  function setTab(t) {
    ui.tab = t;
    if (t === 'posts') ui.preview = ui.postId ? 'post:' + ui.postId : listMenuId();
    if (t === 'cats') ui.preview = listMenuId();
    if (t === 'cover') ui.preview = '';
    renderPanel(); renderPreview();
  }

  /* ---------- 이벤트 ---------- */
  function onBind(e) {
    var el = e.target, path = el.getAttribute('data-bind');
    if (!path) return;
    var kind = el.getAttribute('data-kind'), v;
    if (kind === 'bool') v = el.checked;
    else if (kind === 'num' || el.type === 'number') { v = parseFloat(el.value); if (isNaN(v)) return; }
    else if (kind === 'tags') v = el.value.split(/[,，]/).map(function (s) { return s.trim().replace(/^#/, ''); }).filter(Boolean);
    else v = el.value;
    setPath(path, v);
    // 같은 값에 묶인 다른 입력(색상/범위) 동기화
    $$('[data-bind="' + path + '"]').forEach(function (o) {
      if (o === el) return;
      if (o.type === 'color') { if (/^#[0-9a-f]{6}$/i.test(v)) o.value = v; }
      else if (o.type !== 'checkbox') o.value = v;
    });
    if (el.hasAttribute('data-rerender')) renderPanel();
    save();
    if (/^posts\.\d+\.(title|pinned|date|category)$/.test(path) || /^site\.menu\.\d+\.(label|hidden)$/.test(path)) previewTabs();
  }
  document.addEventListener('input', function (e) { if ($('#panel').contains(e.target)) onBind(e); });
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t.matches('[data-font]')) {
      var path = t.getAttribute('data-font');
      setPath(path, t.value === '__custom' ? '' : t.value); save(); renderPanel();
    }
    if (t.id === 'postCat') { ui.postCat = t.value; renderPanel(); }
    if (t.id === 'embedData') { ui.embed = t.checked; fillExport(); }
    if (t.id === 'imgUpload' && t.files[0]) uploadImage(t.files[0]);
    if ((t.id === 'fileImport' || t.classList.contains('fileImport2')) && t.files[0]) { importFile(t.files[0]); t.value = ''; }
  });
  document.addEventListener('input', function (e) {
    if (e.target.id === 'postQuery') {
      ui.postQuery = e.target.value; var pos = e.target.selectionStart;
      renderPanel(); var q = $('#postQuery'); q.focus(); try { q.setSelectionRange(pos, pos); } catch (x) {}
    }
  });

  document.addEventListener('click', function (e) {
    var t = e.target, el;
    if ((el = t.closest('[data-tab]'))) { if (ui.tab === 'posts' && el.getAttribute('data-tab') === 'posts') { ui.postId = null; ui.bulk = false; } setTab(el.getAttribute('data-tab')); return; }
    if ((el = t.closest('[data-tab-jump]'))) { setTab(el.getAttribute('data-tab-jump')); return; }
    if ((el = t.closest('[data-pv]'))) { ui.preview = el.getAttribute('data-pv'); renderPreview(); return; }
    if ((el = t.closest('[data-device]'))) {
      ui.device = el.getAttribute('data-device');
      $$('#previewDevice button').forEach(function (b) { b.classList.toggle('is-active', b === el); });
      $('#frameWrap').classList.toggle('mobile', ui.device === 'mobile'); return;
    }
    if ((el = t.closest('[data-preset]'))) {
      var pr = R.PRESETS[el.getAttribute('data-preset')];
      var keep = { cardWidth: data.theme.cardWidth, cardPadding: data.theme.cardPadding, imageSize: data.theme.imageSize, imagePosition: data.theme.imagePosition, topMargin: data.theme.topMargin, customFontCss: data.theme.customFontCss, baseSize: data.theme.baseSize, headingSize: data.theme.headingSize, postTitleSize: data.theme.postTitleSize, buttonSize: data.theme.buttonSize, lineHeight: data.theme.lineHeight, contentAlign: data.theme.contentAlign };
      data.theme = Object.assign({}, R.DEFAULT_THEME, pr.theme, keep);
      save(); renderPanel(); toast(pr.label + ' 적용'); return;
    }
    if (t.id === 'resetTheme') { if (confirm('디자인 설정을 모두 기본값으로 되돌릴까요?')) { data.theme = Object.assign({}, R.DEFAULT_THEME); save(); renderPanel(); } return; }

    // 표지 이미지
    if (t.id === 'imgRemove') { data.site.image = ''; save(); renderPanel(); return; }

    // 메뉴
    if (t.id === 'addPage') { data.site.menu.push({ id: 'p' + R.uid(), type: 'page', label: 'PAGE', title: '새 페이지', content: '' }); save(); renderPanel(); return; }
    if ((el = t.closest('[data-menu-move]'))) { move(data.site.menu, el.getAttribute('data-menu-move')); save(); renderPanel(); return; }
    if ((el = t.closest('[data-menu-del]'))) { if (confirm('이 페이지를 삭제할까요?')) { data.site.menu.splice(+el.getAttribute('data-menu-del'), 1); save(); renderPanel(); } return; }

    // 썰
    if (t.id === 'addPost') {
      var np = { id: R.uid(), title: '', category: ui.postCat !== '*' ? ui.postCat : (data.categories[0] ? data.categories[0].id : ''), date: today(), tags: [], pinned: false, summary: '', content: '' };
      data.posts.unshift(np); ui.postId = np.id; ui.preview = 'post:' + np.id; save(); renderPanel(); renderPreview();
      var ti = $('[data-bind="posts.0.title"]'); if (ti) ti.focus(); return;
    }
    if ((el = t.closest('[data-del-post]'))) {
      e.stopPropagation();
      var id = el.getAttribute('data-del-post'), p = data.posts.filter(function (x) { return x.id === id; })[0];
      if (p && confirm('“' + (p.title || '제목 없음') + '” 썰을 삭제할까요?')) {
        data.posts = data.posts.filter(function (x) { return x.id !== id; });
        if (ui.postId === id) { ui.postId = null; ui.preview = listMenuId(); }
        save(); renderPanel(); renderPreview();
      }
      return;
    }
    if ((el = t.closest('[data-dup-post]'))) {
      e.stopPropagation();
      var src = data.posts.findIndex(function (x) { return x.id === el.getAttribute('data-dup-post'); });
      var cp = JSON.parse(JSON.stringify(data.posts[src])); cp.id = R.uid(); cp.title = (cp.title || '') + ' (복사본)';
      data.posts.splice(src + 1, 0, cp); save(); renderPanel(); toast('복제했어요'); return;
    }
    if ((el = t.closest('[data-edit-post]'))) { ui.postId = el.getAttribute('data-edit-post'); ui.preview = 'post:' + ui.postId; renderPanel(); $('#panel').scrollTop = 0; renderPreview(); return; }
    if (t.id === 'postBack' || t.id === 'postBack2') { ui.postId = null; ui.preview = listMenuId(); renderPanel(); renderPreview(); return; }
    if (t.id === 'openBulk') { ui.bulk = true; renderPanel(); return; }
    if (t.id === 'bulkBack') { ui.bulk = false; renderPanel(); return; }
    if (t.id === 'bulkAdd') { bulkAdd(); return; }

    // 카테고리
    if (t.id === 'addCat') {
      var name = $('#newCat').value.trim(); if (!name) { $('#newCat').focus(); return; }
      data.categories.push({ id: 'c' + R.uid(), name: name }); save(); renderPanel(); $('#newCat').focus(); return;
    }
    if ((el = t.closest('[data-cat-move]'))) { move(data.categories, el.getAttribute('data-cat-move')); save(); renderPanel(); return; }
    if ((el = t.closest('[data-cat-del]'))) {
      var ci = +el.getAttribute('data-cat-del'), c = data.categories[ci];
      if (confirm('“' + c.name + '” 카테고리를 삭제할까요? (썰은 미분류로 이동)')) {
        data.posts.forEach(function (p) { if (p.category === c.id) p.category = ''; });
        data.categories.splice(ci, 1); save(); renderPanel();
      }
      return;
    }

    // 내보내기
    if (t.id === 'copySnippet') { fillExport(); copy($('#snippetOut').value); return; }
    if (t.id === 'dlSnippet') { download(fileBase() + '-tistory.txt', R.renderSite(data, { mode: 'snippet', rid: data.site.rid, embedData: ui.embed })); return; }
    if (t.id === 'dlHtml') { download(fileBase() + '.html', R.renderSite(data, { mode: 'full', rid: data.site.rid }), 'text/html;charset=utf-8'); return; }
    if (t.id === 'openHtml') {
      var url = URL.createObjectURL(new Blob([R.renderSite(data, { mode: 'full', rid: data.site.rid })], { type: 'text/html;charset=utf-8' }));
      window.open(url, '_blank'); return;
    }
    if (t.id === 'dlJson' || t.id === 'btnBackup') { download(fileBase() + '-backup-' + today() + '.json', JSON.stringify(data, null, 2), 'application/json'); return; }
    if (t.id === 'resetAll') { if (confirm('지금까지 작업한 내용이 모두 사라지고 예시 데이터로 바뀌어요. 계속할까요?')) { data = sample(); afterReplace(); } return; }
    if (t.id === 'clearAll') {
      if (confirm('모든 썰과 카테고리를 지우고 빈 상태로 시작할까요? (디자인과 표지는 유지)')) { data.posts = []; data.categories = []; afterReplace(); }
      return;
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.target.id === 'newCat' && e.key === 'Enter') $('#addCat').click();
  });

  function move(arr, spec) {
    var s = spec.split(':'), i = +s[0], j = i + +s[1];
    if (j < 0 || j >= arr.length) return;
    var x = arr[i]; arr[i] = arr[j]; arr[j] = x;
  }
  function fileBase() { return (data.site.title || 'ssul-archive').replace(/[\\/:*?"<>|\s]+/g, '_').slice(0, 40) || 'ssul-archive'; }
  function afterReplace() { ui.postId = null; ui.bulk = false; ui.preview = ''; save(); renderPanel(); renderPreview(); }

  function bulkAdd() {
    var raw = $('#bulkText').value.replace(/\r\n?/g, '\n');
    var cat = $('#bulkCat').value;
    var chunks = raw.split(/^\s*={3,}\s*$/m).map(function (s) { return s.replace(/^\n+|\s+$/g, ''); }).filter(Boolean);
    if (!chunks.length) { toast('붙여넣은 내용이 없어요'); return; }
    var added = chunks.map(function (ch) {
      var lines = ch.split('\n'), title = lines.shift().trim(), tags = [], date = today();
      for (var k = 0; k < 2 && lines.length; k++) {
        var l = lines[0].trim();
        if (/^#\S/.test(l) && l.split(/\s+/).every(function (w) { return /^#\S+/.test(w); })) { tags = l.split(/\s+/).map(function (w) { return w.slice(1); }); lines.shift(); }
        else if (/^@\d{4}-\d{2}-\d{2}$/.test(l)) { date = l.slice(1); lines.shift(); }
      }
      return { id: R.uid(), title: title, category: cat, date: date, tags: tags, pinned: false, summary: '', content: lines.join('\n').replace(/^\n+/, '') };
    });
    data.posts = added.concat(data.posts);
    ui.bulk = false; save(); renderPanel(); toast(added.length + '편을 추가했어요');
  }

  function uploadImage(file) {
    var reader = new FileReader();
    reader.onload = function () {
      var img = new Image();
      img.onload = function () {
        var max = 360, w = img.width, h = img.height, s = Math.min(1, max / Math.max(w, h));
        var cv = document.createElement('canvas'); cv.width = Math.round(w * s); cv.height = Math.round(h * s);
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        var isPng = /png|gif|svg|webp/.test(file.type);
        data.site.image = cv.toDataURL(isPng ? 'image/png' : 'image/jpeg', 0.85);
        save(); renderPanel(); toast('이미지를 넣었어요');
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function importFile(file) {
    var reader = new FileReader();
    reader.onload = function () {
      var txt = String(reader.result), d = null;
      try { d = JSON.parse(txt); } catch (e) { d = R.extractData(txt); }
      if (!d || typeof d !== 'object' || !d.site) { alert('불러올 수 없는 파일이에요.\nJSON 백업 파일이나, “백업 데이터 포함”으로 내보낸 HTML/코드만 불러올 수 있어요.'); return; }
      if (!confirm('지금 작업 중인 내용을 불러온 파일로 바꿀까요?')) return;
      data = R.normalize(d); afterReplace(); toast('불러왔어요!');
    };
    reader.readAsText(file);
  }

  /* ---------- 시작 ---------- */
  if (!data.site.rid) data.site.rid = R.uid();
  renderPanel();
  renderPreview();
})();
