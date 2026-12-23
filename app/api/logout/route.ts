import {NextResponse} from "next/server";
export async function POST(){const res=NextResponse.json({ok:true});res.cookies.delete("discord_access_token");res.cookies.delete("discord_user");return res;}
