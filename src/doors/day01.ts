// Türchen 01. `input` = Inhalt von inputs/01.txt (gleich für beide Teile).

export function part1(input: string): string | number {
  let result = 0
  const inputs = input.split("\n")
  let countedInputs= new Map<string,number>()
  inputs.forEach((id, i) => {
    countedInputs.set(id,(countedInputs.get(id)??0) + 1)
  })
  let inputsByQuant = countedInputs.entries().toArray().sort((a, b) => b[1] - a[1])

  result = Number(inputsByQuant[0][0])*Number(inputsByQuant[1][0])*Number(inputsByQuant[2][0])
  return result
}

export function part2(input: string): string | number {
  let result = 0
  const inputs = input.split("\n")
  let countedInputs= new Map<string,number>()
  inputs.forEach((id, i) => {
    countedInputs.set(id,(countedInputs.get(id)??0) + 1)
  })
  let inputsByQuant = countedInputs.entries().toArray().sort((a, b) => a[1] - b[1])

  result = Number(inputsByQuant[0][0])*Number(inputsByQuant[1][0])*Number(inputsByQuant[2][0])
  return result
}
