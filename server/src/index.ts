import { createServer } from "http";
import app from "./app.js";
import { connectToDatabase } from "./db/mongoose.js";
import { getEnv } from "./config/env.js";

async function main() {
  const env = getEnv();
  await connectToDatabase(env.MONGO_URI);

  const server = createServer(app);
  server.listen(env.PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Server listening on http://localhost:${env.PORT}`);
  });
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error("Fatal startup error:", err);
  process.exit(1);
});
