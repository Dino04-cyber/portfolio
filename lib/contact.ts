export const EMAIL = "osvaldinojovete@gmail.com";

const WHATSAPP_NUMBER = "27752809477";

// Opens a WhatsApp chat with the message already typed in.
export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WEBSITE_ENQUIRY = whatsappLink(
  "Hi Osvaldino, I'd like to ask about a booking website for my business.",
);

export const SERVICES_ENQUIRY = whatsappLink(
  "Hi Osvaldino, I'd like to ask about your services.",
);
