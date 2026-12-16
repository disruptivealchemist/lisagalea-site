"use server";

import { Resend } from "resend";
import { headers } from "next/headers";
import { checkRateLimit } from "@/lib/ratelimit";

export type ContactFormState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string };

export async function submitContact(
  _prev: ContactFormState, formData: FormData,
): Promise<ContactFormState> {
  if (process.env.MAIL_DOMAIN_VERIFIED !== "true") return {status:"error", message:"Use your email app to contact Lisa directly."};
  function field(key:string) {
    const v=formData.get(key);
    return typeof v==="string"?v.trim():"";
  }
  const name=field("name"),email=field("email"),message=field("message");
  const last=field("lastName"),company=field("company"),timezone=field("timezone"),interest=field("interest");
  if (!name || !message || field("consent")!=="on" || message.length>5000 ||
      [name,last,company,timezone,interest,email].some(x=>x.length>254 || /[\r\n]/.test(x)) ||
      !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email))
    return {status:"error",message:"Check the required fields, email and consent. Messages can be up to 5,000 characters."};
  const ip=(await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if(!checkRateLimit("contact:"+ip,5,3600000).allowed)
    return {status:"error",message:"Please try again later or email curious@lisagalea.com."};
  try {
    const {error,data}=await new Resend(process.env.RESEND_API_KEY?.trim()).emails.send({
      from:"Lisa Galea Website <noreply@lisagalea.com>",to:"curious@lisagalea.com",replyTo:email,
      subject:"New website enquiry",
      text:[`Name: ${name} ${last}`,`Email: ${email}`,company && "Company: "+company,
        timezone && "Location or time zone: "+timezone,interest && "Interest: "+interest,
        "\n"+message].filter(Boolean).join("\n")
    });
    if(error || !data?.id) throw new Error();
    return {status:"success"};
  } catch {
    return {status:"error",message:"We couldn’t confirm delivery. Please email curious@lisagalea.com directly."};
  }
}
