// Türchen 05. `input` = Inhalt von inputs/05.txt (gleich für beide Teile).

type button = {
    buttonType: "number" | "multiply" | "divide" | "change" | "oct" | "delete" | undefined
    buttonValue: number | undefined
    buttonArg: number | undefined
}
const makeAction = (button: button, number: number) => {
    switch (button.buttonType) {
        case "number":
            return buttonFunctions.number(number, button.buttonValue ?? 0)

        case "delete":
            return buttonFunctions.backspace(number)

        case "divide":
            return buttonFunctions.divide(number, button.buttonValue ?? 0)

        case "multiply":
            return buttonFunctions.multiply(number, button.buttonValue ?? 0)

        case "change":
            return buttonFunctions.change(number, button.buttonValue ?? 0, button.buttonArg ?? 0)

        case "oct":
            return buttonFunctions.oct(number)

        default:
            return 0

    }
}
const buttonFunctions = {
    "number": (start: number, value: number,) => {
        if (start === 0) {
            return value
        } else {
            const result = Number(String(start) + String(value));
            if (result.toString().length > 4) {
                return start
            }
            return result
        }
    },
    "multiply": (start: number, value: number,) => {
        const result = start * value
        if (result.toString().length > 4) {
            return start
        }
        return result
    },
    "divide": (start: number, value: number,) => {
        const result = Math.floor(start / value)
        if (result.toString().length > 4) {
            return start
        }
        return result
    },
    "change": (start: number, value: number, arg: number,) => {
        const result = Number(String(start).replaceAll(String(value), String(arg)));
        if (result.toString().length > 4) {
            return start
        }
        return result
    },
    "backspace": (start: number,) => {
        if (String(start).length === 1) return 0
        return Number(String(start).slice(0, start.toString().length - 1));
    },
    "oct": (start: number,) => {
        const result = Number(start.toString(8))
        if (result.toString().length > 4) {
            return start
        }
        return result
    }
}

export function part1(input: string): string | number {
    const buttonInputs = input.split(' ');
    const buttons = buttonInputs.map((buttonInput) => {
        const buttonString = buttonInput.replace("[", "").replace("]", "");
        const button: button = {
            buttonType: undefined,
            buttonValue: undefined,
            buttonArg: undefined,
        }
        if (buttonString.length === 1) {
            button.buttonType = "number"
            button.buttonValue = Number(buttonString);
        } else {
            switch (buttonString[0]) {
                case "b":
                    button.buttonType = "delete"
                    break
                case "*":
                    button.buttonType = "multiply"
                    button.buttonValue = Number(buttonString[1]);
                    break
                case "/":
                    button.buttonType = "divide"
                    button.buttonValue = Number(buttonString[1]);
                    break
                case "o":
                    button.buttonType = "oct"
                    break
                default:
                    button.buttonType = "change"
                    button.buttonValue = Number(buttonString[0]);
                    button.buttonArg = Number(buttonString[buttonString.length - 1]);

            }
        }
        return button;
    })
    const set = new Set<number>()
    buttons.filter((button) => {
        return button.buttonType === "number" || button.buttonValue === 0 && button.buttonType === "change"
    }).forEach(button1 => {
        buttons.filter((button) => {
            return button.buttonType !== "delete"
        }).forEach(button2 => {
            buttons.forEach(button3 => {


                let number = 0
                number = makeAction(button1, number)
                number = makeAction(button2, number)
                number = makeAction(button3, number)
                set.add(number)
            })

        })
    })
    let result = 0
    set.forEach(number => {
        result += number
    })

    return result;
}

export function part2(input: string): string | number {
    const buttonInputs = input.split(' ');
    const buttons = buttonInputs.map((buttonInput) => {
        const buttonString = buttonInput.replace("[", "").replace("]", "");
        const button: button = {
            buttonType: undefined,
            buttonValue: undefined,
            buttonArg: undefined,
        }
        if (buttonString.length === 1) {
            button.buttonType = "number"
            button.buttonValue = Number(buttonString);
        } else {
            switch (buttonString[0]) {
                case "b":
                    button.buttonType = "delete"
                    break
                case "*":
                    button.buttonType = "multiply"
                    button.buttonValue = Number(buttonString[1]);
                    break
                case "/":
                    button.buttonType = "divide"
                    button.buttonValue = Number(buttonString[1]);
                    break
                case "o":
                    button.buttonType = "oct"
                    break
                default:
                    button.buttonType = "change"
                    button.buttonValue = Number(buttonString[0]);
                    button.buttonArg = Number(buttonString[buttonString.length - 1]);

            }
        }
        return button;
    })
    const set = new Set<number>([0])
    const open: number[] = [0]

    while (open.length > 0) {
        const current = open.pop()!

        buttons.forEach((button) => {
            const newNumber = makeAction(button, current)

            if (!set.has(newNumber)) {
                set.add(newNumber)
                open.push(newNumber)
            }
        })
    }

    let result = 0
    set.forEach(number => {
        result += number
    })

    return result;
}
