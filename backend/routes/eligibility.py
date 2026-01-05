from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.chat import router as chat_router
from routes.eligibility import router as eligibility_router

app = FastAPI(title="NELFUND AI | Nadi Solutions")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(chat_router, prefix="/chat")
app.include_router(eligibility_router, prefix="/eligibility")

@app.get("/")
def root():
    return {"message": "API running"}
