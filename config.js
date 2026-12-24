// Настройки сайта. Пока адрес пустой, сайт работает без входа, а прогресс хранится в браузере.
// Оба значения есть в Supabase: Project Settings → API Keys и Data API. Publishable key можно показывать всем, secret key сюда НЕ вставляй.
window.VAMOS = {
  supabaseUrl: '',   // https://xxxx.supabase.co
  supabaseKey: '',   // sb_publishable_...
  google: true,      // кнопка «Войти через Google»
  apple: false,      // включи, когда настроишь Apple (нужен платный аккаунт разработчика)
  email: false       // вход по ссылке из письма (нужен свой почтовый сервер в Supabase)
};
