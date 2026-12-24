/* The ₦20,000 Challenge pieces (23 Dec update): the Home card, the
 * Leaderboard banner and the share sheet with its 9:16 poster. Markup ported
 * from Home / Leaderboard .dc.html; the numbers come from useChallenge(). */
import type { ReactNode } from 'react';
import { go } from './go';
import './challenge.css';

export interface ChallengeVals {
  title: string;
  rank: number;
  rankLabel: string;
  ranked: boolean;
  rankBig: string;
  rankText: string;
  toFirst: string;
  friends: number;
  friendsText: string;
  cdD: string;
  cdH: string;
  cdM: string;
  cdS: string;
  cdShort: string;
  cdPoster: string;
  claimState: 'locked' | 'won' | 'ended';
  claimLabel: string;
  claim: () => void;
  openCh: () => void;
  on?: Record<string, () => void>;
}

export interface ShareVals {
  closeCh: () => void;
  posterRef: (el: HTMLDivElement | null) => void;
  at: string;
  codeLabel: string;
  linkShort: string;
  cdPoster: string;
  chShare: () => void;
  chShLabel: ReactNode;
  chShBg: string;
  chShFg: string;
  chSave: () => void;
  chSvLabel: ReactNode;
  chSvBg: string;
  chSvFg: string;
  chCopy: () => void;
  chCpLabel: ReactNode;
  chCpBg: string;
  chCpFg: string;
}

