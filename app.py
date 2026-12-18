from flask import Flask, render_template, request, jsonify 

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

    resposta = "Recebi sua mensagem"
    return jsonify({"resposta": resposta})



#Executa o servidor local
if __name__ == "__main__":
    app.run(debug=True)