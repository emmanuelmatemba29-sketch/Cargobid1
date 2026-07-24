import jwt from "jsonwebtoken"; import crypto from "crypto";
const SECRET=process.env.JWT_SECRET||"CHANGE_THIS_SECRET_IN_PRODUCTION";
export const hashPassword=p=>crypto.createHash("sha256").update(p).digest("hex");
export const signUser=u=>jwt.sign({id:u.id,role:u.role,email:u.email},SECRET,{expiresIn:"7d"});
export function requireAuth(req,res,next){try{const h=req.headers.authorization||"";const t=h.startsWith("Bearer ")?h.slice(7):null;if(!t)return res.status(401).json({error:"Authentication required"});req.user=jwt.verify(t,SECRET);next()}catch{res.status(401).json({error:"Invalid or expired session"})}}
export function requireAdmin(req,res,next){if(req.user?.email!=="emmanuelmatemba011@gmail.com")return res.status(403).json({error:"Admin access required"});next()}
