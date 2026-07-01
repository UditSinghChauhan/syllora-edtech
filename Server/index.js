const express = require("express");
const app = express();

const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const mongoSanitize = require("express-mongo-sanitize");

const userRoutes = require("./routes/User");
const profileRoutes = require("./routes/Profile");
const paymentRoutes = require("./routes/Payments");
const courseRoutes = require("./routes/Course");
const contactUsRoute = require("./routes/Contact");
const database = require("./config/database");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const { cloudinaryConnect } = require("./config/cloudinary");
const fileUpload = require("express-fileupload");
const dotenv = require("dotenv");

dotenv.config();

const PORT = process.env.PORT || 4000;

database.connect();
cloudinaryConnect();

// Security headers
app.use(helmet());

app.use(express.json({ limit: "10mb" }));
// Sanitize user data to prevent NoSQL injection attacks
app.use(mongoSanitize());
app.use(cookieParser());
app.use(
	cors({
		origin: process.env.FRONTEND_URL || "http://localhost:3000",
		credentials: true,
	})
);
app.use(
	fileUpload({
		useTempFiles: true,
		tempFileDir: "/tmp",
		limits: { fileSize: 50 * 1024 * 1024 },
	})
);

// Rate limiting for auth routes (100 requests per 15 minutes)
const authLimiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	max: 100,
	standardHeaders: true,
	legacyHeaders: false,
	message: { success: false, message: "Too many requests, please try again later." },
});

app.use("/api/v1/auth", authLimiter, userRoutes);
app.use("/api/v1/profile", profileRoutes);
app.use("/api/v1/course", courseRoutes);
app.use("/api/v1/payment", paymentRoutes);
app.use("/api/v1/reach", contactUsRoute);

app.get("/", (req, res) => {
	return res.json({
		success: true,
		message: "Syllora API is running.",
	});
});

app.listen(PORT, () => {
	console.log(`Server running on port ${PORT}`);
});
