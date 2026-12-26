// Christmas touch (Pip's cap on the loading page):
// shown 20–31 December on the phone's own date, gone by itself in January.
export const isChristmas = (d: Date = new Date()) => d.getMonth() === 11 && d.getDate() >= 20;
