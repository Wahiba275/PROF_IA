from dotenv import load_dotenv
load_dotenv()

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from models.schemas import UserRequest
from services.prof_agent import expliquer_concept
from services.correcteur_agent import corriger_code
from services.exercice_agent import generer_exercice

app = FastAPI()


origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "*"  
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/chat")
def chat(req: UserRequest):

    if req.code and len(req.code.strip()) > 0:
        result = corriger_code(req.code)
    elif "exercice" in req.message.lower() or "exo" in req.message.lower():
        result = generer_exercice(req.message)
    else:
        result = expliquer_concept(req.message)

    return {"response": result}
