import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { db, ORG } from "./db";
import bcrypt from "bcryptjs";
const secret = () => new TextEncoder().encode(process.env.AUTH_SECRET || "development-only-change-this-secret-32chars");
export type Session = { id:string; email:string; name:string; role:"admin"|"staff"|"partner"|"customer"; partnerId?:string; referralCode?:string };
export async function createSession(user:Session) {
 const token=await new SignJWT(user).setProtectedHeader({alg:"HS256"}).setIssuedAt().setExpirationTime("7d").sign(secret());
 (await cookies()).set("nice_session",token,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:60*60*24*7});
}
export async function getSession():Promise<Session|null>{
 const token=(await cookies()).get("nice_session")?.value;if(!token)return null;
 try{return (await jwtVerify(token,secret())).payload as unknown as Session}catch{return null}
}
export async function requireRole(...roles:Session["role"][]){const s=await getSession();if(!s||!roles.includes(s.role))throw new Error("UNAUTHORIZED");return s}
export async function authenticate(email:string,password:string){
 const q=await db().query(`SELECT u.id,u.email,u.full_name,u.account_type,u.password_hash,p.id partner_id,p.referral_code FROM users u LEFT JOIN affiliate_partners p ON p.user_id=u.id WHERE u.organization_id=(SELECT id FROM organizations WHERE slug=$1) AND lower(u.email)=lower($2) AND u.status='active' LIMIT 1`,[ORG,email]);
 const u=q.rows[0];if(!u?.password_hash||!await bcrypt.compare(password,u.password_hash))return null;
 const s:Session={id:u.id,email:u.email,name:u.full_name,role:u.account_type,...(u.partner_id?{partnerId:u.partner_id,referralCode:u.referral_code}:{})};
 await createSession(s);return s;
}
