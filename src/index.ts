import e from "express";
import { connectDB } from "./database";

const app = e();

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("hello world ");
});

async function run() {
  try {
    await connectDB();
    app.listen(5000, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.log("run error", err);
  }
}

run();
