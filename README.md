# 🎯 Pastebin Privado | Pastebin com Criptografia AES-256

[![Node.js](https://img.shields.io/badge/Node.js-v18+-green?logo=node.js)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express-v4.18+-00b0ff?logo=express)](https://expressjs.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## 🚀 O que é o Pastebin Privado?
Um pastebin auto-hospedado com criptografia AES-256, temporizadores de expiração e destruição após leitura. Todo o conteúdo é criptografado com AES-256-CBC antes de ser armazenado, e pode ser configurado para auto-expirar ou se autodestruir após ser lido uma única vez.

## ⚡ Funcionalidades Principais
- **Criptografia AES-256** — Todos os pastes são criptografados antes do armazenamento
- **Temporizador de Expiração** — Defina temporizadores de exclusão automática (5min, 30min, 1h, 24h, 7d)
- **Destruição Após Leitura** — Se autodestrói após a primeira visualização
- **Compartilhamento Fácil** — Copie a URL com um único clique
- **Sem Banco de Dados** — Armazenamento em memória (reinicia ao reiniciar o servidor)
- **Interface Bonita** — Tema escuro moderno com efeito glassmorphism

## 🛠️ Tecnologias Utilizadas
- **Node.js** — Ambiente de execução
- [Express](https://expressjs.com/) — Framework web
- [Crypto](https://nodejs.org/api/crypto.html) — Criptografia nativa do Node.js
- [UUID](https://github.com/uuidjs/uuid) — Geração de IDs únicos

## 📦 Como Usar

1. Abra o navegador e acesse `http://localhost:3000`
2. Digite seu texto na área de texto
3. Opcionalmente defina um tempo de expiração
4. Marque "Destruir após leitura" para pastes autodestrutivos
5. Clique em "Criar Paste Privado"
6. Compartilhe a URL gerada

## 🔧 Como Instalar e Rodar Localmente

1. Clone o repositório:
```bash
git clone https://github.com/yourusername/pastebin-privado.git
```

2. Navegue até o projeto e instale as dependências:
```bash
cd pastebin-privado
npm install
```

3. Inicie o servidor:
```bash
npm start
```

## 🔐 Segurança

- O conteúdo é criptografado com AES-256-CBC antes do armazenamento
- A chave de criptografia é gerada aleatoriamente na inicialização do servidor
- Nenhum texto plano é escrito em disco
- As destruições são permanentes e irreversíveis

## 📁 Estrutura do Projeto

```
pastebin-privado/
├── server.js           # Servidor Express com API
├── public/
│   └── index.html      # Interface do frontend
├── package.json        # Dependências
├── LICENSE             # Licença MIT
└── README.md           # Este arquivo
```

## 👤 Autor

[Nyox](https://github.com/yourusername) — Desenvolvedor apaixonado por ferramentas de produtividade para desenvolvedores.

## 📄 Licença

Este projeto está licenciado sob a Licença MIT. Consulte o arquivo [LICENSE](LICENSE) para mais detalhes.
