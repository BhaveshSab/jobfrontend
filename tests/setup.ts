import { vi } from "vitest";

process.env.DATABASE_URL = "";
vi.stubEnv("NODE_ENV", "test");
process.env.ALLOW_MOCK_PAYMENTS = "true";
process.env.APP_BASE_URL = "http://localhost:3000";
process.env.IP_HASH_SALT = "test-rate-limit-salt";
process.env.RESEND_API_KEY = "";
process.env.AWS_REGION = "";
process.env.AWS_ACCESS_KEY_ID = "";
process.env.AWS_SECRET_ACCESS_KEY = "";
process.env.RAZORPAY_KEY_ID = "";
process.env.RAZORPAY_KEY_SECRET = "";
process.env.RAZORPAY_WEBHOOK_SECRET = "";
process.env.ADMIN_PASSWORD_HASH = "";
process.env.PRIVATE_UPDATES_INVITE_URL = "";

vi.stubEnv("DATABASE_URL", "");
