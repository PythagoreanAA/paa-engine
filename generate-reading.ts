import type { ApiRequest, ApiResponse } from "../src/api-types.js";
import { env } from "../src/api-types.js";

export default async function handler(req:ApiRequest,res:ApiResponse){
 if(req.method!=="POST") return res.status(405).json({error:"Method not allowed."});
 try{
  const secret=env("STRIPE_SECRET_KEY"); const priceId=env("STRIPE_PRICE_ID");
  const host=Array.isArray(req.headers.host)?req.headers.host[0]:req.headers.host;
  const proto=Array.isArray(req.headers["x-forwarded-proto"])?req.headers["x-forwarded-proto"][0]:req.headers["x-forwarded-proto"];
  const configured=(globalThis as any).process?.env?.PUBLIC_SITE_URL as string|undefined;
  const origin=(configured||`${proto||"https"}://${host}`).replace(/\/$/,"");
  const form=new URLSearchParams();
  form.set("mode","payment"); form.set("line_items[0][price]",priceId); form.set("line_items[0][quantity]","1");
  form.set("success_url",`${origin}/?checkout=success&session_id={CHECKOUT_SESSION_ID}#reading`);
  form.set("cancel_url",`${origin}/?checkout=cancelled#reading`);
  const response=await fetch("https://api.stripe.com/v1/checkout/sessions",{method:"POST",headers:{Authorization:`Bearer ${secret}`,"Content-Type":"application/x-www-form-urlencoded"},body:form});
  const data:any=await response.json(); if(!response.ok) throw new Error(data?.error?.message||"Checkout could not be created.");
  return res.status(200).json({url:data.url});
 }catch(error){ console.error(error); return res.status(500).json({error:error instanceof Error?error.message:"Checkout could not be created."}); }
}
