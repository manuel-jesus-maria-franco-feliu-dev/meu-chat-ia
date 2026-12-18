# Meu Chat IA

Aplicação web de chat com Inteligência Artificial, desenvolvida com Python, Flask, HTML, CSS e JavaScript, com integração planejada à API da Groq.

O projeto tem como objetivo construir um assistente virtual com uma interface simples, responsiva e intuitiva, permitindo que o usuário envie mensagens e receba respostas geradas por Inteligência Artificial.

## Status do projeto

**Em desenvolvimento**

A interface do chat e a comunicação inicial entre JavaScript e Flask já foram implementadas. A integração com a API da Groq está em andamento.

## Funcionalidades

### Implementadas
- Interface web para conversação.
- Campo para digitação de mensagens.
- Exibição das mensagens do usuário e do assistente.
- Diferenciação visual entre mensagens.
- Validação de mensagens vazias.
- Comunicação entre JavaScript e Flask utilizando requisições HTTP.
- Envio de dados no formato JSON.
- Área de conversa com rolagem independente.
- Interface adaptável a diferentes tamanhos de tela.

### Em desenvolvimento
- Integração com a API da Groq.
- Geração de respostas utilizando modelos de linguagem.
- Exibição das respostas da Inteligência Artificial.
- Tratamento de erros de comunicação com a API.
- Histórico de conversas.

## Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| Python | Linguagem do backend |
| Flask | Framework para aplicação web |
| HTML5 | Estrutura da interface |
| CSS3 | Estilização e responsividade |
| JavaScript | Interatividade e comunicação com o backend |
| Groq API | Integração com Inteligência Artificial |
| Git | Controle de versão |
| GitHub | Hospedagem do código-fonte |

## Estrutura do projeto

```text
meu-chat-ia/
│
├── app.py
├── .env
├── .env.example
├── .gitignore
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

### Organização das pastas

- `app.py`: arquivo principal da aplicação Flask.
- `templates/`: contém os arquivos HTML.
- `static/css/`: contém os arquivos de estilização.
- `static/js/`: contém os scripts JavaScript.
- `docs/`: documentação técnica e requisitos do projeto.
- `.env`: armazena variáveis de ambiente e credenciais privadas.
- `.env.example`: apresenta o modelo de configuração das variáveis.
- `requirements.txt`: lista as dependências Python.

## Requisitos para execução

Antes de iniciar, é necessário ter instalado:

- Python 3.10 ou superior.
- Visual Studio Code ou outro editor de código.
- Git.
- Navegador atualizado.
- Chave de API da Groq para a futura integração com a Inteligência Artificial.

## Instalação

### 1. Clonar o repositório

```bash
git clone https://github.com/manuel-jesus-maria-franco-feliu-dev/meu-chat-ia.git
```

### 2. Acessar a pasta do projeto

```bash
cd meu-chat-ia
```

### 3. Criar um ambiente virtual

```bash
python -m venv .venv
```

### 4. Ativar o ambiente virtual

No Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

### 5. Instalar as dependências

```bash
pip install -r requirements.txt
```

### 6. Configurar as variáveis de ambiente

Crie ou edite o arquivo `.env` na raiz do projeto:

```env
GROQ_API_KEY=sua_chave_groq_aqui
```

Substitua o valor de exemplo pela sua chave pessoal.

**Segurança:** nunca compartilhe sua chave de API e não envie o arquivo `.env` para o GitHub.

### 7. Executar a aplicação

```bash
python app.py
```

### 8. Acessar no navegador

Abra:

```text
http://127.0.0.1:5000/
```

## Segurança

O projeto utiliza variáveis de ambiente para armazenar informações sensíveis.

Boas práticas adotadas:

- Não disponibilizar chaves de API no código-fonte.
- Manter o arquivo `.env` fora do controle de versão.
- Utilizar o `.env.example` como modelo de configuração.
- Evitar compartilhar credenciais em repositórios públicos.

## Objetivos de aprendizagem

Este projeto também é utilizado como ambiente de aprendizagem prática para desenvolver conhecimentos em:

- Desenvolvimento web com Python.
- Construção de aplicações utilizando Flask.
- HTML, CSS e JavaScript.
- Comunicação entre frontend e backend.
- Consumo de APIs.
- Integração com Inteligência Artificial.
- Controle de versão com Git e GitHub.
- Organização e documentação de projetos.

## Melhorias futuras

- Histórico persistente de conversas.
- Interface aprimorada para mensagens da IA.
- Indicador de processamento da resposta.
- Tratamento de falhas e indisponibilidade da API.
- Opção para iniciar novas conversas.
- Melhorias de acessibilidade e usabilidade.

## Autor

**Manuel Jesus Maria Franco Feliu**

Projeto desenvolvido com finalidade educacional e prática, como parte do processo de aprendizagem em desenvolvimento de software.

---

*Projeto em evolução contínua.*