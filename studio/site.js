const dialog = document.querySelector('dialog');
dialog.addEventListener('click', event => {
  if (event.target !== dialog.querySelector('img')) dialog.close();
});

for (const section of document.querySelectorAll('.product')) {
  const options = [...section.querySelectorAll('.scene')];
  const preview = section.querySelector('.preview');
  const image = preview.querySelector('img');
  const toggle = section.querySelector('.roll');
  const caption = section.querySelector('.caption');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !reduced.matches;
  let visible = false;
  let hovering = false;
  let timer;
  const next = new Image();
  let current = 0;
  let requested = 0;
  let revision = 0;
  let outgoing;

  function schedule() {
    clearTimeout(timer);
    const focused = section.querySelector('.slide-frame :focus-visible, .scene:focus-visible');
    const running = playing && visible && !hovering && !focused && !document.hidden && !dialog.open;
    toggle.textContent = playing ? '일시정지' : '자동 재생';
    caption.setAttribute('aria-live', running ? 'off' : 'polite');
    if (!running) return;
    next.src = options[(current + 1) % options.length].href;
    timer = setTimeout(() => show(current + 1, true), 3000);
  }

  async function show(index, automatic = false) {
    clearTimeout(timer);
    const ticket = ++revision;
    requested = (index + options.length) % options.length;
    if (requested === current) return schedule();

    // Decode before switching so the previous screen stays visible on slow connections.
    const item = options[requested];
    const incoming = new Image();
    incoming.src = item.href;
    try {
      await incoming.decode();
    } catch {
      if (ticket === revision) {
        requested = current;
        schedule();
      }
      return;
    }
    if (ticket !== revision) return;
    if (automatic && (dialog.open || !playing || hovering || !visible || document.hidden)) {
      requested = current;
      return schedule();
    }
    current = requested;
    outgoing?.remove();
    if (!reduced.matches && image.complete && image.naturalWidth) {
      const layer = image.cloneNode();
      layer.alt = '';
      layer.className = 'outgoing';
      layer.loading = 'eager';
      preview.append(layer);
      outgoing = layer;
      const fade = layer.animate([{opacity:1}, {opacity:0}], {
        duration: automatic ? 500 : 240, easing:'ease-in-out', fill:'forwards'
      });
      fade.onfinish = () => layer.remove();
    }
    options.forEach(link => link.setAttribute('aria-current', String(link === item)));
    caption.textContent = item.dataset.text;
    section.querySelector('figcaption span').textContent = item.textContent;
    section.querySelector('.progress').textContent =
      String(current + 1).padStart(2, '0') + ' / ' + String(options.length).padStart(2, '0');
    preview.href = item.href;
    image.src = item.href;
    schedule();
    image.alt = section.querySelector('.product-title').textContent + ' · ' + item.textContent;
  }
  options.forEach((link, i) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    show(i);
  }));
  for (const [step, label] of [[-1, '이전 화면'], [1, '다음 화면']]) {
    const arrow = document.createElement('button');
    arrow.type = 'button';
    arrow.className = step < 0 ? 'chevron prev' : 'chevron next';
    arrow.setAttribute('aria-label', label);
    arrow.addEventListener('click', () => show(requested + step));
    preview.parentElement.append(arrow);
  }
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    playing = !playing;
    schedule();
  });
  reduced.addEventListener('change', () => {
    playing = !reduced.matches;
    schedule();
  });
  const gallery = section.querySelector('figure');
  gallery.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') { hovering = true; schedule(); }
  });
  gallery.addEventListener('pointerleave', () => { hovering = false; schedule(); });
  section.addEventListener('focusin', schedule);
  section.addEventListener('focusout', () => queueMicrotask(schedule));
  document.addEventListener('visibilitychange', schedule);
  dialog.addEventListener('close', schedule);
  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .25;
    schedule();
  }, {threshold: .25}).observe(gallery);
  schedule();
  options[0].setAttribute('aria-current', 'true');
  preview.addEventListener('click', event => {
    if (!dialog.showModal || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    const large = dialog.querySelector('img');
    large.src = image.src;
    large.alt = image.alt;
    dialog.showModal();
    schedule();
  });
}

const examples = ['오후 3시에 기획 회의가 있습니다.', '주문한 상품이 도착했습니다.', '내일 회의 장소는 2층입니다.', '오늘 점심은 12시입니다.'];
let sampleIndex = 0;
function testRule() {
  const text = examples[sampleIndex++ % examples.length];
  const result = document.createElement('strong');
  result.textContent = text.includes('회의') ? '키워드 일치 → Slack 전달 대상' : '키워드 없음 → 전달하지 않음';
  document.querySelector('#logs').replaceChildren(text, result);
}
testRule();
document.querySelector('#relay-test').addEventListener('click', testRule);
