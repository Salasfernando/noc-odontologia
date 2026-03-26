import { FaWhatsapp } from "react-icons/fa";

const whatsappUrl =
  "https://wa.me/5561984148510?text=" +
  encodeURIComponent("Ola! Quero agendar minha avaliação na NOC Odontologia.");

export default function FloatingWhatsAppButton() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[70] h-14 w-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:bg-[#1ebe5d] hover:shadow-xl hover:scale-110 transition-all duration-300"
      title="Falar no WhatsApp"
      aria-label="Falar no WhatsApp"
    >
      <FaWhatsapp className="h-7 w-7" aria-hidden="true" />
    </a>
  );
}
