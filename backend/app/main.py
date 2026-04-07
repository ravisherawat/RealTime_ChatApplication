from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from app.websocket.manager import ConnectionManager

app = FastAPI()
manager = ConnectionManager()

@app.get("/")
async def read_root():
    return {"Hello": "World"}


@app.websocket("/websocket")
async def websocket_endpoint(websocket: WebSocket):

    # Connect the websocket client to the server and add it to the active connections list
    await manager.connect(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            await manager.broadcast(f"Message: {data}")
    except WebSocketDisconnect:
        pass
    finally:
        manager.disconnect(websocket)