// Christmas touches (Pip's cap on the loading page, the greeting on Home):
// shown 20–31 December on the phone's own date, gone by themselves in January.
export const isChristmas = (d: Date = new Date()) => d.getMonth() === 11 && d.getDate() >= 20;
