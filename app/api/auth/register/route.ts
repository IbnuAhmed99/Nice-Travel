import { NextRequest,NextResponse } from "next/server";
import { z } from "zod";import bcrypt from "bcryptjs";import { randomBytes } from "crypto";
import { db,ORG } from "@/lib/db";import { createSession } from "@/lib/auth";
const schema=z.object({name:z.string().min(2).max(120),email:z.email(),password:z.string().min(10).max(100),phone:z.string().max(30).optional(),type:z.enum(["customer","partner"]).default("customer")});
export async function POST(req:NextRequest){try{
 const v=schema.parse(await req.json());const client=await db().connect();
 try{await client.query("BEGIN");
 const org=(await client.query("SELECT id FROM organizations WHERE slug=$1",[ORG])).rows[0];if(!org)throw new Error("Organization missing");
 const hash=await bcrypt.hash(v.password,12);const u=(await client.query("INSERT INTO users(organization_id,email,full_name,phone,password_hash,account_type,status) VALUES($1,lower($2),$3,$4,$5,$6,'active') RETURNING id,email,full_name,account_type",[org.id,v.email,v.name,v.phone||null,hash,v.type])).rows[0];
 let partner=null;
 if(v.type==="partner"){const code="NICE"+randomBytes(4).toString("hex").toUpperCase();partner=(await client.query("INSERT INTO affiliate_partners(organization_id,user_id,referral_code,status) VALUES($1,$2,$3,'pending') RETURNING id,referral_code",[org.id,u.id,code])).rows[0]}
 const referral=req.cookies.get("nice_ref")?.value;
 if(v.type==="customer"&&referral){const p=(await client.query("SELECT id FROM affiliate_partners WHERE referral_code=$1 AND status='active'",[referral])).rows[0];if(p){const attr=(await client.query("INSERT INTO referral_attributions(organization_id,partner_id,customer_user_id,referral_code,attribution_source,landing_path) VALUES($1,$2,$3,$4,'referral_link','/register') ON CONFLICT DO NOTHING RETURNING id",[org.id,p.id,u.id,referral])).rows[0];if(attr){const setting=(await client.query("SELECT setting_value FROM platform_settings WHERE organization_id=$1 AND setting_key='affiliate.commission_per_qualified_customer'",[org.id])).rows[0];await client.query("INSERT INTO affiliate_commissions(organization_id,partner_id,attribution_id,amount,currency) VALUES($1,$2,$3,$4,'ETB')",[org.id,p.id,attr.id,Number(setting?.setting_value??2000)])}}}
 await client.query("COMMIT");await createSession({id:u.id,email:u.email,name:u.full_name,role:u.account_type,...(partner?{partnerId:partner.id,referralCode:partner.referral_code}:{})});return NextResponse.json({ok:true,role:u.account_type,referralCode:partner?.referral_code});
 }catch(e){await client.query("ROLLBACK");throw e}finally{client.release()}
 }catch(e){return NextResponse.json({error:e instanceof Error&&e.message.includes("duplicate")?"Email already registered":e instanceof Error?e.message:"Invalid registration"},{status:400})}}
