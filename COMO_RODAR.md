# Como rodar a aplicação (Educação É Mais)

Portal educacional em Flask + SQLite.

## Pré-requisitos

- Python 3.10+ instalado
- (Recomendado) ambiente virtual `.venv` já presente na pasta do projeto

## Passos

### 1. Abrir o terminal na pasta do projeto

```powershell
cd d:\Site-Escola
```

### 2. Ativar o ambiente virtual

PowerShell:
```powershell
.\.venv\Scripts\Activate.ps1
```

CMD:
```cmd
.venv\Scripts\activate.bat
```

### 3. Instalar dependências

```bash
pip install -r requirements.txt
```

### 4. Configurar variáveis de ambiente (opcional)

Copie `.env.example` para `.env` e ajuste se necessário (ex.: `SECRET_KEY`, e-mail, `FLASK_DEBUG`).

```powershell
Copy-Item .env.example .env
```

### 5. Rodar a aplicação

```bash
python app.py
```

A aplicação sobe em `http://127.0.0.1:5000`.

### 6. Modo debug (opcional)

Defina `FLASK_DEBUG=1` no `.env` ou no terminal antes de rodar:

```powershell
$env:FLASK_DEBUG=1
python app.py
```

## Notas

- Banco de dados: `users.db` (SQLite) é criado automaticamente na primeira execução.
- Porta padrão: 5000. Para alterar, edite `app.run(...)` em `app.py`.
- Acesso a páginas protegidas (ex.: `index_professor.html`) exige login; sem autenticação redireciona para a tela de login.