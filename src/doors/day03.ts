// Türchen 03. `input` = Inhalt von inputs/03.txt (gleich für beide Teile).

export function part1(input: string): string | number {
    let squares = 0
    let map = input.split("\n")
    map.map((line, iMap) => {
        line.split("").map((step, iLine) => {
            if (step === "#") {
                let rest = line.slice(iLine + 1)
                for (let iStep = 0; iStep < rest.length; iStep++) {
                    if (rest[iStep] === "#") {
                        let distance = iStep + 1
                        if (map[iMap + distance]) {
                            if (map[iMap + distance].split("")[iLine] === "#" &&
                                map[iMap + distance].split("")[iLine + distance] === "#") {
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
    return "noch nicht gelöst";
}
