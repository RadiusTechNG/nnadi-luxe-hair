import { Product } from "@/types";

const WHATSAPP_NUMBER = "2349068738204"; // no +, no spaces — required format for wa.me links

/**
 * Formats a number as Nigerian Naira, e.g. 65000 -> "₦65,000"
 */
export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}

/**
 * Builds a wa.me link with a pre-filled, URL-encoded message.
 */
function buildWhatsAppLink(message: string): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

/**
 * Order message for a specific product.
 * Used on product cards and product detail pages.
 */
export function buildProductOrderLink(product: Product): string {
  const message = `Hi Nnadi Luxe Hair, I'd like to order ${product.name} (${product.texture}, ${product.color}, ${product.length}, Closure: ${product.closureSize}) — ${formatNaira(
    product.price,
  )}. Is it available?`;
  return buildWhatsAppLink(message);
}

/**
 * General inquiry message for the sticky floating WhatsApp button.
 */
export function buildGeneralInquiryLink(): string {
  const message = "Hi Nnadi Luxe Hair, I have a question about your products";
  return buildWhatsAppLink(message);
}

export function buildContactFormLink(data: {
  name: string;
  email: string;
  phone: string;
  message: string;
}): string {
  const message = `Hi Nnadi Luxe Hair, my name is ${data.name}.\nEmail: ${data.email}\nPhone: ${data.phone}\nMessage: ${data.message}`;
  return buildWhatsAppLink(message);
}
