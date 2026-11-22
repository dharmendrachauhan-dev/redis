import express from "express";
import Redis from "ioredis";

const app = express();
const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

app.use(express.json());

function otpKey(phone) { // reliability of this function is important, because if the key is not unique, then the OTP will be overwritten and the user will not be able to login
  return `otp:${phone}`;
}

app.post("/otp", async (req, res) => {
    const { phone } = req.body;
    const otp = Math.floor(100000 + Math.random() * 900000).toString(); // generate a random 6 digit number

    await redis.set(otpKey(phone), otp, "EX", 60); // set the OTP in Redis with a TTL of 30 seconds
    res.json({ success: true, otp }); // in a real application, you would send the OTP via SMS or email instead of returning it in the response 
});

app.post("/otp/verify", async (req, res) => {
    const { phone, otp } = req.body;
    const savedOtp = await redis.get(otpKey(phone));

    if (!savedOtp) {
        return res.status(400).json({ success: false, message: "OTP expired or not found" });
    }

    if (savedOtp !== otp) {
        return res.status(400).json({ success: false, message: "Invalid OTP" });
    }

    await redis.del(otpKey(phone)); // remove the OTP from Redis after successful verification
    res.json({ success: true, message: "OTP verified successfully" });
    
});


app.get("/otp/:phone/ttl", async (req, res) => {
    const ttl = await redis.ttl(otpKey(req.params.phone));
    res.json({ ttl });
});


app.listen(3002, () => {
    console.log(`Server running on http://localhost:3002`);
});