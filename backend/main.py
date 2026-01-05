from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.chat import router as chat_router
from routes.eligibility import router as eligibility_router

app = FastAPI(title="NELFUND AI | Nadi Solutions")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(chat_router)        # /chat
app.include_router(eligibility_router) # /eligibility

@app.get("/")
def root():
    return {"message": "NELFUND AI API Running"}
