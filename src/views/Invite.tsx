// @ts-nocheck
/* Ported from Invite.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import { Avatar } from '../ui/Avatar'
import './Invite.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function InviteView({ v }: { v: any }) {
  return (
    <div style={{width: "390px", height: "var(--sh)", boxSizing: "border-box", background: "#FFFFFF", display: "flex", flexDirection: "column", overflow: "hidden"}} className="s-Invite">
      <div style={{flex: "none", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "52px 20px 6px"}}>
        <a {...go(v, "Settings")} aria-label="Back" className="press" style={{width: "44px", height: "44px", display: "flex", alignItems: "center"}}>
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </a>
        <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
          Invite friends
        </span>
        <span style={{width: "44px"}} />
      </div>
      <div style={{flex: "1", minHeight: "0", overflowY: "auto", display: "grid", gridTemplateColumns: "minmax(0, 1fr)", alignContent: "start", gap: "14px", padding: "6px 20px 28px"}}>
        <div className="rise" style={{padding: "10px 14px", borderRadius: "18px", background: "#E3F7EA", color: "#157A43", display: "flex", alignItems: "center", gap: "10px", fontSize: 'calc(14px * var(--ts, 1))', fontWeight: "600"}}>
          <span aria-hidden="true" style={{fontSize: 'calc(18px * var(--ts, 1))'}}>
            🎁
          </span>
          Get +200 pts for every friend who plays their first game.
        </div>
        <div role="img" ref={v.cardRef} aria-label={`Share image: Can you beat @${v.u}? Play Prime Games free`} style={{position: "relative", height: "312px", borderRadius: "28px", overflow: "hidden", background: "linear-gradient(150deg, #3B2F8F 0%, #5B4BCF 48%, #8C7DEB 100%)", color: "#FFFFFF", boxShadow: "0 14px 30px rgba(75,63,168,.28)"}}>
          <div aria-hidden="true" style={{position: "absolute", inset: "0"}}>
            <span style={{position: "absolute", left: "68px", top: "0", bottom: "0", width: "1.5px", background: "rgba(255,255,255,.06)"}} />
            <span style={{position: "absolute", left: "136px", top: "0", bottom: "0", width: "1.5px", background: "rgba(255,255,255,.06)"}} />
            <span style={{position: "absolute", left: "204px", top: "0", bottom: "0", width: "1.5px", background: "rgba(255,255,255,.06)"}} />
            <span style={{position: "absolute", left: "272px", top: "0", bottom: "0", width: "1.5px", background: "rgba(255,255,255,.06)"}} />
            <span style={{position: "absolute", top: "75px", left: "0", right: "0", height: "1.5px", background: "rgba(255,255,255,.06)"}} />
            <span style={{position: "absolute", top: "150px", left: "0", right: "0", height: "1.5px", background: "rgba(255,255,255,.06)"}} />
            <span style={{position: "absolute", top: "225px", left: "0", right: "0", height: "1.5px", background: "rgba(255,255,255,.06)"}} />
          </div>
          <span aria-hidden="true" style={{position: "absolute", left: "50%", bottom: "-120px", width: "380px", height: "260px", transform: "translateX(-50%)", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(255,233,168,.38), rgba(255,233,168,0))"}} />
          <span aria-hidden="true" className="tw" style={{position: "absolute", left: "150px", top: "112px"}}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="#FFE9A8">
              <path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" />
            </svg>
          </span>
          <span aria-hidden="true" className="tw" style={{position: "absolute", right: "26px", top: "150px", animationDelay: ".8s"}}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="#FFFFFF">
              <path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" />
            </svg>
          </span>
          <span aria-hidden="true" className="tw" style={{position: "absolute", left: "24px", top: "168px", animationDelay: "1.4s"}}>
            <svg width="9" height="9" viewBox="0 0 24 24" fill="#FFE9A8">
              <path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" />
            </svg>
          </span>
          <div style={{position: "absolute", left: "18px", top: "16px", display: "flex", alignItems: "center", gap: "8px"}}>
            <div style={{width: "30px", height: "30px", borderRadius: "7.0px", background: "#1B1830", position: "relative", overflow: "hidden", boxShadow: "none", x: "0 2.4000000000000004px 5.0px rgba(27,24,48,.3)"}}>
              <div style={{position: "absolute", left: "3.0px", top: "5.0px", width: "24.0px", height: "24.0px", borderRadius: "50%", background: "radial-gradient(circle,rgba(183,172,250,.45),rgba(183,172,250,0) 68%)"}} />
              <svg width="25.0" height="27.1" viewBox="0 0 120 130" fill="none" stroke="#B7ACFA" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{position: "absolute", left: "2.5px", top: "7.800000000000001px", overflow: "visible"}}>
                <g id="icarm" style={{transformBox: "fill-box", transformOrigin: "100% 100%"}}>
                  <path d="M26 70 Q10 62 9 50" strokeWidth="4" />
                  <circle cx="8" cy="44" r="7" fill="#FFF" stroke="#1B1830" />
                </g>
                <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
                <g id="iceyes" style={{transformBox: "fill-box", transformOrigin: "center"}}>
                  <circle cx="46" cy="57" r="14" fill="#FFF" stroke="none" />
                  <circle cx="74" cy="57" r="14" fill="#FFF" stroke="none" />
                  <circle cx="49" cy="54" r="7" fill="#1B1830" stroke="none" />
                  <circle cx="77" cy="54" r="7" fill="#1B1830" stroke="none" />
                  <circle cx="51.5" cy="51.5" r="2.2" fill="#FFF" stroke="none" />
                  <circle cx="79.5" cy="51.5" r="2.2" fill="#FFF" stroke="none" />
                </g>
                <path d="M50 78 Q60 92 70 78 Z" fill="#1B1830" stroke="#1B1830" />
                <circle cx="36" cy="74" r="5" fill="#F4A6C8" stroke="none" opacity=".8" />
                <circle cx="84" cy="74" r="5" fill="#F4A6C8" stroke="none" opacity=".8" />
              </svg>
            </div>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(15px * var(--ts, 1))'}}>
              Prime Games
            </span>
          </div>
          <button data-noexport="" onClick={v.save} aria-label="Download image" className="press" style={{position: "absolute", right: "12px", top: "12px", width: "40px", height: "40px", border: "0", borderRadius: "50%", background: "rgba(255,255,255,.92)", color: "#1B1830", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 10px rgba(27,24,48,.10)"}}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 4v12M7 11l5 5 5-5M5 20h14" />
            </svg>
          </button>
          <div style={{position: "absolute", left: "18px", top: "60px", display: "flex", flexDirection: "column"}}>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.02em", lineHeight: "1.1", color: "#E4DFFF"}}>
              Can you beat
            </span>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(44px * var(--ts, 1))', letterSpacing: "-0.04em", lineHeight: "1", color: "#FFE9A8"}}>
              @{v.u}?
            </span>
          </div>
          <span aria-hidden="true" style={{position: "absolute", left: "112px", top: "150px", transform: "rotate(-14deg)"}}>
            <svg width="22" height="22" viewBox="0 0 54 54" fill="none" stroke="#FFE9A8" strokeWidth="9" strokeLinecap="round">
              <path d="M10 10 L44 44 M44 10 L10 44" />
            </svg>
          </span>
          <span aria-hidden="true" style={{position: "absolute", right: "108px", top: "166px", transform: "rotate(10deg)"}}>
            <svg width="22" height="22" viewBox="0 0 56 56" fill="none" stroke="#FFFFFF" strokeWidth="9">
              <circle cx="28" cy="28" r="20" />
            </svg>
          </span>
          <div aria-hidden="true" style={{position: "absolute", left: "22px", bottom: "50px", transform: "rotate(-8deg)"}}>
            <svg width="58" height="67" viewBox="0 0 100 116" fill="none" stroke="#1B1830" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" style={{overflow: "visible"}}>
              <path d="M18 52 Q6 42 6 30" />
              <circle cx="6" cy="25" r="5.5" fill="#FFF" />
              <path d="M82 52 Q94 42 94 30" />
              <circle cx="94" cy="25" r="5.5" fill="#FFF" />
              <path d="M42 82 L38 108 L32 108 M58 82 L62 108 L68 108" />
              <circle cx="50" cy="50" r="36" fill="#8C7DEB" />
              <circle cx="50" cy="50" r="13" fill="#FFF" />
              <g id="iohpeyes" style={{transformBox: "fill-box", transformOrigin: "center"}}>
                <circle cx="40" cy="27" r="7.5" fill="#FFF" />
                <circle cx="60" cy="27" r="7.5" fill="#FFF" />
                <circle cx="41" cy="28" r="3.3" fill="#1B1830" stroke="none" />
                <circle cx="61" cy="28" r="3.3" fill="#1B1830" stroke="none" />
              </g>
              <path d="M44 75 Q50 80 56 75" />
            </svg>
          </div>
          <div aria-hidden="true" className="bob" style={{position: "absolute", left: "50%", bottom: "40px", marginLeft: "-58px"}}>
            <svg width="116" height="126" viewBox="0 0 120 130" fill="none" stroke="#1B1830" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{overflow: "visible"}}>
              <g id="ipp2arm" style={{transformBox: "fill-box", transformOrigin: "100% 100%"}}>
                <path d="M26 70 Q10 62 9 50" />
                <circle cx="8" cy="44" r="6" fill="#FFF" />
              </g>
              <path d="M94 76 Q108 84 104 96" />
              <circle cx="104" cy="100" r="5" fill="#FFF" />
              <path d="M50 100 L46 122 L40 122 M70 100 L74 122 L80 122" />
              <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
              <g id="ipp2eyes" style={{transformBox: "fill-box", transformOrigin: "center"}}>
                <circle cx="46" cy="57" r="13.5" fill="#FFF" />
                <circle cx="74" cy="57" r="13.5" fill="#FFF" />
                <g id="ipp2pup">
                  <circle cx="48" cy="57" r="6.3" fill="#1B1830" stroke="none" />
                  <circle cx="76" cy="57" r="6.3" fill="#1B1830" stroke="none" />
                  <circle cx="50" cy="54.5" r="2" fill="#FFF" stroke="none" />
                  <circle cx="78" cy="54.5" r="2" fill="#FFF" stroke="none" />
                </g>
              </g>
              <path id="ipp2happy" d="M36 59 Q46 49 56 59 M64 59 Q74 49 84 59" style={{opacity: "0"}} />
              <path id="ipp2smile" d="M52 79 Q60 88 68 79" />
              <path id="ipp2grin" d="M50 77 Q60 93 70 77 Z" fill="#1B1830" style={{opacity: "0"}} />
              <circle cx="35" cy="74" r="4.5" fill="#F4A6C8" stroke="none" opacity=".8" />
              <circle cx="85" cy="74" r="4.5" fill="#F4A6C8" stroke="none" opacity=".8" />
            </svg>
          </div>
          <div aria-hidden="true" style={{position: "absolute", right: "18px", bottom: "48px", transform: "rotate(8deg)"}}>
            <svg aria-hidden="true" className="" width="66" height="67" viewBox="0 0 110 112" fill="none" stroke="#1B1830" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <g className="wave">
                <path d="M18 48 Q6 38 6 26" />
                <circle cx="6" cy="21" r="5.5" fill="#FFFFFF" />
              </g>
              <g className="wave2">
                <path d="M92 48 Q104 38 104 26" />
                <circle cx="104" cy="21" r="5.5" fill="#FFFFFF" />
              </g>
              <path d="M42 78 L39 106 L33 106 M68 78 L71 106 L77 106" />
              <rect x="14" y="20" width="82" height="60" rx="14" fill="#FFE9A8" />
              <path d="M15 50 H95 M30 21 V50 M80 21 V50 M55 50 V79" strokeWidth="1.8" opacity=".35" />
              <g className="blink" style={{animationDelay: "1.8s"}}>
                <circle cx="45" cy="36" r="9" fill="#FFFFFF" />
                <circle cx="65" cy="36" r="9" fill="#FFFFFF" />
                <circle cx="46" cy="37" r="4" fill="#1B1830" stroke="none" />
                <circle cx="66" cy="37" r="4" fill="#1B1830" stroke="none" />
              </g>
              <path d="M47 60 Q55 69 63 60 Z" fill="#1B1830" />
              <circle cx="31" cy="62" r="4.5" fill="#F4A6C8" stroke="none" opacity=".8" />
              <circle cx="79" cy="62" r="4.5" fill="#F4A6C8" stroke="none" opacity=".8" />
            </svg>
          </div>
          <div style={{position: "absolute", left: "12px", right: "12px", bottom: "12px", height: "34px", borderRadius: "999px", background: "rgba(27,24,48,.55)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 6px 0 14px", fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "600", color: "#E4DFFF"}}>
            <span>
              Guessing · XO · Walls · free
            </span>
            <span style={{height: "24px", padding: "0 10px", borderRadius: "999px", background: "#FFFFFF", color: "#1B1830", display: "flex", alignItems: "center", fontWeight: "800", letterSpacing: ".06em", fontSize: 'calc(11px * var(--ts, 1))'}}>
              CODE @{v.U}
            </span>
          </div>
        </div>
        <div style={{display: "flex", flexDirection: "column", gap: "8px"}}>
          <div style={{display: "flex", justifyContent: "space-between", alignItems: "baseline"}}>
            <span style={{fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", letterSpacing: ".1em", textTransform: "uppercase", color: "#6B6785"}}>
              Your message
            </span>
            <button onClick={v.copyMsg} className="press" style={{border: "0", background: "transparent", padding: "4px 0", display: "flex", alignItems: "center", gap: "5px", fontSize: 'calc(13px * var(--ts, 1))', fontWeight: "600", color: v.msgFg}}>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="9" y="9" width="11" height="11" rx="2.5" />
                <path d="M5 15V6a2 2 0 0 1 2-2h9" />
              </svg>
              {v.msgLabel}
            </button>
          </div>
          <textarea aria-label="Your message" value={v.msg} onChange={v.onMsg} rows={3} style={{padding: "12px 14px", borderRadius: "18px", border: "1.5px solid #EAEAEE", fontSize: 'calc(15px * var(--ts, 1))', lineHeight: "1.45", font: "inherit", color: "#1B1830", resize: "none", background: "#FFFFFF", boxSizing: "border-box", width: "100%", outline: "none"}} />
        </div>
        <div style={{display: "flex", flexDirection: "column", gap: "8px"}}>
          <span style={{fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", letterSpacing: ".1em", textTransform: "uppercase", color: "#6B6785"}}>
            Your invite link
          </span>
          <div style={{display: "flex", gap: "8px", alignItems: "center"}}>
            <div style={{flex: "1", minWidth: "0", height: "50px", borderRadius: "999px", background: "#F5F5F7", display: "flex", alignItems: "center", padding: "0 16px", fontSize: 'calc(14px * var(--ts, 1))', fontWeight: "600", color: "#4B3FA8", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>
              {v.linkShort}
            </div>
            <button onClick={v.copyLink} className="press" style={{flex: "none", height: "50px", padding: "0 16px", border: "0", borderRadius: "999px", background: v.linkBg, color: v.linkFg, display: "flex", alignItems: "center", gap: "6px", fontSize: 'calc(14px * var(--ts, 1))', fontWeight: "600", transition: "background-color 200ms, color 200ms"}}>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="9" y="9" width="11" height="11" rx="2.5" />
                <path d="M5 15V6a2 2 0 0 1 2-2h9" />
              </svg>
              {v.linkLabel}
            </button>
          </div>
        </div>
        <div style={{display: "flex", flexDirection: "column", gap: "10px"}}>
          <span style={{fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", letterSpacing: ".1em", textTransform: "uppercase", color: "#6B6785"}}>
            Share to
          </span>
          <div style={{display: "flex", gap: "4px"}}>
            <button onClick={v.shareWa} className="press" style={{flex: "1", border: "0", background: "transparent", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "600", color: "#1B1830", padding: "0"}}>
              <span aria-hidden="true" style={{width: "52px", height: "52px", borderRadius: "50%", background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center"}}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round">
                  <path d="M4 20l1.4-4A8 8 0 1 1 8.5 19.2z" />
                  <path d="M9 9.5c.3 2.2 2.5 4.6 5 5l1-1.2-1.8-1-.8.8c-.9-.4-1.6-1.1-2-2l.8-.8-1-1.8z" fill="#FFFFFF" stroke="none" />
                </svg>
              </span>
              WhatsApp
            </button>
            <button onClick={v.shareX} className="press" style={{flex: "1", border: "0", background: "transparent", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "600", color: "#1B1830", padding: "0"}}>
              <span aria-hidden="true" style={{width: "52px", height: "52px", borderRadius: "50%", background: "#1B1830", display: "flex", alignItems: "center", justifyContent: "center"}}>
                <span style={{color: "#FFFFFF", font: "800 22px Inter, sans-serif"}}>
                  𝕏
                </span>
              </span>
              X
            </button>
            <button onClick={v.shareIg} className="press" style={{flex: "1", border: "0", background: "transparent", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "600", color: "#1B1830", padding: "0"}}>
              <span aria-hidden="true" style={{width: "52px", height: "52px", borderRadius: "50%", background: "linear-gradient(45deg,#F9A825,#E1306C,#7B1FA2)", display: "flex", alignItems: "center", justifyContent: "center"}}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.2">
                  <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.2" cy="6.8" r="1.2" fill="#FFFFFF" stroke="none" />
                </svg>
              </span>
              Instagram
            </button>
            <button onClick={v.shareMore} className="press" style={{flex: "1", border: "0", background: "transparent", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "600", color: "#1B1830", padding: "0"}}>
              <span aria-hidden="true" style={{width: "52px", height: "52px", borderRadius: "50%", background: "#F5F5F7", display: "flex", alignItems: "center", justifyContent: "center"}}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#1B1830">
                  <circle cx="5" cy="12" r="2" />
                  <circle cx="12" cy="12" r="2" />
                  <circle cx="19" cy="12" r="2" />
                </svg>
              </span>
              More
            </button>
          </div>
        </div>
        <button onClick={v.save} className="press" style={{height: "50px", border: "1.5px solid #EAEAEE", borderRadius: "999px", background: v.saveBg, color: v.saveFg, display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: 'calc(15px * var(--ts, 1))', fontWeight: "600"}}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 4v12M7 11l5 5 5-5M5 20h14" />
          </svg>
          {v.saveLabel}
        </button>
        <div style={{padding: "14px 16px", borderRadius: "22px", background: "#F5F5F7", display: "flex", flexDirection: "column", gap: "10px"}}>
          <div style={{display: "flex", justifyContent: "space-between", alignItems: "baseline"}}>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(17px * var(--ts, 1))'}}>
              Your invites
            </span>
            <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
              Tracked by your link
            </span>
          </div>
          <div style={{display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "8px", textAlign: "center"}}>
            <div style={{padding: "8px 0", borderRadius: "16px", background: "#FFFFFF"}}>
              <div style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(24px * var(--ts, 1))'}}>
                {v.opened}
              </div>
              <div style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
                opened
              </div>
            </div>
            <div style={{padding: "8px 0", borderRadius: "16px", background: "#FFFFFF"}}>
              <div style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(24px * var(--ts, 1))'}}>
                {v.joined}
              </div>
              <div style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
                joined
              </div>
            </div>
            <div style={{padding: "8px 0", borderRadius: "16px", background: "#FFFFFF"}}>
              <div style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(24px * var(--ts, 1))', color: "#157A43"}}>
                {v.ptsLabel}
              </div>
              <div style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#6B6785"}}>
                pts earned
              </div>
            </div>
          </div>
          {v.latest.length ? (
            <div style={{display: "flex", alignItems: "center"}}>
              {v.latest.map((p: any, i: number) => (
                <span key={i} aria-hidden="true" style={{flex: "none", width: "30px", height: "30px", borderRadius: "50%", background: p.bg, boxShadow: "0 0 0 3px #F5F5F7", display: "flex", alignItems: "center", justifyContent: "center", marginLeft: i ? "-8px" : "0", position: "relative", zIndex: 3 - i}}>
                  <Avatar i={p.avatar} size={22} />
                </span>
              ))}
              <span style={{marginLeft: "10px", fontSize: 'calc(13px * var(--ts, 1))', color: "#6B6785"}}>
                {v.latestText}
              </span>
            </div>
          ) : (
            <span style={{fontSize: 'calc(13px * var(--ts, 1))', color: "#6B6785"}}>
              {v.emptyText}
            </span>
          )}
        </div>
      </div>
      {v.overlay}
    </div>
  )
}
