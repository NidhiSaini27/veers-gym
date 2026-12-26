# 🏋️ Veer's Gym

**Build a stronger you — a gym site that feels like your next rep, not a brochure.**

![Veer's Gym home — build a stronger you](pics/home.jpg)

*Veer's Gym is a neighbourhood gym in Sagarpur, New Delhi, run by Dimple Singh. This is its website: pick a muscle and see it train in 3D, watch the gym's Instagram reels, check the plans, and book a session on WhatsApp — all in one scroll.*

---

## 📸 The project

I built this because most gym websites are just a price list and a phone number. Veer's deserved better: something with the same energy as walking in — bold type, real reels from the floor, and a booking flow that takes thirty seconds instead of a phone call.

| ![Veer's Gym — plans and booking](pics/plans.jpg) | ![Dimple Singh, owner of Veer's Gym](public/owner.png) |
| --- | --- |
| *Find your fit — plans & booking, your next rep starts here* | *Dimple Singh — the owner behind Veer's Gym* |

## ✨ What it does

- 🦾 **Pick a muscle, train it** — an interactive 3D exercise explorer; choose a muscle group and watch the movement, rep by rep
- 🎬 **Real reels, right on the homepage** — the gym's Instagram reels (@veersgymofficial) in an auto-rotating carousel, with a link straight to each original post
- 📋 **Plans without the fine print** — membership options laid out plainly, no "call for pricing"
- 📱 **Book on WhatsApp or Instagram** — pick your goal and time, and the booking opens pre-filled in WhatsApp or Instagram DMs
- 👩 **Meet the owner** — Dimple Singh's story and the thinking behind the space: focused training, consistency, personal goals
- 🎯 **Goal-first flow** — tell the site what you're working towards and it points you at the right next step

## 🗂️ Project structure

| File / Folder | What's inside |
| --- | --- |
| `src/main.jsx` | App entry point |
| `src/Header.jsx` · `src/Footer.jsx` | Site header and footer |
| `src/Exercise3D.jsx` | The 3D "pick a muscle" explorer |
| `src/ReelStack.jsx` | Instagram reels carousel |
| `src/Features.jsx` · `src/Brand.jsx` · `src/Fx.jsx` | Plans, branding sections and effects |
| `src/Send.jsx` | Booking flow — sends to WhatsApp / Instagram |
| `src/config.js` | Contact details, reel links and owner info — edit here to update the site |
| `src/styles.css` | All styles & animations |
| `public/` | Gym logo and owner photo |
| `pics/` | README screenshots |

## 🚀 Live demo

**[▶ Try Veer's Gym live](https://veers-gym.vercel.app)** — no sign-up, just start scrolling.

## 💻 Run it locally

It's a Vite + React site.

```
git clone https://github.com/NidhiSaini27/veers-gym.git
cd veers-gym
npm install
npm run dev
```

Then open the exact `http://localhost:....` URL printed in the terminal. Don't double-click `index.html` — Vite needs the terminal.

## 💡 Ideas for v2

- Reel videos hosted directly on the site, not just Instagram embeds
- Trainer profiles with their specialities
- Online plan payments, so joining takes one tap

---

*Made by Nidhi and Ravi, with 💪 and way too much attention to rep counts.*
