from flask import Flask, render_template, jsonify
from routes import routes
from dataManagement import manageData
import threading

app = Flask(__name__)
app.register_blueprint(routes)

# Global variables to manage the thread and its status
thread = None
stopThread = threading.Event()
thread_complete = False  # Track if the thread is done
status_lock = threading.Lock()  # Lock to manage thread completion status
status = False

# This function is needed to tell the
# separate thread what to run
def runManageData():
  global thread_complete
  global status
  with status_lock:
    thread_complete = False  # Reset status when thread starts
  while not stopThread.is_set():
    # Start processing and managing data
    status = manageData()

@app.route('/')
def dashboard():
  global thread, stopThread

  if thread is None or not thread.is_alive():
    stopThread.clear()
    thread = threading.Thread(target=runManageData)
    thread.start()

  return render_template("dashboard.html")

@app.route('/thread-status')
def thread_status():
  if status:
    # Return the current status of the thread to the frontend
    return jsonify({"complete": status})
