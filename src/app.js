import express from "express";
import cors from "cors";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const app = express();
app.use(
  cors({
    origin: "*",
  })
);
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const FILE_PATH = path.join(__dirname, "users.json");
if (!fs.existsSync(FILE_PATH)) {
  fs.writeFileSync(FILE_PATH, "[]");
}

app.get("/", function (req, res) {
  res.json({ status: "ok" });
});

app.post("/form", function (req, res) {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res
      .status(400)
      .json({ success: false, error: "All fields are required" });
  }

  const newUser = {
    id: Date.now(),
    name,
    email,
    message,
  };

  try {
    const data = JSON.parse(fs.readFileSync(FILE_PATH, "utf8"));
    data.push(newUser);
    fs.writeFileSync(FILE_PATH, JSON.stringify(data, null, 2));
    res.json({
      success: true,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      error: "Internal server error",
    });
  }
});

app.get("/users", function (req, res) {
  const users = fs.readFileSync(FILE_PATH, "utf8");
  res.json(JSON.parse(users));
});

app.listen(process.env.PORT, () =>
  console.log(`Server is running on port: ${process.env.PORT}`)
);
