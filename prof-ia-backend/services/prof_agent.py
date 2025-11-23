from dotenv import load_dotenv
import os
load_dotenv()

from langchain_openai import ChatOpenAI

api_key = os.getenv("OPENAI_API_KEY")

llm = ChatOpenAI(
    model="gpt-4.1",
    api_key=api_key
)

def expliquer_concept(question: str):
    prompt = f"""
    Tu es un professeur d'informatique.
    Explique très simplement et clairement :
    {question}
    """
    return llm.invoke(prompt).content
