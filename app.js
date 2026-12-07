const express = require("express");
const mongoose = require("mongoose");
const client = require("prom-client");

const app = express();
const port = 3000;

/* ===========================
   MongoDB Connection
=========================== */
mongoose.connect(
  "mongodb://admin:password@mongodb:27017/admin",
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  }
).then(() => {
  console.log("Connected to MongoDB");
}).catch(err => {
  console.error("MongoDB connection error:", err);
});

/* ===========================
   Prometheus Metrics
=========================== */
const collectDefaultMetrics = client.collectDefaultMetrics;
collectDefaultMetrics();

const httpRequestCounter = new client.Counter({
  name: "http_requests_total",
  help: "Total number of HTTP requests",
});

app.get("/", (req, res) => {
  httpRequestCounter.inc();
  res.send("DevOps Kubernetes Production Stack Running 🚀");
});

app.get("/metrics", async (req, res) => {
  res.set("Content-Type", client.register.contentType);
  res.end(await client.register.metrics());
});

app.listen(port, () => {
  console.log(`App running on port ${port}`);
});