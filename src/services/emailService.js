import emailjs from "@emailjs/browser";

const SERVICE_ID  = import.meta.env.VITE_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_TEMPLATE_ID;
const PUBLIC_KEY  = import.meta.env.VITE_PUBLIC_KEY;

/**
 * Send a contact form via EmailJS.
 * Accepts a plain object { name, email, message }.
 *
 * Template variables expected in EmailJS dashboard:
 *   {{name}}    → sender's name
 *   {{email}}   → sender's email
 *   {{message}} → message body
 */
export const sendEmail = (form) => {
  return emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      name:    form.name,
      email:   form.email,
      message: form.message,
    },
    PUBLIC_KEY
  );
};