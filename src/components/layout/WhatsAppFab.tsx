import { MessageCircle } from "lucide-react";

const PHONE = "573108566103";
const DEFAULT_MESSAGE = "Hola Andare, necesito ayuda con ...";

interface WhatsAppFabProps {
  message?: string;
}

export function WhatsAppFab({ message = DEFAULT_MESSAGE }: WhatsAppFabProps) {
  const href = `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Habla con Andare por WhatsApp"
      className="fixed bottom-6 right-6 z-40 inline-flex size-14 items-center justify-center rounded-full bg-[var(--whatsapp)] text-white shadow-lg shadow-black/15 transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
    >
      <MessageCircle className="h-6 w-6" strokeWidth={2} />
    </a>
  );
}
