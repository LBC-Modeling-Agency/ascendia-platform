const mode = process.argv[2] || "full-stack";

const requiredCommon = ["NODE_ENV"];
const requiredFrontend = [];
const requiredBackend = ["AWS_REGION"];

const optional = [
  "AWS_ACCESS_KEY_ID",
  "AWS_SECRET_ACCESS_KEY",
  "AWS_SESSION_TOKEN",
  "VERCEL_TOKEN",
  "TELEGRAM_BOT_TOKEN_DEV",
  "IDENFY_API_KEY_DEV",
  "STRIPE_SECRET_KEY_DEV"
];

const missing = [];

for (const key of requiredCommon) {
  if (!process.env[key]) missing.push(key);
}

if (mode === "api" || mode === "full-stack") {
  for (const key of requiredBackend) {
    if (!process.env[key]) missing.push(key);
  }
}

if (mode === "web") {
  for (const key of requiredFrontend) {
    if (!process.env[key]) missing.push(key);
  }
}

if (missing.length) {
  console.error("[verify-env] missing required env vars:", missing.join(", "));
  process.exit(1);
}

console.log("[verify-env] required env vars present");
console.log(
  "[verify-env] optional dev secrets present:",
  optional.filter((k) => !!process.env[k]).join(", ") || "none"
);
