// Türchen 03. `input` = Inhalt von inputs/03.txt (gleich für beide Teile).

export function part1(input: string): string | number {
    let squares = 0
    let lines = input.split("\n")
    lines.forEach((line, iLine) => {
        line.split("").forEach((step, iStep) => {
            if (step === "#") {
                let rest = line.slice(iStep + 1)
                for (let jStep = 0; jStep < rest.length; jStep++) {
                    if (rest[jStep] === "#") {
                        let distance = jStep + 1
                        let lineToCheck = iLine + distance
                        if (lines[iLine + distance]) {
                            if (lines[lineToCheck].split("")[iStep] === "#" &&
                                lines[lineToCheck].split("")[iStep + distance] === "#") {
                                squares += 1
                            }
                        }
                    }
                }
            }
        })
    })
    return squares;
}

export function part2(input: string): string | number {
    let squares = 0
    let lines = input.split("\n")
    lines.forEach((line, iLine) => {
        line.split("").forEach((step, iStep) => {
            if (step === "#") {
                lines.forEach((line2, jLine) => {
                    if (iLine >= jLine) {
                        let rest = line2.slice(iStep + 1)
                        for (let jStep = 0; jStep < rest.length; jStep++) {
                            if (rest[jStep] === "#") {
                                let distanceX = jStep + 1
                                let distanceY = iLine - jLine
                                let x3rdPoint = iStep + distanceY
                                let y3rdPoint = iLine + distanceX
                                if (lines[y3rdPoint] && lines[y3rdPoint - distanceY]) {
                                    if (lines[y3rdPoint].split("")[x3rdPoint] === "#" &&
                                        lines[y3rdPoint - distanceY].split("")[x3rdPoint + distanceX] === "#") {
                                        squares += 1
                                    }
                                }
                            }
                        }

                    }
                })
            }
        })
    })
    return squares
}
