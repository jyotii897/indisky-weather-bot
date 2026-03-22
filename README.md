# 🌩️ IndiSky - India's Weather Knowledge Hub

### Mission: Hinkly Labs Software Engineering Assignment
**Developer:** Jyoti Kumari  
**Topic:** Weather Intelligence across 28 Indian States & 8 UTs  
**Tech:** Next.js 14, Tailwind CSS, Framer Motion, Lucide Icons

---

## 🛰️ Why "IndiSky"?
Instead of a generic weather bot, I built a **National Weather Dashboard**. The experience is designed for the Indian context, covering climate peculiarities like **Monsoons**, **Heatwaves**, and **AQI (Air Quality Index)**. 

I chose this topic to focus on **Information Hierarchy** and **Utility Design**—presenting high-density data (like regional reports) alongside a human-centered chat interface.

## 🧠 "Frontend Thinking" Implementation

### 1. Contextual Utility (First Impressions)
When a user opens IndiSky, they see a **Regional Desktop Dashboard**. Instead of just a chat, the sidebar provides immediate visual anchors—live summaries for New Delhi, Mumbai, and Bengaluru. This reduces "time-to-value" for the user.

### 2. Specialized Health & Environment Data
I integrated **AQI (Air Quality Index)** as a core part of the response logic. For Delhi-related queries, the bot doesn't just give the temperature; it provides health safety advice based on air quality, showing a deep "product-level" understanding of the user's daily life.

### 3. Progressive Disclosure (Loading States)
- **Monsoon Tracker**: Added a visual progress bar showing the advancement phase across the country.
- **Satellite Sync**: The loading state uses phrase-based updates like "SYNCING SATELLITE DATA" to make the wait feel functional and deliberate.
- **Framer Motion**: Messages leverage `AnimatePresence` for smooth entrance and exit animations, making the interaction feel premium.

### 4. Interactive Guidance (Suggestion Chips)
Used customized chips for common regional queries (Monsoon in West Bengal, AQI in Delhi, Dress advice) to minimize user friction and guide them to the bot's core strengths.

---

## 🛠️ Tech Highlights
- **Responsive Layout**: Seamless transition from a multi-column dashboard on desktop to a mobile-optimized weather feed.
- **Glassmorphism & Depth**: Used layered shadowing and translucent headers to create a clean, modern "utility" aesthetic.
- **Optimized for Vercel**: Ready for one-click deployment with zero configuration.

---

## 🏃 Getting Started

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Run Locally:**
   ```bash
   npm run dev
   ```

3. **Deploy:**
   Connect your GitHub repo to Vercel and hit 'Deploy'.
