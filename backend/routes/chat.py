from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Optional

from langgraph.graph import StateGraph, START, END
from langgraph.prebuilt import ToolNode
from langgraph.checkpoint.memory import MemorySaver
from langchain_openai import ChatOpenAI

from services.vectorstore import retriever

router = APIRouter()

# -----------------------------
# Pydantic Models
# -----------------------------
class ChatRequest(BaseModel):
    query: str

class ChatResponse(BaseModel):
    role: str = "assistant"
    text: str
    sources: Optional[List[str]] = []

# -----------------------------
# Initialize LLM and LangGraph
# -----------------------------
llm = ChatOpenAI(model="gpt-3.5-turbo", temperature=0)

# ToolNode that uses retriever to get relevant docs
rag_tool = ToolNode(
    name="RAGRetriever",
    description="Retrieves answers from policy documents",
    func=lambda query: retriever.get_relevant_documents(query)
)

# Memory saver for conversation context
memory = MemorySaver()

# StateGraph for the RAG workflow
graph = StateGraph(START, END)
graph.add_node(rag_tool)

# -----------------------------
# Chat Endpoint
# -----------------------------
@router.post("/", response_model=ChatResponse)
def chat_endpoint(payload: ChatRequest):
    """
    Endpoint for AI chat queries using LangGraph RAG.
    """
    # Run query through LangGraph
    output = graph.run(payload.query, memory=memory)

    # Extract answer and sources
    # LangGraph returns messages as a list; extract text
    text = ""
    sources = []
    for msg in output.messages:
        if hasattr(msg, "content"):
            text += msg.content + " "
        if hasattr(msg, "metadata") and "source" in msg.metadata:
            sources.append(msg.metadata["source"])

    return ChatResponse(
        text=text.strip(),
        sources=list(set(sources))  # unique sources
    )
