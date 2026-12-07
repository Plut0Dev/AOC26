// Türchen 02. `input` = Inhalt von inputs/02.txt (gleich für beide Teile).

export function part1(input: string): string | number {
    let program = input.split("")
    let sequence = String("roygbvroygbv")
    let distance = 0
    program.forEach((waypoint, i) => {
        let startPosition = i > 0 ? sequence.indexOf(program[i - 1]) : 0
        let waypointsFromStartPosition = sequence.slice(startPosition + 1)
        distance += waypointsFromStartPosition.indexOf(waypoint) + 1
    })
    return distance
}

export function part2(input: string): string | number {
    let program = input.split("")
    let sequence = String("rvbgyo").split("")
    let steps = new Map()

    program.forEach((waypoint, i) => {
        steps.set(waypoint, steps.get(waypoint) ? steps.get(waypoint) + 1 : 1)
    })
    let filteredSequence = sequence.filter(step => {
        return steps.has(step)
    })

    let betterProgramm = ""
    filteredSequence.forEach((waypoint, i) => {
        for (let j = 0; j < steps.get(waypoint); j++) {
            betterProgramm += waypoint
        }
    })
    return part1(betterProgramm)
}
