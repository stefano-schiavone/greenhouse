import serial
from datetime import datetime

def readSerialData(port="/dev/tty.usbserial-130", baudrate=9600, timeout=1):
  # Initialize serial connection
  conn = serial.Serial(port, baudrate=baudrate, timeout=timeout)
  measurements = []

  # Read data from serial until interrupted or an error occurs
  # Or until the fifth measurement of the day is recorded
  try:
    sampleCounter = 0
    while True:
      try:
        charactersInSerial = conn.inWaiting()

        if charactersInSerial > 0:
          # Read message
          message = conn.readline().decode().strip()
          # Get current time
          currentTime = datetime.now().strftime('%Y-%m-%d %H:%M:%S')

          temperature = light = humidity = None
          
          # Split the message by comma to get temperature, light, and humidity values
          data = message.split(",")

          # Make sure we received three values
          if len(data) == 3:
            # Convert the split strings to float values
            temperature = float(data[0])
            light = float(data[1])
            humidity = float(data[2])
          else:
            print(f"Received unknown message: {message}")
            continue

          sample = {
            "temperature": temperature,
            "light": light,
            "humidity": humidity,
            "timestamp": currentTime
          }
          sampleCounter += 1
          measurements.append(sample)

          if sampleCounter == 5:
            break

      # ctrl + c is pressed
      except KeyboardInterrupt:
        print("Program stopped.")
        break
      # Error reading
      except Exception as e:
        print(f"Error reading from serial: {e}")

  finally:
    conn.close()

  return measurements
