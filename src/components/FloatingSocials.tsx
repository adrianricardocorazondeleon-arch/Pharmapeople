import React from "react";

export default function FloatingSocials() {
  return (
    <div style={{ position: "fixed", left: 16, bottom: 16, zIndex: 9999, display: "flex", flexDirection: "column", gap: 8 }}>
      <a href="https://wa.me/58xxxxxxxxxxx" target="_blank" rel="noreferrer" style={buttonStyle} aria-label="WhatsApp">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20.52 3.48A11.91 11.91 0 0012 0C5.373 0 0 5.373 0 12a11.91 11.91 0 003.48 8.52L0 24l3.6-1.02A11.91 11.91 0 0012 24c6.627 0 12-5.373 12-12 0-3.2-1.23-6.19-3.48-8.52z" fill="#25D366"/>
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.472-.148-.672.149-.198.297-.768.967-.942 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.477-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.52-.074-.149-.672-1.62-.92-2.22-.242-.58-.487-.5-.672-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.02-1.04 2.487 1.064 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487 0.71.306 1.263.488 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.718 2.006-1.41.248-.692.248-1.285.173-1.41-.074-.125-.273-.198-.57-.347z" fill="#fff"/>
        </svg>
      </a>
      <a href="https://www.tiktok.com/@pharmapeople" target="_blank" rel="noreferrer" style={buttonStyle} aria-label="TikTok">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2v11.25A3.75 3.75 0 1 1 8.25 9.5V9h3.75V2h.25z" fill="#000"/>
        </svg>
      </a>
    </div>
  );
}

const buttonStyle: React.CSSProperties = {
  width: 48,
  height: 48,
  borderRadius: 24,
  background: "white",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
  textDecoration: "none",
};
