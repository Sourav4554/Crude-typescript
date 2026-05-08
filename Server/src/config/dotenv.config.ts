import dotenv from "dotenv";

dotenv.config();

interface Config {
  PORT: number;
  DEVELOPMENT: string;
}

const dotenvConfig: Config = {
  PORT: Number(process.env.PORT) || 3000,
  DEVELOPMENT: process.env.NODE_ENV || "development",
};

export default dotenvConfig;
