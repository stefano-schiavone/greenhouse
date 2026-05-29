from serialCommunication import readSerialData
from processData import calculateDailyAverage, calculateMonthlyAverages
from fileOps import writeToNdjson, readFromNdjson, overwriteNdjson
import threading

# Serial lock is used because the previously created thread
# is still using the serial connection
serial_lock = threading.Lock()

def manageData():
  dayOfTheWeek = 0
  while dayOfTheWeek < 7:
    # Repeat for every day of the week
    # Get the 5 samples of the day
    with serial_lock:
      samples = readSerialData()

    # Append them to the initialMeasurements.ndjson 
    writeToNdjson(samples, 'datasets/initialMeasurements.ndjson')

    # Get all measurements
    measurements = readFromNdjson('datasets/initialMeasurements.ndjson')

    # Function to calculate the average for the last 5 measurements
    dailyAverage = calculateDailyAverage(measurements)
    print(dailyAverage)
    # Append the daily average to the dailyAverages.ndjson file
    writeToNdjson(dailyAverage, 'datasets/dailyAverages.ndjson')

    # Increase day of the week
    dayOfTheWeek += 1

  # Get daily averages
  dailyAverages = readFromNdjson('datasets/dailyAverages.ndjson')

  # Use them to divide the last 30 averages in 10 chunks
  monthlyAverages = calculateMonthlyAverages(dailyAverages)
  print("Updated monthly averages")

  # Overwrite the averages of those 10 chunks in monthlyAverages.ndjson
  overwriteNdjson(monthlyAverages, 'datasets/monthlyAverages.ndjson')

  return True
