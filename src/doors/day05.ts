// Türchen 05. `input` = Inhalt von inputs/05.txt (gleich für beide Teile).

type button = {
    buttonType: "number" | "multiply" | "divide" | "change" | "oct" | "delete" | undefined
    buttonValue: number | undefined
    buttonArg: number | undefined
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
    const buttonFunctions = {
        "number": (start: number, value: number) => {
            if (start === 0) {
                return value
            } else {
                return Number(String(start) + String(value));
            }
        },
        "multiply": (start: number, value: number) => {
            return start*value
        },
        "divide": (start: number, value: number) => {
            return Math.floor(start/value)
        },
        "change": (start: number, value: number, arg:number) => {
            return Number(String(start).replaceAll(String(value), String(arg)));
        },
        "backspace": (start:number)=>{
        if (String(start).length === 1)return 0
            return Number(String(start).slice(0, start.toString().length-1));
        },
        "oct": (start:number) => {
            return Number(start.toString(8))
        }
    }

    const set = new Set<number>()
    buttons.filter((button)=>{
        return button.buttonType === "number" || button.buttonValue === 0 && button.buttonType === "change"
    }).forEach(button1 => {
        buttons.filter((button)=>{
            return button.buttonType !== "delete"
        }).forEach(button2 => {
            buttons.forEach(button3 => {
                let number = 0
                const makeAction = (button:button) => {
                   switch (button.buttonType) {
                       case "number":
                           number = buttonFunctions.number(number, button.buttonValue??0)
                           break
                       case "delete":
                           number = buttonFunctions.backspace(number)
                           break
                       case "divide":
                           number = buttonFunctions.divide(number, button.buttonValue??0)
                           break
                       case "multiply":
                           number = buttonFunctions.multiply(number, button.buttonValue??0)
                           break
                       case "change":
                           number = buttonFunctions.change(number, button.buttonValue??0, button.buttonArg??0)
                           break
                       case "oct":
                           number = buttonFunctions.oct(number)
                           break
                       default:

                   }
                }

                makeAction(button1)
                makeAction(button2)
                makeAction(button3)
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
    return "noch nicht gelöst";
}
