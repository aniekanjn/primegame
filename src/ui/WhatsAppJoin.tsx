/* “Follow our WhatsApp channel” pop-up over Home (WhatsApp-Join.dc.html). */
import { WHATSAPP_CHANNEL_URL } from '../app/challenge';
import './challenge.css';

export function WhatsAppJoin({ name, onFollow, onClose }: { name: string; onFollow: () => void; onClose: () => void }) {
  return (
    <div style={{ position: 'absolute', inset: '0', zIndex: 70 }}>
      <div className="pgwa-fade" onClick={onClose} style={{position: "absolute", inset: "0", background: "rgba(27,24,48,.45)"}} />
      <div role="dialog" aria-modal="true" aria-label="Join the Prime Games WhatsApp channel" className="pgwa-pop" style={{position: "absolute", left: "50%", top: "50%", width: "326px", boxSizing: "border-box", padding: "24px 22px 18px", borderRadius: "28px", background: "#FFFFFF", boxShadow: "0 24px 48px rgba(27,24,48,.22)", display: "flex", flexDirection: "column", gap: "14px"}}>
        <button type="button" onClick={onClose} aria-label="Close" className="press" style={{border: "0", padding: "0", cursor: "pointer", position: "absolute", right: "14px", top: "14px", width: "36px", height: "36px", borderRadius: "50%", background: "#F4F3F8", display: "flex", alignItems: "center", justifyContent: "center"}}>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2.4" strokeLinecap="round">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        <div aria-hidden="true" style={{alignSelf: "center", position: "relative", width: "92px", height: "92px", borderRadius: "50%", background: "#EEEAFE", display: "flex", alignItems: "center", justifyContent: "center"}}>
          <svg aria-hidden="true" width="62" height="62" viewBox="8 6 104 104" fill="none" stroke="#1B1830" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
            <g className="" style={{animationDelay: "0s"}}>
              <circle cx="46" cy="58" r="13" fill="#FFFFFF" />
              <circle cx="74" cy="58" r="13" fill="#FFFFFF" />
              <circle cx="47.5" cy="59.5" r="6" fill="#1B1830" stroke="none" />
              <circle cx="75.5" cy="59.5" r="6" fill="#1B1830" stroke="none" />
            </g>
            <path d="M52 79 Q60 88 68 79" />
          </svg>
          <span className="pgwa-fly" style={{position: "absolute", right: "-8px", top: "-4px", width: "38px", height: "38px", borderRadius: "50%", background: "#25D366", boxShadow: "0 0 0 4px #FFFFFF", display: "flex", alignItems: "center", justifyContent: "center"}}>
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
              <path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.9L2.3 21.7l4.7-1.2A9.8 9.8 0 1 0 12 2.2z" fill="#FFFFFF" />
              <path d="M8.7 7.2c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.5.7c-.1.2-.2.3 0 .6.5.9 1.6 2 2.5 2.4.3.1.4.1.6-.1l.7-.8c.2-.2.3-.2.6-.1l1.8.9c.3.1.4.2.4.4 0 .5-.1 1.2-.6 1.6-.5.5-1.5.9-2.5.7-2.5-.5-5.2-3.1-5.8-5.5-.3-1.2.1-2 .5-2.6z" fill="#25D366" />
            </svg>
          </span>
        </div>
        <div style={{textAlign: "center", display: "flex", flexDirection: "column", gap: "4px"}}>
          <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(24px * var(--ts, 1))', letterSpacing: "-0.03em"}}>
            You’re in, {name}!
          </span>
          <span style={{fontSize: 'calc(14px * var(--ts, 1))', color: "#6B6785", lineHeight: "1.45"}}>
            Follow the Prime Games channel on WhatsApp so you don’t miss a thing.
          </span>
        </div>
        <div style={{display: "flex", flexDirection: "column", gap: "8px", padding: "4px 6px"}}>
          <div style={{display: "flex", alignItems: "center", gap: "10px", fontSize: 'calc(14px * var(--ts, 1))', color: "#1B1830"}}>
            <span aria-hidden="true" style={{flex: "none", width: "32px", height: "32px", borderRadius: "10px", background: "#F4F3F8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 'calc(16px * var(--ts, 1))'}}>
              🎮
            </span>
            New games before anyone else
          </div>
          <div style={{display: "flex", alignItems: "center", gap: "10px", fontSize: 'calc(14px * var(--ts, 1))', color: "#1B1830"}}>
            <span aria-hidden="true" style={{flex: "none", width: "32px", height: "32px", borderRadius: "10px", background: "#F4F3F8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 'calc(16px * var(--ts, 1))'}}>
              🏆
            </span>
            Weekly prize contests
          </div>
          <div style={{display: "flex", alignItems: "center", gap: "10px", fontSize: 'calc(14px * var(--ts, 1))', color: "#1B1830"}}>
            <span aria-hidden="true" style={{flex: "none", width: "32px", height: "32px", borderRadius: "10px", background: "#F4F3F8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 'calc(16px * var(--ts, 1))'}}>
              💬
            </span>
            Tips and news from the team
          </div>
        </div>
        <a href={WHATSAPP_CHANNEL_URL} target="_blank" rel="noopener" onClick={onFollow} className="press" style={{height: "54px", borderRadius: "999px", background: "#1B1830", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: 'calc(16px * var(--ts, 1))', fontWeight: "600"}}>
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24">
            <path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.9L2.3 21.7l4.7-1.2A9.8 9.8 0 1 0 12 2.2z" fill="#FFFFFF" />
            <path d="M8.7 7.2c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.5.7c-.1.2-.2.3 0 .6.5.9 1.6 2 2.5 2.4.3.1.4.1.6-.1l.7-.8c.2-.2.3-.2.6-.1l1.8.9c.3.1.4.2.4.4 0 .5-.1 1.2-.6 1.6-.5.5-1.5.9-2.5.7-2.5-.5-5.2-3.1-5.8-5.5-.3-1.2.1-2 .5-2.6z" fill="#25D366" />
          </svg>
          Follow on WhatsApp
        </a>
        <button type="button" onClick={onClose} className="press" style={{border: "0", background: "transparent", cursor: "pointer", font: "inherit", alignSelf: "center", padding: "4px 12px", fontSize: 'calc(14px * var(--ts, 1))', fontWeight: "600", color: "#6B6785"}}>
          Maybe later
        </button>
        <span style={{textAlign: "center", fontSize: 'calc(12px * var(--ts, 1))', color: "#9A96AE", marginTop: "-6px"}}>
          You can find it any time in Settings.
        </span>
      </div>
    </div>
  );
}
