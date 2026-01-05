# services/vectorstore.py

import os
from langchain_openai import OpenAIEmbeddings
from langchain_chroma import Chroma
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from config import DATA_DIR, VECTOR_DB_DIR

def initialize_vectorstore():
    # Load all PDF documents from DATA_DIR
    docs = []
    for filename in os.listdir(DATA_DIR):
        if filename.endswith(".pdf"):
            loader = PyPDFLoader(os.path.join(DATA_DIR, filename))
            loaded_docs = loader.load()
            docs.extend(loaded_docs)

    if not docs:
        raise ValueError(f"No documents found in {DATA_DIR}. Please add PDFs to initialize vectorstore.")

    # Split documents into chunks
    splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)
    split_docs = splitter.split_documents(docs)

    # Initialize embeddings
    embeddings = OpenAIEmbeddings(model="text-embedding-3-small")

    # Initialize Chroma vectorstore
    vectorstore = Chroma.from_documents(
        documents=split_docs,
        embedding=embeddings,
        persist_directory=VECTOR_DB_DIR
    )

    vectorstore.persist()
    return vectorstore

# Initialize once
retriever = initialize_vectorstore()
