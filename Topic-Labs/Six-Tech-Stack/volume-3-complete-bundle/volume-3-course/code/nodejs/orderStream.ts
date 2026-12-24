import express from "express";

const app = express();
app.get("/api/orders/:id/events", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  const states = ["RESERVED", "PACKED", "DISPATCHED"];
  states.forEach((status, i) => {
    setTimeout(() => {
      res.write(`data: ${JSON.stringify({ orderId: Number(req.params.id), status })}\n\n`);
      if (i === states.length - 1) res.end();
    }, i * 500);
  });
});
app.listen(3001);
