# Greenhouse Monitoring System

A full-stack IoT project that monitors greenhouse environmental conditions in real time using an Arduino and a Python/Flask web dashboard.

Built as a first-semester university orientation project.

---

## Overview

An Arduino reads temperature, humidity, and light levels from physical sensors and sends the data over serial to a Flask server. The server processes the samples, computes daily and monthly averages, and serves them to a browser dashboard with live-updating Chart.js charts.

The system simulates a week of data in accelerated time: every 5 serial samples are treated as one day, 7 days fill a weekly chart, and every 30 daily averages are compressed into a monthly view.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Microcontroller | Arduino (C++) |
| Sensors | DHT11 (temp/humidity), LDR (light) |
| Backend | Python 3, Flask, pySerial |
| Data storage | NDJSON flat files |
| Frontend | HTML, CSS, JavaScript, Chart.js |

---

## Architecture

```
Arduino ──serial──▶ Flask server ──▶ NDJSON files
                         │
                         ▼
                   Web dashboard (Chart.js)
```

**Data pipeline:**
1. Arduino sends `temperature,light,humidity` over serial every 500 ms
2. Server collects 5 samples → computes a daily average → appends to `dailyAverages.ndjson`
3. After 7 days, the 30 most recent daily averages are chunked into 10 → appended to `monthlyAverages.ndjson`
4. The frontend polls `/thread-status` and re-renders charts when new data is available

---

## Project Structure

```
Greenhouse/
├── arduino/
│   ├── arduino.ino        # Main sketch — reads sensors, sends CSV over serial
│   ├── DHT11.cpp/.h       # DHT11 driver
│   └── .vscode/
├── python/
│   ├── app.py             # Flask app, thread management
│   ├── routes.py          # Blueprint for serving dataset files
│   ├── serialCommunication.py  # Reads serial port, parses CSV
│   ├── dataManagement.py  # Orchestrates the full data pipeline
│   ├── processData.py     # Average calculations
│   ├── fileOps.py         # NDJSON read/write helpers
│   ├── datasets/          # Runtime data files (NDJSON)
│   ├── static/
│   │   ├── scripts/       # Chart.js visualizations
│   │   └── styles/
│   └── templates/
│       └── dashboard.html
└── venv/
```

---

## Getting Started

### Prerequisites

- Arduino IDE or CLI
- Python 3
- pip

### Install Python dependencies

```zsh
python3 -m pip install flask pyserial
```

Or use the virtual environment:

```zsh
source venv/bin/activate
```

### Flash the Arduino

Open `arduino/arduino.ino` in the Arduino IDE and upload to your board. The sketch expects:
- DHT11 on the default pin (see `DHT11.h`)
- LDR on pin 16

### Run the server

```zsh
cd python
flask run
```

Navigate to `http://localhost:5000`. The dashboard starts a background thread that reads from the serial port and updates the charts automatically.

> **Note:** update the serial port in `serialCommunication.py` (`/dev/tty.usbserial-130`) to match your system.

---

## Dashboard

- **Weekly chart** — daily averages for temperature, light, and humidity across the current week
- **Monthly chart** — 10-point compressed view of the last 30 daily averages
- **Stat cards** — live min/max per metric
