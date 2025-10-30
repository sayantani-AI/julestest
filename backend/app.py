from flask import Flask
from flask_cors import CORS
import random
import time

app = Flask(__name__)
CORS(app)

# In-memory database
network_flows = []

def generate_mock_flow():
    """Generates a mock network flow."""
    return {
        "id": len(network_flows) + 1,
        "src_ip": f"192.168.1.{random.randint(1, 254)}",
        "dest_ip": f"10.0.0.{random.randint(1, 254)}",
        "protocol": random.choice(["TCP", "UDP"]),
        "port": random.randint(1024, 65535),
        "timestamp": time.time()
    }

@app.route('/api/flows')
def get_flows():
    # Add a new flow to simulate real-time data
    if len(network_flows) < 20: # Keep the list from growing indefinitely
        network_flows.append(generate_mock_flow())
    return {"flows": network_flows}

if __name__ == '__main__':
    # Initialize with a few flows
    for _ in range(5):
        network_flows.append(generate_mock_flow())
    app.run(debug=True)
