import { randomUUID } from "node:crypto";
import { createWriteStream } from "node:fs";
import { join } from "node:path";
import express from "express";

const { API_KEY, OUTPUT_DIR, PORT } = process.env;
if (!API_KEY) throw new Error("Missing API_KEY");
if (!OUTPUT_DIR) throw new Error("Missing OUTPUT_DIR");

const app = express();

app.use((req, res, next) => {
	if (req.headers["x-api-key"] !== API_KEY) return res.sendStatus(401);

	next();
});

app.post("/api/v1/ingest", (req, res) => {
	if (!req.is("application/json")) return res.sendStatus(415);

	const path = join(OUTPUT_DIR, `${Date.now()}-${randomUUID()}.json`);
	const writeStream = createWriteStream(path);

	req.pipe(writeStream);
	req.on("end", () => res.sendStatus(204));
});

app.listen(PORT || 3000);
