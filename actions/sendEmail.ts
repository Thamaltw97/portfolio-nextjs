"use server";

import React from "react";
import { Resend } from "resend";
import { validateString, getErrorMessage } from "@/lib/utils";
import ContactFormEmail from "@/email/contact-form-email";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendEmail = async (formData: FormData) => {
  const senderEmail = formData.get("senderEmail");
  const message = formData.get("message");

  // honeypot: real visitors never fill this hidden field, bots often do
  if (formData.get("website")) {
    return { data: { id: "ignored" } };
  }

  // Cloudflare Turnstile verification (server-side)
  const token = formData.get("cf-turnstile-response");
  if (!validateString(token, 2048)) {
    return { error: "Please complete the verification check." };
  }
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    return { error: "Contact form is not configured right now." };
  }
  try {
    const verifyResponse = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: new URLSearchParams({ secret, response: token }),
        cache: "no-store",
      }
    );
    const outcome = (await verifyResponse.json()) as { success?: boolean };
    if (!outcome.success) {
      return { error: "Verification failed. Please try again." };
    }
  } catch (error: unknown) {
    return { error: "Could not verify the request. Please try again." };
  }

  // simple server-side validation
  if (!validateString(senderEmail, 500)) {
    return {
      error: "Invalid sender email",
    };
  }
  if (!validateString(message, 5000)) {
    return {
      error: "Invalid message",
    };
  }

  let data;
  try {
    data = await resend.emails.send({
      // from: "Contact Form <onboarding@resend.dev>",
      from: "Portfolio contact <contact@thamal.ca>",
      to: "thamaltw97@outlook.com",
      subject: "Message from contact form",
      reply_to: senderEmail,
      react: React.createElement(ContactFormEmail, {
        message: message,
        senderEmail: senderEmail,
      }),
    });
  } catch (error: unknown) {
    return {
      error: getErrorMessage(error),
    };
  }

  return {
    data,
  };
};
