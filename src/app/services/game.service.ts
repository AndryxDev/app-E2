import { Injectable } from '@angular/core';

export interface RoundSummary {
  round: number;
  score1: number;
  score2: number;
  total1: number;
  total2: number;
  leader: 1 | 2;
  lead: number;
}

export interface GameResult {
  winner: 1 | 2;
  maxLead: number;
  rounds: RoundSummary[];
}

@Injectable({ providedIn: 'root' })
export class GameService {
  calculateFromText(content: string): GameResult {
    const lines = content
      .trim()
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);

    if (lines.length < 2) {
      throw new Error('El archivo debe contener al menos el número de rondas y una línea de puntajes.');
    }

    const expectedRounds = Number(lines[0]);
    if (!Number.isInteger(expectedRounds) || expectedRounds <= 0) {
      throw new Error('La primera línea debe ser un entero positivo con el número de rondas.');
    }

    const scoreLines = lines.slice(1);
    if (scoreLines.length !== expectedRounds) {
      throw new Error(
        `Se esperaban ${expectedRounds} rondas, pero el archivo contiene ${scoreLines.length}.`,
      );
    }

    let total1 = 0;
    let total2 = 0;
    let maxLead = 0;
    let winner: 1 | 2 = 1;
    const rounds: RoundSummary[] = [];

    for (let i = 0; i < scoreLines.length; i++) {
      const parts = scoreLines[i].split(/\s+/);
      if (parts.length !== 2) {
        throw new Error(`La ronda ${i + 1} debe tener exactamente dos puntajes separados por espacio.`);
      }

      const score1 = Number(parts[0]);
      const score2 = Number(parts[1]);

      if (!Number.isFinite(score1) || !Number.isFinite(score2)) {
        throw new Error(`Los puntajes de la ronda ${i + 1} deben ser números válidos.`);
      }

      total1 += score1;
      total2 += score2;

      const leader: 1 | 2 = total1 >= total2 ? 1 : 2;
      const lead = Math.abs(total1 - total2);

      if (lead > maxLead) {
        maxLead = lead;
        winner = leader;
      }

      rounds.push({
        round: i + 1,
        score1,
        score2,
        total1,
        total2,
        leader,
        lead,
      });
    }

    return { winner, maxLead, rounds };
  }
}
