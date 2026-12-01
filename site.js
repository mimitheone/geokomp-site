const panel = document.querySelector('.panel');
if (panel) {
  const parts = [
    ['chip', 'Процесор', 'Процесорът обработва задачите. Изборът му започва с приложенията, които използвате.'],
    ['ram', 'Памет', 'Паметта побира отворените програми и данните им. Проверете както капацитета, така и свободните слотове за бъдещо надграждане.'],
    ['gpu', 'Видеокарта', 'Видеокартата влиза в дългия PCIe слот. При избор проверяваме и дали кутията има място за дължината и дебелината ѝ.'],
    ['ssd', 'SSD', 'Тук е показан M.2 слот за вътрешен SSD. Преди покупка проверете поддържания интерфейс и дължината на диска.']
  ];
  const controls = panel.querySelector('.switch');
  const info = panel.querySelector('#partinfo');
  info.setAttribute('aria-live', 'polite');
  function select(index) {
    parts.forEach(([part], i) => {
      controls.children[i].setAttribute('aria-pressed', String(index === i));
      panel.querySelector('.' + part).classList.toggle('active', index === i);
    });
    info.textContent = parts[index][2];
  }
  parts.forEach(([, name], i) => {
    const button = document.createElement('button');
    button.textContent = name;
    button.addEventListener('click', () => select(i));
    controls.append(button);
  });
  select(0);
}
const form = document.querySelector('#brief');
if (form) {
  const topic = form.querySelector('#topic');
  const requested = new URLSearchParams(location.search).get('topic');
  if (Array.from(topic.options).some(option => option.value === requested)) topic.value = requested;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const details = form.querySelector('#details');
    if (!details.value.trim()) {
      details.focus();
      form.querySelector('#status').textContent = 'Добавете описание.';
      return;
    }
    const lines = ['Запитване към Геокомп', topic.selectedOptions[0].textContent, details.value.trim()];
    const budget = form.querySelector('#budget').value.trim();
    if (budget) lines.push('Бюджет: ' + budget);
    const url = URL.createObjectURL(new Blob(['\uFEFF', lines.join('\n')], {type:'text/plain;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'geokomp-zapitvane.txt';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    form.querySelector('#status').textContent = 'Файлът е подготвен за споделяне.';
  });
}
