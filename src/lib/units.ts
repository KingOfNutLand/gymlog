import { UserData } from '@/types';

export type Unit = UserData['unit'];

const KG_PER_LB = 0.45359237;

/** Stored kg → display value in the active unit (kg·reps volume converts correctly too). */
export const fromKg = (kg: number, unit: Unit) => (unit === 'kg' ? kg : kg / KG_PER_LB);

/** Typed display value → stored kg. */
export const toKg = (value: number, unit: Unit) => (unit === 'kg' ? value : value * KG_PER_LB);

/** Stored kg → display value, rounded to at most 1 decimal. */
export const fmtWt = (kg: number, unit: Unit) => Math.round(fromKg(kg, unit) * 10) / 10;
