from flask import Flask, render_template, request, jsonify 
from dotenv import load_dotenv
import os
from groq import Groq

load_dotenv()

api_key = os.getenv("GROQ_API_KEY")
if not api_key:
    raise ValueError("Chave da Groq não encontrada no arquivo .env")
client = Groq(api_key=api_key)

#Cria a aplicação Flask
app = Flask(__name__)

#Rota principal da aplicação
@app.route("/")
def inicio():
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat():
    dados = request.get_json()
    mensagem = dados.get("mensagem")
    mensagem = mensagem.strip()

    if mensagem == "": 
        return jsonify({"erro": "Digite uma mensagem."}), 400

    try:
        resposta_ia = client.chat.completions.create(model="openai/gpt-oss-20b",
    messages=[{"role": "user", "content": mensagem}]
)
        resposta = resposta_ia.choices[0].message.content
        return jsonify({"resposta": resposta})
    except Exception as erro:
        return jsonify({"erro": "Não foi possível obter uma resposta da IA."}), 500

#Executa o servidor local
if __name__ == "__main__":
    app.run(debug=True)