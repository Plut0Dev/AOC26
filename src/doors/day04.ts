// Türchen 04. `input` = Inhalt von inputs/04.txt (gleich für beide Teile).

const musterCheck = (laenge: number, text: string) => {
    const muster: string[] = []
    for (let i = 0; i < text.length; i++) {
        const zeichen = text[i]
        const platz = i % laenge

        if (zeichen == "?") {
            continue
        }
        if (muster[platz] === undefined) {
            muster[platz] = zeichen
        } else if (zeichen !== muster[platz]) {
            return false
        }
    }
    return true

}

export function part1(input: string): string | number {
    let instructions = 0

    const lines = input.split("\n")
    lines.forEach((line) => {
        for (let i = 0; i < line.length; i++) {
            if (musterCheck(i + 1, line)) {
                instructions += i + 1
                break
            }
        }
    })

    return instructions

}


export function part2(input: string): string | number {
    const code = input.replaceAll("\n", "").toString()
    for (let i = 0; i < code.length; i++) {
        if (musterCheck(i + 1, code)) {
            return i+1
        }
    }
        return "no result"
}
