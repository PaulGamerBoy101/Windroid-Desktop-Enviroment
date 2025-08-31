import subprocess
from flask import Flask, jsonify

app = Flask(__name__)

# Example app list
apps = [
    {"name": "Files", "emoji": "🗂️", "command": "nautilus"},
    {"name": "Browser", "emoji": "🌐", "command": "firefox"},
    {"name": "Settings", "emoji": "⚙️", "command": "gnome-control-center"},
    {"name": "Notes", "emoji": "📝", "command": "gedit"}
]

@app.route("/apps")
def get_apps():
    return jsonify(apps)

@app.route("/launch/<app_name>")
def launch_app(app_name):
    for app_item in apps:
        if app_item["name"] == app_name:
            subprocess.Popen([app_item["command"]])
            return jsonify({"status":"launched"})
    return jsonify({"status":"not found"}), 404

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000)
