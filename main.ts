function checkNumber (board: number[][], graphx: number, graphy: number) {
    for (let y2 = 0; y2 <= graphy; y2++) {
        for (let x2 = 0; x2 <= graphx; x2++) {
            if (board[y2][x2] == 1) {
                return true
            }
        }
    }
    return false
}
function appleSpawn () {
    let x: number;
let y: number;
do {
        x = Math.randomRange(0, 4);
        y = Math.randomRange(0, 4);
    } while (board[y][x] == 1);
board[y][x] = 1
    led.plot(x, y)
}
function direction () {
    if (input.buttonIsPressed(Button.A)) {
        angle += 90
    }
    if (input.buttonIsPressed(Button.B)) {
        angle += 0 - 90
    }
}
let movey = 0
let movex = 0
let board: number[][] = []
board = [
[
0,
0,
0,
0,
0
],
[
0,
0,
0,
0,
0
],
[
0,
0,
0,
0,
0
],
[
0,
0,
0,
0,
0
],
[
0,
0,
0,
0,
0
]
]
let living = true
let angle = 90
let length = 1
basic.forever(function () {
    if (living) {
        if (!(checkNumber(board, 4, 4))) {
            appleSpawn()
        }
    }
})
basic.forever(function () {
    if (angle = 0) {
        movex = -1
        movey = 0
    }
    if (angle = 90) {
        movex = 0
        movey = 1
    }
    if (angle = 180) {
        movex = 1
        movey = 0
    }
    if (angle = 270) {
        movex = 0
        movey = -1
    }
})
