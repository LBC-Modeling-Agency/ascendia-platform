const checks = [
  { name: "NODE_ENV", value: process.env.NODE_ENV },
  { name: "AWS_REGION", value: process.env.AWS_REGION },
];

let failed = false;
for (const check of checks) {
  if (!check.value) {
    console.error(`[healthcheck] MISSING: ${check.name}`);
    failed = true;
  } else {
    console.log(`[healthcheck] OK: ${check.name}=${check.value}`);
  }
}

if (failed) process.exit(1);
console.log("[healthcheck] all checks passed");
