"use client";

const WHATSAPP_NUMBER = "201016052951";

export default function WhatsAppButton() {
  const message = encodeURIComponent("السلام عليكم، عايز أحجز حصة في New Mistak");

  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل معنا على واتساب"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-[62px] h-[62px] rounded-full bg-whatsapp shadow-[0_14px_34px_-6px_rgba(37,211,102,0.5)] hover:scale-110 transition-transform after:absolute after:inset-0 after:rounded-full after:border-2 after:border-whatsapp after:opacity-60 after:animate-ping"
    >
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
        <path d="M17.6 6.32A7.85 7.85 0 0 0 12.02 4c-4.34 0-7.87 3.53-7.87 7.87 0 1.39.36 2.74 1.05 3.93L4 20l4.32-1.13a7.86 7.86 0 0 0 3.7.94h.01c4.34 0 7.87-3.53 7.87-7.87 0-2.1-.82-4.08-2.3-5.56z" fill="#0a0e1f"/>
        <path d="M12.02 4.9c3.85 0 6.98 3.13 6.98 6.98 0 3.85-3.13 6.98-6.98 6.98a6.94 6.94 0 0 1-3.55-.97l-.25-.15-2.63.69.7-2.56-.16-.26a6.93 6.93 0 0 1-1.07-3.73c0-3.85 3.13-6.98 6.96-6.98z" fill="#25d366"/>
        <path d="M9.7 7.9c-.16-.36-.33-.37-.48-.37h-.41c-.14 0-.37.05-.57.27-.19.21-.75.73-.75 1.79s.77 2.08.88 2.22c.1.15 1.5 2.4 3.72 3.27 1.84.72 2.22.58 2.62.55.4-.04 1.29-.53 1.47-1.03.18-.51.18-.94.13-1.03-.05-.09-.19-.15-.4-.26-.2-.1-1.21-.6-1.4-.67-.19-.07-.32-.1-.46.1-.14.21-.53.66-.65.8-.12.14-.24.16-.44.05-.2-.1-.86-.32-1.65-1.02-.61-.55-1.02-1.22-1.14-1.42-.12-.21-.01-.32.09-.42.09-.09.2-.24.3-.36.1-.12.13-.21.2-.35.07-.14.03-.26-.02-.36-.05-.1-.44-1.13-.63-1.55z" fill="#0a0e1f"/>
      </svg>
    </a>
  );
}
