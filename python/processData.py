def calculateDailyAverage(measurements):
  # Get the five most recent measurements
  chunk = measurements[-5:]

  dailyAverage = {}
  # Get the one value of daily average
  if len(chunk) == 5:
    sumTemperature = sumLight = sumHumidity = 0
    thirdMeasurementTimestamp = chunk[2]['timestamp']

    # Get the sums for each sensor
    for measurement in chunk:
      sumTemperature += measurement['temperature']
      sumLight += measurement['light']
      sumHumidity += measurement['humidity']

    # Calculate average
    averageTemperature = sumTemperature / 5
    averageLight = sumLight / 5
    averageHumidity = sumHumidity / 5

    dailyAverage = {
      'averageTemperature': round(averageTemperature, 1),
      'averageLight': round(averageLight, 1),
      'averageHumidity': round(averageHumidity, 1),
      'timestamp': thirdMeasurementTimestamp
    }

  return dailyAverage

def calculateMonthlyAverages(measurements):
  # Get the thirty most recent measurements
  measurements = measurements[-30:]
  monthlyResults = []

  for i in range(0, len(measurements), 3):
    chunk = measurements[i:i+3]
    if len(chunk) > 0:
      sumTemperature = sumLight = sumHumidity = 0
      timestamp = chunk[1]['timestamp']

      for measurement in chunk:
        sumTemperature += measurement['averageTemperature']
        sumLight += measurement['averageLight']
        sumHumidity += measurement['averageHumidity']

      averageTemperature = sumTemperature / 3
      averageLight = sumLight / 3
      averageHumidity = sumHumidity / 3

      monthlyResults.append({
        'averageTemperature': round(averageTemperature, 1),
        'averageLight': round(averageLight, 1),
        'averageHumidity': round(averageHumidity, 1),
        'timestamp': timestamp
      })

  return monthlyResults
