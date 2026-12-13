const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const mineflayer = require('mineflayer');
const config = require('./config.json');
const { randomNick } = require('./src/nick');
const setupAuth = require('./src/auth');
const setupMovement = require('./src/movement');

const DATA_DIR = path.join(__dirname, 'data');

// Пароль генерируется один раз и сохраняется на диск,
// чтобы после рестарта бот мог залогиниться тем же паролем.
// Если задана переменная окружения BOT_PASSWORD — используется она
// (нужно для облачных платформ, где диск не сохраняется).
function loadOrCreatePassword() {
  if (process.env.BOT_PASSWORD) {
    return process.env.BOT_PASSWORD.trim();
  }
  const file = path.join(DATA_DIR, 'password.txt');
  if (fs.existsSync(file)) {
    return fs.readFileSync(file, 'utf8').trim();
  }
  const password = 'MC' + crypto.randomBytes(9).toString('hex');
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(file, password, 'utf8');
  return password;
}

function createBot() {
  const nickname = config.nickname === 'auto' ? randomNick() : config.nickname;
  const options = {
    host: config.host,
    port: config.port || 25565,
    version: config.version || false,
    auth: config.auth || 'offline',
    username: nickname,
    viewDistance: config.viewDistance || 'tiny',
  };

  if (config.auth === 'microsoft' && config.microsoftAccount) {
    options.username = config.microsoftAccount.email;
  }

  const bot = mineflayer.createBot(options);

  console.log(
    `[+] Connecting as "${nickname}" to ${options.host}:${options.port} (auth: ${options.auth})`
  );

  setupAuth(bot, password);
  setupMovement(bot, config);

  bot.on('kicked', (reason) => {
    console.log('[!] Kicked:', reason);
  });

  bot.on('end', (reason) => {
    const delay = (config.reconnectDelay || 5) * 1000;
    console.log(`[!] Disconnected (${reason}). Reconnecting in ${delay / 1000}s...`);
    setTimeout(createBot, delay);
  });

  bot.on('error', (err) => {
    console.error('[x] Error:', err.message);
  });
}

const password = loadOrCreatePassword();
createBot();
