const express = require("express");
const axios = require("axios");
const app = express();

app.use(express.json());

app.post("/webhook", async (req, res) => {
  const message = req.body.message || "No message received";

  try {
    await axios.post(`https://api.telegram.org/botYOUR_BOT_TOKEN/sendMessage`, {
      chat_id: "YOUR_CHAT_ID",
      text: message
    });

    res.status(200).send("Message sent to Telegram");
  } catch (error) {
    res.status(500).send("Error sending message");
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));
