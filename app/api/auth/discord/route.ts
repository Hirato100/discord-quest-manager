import { NextResponse } from "next/server";
export async function GET(){
 const id=process.env.DISCORD_CLIENT_ID, redirect=process.env.DISCORD_REDIRECT_URI;
 if(!id||!redirect)return NextResponse.json({error:"Configure les variables Discord dans Vercel."},{status:500});
 const state=crypto.randomUUID(),url=new URL("https://discord.com/oauth2/authorize");
 url.searchParams.set("client_id",id);url.searchParams.set("response_type","code");url.searchParams.set("redirect_uri",redirect);url.searchParams.set("scope","identify");url.searchParams.set("state",state);
 const res=NextResponse.json({url:url.toString()});res.cookies.set("discord_oauth_state",state,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",maxAge:600,path:"/"});return res;
}
