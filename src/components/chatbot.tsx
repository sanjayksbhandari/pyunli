"use client";

import { FormEvent, useMemo, useState } from "react";

type ChatMessage = {
  role: "bot" | "user";
  text: string;
};

const initialMessage: ChatMessage = {
  role: "bot",
  text: "Namaste. I am Pyunli Sahayak. Ask me about our mission, donation options, volunteering, or contact details.",
};

function getReply(input: string) {
  const q = input.toLowerCase();

  if (q.includes("mission") || q.includes("about") || q.includes("pyunli")) {
    return "Pyunli is a nonprofit from Uttarakhand supporting child education, women empowerment, rural development, environmental awareness, and social welfare across Himalayan villages.";
  }
  if (q.includes("donat") || q.includes("payment") || q.includes("upi") || q.includes("razorpay")) {
    return "You can support Pyunli through UPI or Razorpay on the Donate page. Small contributions like Rs 500 and Rs 2000 directly support education and awareness programs.";
  }
  if (q.includes("volunteer") || q.includes("join")) {
    return "You can volunteer in field events, awareness camps, or remote support roles. Please share your interest through the Contact page and our team will connect with you.";
  }
  if (q.includes("contact") || q.includes("phone") || q.includes("email") || q.includes("whatsapp")) {
    return "You can reach us at hello@pyunli.org, phone +91 98765 43210, or WhatsApp +91 98765 43210.";
  }
  if (q.includes("where") || q.includes("location") || q.includes("uttarakhand")) {
    return "Pyunli works in rural and Himalayan villages across Uttarakhand, India.";
  }
  return "I can help with Pyunli mission, donation guidance, volunteer information, and contact details. Please ask one of these.";
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([initialMessage]);

  const lastMessages = useMemo(() => messages.slice(-6), [messages]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = input.trim();
    if (!value) {
      return;
    }

    const userMessage: ChatMessage = { role: "user", text: value };
    const botMessage: ChatMessage = { role: "bot", text: getReply(value) };
    setMessages((prev) => [...prev, userMessage, botMessage]);
    setInput("");
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open ? (
        <div className="w-[92vw] max-w-sm rounded-2xl border border-[#e8d89b] bg-[#fff5de] shadow-xl">
          <div className="flex items-center justify-between rounded-t-2xl bg-[#fff4c8] px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-[#664f1f]">Pyunli Sahayak</p>
              <p className="text-xs text-[#8a784a]">Pyunli support chat</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full bg-[#fff5de] px-2.5 py-1 text-xs text-[#6a5422]"
            >
              Close
            </button>
          </div>

          <div className="max-h-72 space-y-2 overflow-y-auto p-3">
            {lastMessages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`rounded-xl px-3 py-2 text-sm ${
                  message.role === "bot"
                    ? "bg-[#fff5de] text-[#6a5422]"
                    : "ml-auto max-w-[85%] bg-gradient-to-r from-[#3fbe6c] to-[#2f9f5a] shadow-[0_6px_16px_rgba(47,159,90,0.35)] text-white"
                }`}
              >
                {message.text}
              </div>
            ))}
          </div>

          <form onSubmit={onSubmit} className="flex gap-2 border-t border-[#f1e6ba] p-3">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about Pyunli..."
              className="w-full rounded-xl border border-[#eadca5] px-3 py-2 text-sm outline-none focus:border-[#c5a13f]"
            />
            <button type="submit" className="rounded-xl bg-gradient-to-r from-[#3fbe6c] to-[#2f9f5a] shadow-[0_6px_16px_rgba(47,159,90,0.35)] px-3 py-2 text-sm font-semibold text-white">
              Send
            </button>
          </form>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="ml-auto mt-3 rounded-full bg-gradient-to-r from-[#3fbe6c] to-[#2f9f5a] shadow-[0_6px_16px_rgba(47,159,90,0.35)] px-5 py-3 text-sm font-semibold text-white shadow-lg"
      >
        {open ? "Hide Chat" : "Chat with Pyunli"}
      </button>
    </div>
  );
}
