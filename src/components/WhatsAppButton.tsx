import { MessageCircle } from "lucide-react";

interface WhatsAppButtonProps {
  phone: string;
  message?: string;
}

const WhatsAppButton = ({ phone, message = "Hello! I'm interested in your property listing." }: WhatsAppButtonProps) => {
  const url = `https://wa.me/${phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3 rounded-full bg-[hsl(142_70%_45%)] text-[hsl(0_0%_100%)] font-body text-sm font-semibold shadow-lg hover:scale-105 transition-transform"
      aria-label="Contact via WhatsApp"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
};

export default WhatsAppButton;
