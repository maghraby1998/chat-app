import mongoose from "mongoose";

const uri =
  "mongodb+srv://maghraby1998:seeulater123@cluster0.2qwqhrd.mongodb.net/chat-app?retryWrites=true&w=majority&appName=Cluster0";

export const connectDB = async () => {
  try {
    await mongoose.connect(uri);

    console.log("database connected");
  } catch (err) {
    console.log("database connection error", err);
  }
};
