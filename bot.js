
const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: process.env.MC_HOST,
  port: Number(process.env.MC_PORT || 25565),
  username: process.env.BOT_USERNAME,
  version: '1.21.11'
});

bot.on('login', () => {
  console.log('AFK Bot connected!');
});

bot.on('end', () => {
  console.log('Bot disconnected');
});

bot.on('error', err => {
  console.log(err.message);
});
