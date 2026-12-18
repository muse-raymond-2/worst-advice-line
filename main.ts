const fs = require("node:fs");

const line = "'Just wing it, nerves look honest,' my mentor said — I froze mid-speech and watched my promotion go to the guy who rehearsed.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
