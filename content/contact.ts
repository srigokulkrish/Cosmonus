/** Words on /contact. What each `?topic=` asks for is in components/contact/topics.ts. */
export const contact = {
  lead: "Leave your details and a few lines. A person reads every message.",
  direct: "Or write to",
  labels: { name: "Name", email: "Email", phone: "Phone", optional: "optional", message: "Message" },
  send: "Send message",
  sending: "Sending",
  sent: { title: "Thank you. We have your message.", body: "We will reply to", again: "Send another" },
  errors: {
    name: "Enter your name.",
    email: "Enter an email address like name@example.com, so we can reply.",
    phone: "Enter a phone number with its area or country code, or leave this empty.",
    message: "Write a message. A few lines is enough.",
  },
  failed: "Your message was not sent. What you wrote is still here: try again, or",
  limited: "That is a lot of messages in a short time. Wait a little, or",
  fallback: "send it from your own email",
} as const;
