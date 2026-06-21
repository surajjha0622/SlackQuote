require("dotenv").config();

console.log("TOKEN: ", process.env.SLACK_BOT_TOKEN ? "Found" : "MISSING");
console.log("SECRET: ", process.env.SLACK_SIGNING_SECRET ? "Found" : "MISSING");


const { App } = require("@slack/bolt");
console.log("Starting Slack Bot..."); 

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
});

app.event("app_mention", async ({ event, say }) => {
    await say("Creating your quote...");
});

(async () => {
  await app.start(3000);
  console.log("Slack Bot is running on port 3000");
})();