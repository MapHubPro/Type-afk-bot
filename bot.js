const mineflayer = require('mineflayer');

function startBot() {
  const bot = mineflayer.createBot({
    host: 'EpicGamerSMP.aternos.me',
    port: 25565,
    username: 'AternosAFKBot',
    version: '1.21.1',
    auth: 'offline'
  });

  bot.on('spawn', () => {
    console.log('Bot successfully joined!');
    setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 500);
    }, 30000);
  });

  bot.on('end', () => {
    console.log('Disconnected. Retrying in 15s...');
    setTimeout(startBot, 15000);
  });

  bot.on('error', err => console.log('Error:', err.message));
}

startBot();
