const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuButton.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    menuButton.textContent = "☰";
  });
});

import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { z } from "zod";

const app = express();
app.use(helmet());
app.use(express.json({limit:"5kb"}));
app.use("/api/", rateLimit({windowMs:15*60*1000, limit:20}));

const schema = z.object({
  name:z.string().trim().min(2).max(100),
  phone:z.string().trim().regex(/^[0-9+() -]{8,20}$/),
  category:z.enum(["Office information","Appointment availability","General legal information request","Other administrative enquiry"]),
  consent:z.literal(true)
});

app.post("/api/callback-requests", (req,res) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({error:"Please check the fields."});
  // Deliberately does not store anything. Add only an approved, privacy-reviewed workflow.
  res.status(202).json({message:"Demo endpoint reached. No information was stored."});
});

app.listen(process.env.PORT || 3000, () => console.log("Demo server running"));

document.addEventListener("DOMContentLoaded", () => {
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (menu && nav) menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
    menu.textContent = open ? "×" : "☰";
  });
  document.querySelectorAll(".nav a").forEach(a => a.addEventListener("click", () => {
    nav?.classList.remove("open");
    menu?.setAttribute("aria-expanded", "false");
    if (menu) menu.textContent = "☰";
  }));
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  // This validates the demo form in the browser; it does NOT submit or save it.
  const form = document.querySelector("#enquiryForm");
  if (form) form.addEventListener("submit", e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const status = document.querySelector("#formStatus");
    status.hidden = false;
    status.textContent = "Form checked in this browser only. Connect a secure, reviewed backend before accepting enquiries.";
  });

  const lang = document.querySelector("#languageToggle");
  if (lang) lang.addEventListener("click", () => {
    const hindi = document.documentElement.lang !== "hi";
    document.documentElement.lang = hindi ? "hi" : "en";
    document.querySelectorAll("[data-en][data-hi]").forEach(el => {
      el.textContent = hindi ? el.dataset.hi : el.dataset.en;
    });
    lang.textContent = hindi ? "English" : "हिन्दी";
  });
});


document.getElementById("year").textContent = new Date().getFullYear();
