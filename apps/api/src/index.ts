import { createApp } from "./app";
import { env } from "./env";

const app = createApp();
app.listen(env.PORT, () => {
  console.log(`Infraser API listening on http://localhost:${env.PORT}`);
});
