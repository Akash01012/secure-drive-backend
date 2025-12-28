import { connectDB } from "./config/db.js";
import { ENV } from "./config/env.js";
import app from "./app.js";

await connectDB();

app.listen(ENV.PORT, () => {
  console.log(`Server running on port ${ENV.PORT}`);
});
