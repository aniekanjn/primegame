// @ts-nocheck
/* Ported from Splash.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import './Splash.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function SplashView({ v }: { v: any }) {
  return (
    <a {...go(v, "Name")} ref={v.setLink} aria-label="Prime is loading. Tap to continue" style={{width: "390px", height: "var(--sh)", boxSizing: "border-box", background: "#FFFFFF", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden"}} className="s-Splash">
      <div aria-hidden="true" style={{position: "absolute", left: "45px", top: "222px", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle, #EEEAFE 0%, rgba(238,234,254,0) 70%)"}} />
      <div aria-hidden="true" style={{position: "relative", display: "flex", flexDirection: "column", alignItems: "center", marginTop: "-40px"}}>
        <div className="drop">
          <svg width="168" height="182" viewBox="0 0 120 130" fill="none" stroke="#1B1830" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <g className="wave">
              <path d="M26 70 Q10 62 9 50" />
              <circle cx="8" cy="44" r="6" fill="#FFFFFF" />
            </g>
            <path d="M94 76 Q108 84 104 96" />
            <circle cx="104" cy="100" r="5" fill="#FFFFFF" />
            <path d="M50 100 L46 122 L40 122 M70 100 L74 122 L80 122" />
            <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
            <g className="blink">
              <circle cx="46" cy="57" r="14" fill="#FFFFFF" />
              <circle cx="74" cy="57" r="14" fill="#FFFFFF" />
              <circle cx="49" cy="55" r="6.5" fill="#1B1830" stroke="none" />
              <circle cx="77" cy="55" r="6.5" fill="#1B1830" stroke="none" />
              <circle cx="51" cy="52.5" r="2" fill="#FFFFFF" stroke="none" />
              <circle cx="79" cy="52.5" r="2" fill="#FFFFFF" stroke="none" />
            </g>
            <path d="M51 78 Q60 90 69 78 Z" fill="#1B1830" />
            <circle cx="35" cy="74" r="4.5" fill="#F4A6C8" stroke="none" opacity=".8" />
            <circle cx="85" cy="74" r="4.5" fill="#F4A6C8" stroke="none" opacity=".8" />
            {v.xmas ? (
              <g>
                <path d="M22 33 C25 12 44 -5 66 -6 C82 -7 96 2 104 16 C98 13 92 13 88 17 C90 21 91 25 91 28 Z" fill="#E5484D" />
                <path d="M16 35 Q57 20 97 28 Q100 34 97 40 Q57 31 17 47 Q12 41 16 35 Z" fill="#FFFFFF" />
                <circle cx="106" cy="19" r="7" fill="#FFFFFF" />
              </g>
            ) : null}
          </svg>
        </div>
        <div className="shadow" style={{width: "96px", height: "12px", marginTop: "-6px", borderRadius: "50%", background: "rgba(27,24,48,.10)"}} />
      </div>
      <div style={{position: "absolute", left: "0", right: "0", bottom: "64px", display: "flex", justifyContent: "center"}}>
        <div role="progressbar" aria-label="Loading" style={{width: "96px", height: "4px", borderRadius: "999px", background: "#EAEAEE", overflow: "hidden"}}>
          <div className="fill" style={{width: "100%", height: "100%", borderRadius: "999px", background: "#B7ACFA"}} />
        </div>
      </div>
      {v.overlay}
    </a>
  )
}
