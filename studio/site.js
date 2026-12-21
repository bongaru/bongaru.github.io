const dialog = document.querySelector('dialog');
dialog.addEventListener('click', event => {
  if (event.target !== dialog.querySelector('img')) dialog.close();
});

for (const section of document.querySelectorAll('.product')) {
  const options = [...section.querySelectorAll('.scene')];
  const preview = section.querySelector('.preview');
  const image = preview.querySelector('img');
  const steps = section.querySelectorAll('[data-dir]');
  let current = 0;
  function show(index) {
    current = (index + options.length) % options.length;
    const item = options[current];
    options.forEach(link => link.setAttribute('aria-current', String(link === item)));
    section.querySelector('.caption').textContent = item.dataset.text;
    section.querySelector('figcaption span').textContent = item.textContent;
    section.querySelector('.progress').textContent =
      String(current + 1).padStart(2, '0') + ' / ' + String(options.length).padStart(2, '0');
    preview.href = item.href;
    image.src = item.href;
    image.alt = section.querySelector('.product-title').textContent + ' · ' + item.textContent;
  }
  options.forEach((link, i) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    show(i);
  }));
  steps.forEach(button => button.addEventListener('click', () => show(current + Number(button.dataset.dir))));
  options[0].setAttribute('aria-current', 'true');
  preview.addEventListener('click', event => {
    if (!dialog.showModal || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    const large = dialog.querySelector('img');
    large.src = image.src;
    large.alt = image.alt;
    dialog.showModal();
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
