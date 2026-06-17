from flask import Flask, render_template
import requests

app = Flask(__name__)

@app.route('/')

def homepage():
    url = "https://randomuser.me/api/?results=10"

    response = requests.get(url)

    data = response.json()

    users = []

    for user in data["results"]:
        users.append({
            "name": f"{user['name']['first']} {user['name']['last']}",
            "email": user["email"],
            "photo": user["picture"]["large"]
        })

    return render_template(
        "index.html",
        users=users
    )


if __name__ == '__main__':
    app.run(debug=True)