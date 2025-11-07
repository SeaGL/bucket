import express from "express";

const { PORT } = process.env;

const app = express();

app.listen(PORT || 3000);