/** Home, under the streak card. Tapping opens the Leaderboard. */
export function ChallengeCard({ v }: { v: ChallengeVals }) {
  return (
        <a {...go(v, "Leaderboard")} className="press rise" aria-label={`${v.title}. ${v.ranked ? `You are number ${v.rank} in the challenge` : 'Play a game to get ranked'}. Ends in ${v.cdShort}. Claim opens when the challenge ends.`} style={{flex: "none", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", gap: "10px", padding: "12px", borderRadius: "22px", background: "linear-gradient(135deg,#2E2670,#4B3FA8)", color: "#FFFFFF"}}>
          <span aria-hidden="true" style={{position: "absolute", right: "-18px", top: "-26px", width: "100px", height: "100px", borderRadius: "50%", background: "radial-gradient(circle,rgba(183,172,250,.35),rgba(183,172,250,0) 70%)"}} />
          <span style={{position: "relative", display: "flex", alignItems: "center", gap: "12px"}}>
            <span aria-hidden="true" style={{flex: "none", width: "42px", height: "42px", borderRadius: "14px", background: "rgba(255,255,255,.14)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 'calc(21px * var(--ts, 1))'}}>
              🏆
            </span>
            <span style={{flex: "1", display: "flex", flexDirection: "column", gap: "2px", minWidth: "0"}}>
              <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(17px * var(--ts, 1))', letterSpacing: "-0.01em"}}>
                {v.title}
              </span>
              <span style={{fontSize: 'calc(12px * var(--ts, 1))', color: "#CFC7FB"}}>
                {v.ranked ? (
                  <>
                    {"You’re "}
                    <b style={{color: "#FFFFFF", fontWeight: "700"}}>
                      {v.rankLabel}
                    </b>
                    {" in the challenge"}
                  </>
                ) : (
                  "Play a game to get ranked"
                )}
              </span>
            </span>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#CFC7FB" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </span>
          <span style={{position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", paddingTop: "10px", borderTop: "1px solid rgba(255,255,255,.12)"}}>
            <span style={{display: "flex", alignItems: "center", gap: "8px"}}>
              <span style={{fontSize: 'calc(10px * var(--ts, 1))', fontWeight: "700", letterSpacing: ".1em", color: "#CFC7FB"}}>
                ENDS IN
              </span>
              <span role="timer" aria-label={`Ends in ${v.cdShort}`} style={{display: "flex", gap: "4px"}}>
                <span style={{minWidth: "32px", padding: "4px 0 3px", borderRadius: "9px", background: "rgba(255,255,255,.12)", display: "flex", flexDirection: "column", alignItems: "center", lineHeight: "1"}}>
                  <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(16px * var(--ts, 1))', fontVariantNumeric: "tabular-nums"}}>
                    {v.cdD}
                  </span>
                  <span style={{fontSize: 'calc(9px * var(--ts, 1))', fontWeight: "600", color: "#CFC7FB", marginTop: "2px"}}>
                    days
                  </span>
                </span>
                <span style={{minWidth: "32px", padding: "4px 0 3px", borderRadius: "9px", background: "rgba(255,255,255,.12)", display: "flex", flexDirection: "column", alignItems: "center", lineHeight: "1"}}>
                  <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(16px * var(--ts, 1))', fontVariantNumeric: "tabular-nums"}}>
                    {v.cdH}
                  </span>
                  <span style={{fontSize: 'calc(9px * var(--ts, 1))', fontWeight: "600", color: "#CFC7FB", marginTop: "2px"}}>
                    hrs
                  </span>
                </span>
                <span style={{minWidth: "32px", padding: "4px 0 3px", borderRadius: "9px", background: "rgba(255,255,255,.12)", display: "flex", flexDirection: "column", alignItems: "center", lineHeight: "1"}}>
                  <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(16px * var(--ts, 1))', fontVariantNumeric: "tabular-nums"}}>
                    {v.cdM}
                  </span>
                  <span style={{fontSize: 'calc(9px * var(--ts, 1))', fontWeight: "600", color: "#CFC7FB", marginTop: "2px"}}>
                    min
                  </span>
                </span>
                <span style={{minWidth: "32px", padding: "4px 0 3px", borderRadius: "9px", background: "rgba(255,255,255,.12)", display: "flex", flexDirection: "column", alignItems: "center", lineHeight: "1"}}>
                  <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(16px * var(--ts, 1))', fontVariantNumeric: "tabular-nums"}}>
                    {v.cdS}
                  </span>
                  <span style={{fontSize: 'calc(9px * var(--ts, 1))', fontWeight: "600", color: "#CFC7FB", marginTop: "2px"}}>
                    sec
                  </span>
                </span>
              </span>
            </span>
            <span role="button" aria-disabled="true" title="Opens when the challenge ends" style={{flex: "none", height: "32px", padding: "0 12px", borderRadius: "999px", background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.16)", color: "rgba(255,255,255,.5)", display: "flex", alignItems: "center", gap: "5px", fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "700", cursor: "not-allowed"}}>
              <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
              Claim
            </span>
          </span>
        </a>
  );
}

/** Leaderboard, above the list heading. */
export function ChallengeBanner({ v }: { v: ChallengeVals }) {
  return (
        <div className="rise" role="region" aria-label={v.title} style={{flex: "none", position: "relative", overflow: "hidden", padding: "14px", borderRadius: "22px", background: "linear-gradient(135deg,#2E2670,#4B3FA8)", color: "#FFFFFF", display: "flex", flexDirection: "column", gap: "10px"}}>
          <span aria-hidden="true" style={{position: "absolute", right: "-24px", top: "-34px", width: "120px", height: "120px", borderRadius: "50%", background: "radial-gradient(circle,rgba(183,172,250,.35),rgba(183,172,250,0) 70%)"}} />
          <div style={{position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between"}}>
            <span style={{display: "flex", alignItems: "center", gap: "8px", fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(17px * var(--ts, 1))'}}>
              <span aria-hidden="true">
                🏆
              </span>
              {v.title}
            </span>
          </div>
          <div role="timer" aria-label={`Ends in ${v.cdShort}`} style={{position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between"}}>
            <span style={{fontSize: 'calc(10px * var(--ts, 1))', fontWeight: "700", letterSpacing: ".1em", color: "#CFC7FB"}}>
              ENDS IN
            </span>
            <span style={{display: "flex", gap: "6px"}}>
              <span style={{minWidth: "52px", padding: "6px 0 5px", borderRadius: "9px", background: "rgba(255,255,255,.12)", display: "flex", flexDirection: "column", alignItems: "center", lineHeight: "1"}}>
                <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(18px * var(--ts, 1))', fontVariantNumeric: "tabular-nums"}}>
                  {v.cdD}
                </span>
                <span style={{fontSize: 'calc(9px * var(--ts, 1))', fontWeight: "600", color: "#CFC7FB", marginTop: "2px"}}>
                  days
                </span>
              </span>
              <span style={{minWidth: "52px", padding: "6px 0 5px", borderRadius: "9px", background: "rgba(255,255,255,.12)", display: "flex", flexDirection: "column", alignItems: "center", lineHeight: "1"}}>
                <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(18px * var(--ts, 1))', fontVariantNumeric: "tabular-nums"}}>
                  {v.cdH}
                </span>
                <span style={{fontSize: 'calc(9px * var(--ts, 1))', fontWeight: "600", color: "#CFC7FB", marginTop: "2px"}}>
                  hrs
                </span>
              </span>
              <span style={{minWidth: "52px", padding: "6px 0 5px", borderRadius: "9px", background: "rgba(255,255,255,.12)", display: "flex", flexDirection: "column", alignItems: "center", lineHeight: "1"}}>
                <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(18px * var(--ts, 1))', fontVariantNumeric: "tabular-nums"}}>
                  {v.cdM}
                </span>
                <span style={{fontSize: 'calc(9px * var(--ts, 1))', fontWeight: "600", color: "#CFC7FB", marginTop: "2px"}}>
                  min
                </span>
              </span>
              <span style={{minWidth: "52px", padding: "6px 0 5px", borderRadius: "9px", background: "rgba(255,255,255,.12)", display: "flex", flexDirection: "column", alignItems: "center", lineHeight: "1"}}>
                <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(18px * var(--ts, 1))', fontVariantNumeric: "tabular-nums"}}>
                  {v.cdS}
                </span>
                <span style={{fontSize: 'calc(9px * var(--ts, 1))', fontWeight: "600", color: "#CFC7FB", marginTop: "2px"}}>
                  sec
                </span>
              </span>
            </span>
          </div>
          <div style={{position: "relative", display: "flex", alignItems: "center", padding: "10px 12px", borderRadius: "16px", background: "rgba(255,255,255,.10)"}}>
            <div style={{flex: "1", display: "flex", alignItems: "center", gap: "10px"}}>
              <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(26px * var(--ts, 1))', letterSpacing: "-0.03em", lineHeight: "1"}}>
                {v.rankBig}
              </span>
              <span style={{display: "flex", flexDirection: "column"}}>
                <span style={{fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "600"}}>
                  {v.rankText}
                </span>
                <span style={{fontSize: 'calc(11px * var(--ts, 1))', color: "#CFC7FB"}}>
                  {v.toFirst}
                </span>
              </span>
            </div>
            <span aria-hidden="true" style={{width: "1px", alignSelf: "stretch", background: "rgba(255,255,255,.16)", margin: "0 12px"}} />
            <div style={{flex: "1", display: "flex", alignItems: "center", gap: "10px"}}>
              <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(26px * var(--ts, 1))', letterSpacing: "-0.03em", lineHeight: "1"}}>
                {v.friends}
              </span>
              <span style={{display: "flex", flexDirection: "column"}}>
                <span style={{fontSize: 'calc(12px * var(--ts, 1))', fontWeight: "600"}}>
                  Friends
                </span>
                <span style={{fontSize: 'calc(11px * var(--ts, 1))', color: "#CFC7FB"}}>
                  {v.friendsText}
                </span>
              </span>
            </div>
          </div>
          {v.claimState === "won" ? (
          <button onClick={v.claim} className="press" style={{position: "relative", height: "46px", border: "0", borderRadius: "999px", background: "#FFFFFF", color: "#1B1830", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: 'calc(15px * var(--ts, 1))', fontWeight: "700", cursor: "pointer"}}>
            {v.claimLabel}
          </button>
          ) : v.claimState === "ended" ? (
          <div style={{position: "relative", height: "46px", borderRadius: "999px", background: "rgba(255,255,255,.08)", color: "rgba(255,255,255,.7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 'calc(15px * var(--ts, 1))', fontWeight: "700"}}>
            Challenge ended
          </div>
          ) : (
          <button disabled aria-disabled="true" aria-label="Claim prize, opens when it ends" style={{position: "relative", height: "46px", border: "1px solid rgba(255,255,255,.14)", borderRadius: "999px", background: "rgba(255,255,255,.08)", color: "rgba(255,255,255,.5)", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: 'calc(15px * var(--ts, 1))', fontWeight: "700", cursor: "not-allowed"}}>
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
            Claim prize
            <span style={{fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "500"}}>· opens when it ends</span>
          </button>
          )}
          <div style={{position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between"}}>
            <a {...go(v, "Challenge-Info")} className="press" style={{display: "flex", alignItems: "center", gap: "6px", color: "#E4DFFF", fontSize: 'calc(13px * var(--ts, 1))', fontWeight: "600"}}>
              <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 11v6M12 7.5v.01" />
              </svg>
              How it works
              <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </a>
            <button onClick={v.openCh} className="press" style={{height: "34px", padding: "0 14px", border: "0", borderRadius: "999px", background: "#FFFFFF", color: "#1B1830", display: "flex", alignItems: "center", gap: "6px", fontSize: 'calc(13px * var(--ts, 1))', fontWeight: "700"}}>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v13M7 8l5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
              </svg>
              Share
            </button>
          </div>
        </div>
  );
}

/** “Share the challenge”: the poster plus share, download and copy. */
export function ChallengeShareSheet({ v }: { v: ShareVals }) {
  return (
        <div className="pg-ch">
          <div className="sfade" onClick={v.closeCh} style={{position: "absolute", inset: "0", zIndex: "60", background: "rgba(27,24,48,.6)"}} />
          <div role="dialog" aria-modal="true" aria-label="Share the challenge" className="spop" style={{position: "absolute", left: "20px", right: "20px", top: "50%", zIndex: "61", transform: "translateY(-50%)", background: "#FFFFFF", borderRadius: "32px", padding: "14px", boxShadow: "0 24px 60px rgba(27,24,48,.30)", display: "flex", flexDirection: "column", gap: "10px"}}>
            <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", paddingLeft: "6px"}}>
              <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(18px * var(--ts, 1))'}}>
                Share the challenge
              </span>
              <button onClick={v.closeCh} aria-label="Close" className="press" style={{width: "34px", height: "34px", border: "0", borderRadius: "50%", background: "#F4F3F8", color: "#1B1830", display: "flex", alignItems: "center", justifyContent: "center", padding: "0"}}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
            <div role="img" ref={v.posterRef} aria-label={`Share picture: 20,000 naira up for grabs on Prime Games. You could win it by playing free games. Code ${v.at}.`} style={{position: "relative", alignSelf: "center", width: "262px", height: "466px", overflow: "hidden", borderRadius: "24px", background: "linear-gradient(165deg,#231E4A 0%,#3B2F8F 42%,#6A58D6 78%,#8C7DEB 100%)", color: "#FFFFFF"}}>
              <span aria-hidden="true" style={{position: "absolute", left: "50%", top: "96px", width: "300px", height: "220px", transform: "translateX(-50%)", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(255,233,168,.30), rgba(255,233,168,0))"}} />
              <span aria-hidden="true" style={{position: "absolute", left: "-60px", bottom: "-80px", width: "220px", height: "220px", borderRadius: "50%", background: "rgba(255,255,255,.06)"}} />
              <span aria-hidden="true" className="tw" style={{position: "absolute", left: "30px", top: "120px"}}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="#FFE9A8">
                  <path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" />
                </svg>
              </span>
              <span aria-hidden="true" className="tw" style={{position: "absolute", right: "30px", top: "108px", animationDelay: ".8s"}}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="#FFFFFF">
                  <path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" />
                </svg>
              </span>
              <span aria-hidden="true" className="tw" style={{position: "absolute", right: "44px", top: "232px", animationDelay: "1.4s"}}>
                <svg width="9" height="9" viewBox="0 0 24 24" fill="#FFE9A8">
                  <path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" />
                </svg>
              </span>
              <span aria-hidden="true" className="tw" style={{position: "absolute", left: "44px", top: "250px", animationDelay: "2s"}}>
                <svg width="8" height="8" viewBox="0 0 24 24" fill="#FFFFFF">
                  <path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" />
                </svg>
              </span>
              <div style={{position: "absolute", left: "16px", right: "16px", top: "16px", display: "flex", alignItems: "center", justifyContent: "space-between"}}>
                <span style={{display: "flex", alignItems: "center", gap: "8px"}}>
                  <div style={{width: "30px", height: "30px", borderRadius: "7.0px", background: "#1B1830", position: "relative", overflow: "hidden", boxShadow: "none"}}>
                    <div style={{position: "absolute", left: "3.0px", top: "5.0px", width: "24.0px", height: "24.0px", borderRadius: "50%", background: "radial-gradient(circle,rgba(183,172,250,.45),rgba(183,172,250,0) 68%)"}} />
                    <svg width="25.0" height="27.1" viewBox="0 0 120 130" fill="none" stroke="#B7ACFA" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{position: "absolute", left: "2.5px", top: "7.800000000000001px", overflow: "visible"}}>
                      <g style={{transformBox: "fill-box", transformOrigin: "100% 100%"}}>
                        <path d="M26 70 Q10 62 9 50" strokeWidth="4" />
                        <circle cx="8" cy="44" r="7" fill="#FFF" stroke="#1B1830" />
                      </g>
                      <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
                      <g style={{transformBox: "fill-box", transformOrigin: "center"}}>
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
                  <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(14px * var(--ts, 1))'}}>
                    Prime Games
                  </span>
                </span>
                <span style={{padding: "4px 9px", borderRadius: "999px", background: "rgba(255,255,255,.16)", fontSize: 'calc(10px * var(--ts, 1))', fontWeight: "700"}}>
                  {v.cdPoster}
                </span>
              </div>
              <div style={{position: "absolute", left: "0", right: "0", top: "78px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center"}}>
                <span style={{fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "700", letterSpacing: ".2em", color: "#DCD5FF"}}>
                  🏆 THE PRIME CHALLENGE
                </span>
                <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "800", fontSize: 'calc(52px * var(--ts, 1))', letterSpacing: "-0.05em", lineHeight: "1", marginTop: "10px", color: "#FFE9A8", textShadow: "0 4px 0 #1B1830, 0 10px 30px rgba(255,233,168,.35)"}}>
                  ₦20,000
                </span>
                <span style={{fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: "700", fontSize: 'calc(18px * var(--ts, 1))', letterSpacing: "-0.02em", marginTop: "8px"}}>
                  up for grabs
                </span>
                <span style={{marginTop: "10px", maxWidth: "200px", fontSize: 'calc(13px * var(--ts, 1))', lineHeight: "1.4", color: "#E4DFFF"}}>
                  You could win it just by playing free games on Prime.
                </span>
              </div>
              <span aria-hidden="true" style={{position: "absolute", left: "34px", top: "300px", transform: "rotate(-14deg)"}}>
                <svg width="20" height="20" viewBox="0 0 54 54" fill="none" stroke="#FFE9A8" strokeWidth="9" strokeLinecap="round">
                  <path d="M10 10 L44 44 M44 10 L10 44" />
                </svg>
              </span>
              <span aria-hidden="true" style={{position: "absolute", right: "36px", top: "290px", transform: "rotate(10deg)"}}>
                <svg width="20" height="20" viewBox="0 0 56 56" fill="none" stroke="#FFFFFF" strokeWidth="9">
                  <circle cx="28" cy="28" r="20" />
                </svg>
              </span>
              <div aria-hidden="true" style={{position: "absolute", left: "14px", bottom: "54px", transform: "rotate(-8deg)"}}>
                <svg width="54" height="63" viewBox="0 0 100 116" fill="none" stroke="#1B1830" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" style={{overflow: "visible"}}>
                  <path d="M18 52 Q6 42 6 30" />
                  <circle cx="6" cy="25" r="5.5" fill="#FFF" />
                  <path d="M82 52 Q94 42 94 30" />
                  <circle cx="94" cy="25" r="5.5" fill="#FFF" />
                  <path d="M42 82 L38 108 L32 108 M58 82 L62 108 L68 108" />
                  <circle cx="50" cy="50" r="36" fill="#8C7DEB" />
                  <circle cx="50" cy="50" r="13" fill="#FFF" />
                  <g style={{transformBox: "fill-box", transformOrigin: "center"}}>
                    <circle cx="40" cy="27" r="7.5" fill="#FFF" />
                    <circle cx="60" cy="27" r="7.5" fill="#FFF" />
                    <circle cx="41" cy="28" r="3.3" fill="#1B1830" stroke="none" />
                    <circle cx="61" cy="28" r="3.3" fill="#1B1830" stroke="none" />
                  </g>
                  <path d="M44 75 Q50 80 56 75" />
                </svg>
              </div>
              <div aria-hidden="true" className="bob" style={{position: "absolute", left: "50%", bottom: "46px", marginLeft: "-54px"}}>
                <svg width="108" height="117" viewBox="0 0 120 130" fill="none" stroke="#1B1830" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{overflow: "visible"}}>
                  <g style={{transformBox: "fill-box", transformOrigin: "100% 100%"}}>
                    <path d="M26 70 Q10 62 9 50" />
                    <circle cx="8" cy="44" r="6" fill="#FFF" />
                  </g>
                  <path d="M94 76 Q108 84 104 96" />
                  <circle cx="104" cy="100" r="5" fill="#FFF" />
                  <path d="M50 100 L46 122 L40 122 M70 100 L74 122 L80 122" />
                  <path d="M24 44 C18 20 44 12 56 28 C66 10 96 16 94 42 C112 50 110 86 92 94 C76 106 40 106 26 96 C8 88 8 52 24 44 Z" fill="#B7ACFA" />
                  <g style={{transformBox: "fill-box", transformOrigin: "center"}}>
                    <circle cx="46" cy="57" r="13.5" fill="#FFF" />
                    <circle cx="74" cy="57" r="13.5" fill="#FFF" />
                    <g>
                      <circle cx="48" cy="57" r="6.3" fill="#1B1830" stroke="none" />
                      <circle cx="76" cy="57" r="6.3" fill="#1B1830" stroke="none" />
                      <circle cx="50" cy="54.5" r="2" fill="#FFF" stroke="none" />
                      <circle cx="78" cy="54.5" r="2" fill="#FFF" stroke="none" />
                    </g>
                  </g>
                  <path d="M36 59 Q46 49 56 59 M64 59 Q74 49 84 59" style={{opacity: "0"}} />
                  <path d="M52 79 Q60 88 68 79" />
                  <path d="M50 77 Q60 93 70 77 Z" fill="#1B1830" style={{opacity: "0"}} />
                  <circle cx="35" cy="74" r="4.5" fill="#F4A6C8" stroke="none" opacity=".8" />
                  <circle cx="85" cy="74" r="4.5" fill="#F4A6C8" stroke="none" opacity=".8" />
                </svg>
              </div>
              <div aria-hidden="true" style={{position: "absolute", right: "12px", bottom: "52px", transform: "rotate(8deg)"}}>
                <svg aria-hidden="true" className="" width="60" height="61" viewBox="0 0 110 112" fill="none" stroke="#1B1830" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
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
              <div style={{position: "absolute", left: "10px", right: "10px", bottom: "10px", height: "34px", borderRadius: "999px", background: "rgba(27,24,48,.6)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", padding: "0 5px 0 12px", fontSize: 'calc(11px * var(--ts, 1))', fontWeight: "600", color: "#E4DFFF"}}>
                <span style={{flex: "none", whiteSpace: "nowrap"}}>
                  Play free · 3 games
                </span>
                <span style={{minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", lineHeight: "24px", height: "24px", padding: "0 9px", borderRadius: "999px", background: "#FFE9A8", color: "#1B1830", display: "block", fontWeight: "800", letterSpacing: ".05em", fontSize: 'calc(10px * var(--ts, 1))'}}>
                  {v.codeLabel}
                </span>
              </div>
            </div>
            <div style={{padding: "8px 12px", borderRadius: "14px", background: "#F6F5FA", fontSize: 'calc(12px * var(--ts, 1))', lineHeight: "1.4", color: "#1B1830"}}>
              {"“₦20,000 is up for grabs on Prime Games 🏆 You could win it just by playing free games. Start here:” "}
              <span style={{color: "#4B3FA8", fontWeight: "600"}}>
                {v.linkShort}
              </span>
            </div>
            <button onClick={v.chShare} className="press" style={{height: "50px", border: "0", borderRadius: "999px", background: v.chShBg, color: v.chShFg, display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: 'calc(15px * var(--ts, 1))', fontWeight: "600", transition: "background-color 200ms, color 200ms"}}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v13M7 8l5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
              </svg>
              {v.chShLabel}
            </button>
            <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px"}}>
              <button onClick={v.chSave} className="press" style={{height: "46px", border: "0", borderRadius: "999px", background: v.chSvBg, color: v.chSvFg, display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", fontSize: 'calc(14px * var(--ts, 1))', fontWeight: "600"}}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 4v12M7 11l5 5 5-5M5 20h14" />
                </svg>
                {v.chSvLabel}
              </button>
              <button onClick={v.chCopy} className="press" style={{height: "46px", border: "0", borderRadius: "999px", background: v.chCpBg, color: v.chCpFg, display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", fontSize: 'calc(14px * var(--ts, 1))', fontWeight: "600"}}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 9h10v10H9zM5 15V5h10" />
                </svg>
                {v.chCpLabel}
              </button>
            </div>
          </div>
        </div>
  );
}
