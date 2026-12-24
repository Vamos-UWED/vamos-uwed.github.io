/* Тёмный режим браузера Samsung сам перекрашивает сайты, и узнать об этом со стороны сайта нельзя. Поэтому один раз показываем подсказку. */
if (/SamsungBrowser/.test(navigator.userAgent) && !matchMedia('(prefers-color-scheme: dark)').matches && !localStorage.getItem('vamos-dark')) {
  const d = document.createElement('section'), url = location.host + location.pathname; d.id = 'dark'; d.setAttribute('aria-label', 'Цвета выглядят странно?');
  d.innerHTML = `<b>Цвета выглядят странно?</b><span>Тёмный режим браузера Samsung перекрашивает сайт. В Chrome цвета будут правильные.</span><div><a href="intent://${url}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent('https://' + url)};end">Открыть в Chrome</a><button>Всё нормально</button></div>`;
  document.body.append(d); const bye = () => { localStorage.setItem('vamos-dark', '1'); d.remove(); }; d.querySelector('button').onclick = bye; d.querySelector('a').addEventListener('click', () => setTimeout(bye, 300));
}
