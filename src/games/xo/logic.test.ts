import { describe, expect, it } from 'vitest';
import { LINES, emptyBoard, isDraw, legalMoves, nextTurn, play, winner, type Board, type Mark } from './logic';
import { chooseMove } from './ai';
import { canUndo, move, newMatch, nextRound, undo } from './match';
import { CODE_ALPHABET, makeRoomCode } from '../../app/validate';

const B = (s: string): Board => s.replace(/\s/g, '').split('').map((c) => (c === 'X' || c === 'O' ? c : null));

describe('XO rules', () => {
  it('1. winner finds all 8 lines for X and O, with their boxes', () => {
    for (const m of ['X', 'O'] as Mark[]) {
      for (const line of LINES) {
        const b = emptyBoard();
        for (const i of line) b[i] = m;
        expect(winner(b)).toEqual({ mark: m, line: [...line] });
      }
    }
    expect(winner(emptyBoard())).toBeNull();
    expect(winner(B('XOX OXO OXO'))).toBeNull();
  });

  it('2. isDraw is true only for a full board with no winner', () => {
    expect(isDraw(B('XOX XOO OXX'))).toBe(true);
    expect(isDraw(B('XXX OOX OXO'))).toBe(false); // X won
    expect(isDraw(B('XOX XOO OX.'))).toBe(false); // empty box
    expect(isDraw(emptyBoard())).toBe(false);
  });

  it('3. nextTurn: X, then O, then X', () => {
    let b = emptyBoard();
    expect(nextTurn(b)).toBe('X');
    b = play(b, 4, 'X');
    expect(nextTurn(b)).toBe('O');
    b = play(b, 0, 'O');
    expect(nextTurn(b)).toBe('X');
  });

  it('4. play refuses a filled box and returns a new board', () => {
    const b = play(emptyBoard(), 3, 'X');
    expect(() => play(b, 3, 'O')).toThrow();
    expect(() => play(b, 9, 'O')).toThrow();
    const c = play(b, 5, 'O');
    expect(b[5]).toBeNull();
    expect(c[5]).toBe('O');
    expect(legalMoves(c)).toEqual([0, 1, 2, 4, 6, 7, 8]);
  });
});

describe('XO computer', () => {
  it('5. Hard never loses, as X or as O, against every possible sequence of moves', () => {
    let games = 0;
    const explore = (b: Board, ai: Mark) => {
      const w = winner(b);
      if (w) {
        expect(w.mark).toBe(ai);
        games++;
        return;
      }
      if (legalMoves(b).length === 0) {
        games++;
        return;
      }
      const turn = nextTurn(b);
      if (turn === ai) {
        // Try every tie-break the random pick could make.
        const seen = new Set<number>();
        for (const r of [0, 0.2, 0.4, 0.6, 0.8, 0.999]) seen.add(chooseMove(b, ai, 'hard', () => r));
        for (const i of seen) explore(play(b, i, ai), ai);
      } else {
        for (const i of legalMoves(b)) explore(play(b, i, turn), ai);
      }
    };
    explore(emptyBoard(), 'X');
    explore(emptyBoard(), 'O');
    expect(games).toBeGreaterThan(100);
  }, 30_000); // it walks every game: give slow machines time

  it('6. Medium takes an immediate win and blocks a threat (no random move at rand 0.99)', () => {
    const r = () => 0.99;
    // O can win at 2; X threatens 6 too. Win first.
    expect(chooseMove(B('OO. XX. ...'), 'O', 'medium', r)).toBe(2);
    // X threatens the left column at 6. O must block.
    expect(chooseMove(B('XO. X.. ...'), 'O', 'medium', r)).toBe(6);
    // As X: block O's diagonal at 8.
    expect(chooseMove(B('OX. XO. ...'), 'X', 'medium', r)).toBe(8);
    // Nothing urgent: takes the centre.
    expect(chooseMove(B('X.. ... ...'), 'O', 'medium', r)).toBe(4);
  });

  it('7. Easy only returns legal moves', () => {
    for (let n = 0; n < 300; n++) {
      let b = emptyBoard();
      while (!winner(b) && legalMoves(b).length) {
        const t = nextTurn(b);
        const i = chooseMove(b, t, 'easy');
        expect(b[i]).toBeNull();
        b = play(b, i, t);
      }
    }
  });
});

describe('XO match', () => {
  const base = { level: 'easy' as const, first: 'turns' as const, youName: 'Ada', themName: 'Computer' };

  it('8. Undo takes back your move and the computer’s reply (Easy / Medium)', () => {
    let m = newMatch({ ...base, mode: 'computer', youMark: 'X' });
    expect(canUndo(m)).toBe(false);
    m = move(m, 0); // you
    m = move(m, 4); // computer
    m = move(m, 8); // you
    m = move(m, 2); // computer
    m = undo(m);
    expect(m.history).toEqual([0, 4]);
    expect(m.board[8]).toBeNull();
    expect(m.board[2]).toBeNull();
    expect(nextTurn(m.board)).toBe('X');

    // Playing O: the computer's opening move stays.
    let o = newMatch({ ...base, level: 'medium', mode: 'computer', youMark: 'O' });
    o = move(o, 4);
    expect(canUndo(o)).toBe(false);
    o = move(o, 0);
    o = move(o, 8);
    o = undo(o);
    expect(o.history).toEqual([4]);

    // Not vs Hard.
    let h = newMatch({ ...base, level: 'hard', mode: 'computer', youMark: 'X' });
    h = move(move(h, 0), 4);
    expect(canUndo(h)).toBe(false);

    // Same phone: one move.
    let s = newMatch({ ...base, mode: 'samePhone', themName: 'Bo', youMark: 'X' });
    s = move(move(s, 0), 4);
    s = undo(s);
    expect(s.history).toEqual([0]);
  });

  it('9. With "Take turns" the starter alternates each round; with "Me" you are always X', () => {
    let m = newMatch({ ...base, mode: 'computer', youMark: 'X' });
    const starters: string[] = [];
    for (let r = 0; r < 4; r++) {
      starters.push(m.you.mark === 'X' ? 'you' : 'them');
      m = nextRound(m);
    }
    expect(starters).toEqual(['you', 'them', 'you', 'them']);
    expect(m.round).toBe(5);

    let me = newMatch({ ...base, first: 'me', mode: 'computer', youMark: 'X' });
    me = nextRound(nextRound(me));
    expect(me.you.mark).toBe('X');
  });

  it('scores a win, a loss and a draw', () => {
    let m = newMatch({ ...base, mode: 'computer', youMark: 'X' });
    for (const i of [0, 3, 1, 4, 2]) m = move(m, i);
    expect(m.result).toEqual({ kind: 'win', line: [0, 1, 2] });
    expect(m.score).toEqual({ you: 1, them: 0, draws: 0 });
    expect(move(m, 8)).toBe(m); // finished round ignores taps
    m = nextRound(m); // you are O now
    for (const i of [0, 3, 1, 4, 2]) m = move(m, i);
    expect(m.result?.kind).toBe('lose');
    m = nextRound(m);
    for (const i of [0, 1, 2, 4, 3, 5, 7, 6, 8]) m = move(m, i);
    expect(m.result).toEqual({ kind: 'draw' });
    expect(m.score).toEqual({ you: 1, them: 1, draws: 1 });
  });

  it('10. room codes never use 0, O, 1, I or L', () => {
    for (const ch of '0O1IL') expect(CODE_ALPHABET.includes(ch)).toBe(false);
    for (let n = 0; n < 500; n++) expect(makeRoomCode()).toMatch(/^[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{4}$/);
  });
});
