import asyncio
from contextlib import asynccontextmanager, suppress
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from engine.plant import plant
from engine.historian import init_db, save_reading

async def simulation_loop():
    counter = 0

    while True:
        data = plant.update()
        counter += 1

        if counter >= 5:
            await save_reading(data)
            counter = 0

        await asyncio.sleep(1)

@asynccontextmanager
async def lifespan(app):
    await init_db()
    task = asyncio.create_task(simulation_loop())

    try:
        yield
    finally:
        task.cancel()
        with suppress(asyncio.CancelledError):
            await task

app = FastAPI(
    title="AquaSCADA Pro",
    version="1.0.0",
    lifespan=lifespan
)

app.mount("/static", StaticFiles(directory="static"), name="static")

@app.get("/")
async def home():
    return FileResponse("templates/index.html")

@app.get("/api/status")
async def status():
    return plant.snapshot()

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()

    try:
        while True:
            await websocket.send_json(plant.snapshot())
            await asyncio.sleep(1)
    except WebSocketDisconnect:
        pass
from engine.reports import router
app.include_router(router)
