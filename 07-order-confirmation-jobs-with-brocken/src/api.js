import express from "express";
import { emailQueue } from "./queue.js";


const app = express();
app.use(express.json());

app.post("/send-email", async (req, res) => {
    const job = await emailQueue.add(
        "send-welcome-email", //first argument job
        { // second argument data
            to: req.body.to,
            subject: req.body.subject || "Welcome to our service",
            body: req.body.body || "Thank you for emailing us!",
        },
        { // third argument attempts
            attempts: 3,
            backoff: {
                type: "exponential",
                delay: 1000, // 1 seconds
            },
        }
    );
    res.json({ message: "Email job added to the queue", job });
});

app.listen(3000, () => {
    console.log("API server listening on port http://localhost:3000");
})