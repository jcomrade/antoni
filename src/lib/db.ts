// lib/db.ts
import sql from 'mssql';

const config = {
    user: 'sa',
    password: 'Str0ngTest123!',    
  server: "localhost", // Or Docker IP if accessing externally
  database: "master",  // Or your DB name
  port: 1433,
  options: {
    encrypt: false, // For local Docker use
    trustServerCertificate: true,
  },
};

export async function getConnection() {
  try {
    const pool = await sql.connect(config);
    return pool;
  } catch (err) {
    console.error("DB connection error: ", err);
    throw err;
  }
}
