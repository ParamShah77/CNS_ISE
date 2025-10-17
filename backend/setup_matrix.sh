#!/bin/bash

# Matrix Synapse Setup Script
echo "Setting up Matrix Synapse locally..."

# Create Synapse directory
mkdir -p /app/matrix-synapse
cd /app/matrix-synapse

# Install Synapse
pip install matrix-synapse

# Generate configuration
python -m synapse.app.homeserver \
    --server-name localhost \
    --config-path homeserver.yaml \
    --generate-config \
    --report-stats=no

# Update configuration for local development
sed -i 's/enable_registration: false/enable_registration: true/' homeserver.yaml
sed -i 's/#enable_registration_without_verification: false/enable_registration_without_verification: true/' homeserver.yaml

echo "Matrix Synapse configured successfully!"
echo "To start Synapse: python -m synapse.app.homeserver -c /app/matrix-synapse/homeserver.yaml"
echo "Synapse will run on http://localhost:8008"