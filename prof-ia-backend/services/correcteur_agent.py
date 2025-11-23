from dotenv import load_dotenv
import os
load_dotenv()

from langchain_openai import ChatOpenAI


api_key = os.getenv("OPENAI_API_KEY")

llm = ChatOpenAI(
    model="gpt-4.1",
    api_key=api_key
)

def corriger_code(code: str):
    prompt = f"""
    Tu es un correcteur expert en programmation.
    Analyse ce code, trouve les erreurs et propose une version corrigée.
    Explique chaque correction simplement.
    
    Code à analyser :
    {code}
    """
    return llm.invoke(prompt).content
