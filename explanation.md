# HOW IT WORKS

- Instead of implementing a database, I’m using .ndjson files that are sufficient for the data I needed to store (I used .ndjson instead of .json
  because the former has a better python support for appending and reading from it than the latter)
- The arduino is constantly sending measurement samples to the server, the server adds them to initialMeasurements.ndjson.
- Every 5 samples the server calculates their average and adds it to the dailyAverages.ndjson
- The server sends the dailyAverages to the front-end (method is GET) and js visualizes it in a chart
- After the full week is displayed, the server takes the first 30 dailyAverages and calculates a new average every 3 days, so 10 values are added
  to monthlyAverages.ndjson
- The js reloads the page and the month chart is updated according to the new values

It essentially speeds up time to show each day of the week's daily averages
