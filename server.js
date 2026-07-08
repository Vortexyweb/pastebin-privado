const express = require('express');
const crypto = require('crypto');
const { v4: uuidv4 } = require('uuid');
const path = require('path');
const chalk = require('chalk');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '10mb' }));
app.use(express.static(path.join(__dirname, 'public')));

const ENCRYPTION_KEY = crypto.randomBytes(32);
const IV_LENGTH = 16;

const pastes = new Map();

function encrypt(text) {
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv('aes-256-cbc', ENCRYPTION_KEY, iv);
  let encrypted = cipher.update(text);
  encrypted = Buffer.concat([encrypted, cipher.final()]);
  return iv.toString('hex') + ':' + encrypted.toString('hex');
}

function decrypt(text) {
  const parts = text.split(':');
  const iv = Buffer.from(parts.shift(), 'hex');
  const encryptedText = Buffer.from(parts.join(':'), 'hex');
  const decipher = crypto.createDecipheriv('aes-256-cbc', ENCRYPTION_KEY, iv);
  let decrypted = decipher.update(encryptedText);
  decrypted = Buffer.concat([decrypted, decipher.final()]);
  return decrypted.toString();
}

function cleanupExpiredPastes() {
  const now = Date.now();
  for (const [id, paste] of pastes) {
    if (paste.expiresAt && now > paste.expiresAt) {
      pastes.delete(id);
    }
  }
}

setInterval(cleanupExpiredPastes, 60000);

app.post('/api/paste', (req, res) => {
  try {
    const { content, expiresIn, burnAfterReading } = req.body;

    if (!content) {
      return res.status(400).json({ error: 'Content is required' });
    }

    const id = uuidv4().substring(0, 8);
    const encryptedContent = encrypt(content);

    let expiresAt = null;
    if (expiresIn) {
      const duration = parseDuration(expiresIn);
      if (duration > 0) {
        expiresAt = Date.now() + duration;
      }
    }

    pastes.set(id, {
      content: encryptedContent,
      createdAt: Date.now(),
      expiresAt,
      burnAfterReading: burnAfterReading || false,
      read: false,
    });

    res.json({
      id,
      url: `/paste/${id}`,
      expiresAt: expiresAt ? new Date(expiresAt).toISOString() : null,
      burnAfterReading: burnAfterReading || false,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create paste' });
  }
});

app.get('/api/paste/:id', (req, res) => {
  try {
    const { id } = req.params;
    const paste = pastes.get(id);

    if (!paste) {
      return res.status(404).json({ error: 'Paste not found or expired' });
    }

    if (paste.expiresAt && Date.now() > paste.expiresAt) {
      pastes.delete(id);
      return res.status(404).json({ error: 'Paste has expired' });
    }

    const decryptedContent = decrypt(paste.content);

    if (paste.burnAfterReading) {
      pastes.delete(id);
    } else {
      paste.read = true;
    }

    res.json({
      id,
      content: decryptedContent,
      createdAt: new Date(paste.createdAt).toISOString(),
      expiresAt: paste.expiresAt ? new Date(paste.expiresAt).toISOString() : null,
      burnAfterReading: paste.burnAfterReading,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve paste' });
  }
});

app.get('/api/pastes', (req, res) => {
  cleanupExpiredPastes();

  const pasteList = [];
  for (const [id, paste] of pastes) {
    pasteList.push({
      id,
      createdAt: new Date(paste.createdAt).toISOString(),
      expiresAt: paste.expiresAt ? new Date(paste.expiresAt).toISOString() : null,
      burnAfterReading: paste.burnAfterReading,
      read: paste.read,
    });
  }

  res.json(pasteList);
});

app.delete('/api/paste/:id', (req, res) => {
  const { id } = req.params;

  if (pastes.has(id)) {
    pastes.delete(id);
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Paste not found' });
  }
});

function parseDuration(str) {
  const match = str.match(/^(\d+)(s|m|h|d)$/);
  if (!match) return 0;

  const value = parseInt(match[1]);
  const unit = match[2];

  const multipliers = { s: 1000, m: 60000, h: 3600000, d: 86400000 };
  return value * (multipliers[unit] || 0);
}

app.listen(PORT, () => {
  console.log(chalk.bold.cyan(`\n🔐 Pastebin Privado running at http://localhost:${PORT}\n`));
  console.log(chalk.gray('  - Private pastes with AES-256 encryption'));
  console.log(chalk.gray('  - Expiration support (e.g., 30m, 2h, 1d)'));
  console.log(chalk.gray('  - Burn-after-reading option\n'));
});
