// @ts-nocheck
/* Ported from Challenge-Info.dc.html. */
import { Fragment } from 'react'
import { go } from '../ui/go'
import './ChallengeInfo.css'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function ChallengeInfoView({ v }: { v: any }) {
  return (
    <div style={{width: "390px", height: "var(--sh)", boxSizing: "border-box", background: "#FFFFFF", position: "relative", overflow: "hidden"}} className="s-ChallengeInfo">
      <div style={{position: "absolute", inset: "0", padding: "52px 20px 20px", display: "flex", flexDirection: "column", gap: "10px", overflowY: "auto"}}>
        <div style={{flex: "none", display: "flex", alignItems: "center", justifyContent: "space-between"}}>
          <a {...go(v, "Leaderboard")} aria-label="Back" className="press" style={{width: "44px", height: "44px", display: "flex", alignItems: "center"}}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B1830" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </a>
          <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(20px * var(--ts, 1))', letterSpacing: "-0.02em"}}>
            How it works
          </span>
          <span style={{width: "44px"}} />
        </div>
        <div style={{flex: "none", position: "relative", overflow: "hidden", padding: "16px", borderRadius: "22px", background: "linear-gradient(135deg,#2E2670,#4B3FA8)", color: "#FFFFFF", textAlign: "center"}}>
          <span aria-hidden="true" style={{position: "absolute", right: "-24px", top: "-34px", width: "120px", height: "120px", borderRadius: "50%", background: "radial-gradient(circle,rgba(183,172,250,.35),rgba(183,172,250,0) 70%)"}} />
          <span style={{display: "block", fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "700", letterSpacing: ".18em", color: "#DCD5FF"}}>
            🏆 THE PRIME CHALLENGE
          </span>
          <span style={{display: "block", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(40px * var(--ts, 1))', letterSpacing: "-0.04em", color: "#FFE9A8", marginTop: "4px"}}>
            ₦20,000
          </span>
          <span style={{display: "block", fontSize: 'calc(13px * var(--ts, 1))', color: "#CFC7FB"}}>
            Free to play · 3-day challenge
          </span>
        </div>
        <div className="rise" style={{padding: "10px 14px 6px", borderRadius: "22px", border: "1.5px solid #EAEAEE"}}>
          <div style={{display: "flex", alignItems: "center", gap: "8px", marginBottom: "2px"}}>
            <span aria-hidden="true" style={{width: "28px", height: "28px", borderRadius: "9px", background: "#EEEAFE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 'calc(15px * var(--ts, 1))'}}>
              🥇
            </span>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(17px * var(--ts, 1))'}}>
              Two prizes
            </span>
          </div>
          <div style={{display: "flex", gap: "10px", padding: "7px 0", borderTop: "0"}}>
            <span style={{flex: "1", fontSize: 'calc(14px * var(--ts, 1))', lineHeight: "1.4", color: "#1B1830"}}>
              Top performer: the #1 player with the most points earned during the challenge: game points, plus 200 for each friend who joins with your link and plays. Points from before it started don’t count
            </span>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(16px * var(--ts, 1))', color: "#4B3FA8", whiteSpace: "nowrap"}}>
              ₦15,000
            </span>
          </div>
          <div style={{display: "flex", gap: "10px", padding: "7px 0", borderTop: "1px solid #EAEAEE"}}>
            <span style={{flex: "1", fontSize: 'calc(14px * var(--ts, 1))', lineHeight: "1.4", color: "#1B1830"}}>
              Top referrer: the #1 player with the most friends who join with your link and play
            </span>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(16px * var(--ts, 1))', color: "#4B3FA8", whiteSpace: "nowrap"}}>
              ₦5,000
            </span>
          </div>
          <div style={{display: "flex", gap: "10px", padding: "7px 0", borderTop: "1px solid #EAEAEE"}}>
            <span style={{flex: "1", fontSize: 'calc(14px * var(--ts, 1))', lineHeight: "1.4", color: "#1B1830", fontWeight: "600"}}>
              Only the #1 top performer and the #1 top referrer win. There is one prize for each, nothing for 2nd place. To win as top referrer you need at least 5 friends who count.
            </span>
          </div>
          <div style={{display: "flex", gap: "10px", padding: "7px 0", borderTop: "1px solid #EAEAEE"}}>
            <span style={{flex: "1", fontSize: 'calc(14px * var(--ts, 1))', lineHeight: "1.4", color: "#1B1830"}}>
              Hourly limit: you can earn up to 700 game points an hour. Games after that still count as played, but give 0 points until your earlier games are more than an hour old.
            </span>
          </div>
        </div>
        <div className="rise" style={{padding: "10px 14px 6px", borderRadius: "22px", border: "1.5px solid #EAEAEE"}}>
          <div style={{display: "flex", alignItems: "center", gap: "8px", marginBottom: "2px"}}>
            <span aria-hidden="true" style={{width: "28px", height: "28px", borderRadius: "9px", background: "#FFF4C2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 'calc(15px * var(--ts, 1))'}}>
              ⭐
            </span>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(17px * var(--ts, 1))'}}>
              What counts
            </span>
          </div>
          <div style={{display: "flex", gap: "10px", padding: "7px 0", borderTop: "0"}}>
            <span style={{flex: "1", fontSize: 'calc(14px * var(--ts, 1))', lineHeight: "1.4", color: "#1B1830"}}>
              Points from games you play while the challenge is on. Invite and streak points don’t count toward top performer.
            </span>
          </div>
          <div style={{display: "flex", gap: "10px", padding: "7px 0", borderTop: "1px solid #EAEAEE"}}>
            <span style={{flex: "1", fontSize: 'calc(14px * var(--ts, 1))', lineHeight: "1.4", color: "#1B1830"}}>
              A friend counts after they join with your link, come back to play in 3 separate sessions, finish 10 games and play 1 online game.
            </span>
          </div>
        </div>
        <div className="rise" style={{padding: "10px 14px 6px", borderRadius: "22px", border: "1.5px solid #EAEAEE"}}>
          <div style={{display: "flex", alignItems: "center", gap: "8px", marginBottom: "2px"}}>
            <span aria-hidden="true" style={{width: "28px", height: "28px", borderRadius: "9px", background: "#E6F7EC", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 'calc(15px * var(--ts, 1))'}}>
              🎁
            </span>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(17px * var(--ts, 1))'}}>
              Claiming your prize
            </span>
          </div>
          <div style={{display: "flex", gap: "10px", padding: "7px 0", borderTop: "0"}}>
            <span style={{flex: "1", fontSize: 'calc(14px * var(--ts, 1))', lineHeight: "1.4", color: "#1B1830"}}>
              When the challenge ends, the two winners see the Claim button light up.
            </span>
          </div>
          <div style={{display: "flex", gap: "10px", padding: "7px 0", borderTop: "1px solid #EAEAEE"}}>
            <span style={{flex: "1", fontSize: 'calc(14px * var(--ts, 1))', lineHeight: "1.4", color: "#1B1830"}}>
              Tap Claim within 7 days. We check the results and pay within 48 hours.
            </span>
          </div>
        </div>
        <div className="rise" style={{padding: "10px 14px 6px", borderRadius: "22px", border: "1.5px solid #EAEAEE"}}>
          <div style={{display: "flex", alignItems: "center", gap: "8px", marginBottom: "2px"}}>
            <span aria-hidden="true" style={{width: "28px", height: "28px", borderRadius: "9px", background: "#F4F3F8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 'calc(15px * var(--ts, 1))'}}>
              📋
            </span>
            <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(17px * var(--ts, 1))'}}>
              Rules
            </span>
          </div>
          <div style={{display: "flex", gap: "10px", padding: "7px 0", borderTop: "0"}}>
            <span style={{flex: "1", fontSize: 'calc(14px * var(--ts, 1))', lineHeight: "1.4", color: "#1B1830"}}>
              Free to enter. One account per person; fake accounts are removed.
            </span>
          </div>
          <div style={{display: "flex", gap: "10px", padding: "7px 0", borderTop: "1px solid #EAEAEE"}}>
            <span style={{flex: "1", fontSize: 'calc(14px * var(--ts, 1))', lineHeight: "1.4", color: "#1B1830"}}>
              Winners under 18 need a parent or guardian to collect.
            </span>
          </div>
          <div style={{display: "flex", gap: "10px", padding: "7px 0", borderTop: "1px solid #EAEAEE"}}>
            <span style={{flex: "1", fontSize: 'calc(14px * var(--ts, 1))', lineHeight: "1.4", color: "#1B1830"}}>
              Winners’ names are only shown with their permission.
            </span>
          </div>
        </div>
        <div style={{flex: "none", padding: "10px 14px", borderRadius: "18px", background: "#FFF4C2", fontFamily: "Caveat, cursive", fontSize: 'calc(19px * var(--ts, 1))', lineHeight: "1.2", transform: "rotate(-.6deg)"}}>
          Share your challenge picture: everyone who joins from your link counts for you.
        </div>
      </div>
      {v.overlay}
    </div>
  )
}
