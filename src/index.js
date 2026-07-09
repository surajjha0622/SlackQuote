require("dotenv").config();

const { App } = require("@slack/bolt");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true,
});

// HELP
app.command("/ghost-help", async ({ command, ack, respond }) => {
  await ack();

  await respond(`
👻 *GhOsT Commands*

🎨 /ghost-quote <text>
🤖 /ghost-ai <question>

🎲 /ghost-roll [max]
🪙 /ghost-coinflip
🎯 /ghost-pick option1, option2, option3
🎱 /ghost-8ball <question>

😂 /ghost-roast
🔮 /ghost-fortune

🎨 /ghost-color
🔑 /ghost-password [length]
`);
});

// COIN FLIP
app.command("/ghost-coinflip", async ({ ack, respond }) => {
  await ack();

  const result = Math.random() < 0.5 ? "🪙 Heads" : "🪙 Tails";

  await respond(result);
});

// ROLL
app.command("/ghost-roll", async ({ command, ack, respond }) => {
  await ack();

  const max = parseInt(command.text) || 6;

  const roll = Math.floor(Math.random() * max) + 1;

  await respond(`🎲 You rolled *${roll}* (1-${max})`);
});

// PICK
app.command("/ghost-pick", async ({ command, ack, respond }) => {
  await ack();

  const choices = command.text
    .split(",")
    .map((c) => c.trim())
    .filter(Boolean);

  if (choices.length < 2) {
    return respond("❌ Enter at least 2 comma-separated options.");
  }

  const choice = choices[Math.floor(Math.random() * choices.length)];

  await respond(`🎯 I choose: *${choice}*`);
});

// MAGIC 8 BALL
app.command("/ghost-8ball", async ({ ack, respond }) => {
  await ack();

  const answers = [
    "🎱 Yes.",
    "🎱 No.",
    "🎱 Definitely.",
    "🎱 Ask again later.",
    "🎱 Very likely.",
    "🎱 Unlikely.",
    "🎱 Absolutely!",
    "🎱 I don't think so.",
    "🎱 Without a doubt.",
    "🎱 Maybe."
  ];

  const answer = answers[Math.floor(Math.random() * answers.length)];

  await respond(answer);
});

// ROAST
app.command("/ghost-roast", async ({ ack, respond }) => {
  await ack();

  const roasts = [
    "🔥 Your code has more bugs than features.",
    "🔥 You debug by adding more console.log().",
    "🔥 Your keyboard deserves a vacation.",
    "🔥 Stack Overflow knows you personally.",
    "🔥 Your commits are basically mystery novels.",
    "🔥 Your TODO list has TODOs."
  ];

  const roast = roasts[Math.floor(Math.random() * roasts.length)];

  await respond(roast);
});

// FORTUNE
app.command("/ghost-fortune", async ({ ack, respond }) => {
  await ack();

  const fortunes = [
    "🔮 Today is your lucky day.",
    "🔮 A surprise awaits you.",
    "🔮 Someone owes you coffee.",
    "🔮 You'll fix a bug by accident.",
    "🔮 Big ideas are coming.",
    "🔮 Push that project today."
  ];

  const fortune = fortunes[Math.floor(Math.random() * fortunes.length)];

  await respond(fortune);
});

// RANDOM COLOR
app.command("/ghost-color", async ({ ack, respond }) => {
  await ack();

  const color =
    "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");

  await respond(`🎨 Random Color: *${color}*`);
});

// PASSWORD
app.command("/ghost-password", async ({ command, ack, respond }) => {
  await ack();

  const length = parseInt(command.text) || 16;

  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";

  let password = "";

  for (let i = 0; i < length; i++) {
    password += chars[Math.floor(Math.random() * chars.length)];
  }

  await respond(`🔑 \`${password}\``);
});

// AI (Placeholder)
app.command("/ghost-ai", async ({ ack, respond }) => {
  await ack();

  await respond("🤖 AI integration coming soon...");
});

// QUOTE (Placeholder)
app.command("/ghost-quote", async ({ command, ack, respond }) => {
  await ack();

  await respond(`📸 Quote generation coming soon...\n\n"${command.text}"`);
});

// START
(async () => {
  await app.start();

  console.log("👻 GhOsT Bot is running!");
})();