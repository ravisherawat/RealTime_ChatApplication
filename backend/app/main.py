from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from app.websocket.manager import ConnectionManager

app = FastAPI()
manager = ConnectionManager()

@app.get("/")
async def read_root():
    return {"Hello": "World"}

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):

    """
    This function handles WebSocket connections at the "/ws" endpoint. When a client connects, it accepts the connection and enters a loop to listen for incoming messages. When a message is received, it broadcasts the message to all connected clients. If the client disconnects, it catches the WebSocketDisconnect exception and removes the client from the connection manager.
    """

    print("🔥 WebSocket connection attempt")

    # Accept the WebSocket connection
    await manager.connect(websocket)
    print("✅ Connected")

    # this try block will keep the connection alive and listen for incoming messages until the client disconnects
    try:
        # This loop will continue to receive messages from the client until the connection is closed. Each received message is printed to the console and then broadcasted to all connected clients using the connection manager's broadcast method.
        while True:
            data = await websocket.receive_text()
            print("📩 Received:", data)
            await manager.broadcast(data)

    except WebSocketDisconnect:
        print("❌ Disconnected")
        manager.disconnect(websocket)