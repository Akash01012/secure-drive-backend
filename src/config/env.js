import dotenv from "dotenv";
dotenv.config();

export const ENV = {
  PORT: process.env.PORT,
  MONGO_URI: process.env.MONGO_URI,
  MAX_FILE_SIZE: Number(process.env.MAX_FILE_SIZE)
};
