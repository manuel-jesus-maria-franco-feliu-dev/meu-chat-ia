from flask import Flask, render_template

#Cria a aplicação Flask
app = Flask(__name__)

#Rota principal da aplicação
@app.route("/")
def inicio():
    return render_template("index.html")

#Executa o servidor local
if __name__ == "__main__":
    app.run(debug=True)