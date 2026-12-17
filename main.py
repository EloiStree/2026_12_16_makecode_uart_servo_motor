def on_bluetooth_connected():
    basic.show_leds("""
        # # # # #
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        """)
bluetooth.on_bluetooth_connected(on_bluetooth_connected)

def on_bluetooth_disconnected():
    basic.show_leds("""
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        # # # # #
        """)
bluetooth.on_bluetooth_disconnected(on_bluetooth_disconnected)

def on_uart_data_received():
    global last_line_received, last_line_length
    last_line_received = bluetooth.uart_read_until(serial.delimiters(Delimiters.NEW_LINE))
    last_line_length = len(last_line_received)
    if last_line_received == "R":
        pins.digital_write_pin(DigitalPin.P1, 1)
    if last_line_received == "r":
        pins.digital_write_pin(DigitalPin.P1, 0)
    if last_line_received == "PING":
        bluetooth.uart_write_line("PONG")
    if last_line_length == 1:
        pass
    if last_line_length == 2:
        pass
    if "" == "":
        pass
bluetooth.on_uart_data_received(serial.delimiters(Delimiters.NEW_LINE),
    on_uart_data_received)

last_line_length = 0
last_line_received = ""
bluetooth.start_uart_service()
bluetooth.set_transmit_power(7)
basic.show_leds("""
    . . . . .
    . . . . .
    # # # # #
    . . . . .
    . . . . .
    """)

def on_forever():
    basic.pause(20)
    pins.digital_write_pin(DigitalPin.P0, 0)
    basic.pause(20)
    pins.digital_write_pin(DigitalPin.P0, 1)
basic.forever(on_forever)
