import type { Match } from "./types";


export function rotate90(arr: Match[]): Match[] {
    return [
        arr[6],
        arr[7],
        arr[0],
        arr[1],
        arr[2],
        arr[3],
        arr[4],
        arr[5],
    ];
}

export function flipX(arr: Match[]): Match[] {
    return [
        arr[0], 
        arr[7], 
        arr[6], 
        arr[5], 
        arr[4], 
        arr[3], 
        arr[2], 
        arr[1], 
    ];
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}