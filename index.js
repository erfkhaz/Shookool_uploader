const TelegramBot = require("node-telegram-bot-api");
const express = require("express");

const app = express();

// توکن ربات از متغیر محیطی
const token = process.env.BOT_TOKEN;

const bot = new TelegramBot(token, { polling: true });

// وقتی کاربر هر پیامی می‌فرسته
bot.on("message", async (msg) => {
  const chatId = msg.chat.id;

  // اگه فایل فرستاد
  if (msg.document) {
    const fileId = msg.document.file_id;

    // گرفتن لینک فایل از تلگرام
    const file = await bot.getFileLink(fileId);

    bot.sendMessage(chatId, `📂 لینک فایل شما:\n${file}`);
  } else {
    // پیام پیشفرض
    bot.sendMessage(chatId, "سلام! یه فایل بفرست تا برات لینک بسازم 😍");
  }
});

// پورت برای Cyclic
app.listen(3000, () => {
  console.log("Bot is running...");
});
