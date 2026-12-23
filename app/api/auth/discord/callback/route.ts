import {NextRequest,NextResponse} from "next/server";
export async function GET(req:NextRequest){
 const code=req.nextUrl.searchParams.get("code"),state=req.nextUrl.searchParams.get("state"),saved=req.cookies.get("discord_oauth_state")?.value;
 if(!code||!state||!saved||state!==saved)return NextResponse.redirect(new URL("/?auth=error",req.url));
 const body=new URLSearchParams({client_id:process.env.DISCORD_CLIENT_ID||"",client_secret:process.env.DISCORD_CLIENT_SECRET||"",grant_type:"authorization_code",code,redirect_uri:process.env.DISCORD_REDIRECT_URI||""});
 const tokenRes=await fetch("https://discord.com/api/oauth2/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body});
 if(!tokenRes.ok)return NextResponse.redirect(new URL("/?auth=error",req.url));
 const token=await tokenRes.json(),userRes=await fetch("https://discord.com/api/users/@me",{headers:{Authorization:`Bearer ${token.access_token}`}});
 if(!userRes.ok)return NextResponse.redirect(new URL("/?auth=error",req.url));
 const user=await userRes.json(),res=NextResponse.redirect(new URL("/",req.url));
 res.cookies.set("discord_access_token",token.access_token,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",maxAge:Math.min(token.expires_in||3600,3600),path:"/"});
 res.cookies.set("discord_user",JSON.stringify({id:user.id,username:user.username,global_name:user.global_name}),{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",maxAge:3600,path:"/"});
 res.cookies.delete("discord_oauth_state");return res;
}
