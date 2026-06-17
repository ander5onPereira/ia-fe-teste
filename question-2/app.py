from flask import Flask, render_template
import requests

# Criação da aplicação Flask
app = Flask(__name__)

# Rota para a página inicial
@app.route('/')

# Função para lidar com a rota da página inicial
def homepage():
    # URL da API para obter usuários aleatórios
    url = "https://randomuser.me/api/?results=10"

    # Fazendo a requisição GET para a API
    response = requests.get(url)

    # Verificando se a requisição foi bem-sucedida
    data = response.json()

    users = []

    # Iterando sobre os resultados da API para extrair as informações dos usuários
    for user in data["results"]:
        users.append({
            "name": f"{user['name']['first']} {user['name']['last']}",
            "email": user["email"],
            "photo": user["picture"]["large"]
        })

    # Renderizando o template com os dados dos usuários
    return render_template(
        "index.html",
        users=users
    )

# Iniciando a aplicação Flask
if __name__ == '__main__':
    app.run(debug=True)