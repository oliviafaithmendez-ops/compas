let Degrees = 0
basic.forever(function () {
    Degrees = input.compassHeading()
    if (Degrees == 0) {
        basic.showString("N")
    } else if (Degrees < 90) {
        basic.showString("NE")
    } else if (Degrees == 90) {
        basic.showString("E")
    } else if (Degrees < 180) {
        basic.showString("SE")
    } else if (Degrees == 180) {
        basic.showString("S")
    } else if (Degrees < 270) {
        basic.showString("SW")
    } else if (Degrees == 270) {
        basic.showString("W")
    } else {
        basic.showString("NW")
    }
})
