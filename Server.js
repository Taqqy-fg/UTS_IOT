const express = require("express");
const cors = require("cors");
const mqtt = require("mqtt");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.static(path.join(__dirname, "public")));

const broker = "mqtt://broker.hivemq.com";
const topicSensor = "uts/iot/sensor";
const topicPompa = "uts/iot/pompa";

let latestData = { suhu: 0, kelembapan: 0, ldr_raw: 0, ldr_persen: 0 };

const client = mqtt.connect(broker);

client.on("connect", () => { 
  console.log("✅ MQTT terhubung ke broker.hivemq.com");
  client.subscribe(topicSensor);
});

client.on("message", (topic, message) => {
  if (topic === topicSensor) {
    try {
      latestData = JSON.parse(message.toString());
      console.log("📥 Data diterima:", latestData);
    } catch (err) {
      console.error("⚠️ Gagal parse JSON:", err.message);
    }
  }
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// API buat dashboard 
app.get("/api/sensor", (req, res) => {
  res.json(latestData);
});

app.get("/api/pompa/:status", (req, res) => {
  const status = req.params.status.toUpperCase();
  if (status === "ON" || status === "OFF") {
    client.publish(topicPompa, status);
    console.log("📤 Pompa:", status);
    res.json({ status });
  } else {
    res.status(400).json({ error: "Gunakan ON atau OFF" });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🌐 Server jalan di http://localhost:${PORT}`);
});
