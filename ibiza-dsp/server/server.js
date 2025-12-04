require("dotenv").config();
const express = require("express");
const nodemailer = require("nodemailer");

const app = express();
const PORT = process.env.PORT || 5000;

// чтобы парсить JSON из fetch
app.use(express.json());

// ===== SMTP-транспорт под Яндекс =====
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,          
  port: Number(process.env.SMTP_PORT),  
  secure: true,                         
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// проверим соединение при старте
transporter.verify((err, success) => {
  if (err) {
    console.error("SMTP verify error:", err);
  } else {
    console.log("SMTP server is ready");
  }
});

// ===== API для формы: /api/start-campaign =====
app.post("/api/start-campaign", async (req, res) => {
  try {
    const { name, phone, company } = req.body || {};

    if (!name || !phone) {
      return res.status(400).json({ message: "Name and phone are required" });
    }

    const text = `
Новая заявка с сайта:

Имя: ${name}
Телефон: ${phone}
Компания: ${company || "-"}
    `.trim();

    const html = `
      <h2>Новая заявка с сайта Ibiza DSP</h2>
      <p><strong>Имя:</strong> ${name}</p>
      <p><strong>Телефон:</strong> ${phone}</p>
      <p><strong>Компания:</strong> ${company || "-"}</p>
    `;

    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: process.env.TARGET_EMAIL,
      subject: "Новая заявка на запуск кампании",
      text,
      html,
    });

    return res.status(200).json({ message: "OK" });
  } catch (e) {
    console.error("start-campaign error:", e);
    return res.status(500).json({ message: "Internal server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
