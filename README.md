# 🤖 Meu Chat IA

Aplicação web de conversação com Inteligência Artificial, desenvolvida utilizando Python, Flask, HTML, CSS e JavaScript, com integração à API da Groq.

O projeto tem como finalidade desenvolver um assistente virtual acessível por meio de uma interface web simples, intuitiva e responsiva, permitindo que usuários enviem mensagens e recebam respostas geradas por Inteligência Artificial.

---

# 📌 Objetivo do Projeto

Desenvolver uma aplicação web de chat que permita a comunicação entre usuário e Inteligência Artificial, utilizando uma arquitetura que separa o frontend do backend.

## Principais objetivos:

✔ Desenvolver uma interface de conversação intuitiva  
✔ Implementar comunicação entre frontend e backend  
✔ Criar uma aplicação utilizando Python e Flask  
✔ Consumir uma API externa de Inteligência Artificial  
✔ Integrar a aplicação com a API da Groq  
✔ Trabalhar com requisições HTTP e dados JSON  
✔ Aplicar boas práticas de organização de código  
✔ Utilizar controle de versão com Git e GitHub  

---

# 🖥️ Funcionalidades do Sistema

## 💬 Interface de Conversação

- Campo para digitação de mensagens
- Botão para envio de mensagens
- Exibição das mensagens do usuário
- Diferenciação visual entre usuário e assistente
- Área de conversa com rolagem independente
- Interface responsiva

---

## 📡 Comunicação com o Backend

- Envio de mensagens utilizando JavaScript
- Requisições HTTP utilizando Fetch API
- Comunicação por meio de dados JSON
- Recebimento de respostas do servidor Flask

---

## 🤖 Inteligência Artificial

Integração planejada com a API da Groq para permitir que o assistente processe mensagens e gere respostas utilizando modelos de linguagem.

- Envio de perguntas para a IA
- Processamento das mensagens
- Geração de respostas inteligentes
- Retorno das respostas para a interface web

🚧 Integração em desenvolvimento.

---

# 🛠️ Tecnologias Utilizadas

## 💻 Backend

- Python
- Flask
- Groq SDK
- python-dotenv

## 🎨 Frontend

- HTML5
- CSS3
- JavaScript
- Fetch API

## 🧰 Ferramentas Utilizadas

- Visual Studio Code
- Git
- GitHub
- PowerShell
- Navegador Google Chrome

## 🤖 Inteligência Artificial

- Groq API
- Modelos de linguagem (LLM)

---

# 🧱 Arquitetura do Projeto

A aplicação utiliza uma arquitetura cliente-servidor, separando a interface visual da lógica de processamento.

### Fluxo de comunicação

Usuário → Frontend (HTML/CSS/JavaScript) → Flask → API Groq

O fluxo de retorno ocorre no sentido inverso:

API Groq → Flask → JavaScript → Interface do Chat

### Responsabilidades

**Frontend**
- Apresentação da interface.
- Captura das mensagens.
- Envio das requisições ao backend.
- Exibição das respostas.

**Backend**
- Recebimento das mensagens.
- Validação dos dados.
- Comunicação com a API da Groq.
- Retorno das respostas ao frontend.

**Inteligência Artificial**
- Processamento das mensagens.
- Geração de respostas utilizando modelos de linguagem.

---

# 📂 Estrutura das Pastas

```text
meu-chat-ia/
│
├── .env
├── .env.example
├── .gitignore
├── app.py
├── README.md
├── requirements.txt
│
├── docs/
│   ├── arquitetura.md
│   └── requisitos.md
│
├── static/
│   ├── css/
│   │   └── style.css
│   │
│   └── js/
│       └── script.js
│
└── templates/
    └── index.html
```

### Organização dos arquivos

- `app.py`: aplicação principal e rotas do Flask.
- `templates/`: arquivos HTML.
- `static/css/`: estilos da interface.
- `static/js/`: funcionalidades JavaScript.
- `docs/`: documentação técnica.
- `.env`: variáveis de ambiente e credenciais privadas.
- `.env.example`: modelo de configuração.
- `requirements.txt`: dependências Python.
- `README.md`: documentação geral do projeto.

---

# 🚧 Funcionalidades em Desenvolvimento

- Integração completa com a API da Groq.
- Recebimento e exibição das respostas da IA.
- Tratamento de erros da API.
- Indicador de processamento da resposta.
- Histórico de conversas.
- Melhorias na experiência de utilização.
- Organização e aprimoramento da interface.

---

# 📡 Rotas da Aplicação

## 🏠 Página principal

**GET /**

Responsável por apresentar a interface do chat.

## 💬 Envio de mensagens

**POST /chat**

Responsável por receber as mensagens enviadas pelo usuário.

### Exemplo de requisição

```json
{
    "mensagem": "Olá, como você está?"
}
```

### Exemplo de resposta atual do backend

```json
{
    "resposta": "Recebi sua mensagem"
}
```

A resposta apresentada acima é provisória e será substituída pela resposta gerada pela Inteligência Artificial.

---

# 🔐 Segurança

O projeto utiliza variáveis de ambiente para proteger informações sensíveis.

Boas práticas:

- Armazenamento da chave da Groq no arquivo `.env`.
- Utilização da biblioteca python-dotenv.
- Exclusão do arquivo `.env` do controle de versão.
- Utilização do `.env.example` como modelo de configuração.
- Não disponibilização de credenciais no repositório público.

---

# ▶️ Como Executar o Projeto

## 1️⃣ Clonar o repositório

```bash
git clone https://github.com/manuel-jesus-maria-franco-feliu-dev/meu-chat-ia.git
```

## 2️⃣ Acessar a pasta do projeto

```bash
cd meu-chat-ia
```

## 3️⃣ Criar o ambiente virtual

```bash
python -m venv .venv
```

## 4️⃣ Ativar o ambiente virtual

No Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

## 5️⃣ Instalar as dependências

```bash
pip install -r requirements.txt
```

## 6️⃣ Configurar a API da Groq

Criar ou editar o arquivo `.env` na raiz do projeto:

```env
GROQ_API_KEY=sua_chave_groq_aqui
```

Substituir o valor de exemplo pela chave de API pessoal.

## 7️⃣ Executar a aplicação

```bash
python app.py
```

## 8️⃣ Acessar o sistema

Abrir o navegador e acessar:

```text
http://127.0.0.1:5000/
```

---

# 📚 Objetivos de Aprendizagem

Este projeto tem como finalidade aplicar conhecimentos práticos relacionados ao desenvolvimento de aplicações web.

Principais conceitos trabalhados:

- Lógica de programação
- Python
- Desenvolvimento Backend
- Desenvolvimento Frontend
- HTML e CSS
- JavaScript
- Manipulação do DOM
- Funções e eventos JavaScript
- Comunicação HTTP
- Requisições POST
- Manipulação de JSON
- Desenvolvimento de APIs
- Integração com serviços externos
- Inteligência Artificial
- Variáveis de ambiente
- Controle de versão com Git
- Hospedagem de código no GitHub

---

# 👨‍💻 Autor

**Manuel Jesus Maria Franco Feliu**

Curso: Técnico em Programação Web e Mobile

Projeto desenvolvido com finalidade educacional e prática, visando o aprendizado progressivo de desenvolvimento web e integração com Inteligência Artificial.

---

# 📌 Status do Projeto

🚧 Em desenvolvimento

*Projeto em evolução contínua.*