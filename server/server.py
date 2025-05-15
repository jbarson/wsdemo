import asyncio
import websockets
import random
import json

async def send_random_number(websocket):
    while True:
        random_number = random.randint(1, 100)
        await websocket.send(json.dumps({"value": random_number}))
        await asyncio.sleep(10)

async def main():
    async with websockets.serve(send_random_number, "localhost", 8765):
        print("WebSocket server started on ws://localhost:8765")
        await asyncio.Future()  # run forever

if __name__ == "__main__":
    asyncio.run(main())