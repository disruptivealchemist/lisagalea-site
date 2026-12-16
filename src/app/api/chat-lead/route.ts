import { Resend } from "resend";
import { checkRateLimit, getClientIp } from "@/lib/ratelimit";
import { quiz } from "@/lib/ziggyzap/quiz";

export async function POST(req:Request) {
  const body=await req.json().catch(()=>null);
  const email=typeof body?.email==="string" ? body.email.trim() : "";
  const answers:unknown=body?.answers;
  if (body?.consent!==true || email.length>254 || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)
    || !Array.isArray(answers) || answers.length!==quiz.length ||
    answers.some((a,i)=>!Number.isInteger(a) || !quiz[i].options[a]))
    return Response.json({error:"Check your answers, email and consent."},{status:400});
  if (process.env.MAIL_DOMAIN_VERIFIED !== "true") return Response.json({error:"Save your results on screen."},{status:503});
  if (!checkRateLimit("quiz:"+getClientIp(req),5,3600000).allowed)
    return Response.json({error:"Please try later."},{status:429});
  const score=answers.filter((a,i)=>a===quiz[i].answer).length;
  try {
    const {data,error}=await new Resend(process.env.RESEND_API_KEY?.trim()).emails.send({
      from:"ZiggyZap via Lisa Galea <noreply@lisagalea.com>",to:email,replyTo:"curious@lisagalea.com",
      subject:"Your ZiggyZap quiz results and behavioural science notes",
      text:[`You scored ${score} out of ${quiz.length}.`,
        "Try one idea at your next meeting. Ask everyone to write a first estimate before anyone speaks. What changes when the first voice doesn’t set the anchor?",
        ...quiz.map((q,i)=>`${i+1}. ${q.question}\n${q.options[q.answer]} — ${q.explanation}`),
        "You requested this one-off email on Lisa Galea’s website. It doesn’t subscribe you to anything."].join("\n\n")
    });
    if(error || !data?.id) {
      console.warn("Quiz delivery failed",error?.name);
      throw new Error();
    }
    return Response.json({success:true});
  } catch {return Response.json({error:"Delivery could not be confirmed."},{status:502});}
}
