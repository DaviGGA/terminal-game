export type Direction = typeof Directions[keyof typeof Directions];

export const Directions = {
    UP: "w",
    LEFT: "a",
    RIGHT: "d",
    DOWN: "s"
} as const

export function isDirection(s: string): s is Direction {
    return (Object.values(Directions) as string[]).includes(s)
}

