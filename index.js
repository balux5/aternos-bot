const http = require('http');
const mineflayer = require('mineflayer');

http.createServer((req, res) => {
  res.write("Bot is running");
  res.end();
}).listen(process.env.PORT || 3000);

let isConnecting = false;

function startBot() {
  if (isConnecting) return;
  isConnecting = true;

  const bot = mineflayer.createBot({
    host: 'balux1818.aternos.me:53817',
    username: 'player4561',
    version: '26.2.0.95' // Öz serverinin dəqiq versiyasını yaz
  });

  bot.on('login', () => {
    isConnecting = false;
    console.log('Servere daxil oldu!');
  });

  bot.on('spawn', () => {
    setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 400);
    }, 25000);
  });

  bot.on('end', () => {
    isConnecting = false;
    console.log('Baglanti kesildi, 15 saniyeye yeniden yoxlanilir...');
    setTimeout(startBot, 15000);
  });

  bot.on('error', (err) => {
    isConnecting = false;
    console.log('Qoşulma xətası:', err.message);
  });
}

startBot();
