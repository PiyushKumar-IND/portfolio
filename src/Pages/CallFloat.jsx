import React from "react";

const PHONE_NUMBER = "+918603025374";

export default function CallFloat() {
    return (
        <a
            href={`tel:${PHONE_NUMBER}`}
            aria-label="Call us"
            style={{
                position: "fixed",
                bottom: "24px",
                left: "24px",
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                background: "#2563EB",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 14px rgba(0,0,0,0.3)",
                zIndex: 9999,
                animation: "call-pulse 2s infinite",
            }}
        >
            <svg
                viewBox="0 0 24 24"
                width="28"
                height="28"
                fill="#fff"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24 11.36 11.36 0 0 0 3.56.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.56 1 1 0 0 1-.25 1.01l-2.2 2.22z" />
            </svg>
            <style>{`
        @keyframes call-pulse {
          0% { box-shadow: 0 0 0 0 rgba(247,147,30,0.6); }
          70% { box-shadow: 0 0 0 12px rgba(247,147,30,0); }
          100% { box-shadow: 0 0 0 0 rgba(247,147,30,0); }
        }
      `}</style>
        </a>
    );
}