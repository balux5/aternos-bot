const http = require('http');
const mineflayer = require('mineflayer');

http.createServer((req, res) => {
  res.write("Bot is running");
  res.end();
}).listen(process.env.PORT || 3000);

function startBot() {
  const bot = mineflayer.createBot({
    host: 'serverin_adi.aternos.me',
    username: 'AFK_Bot_247',
    version: false
  });

  bot.on('spawn', () => {
    setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 400);
    }, 25000);
  });

  bot.on('end', () => {
    setTimeout(startBot, 5000);
  });

  bot.on('error', (err) => {
    console.log('Xeta:', err.message);
  });
}

startBot();