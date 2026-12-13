import {NextRequest,NextResponse} from "next/server";
export function middleware(req:NextRequest){const res=NextResponse.next();const code=req.nextUrl.searchParams.get("ref");if(code&&/^[A-Za-z0-9_-]{3,40}$/.test(code))res.cookies.set("nice_ref",code,{httpOnly:true,sameSite:"lax",secure:process.env.NODE_ENV==="production",path:"/",maxAge:60*60*24*30});return res}
export const config={matcher:["/register","/"]};
