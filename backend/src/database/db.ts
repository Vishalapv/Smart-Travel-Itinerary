import mysql from "mysql2/promise";

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "vishal123",
  database: "travel_planner",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export default db;

