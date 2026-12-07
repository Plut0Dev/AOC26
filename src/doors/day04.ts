// Türchen 04. `input` = Inhalt von inputs/04.txt (gleich für beide Teile).

import {red} from "next/dist/lib/picocolors";

export function part1(input: string): string | number {
    let colors = {
        red: "r",
        green: "g",
        orange: "o",
        yellow: "y",
        blue: "b",
        violet: "v",
    }
    let instructions = 0
    let musterCheck = (laenge: number, text: string) => {
        let muster: string[] = []
        for (let i = 0; i < text.length; i++) {
            const zeichen = text[i]
            const platz = i % laenge

            if (zeichen == "?") {
                continue
            }
            if (muster[platz] === undefined) {
                muster[platz] = zeichen
            }else if (zeichen !== muster[platz]) {
                return false
            }
        }
        return true

    }
    const lines = input.split("\n")
    lines.forEach((line) => {
        for (let i = 0; i < line.length; i++) {
            if (musterCheck(i+1,line )){
                instructions += i+1
                break
            }
        }
    })

    return instructions

}



export function part2(input: string): string | number {
    return "noch nicht gelöst";
}
