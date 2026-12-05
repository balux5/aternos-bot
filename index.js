const http = require('http');
const mineflayer = require('mineflayer');

http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Bot is alive');
}).listen(process.env.PORT || 8080, '0.0.0.0', () => {
  console.log('HTTP server listening on 0.0.0.0:8080');
});

let isConnecting = false;

function startBot() {
  if (isConnecting) return;
  isConnecting = true;

  try {
    const bot = mineflayer.createBot({
      host: 'balux1818-ru.aternos.me',
      username: 'AFK_Bot_247',
      version: '1.21.4' // Aternos Java serverinin dəqiq versiyasını yaz
    });

    bot.on('login', () => {
      isConnecting = false;
      console.log('Bot servere ugurla daxil oldu!');
    });

    bot.on('spawn', () => {
      setInterval(() => {
        bot.setControlState('jump', true);
        setTimeout(() => bot.setControlState('jump', false), 400);
      }, 25000);
    });

    bot.on('end', () => {
      isConnecting = false;
      console.log('Baglanti kesildi, 15 saniyeye yeniden qosulur...');
      setTimeout(startBot, 15000);
    });

    bot.on('error', (err) => {
      isConnecting = false;
      console.log('Xeta:', err.message);
    });
  } catch (err) {
    isConnecting = false;
    console.log('Bot yaradilarken xeta:', err.message);
    setTimeout(startBot, 15000);
  }
}

startBot();
