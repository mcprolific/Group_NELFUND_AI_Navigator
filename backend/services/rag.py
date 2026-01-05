# services/rag.py

from langgraph.graph import START, END, StateGraph
from langgraph.prebuilt import ToolNode
from langgraph.checkpoint.memory import MemorySaver
from langchain_openai import ChatOpenAI
from services.vectorstore import retriever

# Initialize LLM
llm = ChatOpenAI(model="gpt-3.5-turbo", temperature=0)

# Example RAG Node
rag_tool = ToolNode(
    name="RAGRetriever",
    description="Retrieves answers from policy documents",
    func=lambda query: retriever.get_relevant_documents(query)
)

# Create a simple LangGraph
graph = StateGraph(START, END)
graph.add_node(rag_tool)

# Memory saver to keep session state
memory = MemorySaver()
