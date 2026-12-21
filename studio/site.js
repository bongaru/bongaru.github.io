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

  function schedule() {
    clearTimeout(timer);
    const focused = section.querySelector('.preview:focus-visible, .scene:focus-visible');
    const running = playing && visible && !hovering && !focused && !document.hidden && !dialog.open;
    toggle.textContent = playing ? '일시정지' : '자동 재생';
    caption.setAttribute('aria-live', running ? 'off' : 'polite');
    if (!running) return;
    next.src = options[(current + 1) % options.length].href;
    timer = setTimeout(() => show(current + 1), 5000);
  }
  let current = 0;
  function show(index) {
    current = (index + options.length) % options.length;
    const item = options[current];
    options.forEach(link => link.setAttribute('aria-current', String(link === item)));
    caption.textContent = item.dataset.text;
    section.querySelector('figcaption span').textContent = item.textContent;
    section.querySelector('.progress').textContent =
      String(current + 1).padStart(2, '0') + ' / ' + String(options.length).padStart(2, '0');
    preview.href = item.href;
    image.src = item.href;
    if (!reduced.matches) {
      image.animate([{opacity: .55}, {opacity: 1}], {duration: 400, easing: 'ease-out'});
    }
    schedule();
    image.alt = section.querySelector('.product-title').textContent + ' · ' + item.textContent;
  }
  options.forEach((link, i) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    show(i);
  }));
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
