import pkg from "pg";
const { Pool } = pkg;

export const pool = new Pool({
  host: "localhost",
  port: 5432,
  user: "your_user",
  password: "your_password",
  database: "ghibli_db"
});
