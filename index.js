const express = require("express");
const axios = require("axios");
const app = express();

app.use(express.json());

const BOT_TOKEN = "8538184667:AAGGzmXMA8XHm5Kr5swlfEXWQ-l4rZirxAE";
const CHAT_ID = "6923763736";

app.post("/webhook", async (req, res) => {
  const message = req.body.message || JSON.stringify(req.body);

  try {
    await axios.post(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      chat_id: CHAT_ID,
      text: message
    });

    res.status(200).send("Message sent to Telegram");
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).send("Error sending message");
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));
