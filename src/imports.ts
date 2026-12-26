import express from "express";
import type { Request, Response } from "express";
import pg from "pg";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
dotenv.config();

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

export { cors, morgan, dotenv, express, pool };
export type { Request, Response };
