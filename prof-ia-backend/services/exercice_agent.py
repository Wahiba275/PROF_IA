from dotenv import load_dotenv
import os
load_dotenv()

from langchain_openai import ChatOpenAI

api_key = os.getenv("OPENAI_API_KEY")

llm = ChatOpenAI(
    model="gpt-4.1",
    api_key=api_key
)

def generer_exercice(theme: str):
    prompt = f"""
    Génère un exercice de niveau moyen sur le thème :
    {theme}
    
    Donne :
    - l’énoncé
    - la correction détaillée
    - un exemple d'exécution
    """
    return llm.invoke(prompt).content
