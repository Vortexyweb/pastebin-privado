# 🔐 Pastebin Privado

[![Node.js](https://img.shields.io/badge/Node.js-v18+-green?logo=node.js)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express-v4.18+-00b0ff?logo=express)](https://expressjs.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> 🕵️ A private pastebin with AES-256 encryption, expiration timers, and burn-after-reading.

## 📋 Description

Pastebin Privado is a self-hosted pastebin solution that prioritizes privacy. All pastes are encrypted with AES-256-CBC before storage, and can be configured to auto-expire or self-destruct after being read once.

## ✨ Features

- 🔒 **AES-256 Encryption** - All pastes encrypted before storage
- ⏰ **Expiration** - Set auto-delete timers (5m, 30m, 1h, 24h, 7d)
- 🔥 **Burn After Reading** - Self-destructs after first view
- 📋 **Easy Sharing** - One-click URL copy
- 🚫 **No Database** - In-memory storage (resets on restart)
- 🎨 **Beautiful UI** - Modern dark theme with glassmorphism

## 🛠️ Technologies

- Node.js
- [Express](https://expressjs.com/) - Web framework
- [Crypto](https://nodejs.org/api/crypto.html) - Built-in encryption
- [UUID](https://github.com/uuidjs/uuid) - Unique ID generation

## 📥 Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/pastebin-privado.git

# Navigate to the project
cd pastebin-privado

# Install dependencies
npm install

# Start the server
npm start
```

## 🚀 Usage

1. Open your browser and navigate to `http://localhost:3000`
2. Enter your text in the textarea
3. Optionally set an expiration time
4. Check "Burn after reading" for self-destructing pastes
5. Click "Create Private Paste"
6. Share the generated URL

## 📁 Project Structure

```
pastebin-privado/
├── server.js           # Express server with API
├── public/
│   └── index.html      # Frontend UI
├── package.json        # Dependencies
├── LICENSE             # MIT License
└── README.md           # This file
```

## 🔐 Security

- Content is encrypted with AES-256-CBC before storage
- Encryption key is randomly generated on server start
- No plaintext is ever written to disk
- Burns are permanent and irreversible

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

---

Made with ❤️ by [Nyox](https://github.com/yourusername)
