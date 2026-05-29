import json

# append in file
def writeToNdjson(data, filePath):
  try:
    with open(filePath, 'a') as file:
      # Check if data is a list
      if isinstance(data, list):
        for entry in data:
          file.write(json.dumps(entry) + '\n')
      else:
        # If it's a single dictionary, write it directly
        file.write(json.dumps(data) + '\n')
  except Exception as e:
    print(f"Error writing to file: {e}")

# Overwrite the file
def overwriteNdjson(data, filePath):
  try:
    # Open the file in 'w' mode to overwrite the contents
    with open(filePath, 'w') as file:
      for entry in data:
        file.write(json.dumps(entry) + '\n')
  except Exception as e:
    print(f"Error overwriting file: {e}")

def readFromNdjson(filePath):
  measurements = []
  try:
    with open(filePath, 'r') as file:
      for line in file:
        line = line.strip()
        if line.startswith('{') and line.endswith('}'):
          try:
            measurements.append(json.loads(line))
          except json.JSONDecodeError as e:
            print(f"Error decoding JSON: {e} - Line: {line}")
  except Exception as e:
    print(f"Error reading file: {e}")
  
  return measurements
