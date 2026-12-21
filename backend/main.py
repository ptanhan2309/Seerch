import logging

from dotenv import load_dotenv
load_dotenv()

# Hiện log của backend trong terminal chạy uvicorn
logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from chat import ask, MODELS
from hint_manager import get_hint_status, consume_hint

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://seerch-2309a.web.app"
    ],
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)


class ChatIn(BaseModel):
    message: str = Field(min_length=1, max_length=200)
    page: str = Field(default="", max_length=20)
    run_id: str = Field(min_length=1, max_length=64)


@app.get("/health")
def health():
    return {
        "ok": True,
        "models": MODELS
    }


@app.get("/hints/{run_id}")
def hint_status(run_id: str):
    return get_hint_status(run_id)



@app.post("/chat")
def chat_endpoint(body: ChatIn):
    status = get_hint_status(body.run_id)

    result = ask(
        message=body.message,
        page=body.page,
        hints_remaining=status["hints_remaining"]
    )

    # Gemini không phản hồi: sử dụng câu trả lời dự phòng.
    if result is None:
        return {
            "reply": "Gemini đang bận xử lý đống suy nghĩ của nó. Tự xoay xở một chút đi con gà!",
            "type": "chat",
            "hint_status": status
        }

    # Chỉ trừ lượt nếu Gemini phân loại phản hồi là hint.
    if result["type"] == "hint":
        consumed = consume_hint(body.run_id)

        # Người chơi có thể đã sử dụng lượt cuối ở một yêu cầu khác.
        if not consumed:
            result = ask(
                message=body.message,
                page=body.page,
                hints_remaining=0
            )

            if result is None:
                result = {
                    "type": "refusal",
                    "reply": "Hết lượt gợi ý rồi nhé. Tự suy nghĩ đi con gà!"
                }

            elif result["type"] == "hint":
                result = {
                    "type": "refusal",
                    "reply": "Hết lượt gợi ý rồi nhé. Tự suy nghĩ đi con gà!"
                }

    status = get_hint_status(body.run_id)

    return {
        "reply": result["reply"],
        "type": result["type"],
        "hint_status": status
    }