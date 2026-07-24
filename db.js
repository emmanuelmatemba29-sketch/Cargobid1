import Database from "better-sqlite3";
import fs from "fs"; import path from "path"; import {fileURLToPath} from "url";
const dir=path.join(path.dirname(fileURLToPath(import.meta.url)),"data"); fs.mkdirSync(dir,{recursive:true});
const db=new Database(path.join(dir,"cargobid.sqlite")); db.pragma("foreign_keys=ON");
db.exec(`
CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY,name TEXT NOT NULL,phone TEXT,email TEXT UNIQUE NOT NULL,password_hash TEXT NOT NULL,role TEXT NOT NULL,driver_status TEXT,subscription_status TEXT DEFAULT 'none',wallet_balance REAL DEFAULT 0,created_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS transport_requests(id TEXT PRIMARY KEY,customer_id TEXT NOT NULL,pickup TEXT NOT NULL,destination TEXT NOT NULL,cargo_description TEXT NOT NULL,cargo_weight REAL NOT NULL,truck_type TEXT NOT NULL,budget REAL NOT NULL,transport_date TEXT NOT NULL,status TEXT DEFAULT 'open',accepted_offer_id TEXT,created_at TEXT NOT NULL,FOREIGN KEY(customer_id) REFERENCES users(id));
CREATE TABLE IF NOT EXISTS offers(id TEXT PRIMARY KEY,request_id TEXT NOT NULL,driver_id TEXT NOT NULL,price REAL NOT NULL,message TEXT,status TEXT DEFAULT 'pending',created_at TEXT NOT NULL,FOREIGN KEY(request_id) REFERENCES transport_requests(id),FOREIGN KEY(driver_id) REFERENCES users(id));
CREATE TABLE IF NOT EXISTS jobs(id TEXT PRIMARY KEY,request_id TEXT NOT NULL,offer_id TEXT NOT NULL,customer_id TEXT NOT NULL,driver_id TEXT NOT NULL,agreed_price REAL NOT NULL,commission REAL DEFAULT 0,driver_earnings REAL DEFAULT 0,status TEXT DEFAULT 'accepted',created_at TEXT NOT NULL,completed_at TEXT);
CREATE TABLE IF NOT EXISTS payments(id TEXT PRIMARY KEY,driver_id TEXT NOT NULL,amount REAL NOT NULL,reference TEXT NOT NULL,status TEXT DEFAULT 'pending',created_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS wallet_transactions(id TEXT PRIMARY KEY,driver_id TEXT NOT NULL,job_id TEXT,amount REAL NOT NULL,transaction_type TEXT NOT NULL,description TEXT,created_at TEXT NOT NULL);
`);
export default db;