const dotenv = require("dotenv");

let ENV_FILE_NAME = "";
switch (process.env.NODE_ENV) {
  case "production":
    ENV_FILE_NAME = ".env.production";
    break;
  case "staging":
    ENV_FILE_NAME = ".env.staging";
    break;
  case "test":
    ENV_FILE_NAME = ".env.test";
    break;
  default:
    ENV_FILE_NAME = ".env";
    break;
}

try {
  dotenv.config({ path: process.cwd() + "/" + ENV_FILE_NAME });
} catch (e) {}

// Database URL for PostgreSQL
const DATABASE_URL =
  process.env.DATABASE_URL || "postgres://localhost/medusa-store";

if (DATABASE_URL && !DATABASE_URL.includes("localhost") && !DATABASE_URL.includes("127.0.0.1")) {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
}

// Redis URL for event queues (required in production)
const REDIS_URL = process.env.REDIS_URL || "redis://localhost:6379";

const plugins = [
  `medusa-fulfillment-manual`,
  `medusa-payment-manual`,
  // Add Stripe or other payment plugins here
];

// Enable Medusa Admin plugin only in development/local mode
if (process.env.NODE_ENV !== "production") {
  plugins.push({
    resolve: "@medusajs/admin",
    /** @type {import('@medusajs/admin').PluginOptions} */
    options: {
      autoRebuild: true,
    },
  });
}

const projectConfig = {
  jwtSecret: process.env.JWT_SECRET || "super_secret_jwt",
  cookieSecret: process.env.COOKIE_SECRET || "super_secret_cookie",
  database_url: DATABASE_URL,
  database_type: "postgres",
  store_cors: process.env.STORE_CORS || "http://localhost:3000",
  admin_cors: process.env.ADMIN_CORS || "http://localhost:7001",
  database_extra:
    DATABASE_URL.includes("localhost") || DATABASE_URL.includes("127.0.0.1")
      ? {}
      : { ssl: { rejectUnauthorized: false } },
};

if (process.env.REDIS_URL) {
  projectConfig.redis_url = process.env.REDIS_URL;
}

module.exports = {
  projectConfig,
  plugins,
};
