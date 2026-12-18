import React from "react";

const WHATSAPP_NUMBER = "918603025374";
const DEFAULT_MESSAGE = "Hi Piyush team, I have an inquiry.";

export default function WhatsAppFloat() {
    const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        DEFAULT_MESSAGE,
    )}`;

    return (
        <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            style={{
                position: "fixed",
                bottom: "24px",
                right: "24px",
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                background: "#25D366",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 14px rgba(0,0,0,0.3)",
                zIndex: 9999,
                animation: "wa-pulse 2s infinite",
            }}
        >
            <svg
                viewBox="0 0 32 32"
                width="32"
                height="32"
                fill="#fff"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path d="M16.001 3C9.373 3 4 8.373 4 15c0 2.61.83 5.03 2.24 7.02L4.5 28.5l6.66-1.7A11.94 11.94 0 0 0 16 27c6.627 0 12-5.373 12-12S22.628 3 16.001 3zm0 21.6c-1.86 0-3.6-.5-5.1-1.36l-.365-.21-3.95 1.01 1.05-3.85-.24-.4A9.57 9.57 0 0 1 6.4 15c0-5.29 4.31-9.6 9.6-9.6 5.29 0 9.6 4.31 9.6 9.6 0 5.29-4.31 9.6-9.6 9.6zm5.29-7.19c-.29-.15-1.71-.85-1.98-.94-.27-.1-.46-.15-.66.14-.2.29-.76.94-.93 1.13-.17.2-.34.22-.63.07-.29-.15-1.22-.45-2.33-1.44-.86-.77-1.44-1.72-1.61-2.01-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.2-.29.29-.49.1-.2.05-.37-.02-.51-.07-.15-.66-1.59-.9-2.18-.24-.57-.48-.49-.66-.5-.17-.01-.37-.01-.56-.01s-.51.07-.78.37c-.27.29-1.02 1-1.02 2.44s1.05 2.83 1.19 3.03c.15.2 2.06 3.15 5 4.42.7.3 1.24.48 1.67.61.7.22 1.34.19 1.84.12.56-.08 1.71-.7 1.95-1.37.24-.68.24-1.26.17-1.38-.07-.12-.26-.2-.55-.34z" />
            </svg>
            <style>{`
        @keyframes wa-pulse {
          0% { box-shadow: 0 0 0 0 rgba(37,211,102,0.6); }
          70% { box-shadow: 0 0 0 12px rgba(37,211,102,0); }
          100% { box-shadow: 0 0 0 0 rgba(37,211,102,0); }
        }
      `}</style>
        </a>
    );
}