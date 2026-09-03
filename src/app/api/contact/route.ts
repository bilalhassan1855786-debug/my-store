import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(5)
});

export async function POST(req: Request) {

  try{

    const body = await req.json();

    const data = schema.parse(body);

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth:{
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: "New Contact Message",
      text: `
Name: ${data.name}
Email: ${data.email}

Message:
${data.message}
      `
    });

    return NextResponse.json({
      success:true
    });

  }catch(error){

    return NextResponse.json({
      success:false,
      message:"Something went wrong"
    },{status:500});

  }

}