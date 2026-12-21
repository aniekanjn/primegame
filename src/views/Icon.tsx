// @ts-nocheck
/* Ported from Icon.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import './Icon.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function IconView({ v }: { v: any }) {
  return (
    <div style={{width: "880px", height: "560px", boxSizing: "border-box", background: "#FFFFFF", padding: "48px", display: "flex", gap: "48px", alignItems: "center"}} className="s-Icon">
      <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "16px"}}>
        <div className="hop">
          <div aria-hidden="true" style={{flex: "none", width: "300px", height: "300px", borderRadius: "70px", background: "#1B1830", position: "relative", overflow: "hidden", boxShadow: "0 18px 40px rgba(27,24,48,.28)"}}>
            <div style={{position: "absolute", left: "30px", top: "50px", width: "240px", height: "240px", borderRadius: "50%", background: "radial-gradient(circle, rgba(183,172,250,.45) 0%, rgba(183,172,250,0) 68%)"}} />
            <svg width="250" height="271" viewBox="0 0 120 130" fill="none" stroke="#1B1830" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{position: "absolute", left: "25px", top: "78px"}}>
              <g className="wave">
                <path d="M26 70 Q10 62 9 50" stroke="#B7ACFA" strokeWidth="4" />
                <circle cx="8" cy="44" r="7" fill="#FFFFFF" />
              </g>
              <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" stroke="#B7ACFA" />
              <g className="blink">
                <circle cx="46" cy="57" r="14" fill="#FFFFFF" stroke="none" />
                <circle cx="74" cy="57" r="14" fill="#FFFFFF" stroke="none" />
                <circle cx="49" cy="54" r="7" fill="#1B1830" stroke="none" />
                <circle cx="77" cy="54" r="7" fill="#1B1830" stroke="none" />
                <circle cx="51.5" cy="51.5" r="2.2" fill="#FFFFFF" stroke="none" />
                <circle cx="79.5" cy="51.5" r="2.2" fill="#FFFFFF" stroke="none" />
              </g>
              <path d="M50 78 Q60 92 70 78 Z" fill="#1B1830" />
              <circle cx="36" cy="74" r="5" fill="#F4A6C8" stroke="none" opacity=".8" />
              <circle cx="84" cy="74" r="5" fill="#F4A6C8" stroke="none" opacity=".8" />
            </svg>
          </div>
        </div>
        <span style={{fontSize: 'calc(15px * var(--ts, 1))', fontWeight: "600"}}>
          Prime Game
        </span>
      </div>
      <div style={{flex: "1", display: "flex", flexDirection: "column", gap: "24px"}}>
        <div style={{display: "flex", flexDirection: "column", gap: "8px"}}>
          <span style={{fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "600", letterSpacing: ".1em", textTransform: "uppercase", color: "#6B6785"}}>
            App icon
          </span>
          <h1 style={{margin: "0", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(32px * var(--ts, 1))', lineHeight: "1.1", letterSpacing: "-0.03em"}}>
            Pip, waving from your home screen
          </h1>
          <p style={{margin: "0", fontSize: 'calc(15px * var(--ts, 1))', lineHeight: "1.5", color: "#6B6785"}}>
            {"Pip’s big eyes on a dark tile stand out next to bright icons. "}
          </p>
        </div>
        <div style={{display: "flex", alignItems: "flex-end", gap: "20px"}}>
          <div aria-hidden="true" style={{flex: "none", width: "120px", height: "120px", borderRadius: "28px", background: "#1B1830", position: "relative", overflow: "hidden", boxShadow: "0 7px 16px rgba(27,24,48,.28)"}}>
            <div style={{position: "absolute", left: "12px", top: "20px", width: "96px", height: "96px", borderRadius: "50%", background: "radial-gradient(circle, rgba(183,172,250,.45) 0%, rgba(183,172,250,0) 68%)"}} />
            <svg width="100" height="108" viewBox="0 0 120 130" fill="none" stroke="#1B1830" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{position: "absolute", left: "10px", top: "31px"}}>
              <g className="">
                <path d="M26 70 Q10 62 9 50" stroke="#B7ACFA" strokeWidth="4" />
                <circle cx="8" cy="44" r="7" fill="#FFFFFF" />
              </g>
              <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" stroke="#B7ACFA" />
              <g className="">
                <circle cx="46" cy="57" r="14" fill="#FFFFFF" stroke="none" />
                <circle cx="74" cy="57" r="14" fill="#FFFFFF" stroke="none" />
                <circle cx="49" cy="54" r="7" fill="#1B1830" stroke="none" />
                <circle cx="77" cy="54" r="7" fill="#1B1830" stroke="none" />
                <circle cx="51.5" cy="51.5" r="2.2" fill="#FFFFFF" stroke="none" />
                <circle cx="79.5" cy="51.5" r="2.2" fill="#FFFFFF" stroke="none" />
              </g>
              <path d="M50 78 Q60 92 70 78 Z" fill="#1B1830" />
              <circle cx="36" cy="74" r="5" fill="#F4A6C8" stroke="none" opacity=".8" />
              <circle cx="84" cy="74" r="5" fill="#F4A6C8" stroke="none" opacity=".8" />
            </svg>
          </div>
          <div aria-hidden="true" style={{flex: "none", width: "76px", height: "76px", borderRadius: "18px", background: "#1B1830", position: "relative", overflow: "hidden", boxShadow: "0 5px 10px rgba(27,24,48,.28)"}}>
            <div style={{position: "absolute", left: "8px", top: "13px", width: "61px", height: "61px", borderRadius: "50%", background: "radial-gradient(circle, rgba(183,172,250,.45) 0%, rgba(183,172,250,0) 68%)"}} />
            <svg width="63" height="69" viewBox="0 0 120 130" fill="none" stroke="#1B1830" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{position: "absolute", left: "6px", top: "20px"}}>
              <g className="">
                <path d="M26 70 Q10 62 9 50" stroke="#B7ACFA" strokeWidth="4" />
                <circle cx="8" cy="44" r="7" fill="#FFFFFF" />
              </g>
              <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" stroke="#B7ACFA" />
              <g className="">
                <circle cx="46" cy="57" r="14" fill="#FFFFFF" stroke="none" />
                <circle cx="74" cy="57" r="14" fill="#FFFFFF" stroke="none" />
                <circle cx="49" cy="54" r="7" fill="#1B1830" stroke="none" />
                <circle cx="77" cy="54" r="7" fill="#1B1830" stroke="none" />
                <circle cx="51.5" cy="51.5" r="2.2" fill="#FFFFFF" stroke="none" />
                <circle cx="79.5" cy="51.5" r="2.2" fill="#FFFFFF" stroke="none" />
              </g>
              <path d="M50 78 Q60 92 70 78 Z" fill="#1B1830" />
              <circle cx="36" cy="74" r="5" fill="#F4A6C8" stroke="none" opacity=".8" />
              <circle cx="84" cy="74" r="5" fill="#F4A6C8" stroke="none" opacity=".8" />
            </svg>
          </div>
          <div aria-hidden="true" style={{flex: "none", width: "48px", height: "48px", borderRadius: "11px", background: "#1B1830", position: "relative", overflow: "hidden", boxShadow: "0 3px 6px rgba(27,24,48,.28)"}}>
            <div style={{position: "absolute", left: "5px", top: "8px", width: "38px", height: "38px", borderRadius: "50%", background: "radial-gradient(circle, rgba(183,172,250,.45) 0%, rgba(183,172,250,0) 68%)"}} />
            <svg width="40" height="43" viewBox="0 0 120 130" fill="none" stroke="#1B1830" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{position: "absolute", left: "4px", top: "12px"}}>
              <g className="">
                <path d="M26 70 Q10 62 9 50" stroke="#B7ACFA" strokeWidth="4" />
                <circle cx="8" cy="44" r="7" fill="#FFFFFF" />
              </g>
              <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" stroke="#B7ACFA" />
              <g className="">
                <circle cx="46" cy="57" r="14" fill="#FFFFFF" stroke="none" />
                <circle cx="74" cy="57" r="14" fill="#FFFFFF" stroke="none" />
                <circle cx="49" cy="54" r="7" fill="#1B1830" stroke="none" />
                <circle cx="77" cy="54" r="7" fill="#1B1830" stroke="none" />
                <circle cx="51.5" cy="51.5" r="2.2" fill="#FFFFFF" stroke="none" />
                <circle cx="79.5" cy="51.5" r="2.2" fill="#FFFFFF" stroke="none" />
              </g>
              <path d="M50 78 Q60 92 70 78 Z" fill="#1B1830" />
              <circle cx="36" cy="74" r="5" fill="#F4A6C8" stroke="none" opacity=".8" />
              <circle cx="84" cy="74" r="5" fill="#F4A6C8" stroke="none" opacity=".8" />
            </svg>
          </div>
          <div aria-hidden="true" style={{flex: "none", width: "29px", height: "29px", borderRadius: "7px", background: "#1B1830", position: "relative", overflow: "hidden", boxShadow: "0 2px 4px rgba(27,24,48,.28)"}}>
            <div style={{position: "absolute", left: "3px", top: "5px", width: "23px", height: "23px", borderRadius: "50%", background: "radial-gradient(circle, rgba(183,172,250,.45) 0%, rgba(183,172,250,0) 68%)"}} />
            <svg width="24" height="26" viewBox="0 0 120 130" fill="none" stroke="#1B1830" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{position: "absolute", left: "2px", top: "8px"}}>
              <g className="">
                <path d="M26 70 Q10 62 9 50" stroke="#B7ACFA" strokeWidth="4" />
                <circle cx="8" cy="44" r="7" fill="#FFFFFF" />
              </g>
              <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" stroke="#B7ACFA" />
              <g className="">
                <circle cx="46" cy="57" r="14" fill="#FFFFFF" stroke="none" />
                <circle cx="74" cy="57" r="14" fill="#FFFFFF" stroke="none" />
                <circle cx="49" cy="54" r="7" fill="#1B1830" stroke="none" />
                <circle cx="77" cy="54" r="7" fill="#1B1830" stroke="none" />
                <circle cx="51.5" cy="51.5" r="2.2" fill="#FFFFFF" stroke="none" />
                <circle cx="79.5" cy="51.5" r="2.2" fill="#FFFFFF" stroke="none" />
              </g>
              <path d="M50 78 Q60 92 70 78 Z" fill="#1B1830" />
              <circle cx="36" cy="74" r="5" fill="#F4A6C8" stroke="none" opacity=".8" />
              <circle cx="84" cy="74" r="5" fill="#F4A6C8" stroke="none" opacity=".8" />
            </svg>
          </div>
        </div>
        <div style={{display: "flex", gap: "8px", padding: "18px 16px 14px", borderRadius: "24px", background: "#3A3550", justifyContent: "space-around"}}>
          <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", width: "72px"}}>
            <div aria-hidden="true" style={{width: "60px", height: "60px", borderRadius: "14px", background: "#E9E9EE"}} />
            <span style={{fontSize: 'calc(11px * var(--ts, 1))', color: "#FFFFFF"}}>
              Notes
            </span>
          </div>
          <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", width: "72px"}}>
            <div aria-hidden="true" style={{width: "60px", height: "60px", borderRadius: "14px", background: "#C9D6E8"}} />
            <span style={{fontSize: 'calc(11px * var(--ts, 1))', color: "#FFFFFF"}}>
              Weather
            </span>
          </div>
          <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", width: "72px"}}>
            <div aria-hidden="true" style={{flex: "none", width: "60px", height: "60px", borderRadius: "14px", background: "#1B1830", position: "relative", overflow: "hidden", boxShadow: "0 4px 8px rgba(27,24,48,.28)"}}>
              <div style={{position: "absolute", left: "6px", top: "10px", width: "48px", height: "48px", borderRadius: "50%", background: "radial-gradient(circle, rgba(183,172,250,.45) 0%, rgba(183,172,250,0) 68%)"}} />
              <svg width="50" height="54" viewBox="0 0 120 130" fill="none" stroke="#1B1830" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{position: "absolute", left: "5px", top: "16px"}}>
                <g className="">
                  <path d="M26 70 Q10 62 9 50" stroke="#B7ACFA" strokeWidth="4" />
                  <circle cx="8" cy="44" r="7" fill="#FFFFFF" />
                </g>
                <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" stroke="#B7ACFA" />
                <g className="">
                  <circle cx="46" cy="57" r="14" fill="#FFFFFF" stroke="none" />
                  <circle cx="74" cy="57" r="14" fill="#FFFFFF" stroke="none" />
                  <circle cx="49" cy="54" r="7" fill="#1B1830" stroke="none" />
                  <circle cx="77" cy="54" r="7" fill="#1B1830" stroke="none" />
                  <circle cx="51.5" cy="51.5" r="2.2" fill="#FFFFFF" stroke="none" />
                  <circle cx="79.5" cy="51.5" r="2.2" fill="#FFFFFF" stroke="none" />
                </g>
                <path d="M50 78 Q60 92 70 78 Z" fill="#1B1830" />
                <circle cx="36" cy="74" r="5" fill="#F4A6C8" stroke="none" opacity=".8" />
                <circle cx="84" cy="74" r="5" fill="#F4A6C8" stroke="none" opacity=".8" />
              </svg>
            </div>
            <span style={{fontSize: 'calc(11px * var(--ts, 1))', color: "#FFFFFF", fontWeight: "600"}}>
              Prime Game
            </span>
          </div>
          <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", width: "72px"}}>
            <div aria-hidden="true" style={{width: "60px", height: "60px", borderRadius: "14px", background: "#F2E3C9"}} />
            <span style={{fontSize: 'calc(11px * var(--ts, 1))', color: "#FFFFFF"}}>
              Photos
            </span>
          </div>
          <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", width: "72px"}}>
            <div aria-hidden="true" style={{width: "60px", height: "60px", borderRadius: "14px", background: "#D8EAD9"}} />
            <span style={{fontSize: 'calc(11px * var(--ts, 1))', color: "#FFFFFF"}}>
              Maps
            </span>
          </div>
        </div>
      </div>
      {v.overlay}
    </div>
  )
}
