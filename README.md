# AquaSCADA Pro

<p align="center">
  <img src="static/images/logo.svg" width="120" alt="AquaSCADA Pro">
</p>

**Industrial Automation & SCADA Simulation Platform**

Developed by PURP.CO | Version 1.0.0

![Version](https://img.shields.io/badge/version-1.0.0-purple)
![Python](https://img.shields.io/badge/Python-3-blue)
![Tests](https://img.shields.io/badge/Tests-6%20Passed-brightgreen)

## Overview

AquaSCADA Pro is an educational SCADA simulation platform
that demonstrates the operation of a virtual water treatment plant.

## Features

- Real-time SCADA dashboard
- Dynamic reservoir simulation
- Industrial equipment visualization
- Live WebSocket telemetry
- SQLite historian
- Water quality monitoring
- Alarm monitoring
- Historical trends
- CSV report generation
- Operator training sandbox
- Custom PURP.CO branding

## Technology Stack

Python, FastAPI, Uvicorn, WebSockets, SQLite,
HTML5, CSS3 and JavaScript.

## System Architecture

```mermaid
flowchart TD
    A[Virtual Process Engine] --> B[FastAPI Backend]
    B --> C[WebSocket Telemetry]
    C --> D[SCADA Dashboard]
    B --> E[SQLite Historian]
    E --> F[CSV Reports]
```

## Installation

```bash
git clone https://github.com/404-mercy-not-found/AquaSCADA-Pro.git
cd AquaSCADA-Pro
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --host 127.0.0.1 --port 8000
```

Open http://127.0.0.1:8000 in your browser.

## Testing

```bash
python3 -m unittest discover -s tests -v
```

- Six unit tests passed.
- Ten manual functional checks passed.

## Disclaimer

This software is intended for educational simulation.
It is not designed to control real industrial infrastructure
or safety-critical equipment.

## Developer

PURP.CO

https://github.com/404-mercy-not-found
