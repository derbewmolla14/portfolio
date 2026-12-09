import app from "./app.js";
import { port } from "./config/env.js";

app.listen(port, () => {
  console.log(`Portfolio API listening on port ${port}`);
});

