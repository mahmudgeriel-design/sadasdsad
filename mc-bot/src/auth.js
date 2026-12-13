// Авторизация: автоматически логинится / регистрируется на сервере.
// Пароль передаётся из index.js (сохраняется в data/password.txt).
module.exports = function setupAuth(bot, password) {
  let authed = false;

  function tryLogin() {
    if (!authed) bot.chat(`/login ${password}`);
  }

  function tryRegister() {
    if (!authed) bot.chat(`/register ${password} ${password}`);
  }

  // После спавна пробуем сначала залогиниться, потом зарегистрироваться.
  bot.on('spawn', () => {
    setTimeout(tryLogin, 3000);
    setTimeout(tryRegister, 6000);
  });

  // Реагируем на сообщения сервера (англ. и рус.).
  bot.on('message', (jsonMsg) => {
    const msg = jsonMsg.toString().toLowerCase();
    if (
      msg.includes('register') ||
      msg.includes('зарегистрируйся') ||
      msg.includes('зарегистрируйтесь')
    ) {
      tryRegister();
      authed = true;
    } else if (
      msg.includes('login') ||
      msg.includes('войди') ||
      msg.includes('войдите') ||
      msg.includes('logged in')
    ) {
      tryLogin();
      authed = true;
    }
  });
};
