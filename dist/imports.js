import express from "express";
import pg from "pg";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
dotenv.config();
const { 
// DB_USERNAME,
// DB_PASSWORD,
// DB_HOST,
// DB_PORT,
// DB_NAME,
DATABASE_URL, } = process.env;
const pool = new pg.Pool({
    //   user: DB_USERNAME,
    //   password: DB_PASSWORD,
    //   host: DB_HOST,
    //   port: Number(DB_PORT),
    connectionString: DATABASE_URL,
    //   database: DB_NAME,
});
export { cors, morgan, dotenv, express, pool };
//# sourceMappingURL=imports.js.map