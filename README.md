<p align="center"><img src="logo.png" alt="Dalia Alotibi" width="380"></p>

# 🛡️ ShieldUp | درعك السيبراني

A bilingual (Arabic / English) cybersecurity-awareness game. Each correct answer lights up one segment of a radial shield; wrong answers "breach" it. After every question the player sees **why** the answer is right, turning the game into a micro-lesson.

**▶ Play:** https://dalyasg.github.io/shieldup-cyber-quiz/

## Features
- 12 scenario questions: phishing, MFA, ransomware, social engineering, backups (3-2-1), least privilege
- SVG shield that is generated in code, plus a 20-second timer, streaks and ranks
- Instant Arabic ⇄ English switch with RTL/LTR layout
- Zero dependencies: plain HTML, CSS and JavaScript

## Use it in training
Open it on the projector at the start of an awareness session, or share the link with trainees as a warm-up. To add questions, append an object to the `BANK` array in `js/app.js`.

## Project structure
```
index.html      markup
css/style.css   styles (brand palette, RTL/LTR layout)
js/i18n.js      Arabic/English interface switch
js/app.js       application logic
```

---
Built by **Dalia Alotibi** · IT & Cybersecurity Trainer
