from fastapi import WebSocket

class ConnectionManager:
    def __init__(self):
        self.active_connections: list[WebSocket] = []
    
    # This function is used to connect the websocket client to the server and add it to the active connections list and this is a coroutine function because it is an asynchronous function that will be called when a client connects to the websocket server
    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)


    # This function is used to send a message to all the active connections of the websocket clients and this is a coroutine function because it is an asynchronous function that will be called when a message is received from a client and it will broadcast the message to all the connected clients
    async def broadcast(self, message: str):
        for connection in self.active_connections:
            await connection.send_text(message)