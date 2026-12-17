function servo_full_stop () {
    ContinuousServo.turn_off_motor(DigitalPin.P1)
    ContinuousServo.turn_off_motor(DigitalPin.P2)
}
function set_pulse () {
    pins.servoSetPulse(AnalogPin.P1, 20000)
    pins.servoSetPulse(AnalogPin.P2, 20000)
}
bluetooth.onBluetoothConnected(function () {
	
})
bluetooth.onBluetoothDisconnected(function () {
	
})
input.onButtonPressed(Button.A, function () {
    servo_full_forward()
})
bluetooth.onUartDataReceived(serial.delimiters(Delimiters.NewLine), function () {
    last_line_received = bluetooth.uartReadUntil(serial.delimiters(Delimiters.NewLine))
    last_line_length = last_line_received.length
    if (last_line_received == "R") {
        pins.digitalWritePin(DigitalPin.P1, 1)
    }
    if (last_line_received == "r") {
        pins.digitalWritePin(DigitalPin.P1, 0)
    }
    if (last_line_received == "PING") {
        bluetooth.uartWriteLine("PONG")
    }
    if (last_line_length == 1) {
    	
    }
    if (last_line_length == 2) {
    	
    }
    if ("" == "") {
    	
    }
    if (last_line_received == "8") {
        servo_full_forward()
    }
    if (last_line_received == "5") {
        servo_full_stop()
    }
    if (last_line_received == "2") {
        servo_full_backward()
    }
})
function servo_full_forward () {
    ContinuousServo.spin_other_way_with_speed(AnalogPin.P1, 100)
    ContinuousServo.spin_one_way_with_speed(AnalogPin.P2, 100)
}
input.onButtonPressed(Button.B, function () {
    servo_full_backward()
})
function servo_full_backward () {
    ContinuousServo.spin_one_way_with_speed(AnalogPin.P1, 100)
    ContinuousServo.spin_other_way_with_speed(AnalogPin.P2, 100)
}
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    servo_full_stop()
})
let last_line_length = 0
let last_line_received = ""
bluetooth.startUartService()
bluetooth.setTransmitPower(7)
basic.clearScreen()
basic.forever(function () {
    basic.pause(20)
    pins.digitalWritePin(DigitalPin.P0, 0)
    basic.pause(20)
    pins.digitalWritePin(DigitalPin.P0, 1)
})
