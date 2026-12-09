import { randomBytes, scryptSync } from "node:crypto";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

const io = createInterface({ input: stdin, output: stdout });
const password = await io.question("नयाँ admin पासवर्ड लेख्नुहोस् (कम्तीमा १४ अक्षर): ");
io.close();
if (password.length < 14) throw new Error("Admin password कम्तीमा १४ अक्षरको हुनुपर्छ।");
const salt = randomBytes(16).toString("hex");
const hash = scryptSync(password, salt, 64).toString("hex");
console.log(`ADMIN_PASSWORD_HASH=scrypt:${salt}:${hash}`);
