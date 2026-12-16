<div align="center">

# 🛡️ CYBERNEX

### Think Smart. Stay Secure.

A web-based cybersecurity awareness platform that helps users understand online threats and protect their digital lives.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare%20Pages-F38020?logo=cloudflare&logoColor=white)
![License](https://img.shields.io/badge/License-Educational-blue)

![CYBERNEX Preview](ip-subnet-calculator/CyberGuard-Security-Tips/cybernex%20img.png)

</div>

---

## 📖 About

CYBERNEX is an educational platform built to make cybersecurity awareness simple and accessible. It gives users practical security tips, a searchable library of common cyber threats, and an interactive quiz to test their knowledge.

## ✨ Features

- **Security Tips:** Practical advice for safer online activities.
- **Cyber Threats Library:** Explore 20 common cybersecurity threats.
- **Threat Search:** Search and filter threats easily.
- **Interactive Quiz:** Test your cybersecurity knowledge.
- **Dark / Light Mode:** Switch between two visual themes.
- **Responsive Design:** Works on desktop, tablet, and mobile.
- **Protected Contact Form:** Spam protection with Cloudflare Turnstile, messages delivered via Formspree.
- **About & Contact:** Learn more about the platform and get in touch.

## 🧰 Technologies Used

| Category | Tools |
|----------|-------|
| Frontend | HTML5, CSS3, JavaScript |
| Hosting & Serverless | Cloudflare Pages, Pages Functions |
| Security | Cloudflare Turnstile |
| Forms | Formspree |
| Analytics | Cloudflare Web Analytics |

## 📁 Project Structure

```
CYBERNEX/
├── functions/
│   └── api/
│       └── verify-turnstile.js   # Server-side Turnstile token verification
├── index.html
├── style.css
├── script.js
└── README.md
```

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/ikramrachid223-beep/CYBERNEX.git
   cd CYBERNEX
   ```

2. **Run locally** (static pages only)
   Open `index.html` in your browser.

3. **Run with serverless functions** (to test the contact form verification)
   ```bash
   npx wrangler pages dev .
   ```

## 🔐 Environment Variables

The contact form verifies Turnstile tokens server-side. Add this secret in your Cloudflare Pages project (**Settings → Environment variables**):

| Variable | Description |
|----------|-------------|
| `TURNSTILE_SECRET_KEY` | Your Cloudflare Turnstile secret key |

> ⚠️ Never commit secret keys to the repository.

## 🎯 Project Goal

Make cybersecurity awareness easier and more accessible for everyone, especially beginners, by presenting clear information in a friendly, interactive way.

## 🤝 Contributing

Suggestions and improvements are welcome. Fork the repo, create a branch, and open a pull request.

## 📄 License

This project was created for educational purposes.
