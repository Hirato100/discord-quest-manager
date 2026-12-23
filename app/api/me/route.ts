import {NextRequest,NextResponse} from "next/server";
export async function GET(req:NextRequest){const raw=req.cookies.get("discord_user")?.value;if(!raw)return NextResponse.json({user:null},{status:401});try{return NextResponse.json({user:JSON.parse(raw)});}catch{return NextResponse.json({user:null},{status:401});}}
