# MELORA – Premium Chocolate Brand 🍫✨

> **"Made to Melt Your Heart."**  
> *PREMIUM CHOCOLATES · BEAUTIFUL EXPERIENCES*  
> *Where every chocolate tells a story of taste, creativity and happiness.*

---

## 🌟 Overview & Problems Solved

MELORA is an interactive, luxurious React e-commerce application crafted for an artisan Indian chocolate brand based in Haryana, India.

### 💡 Real Customer Problems Solved:
1. **The "Melt in Transit" Nightmare in Indian Climates:**
   - **Solution:** Integrated **Zero-Melt Thermal Cold-Chain Guarantee** with sub-zero food-grade ice gel canisters, aviation-grade bubble insulation, and unconditional same-day replacements.
2. **The "Cheap Palm Oil & Wax Compound" Epidemic:**
   - **Solution:** 100% pure cocoa butter couverture grade chocolates that naturally melt at 34°C body temperature. Absolutely zero hydrogenated vegetable fats or compound waxes. 100% vegetarian & eggless.
3. **The "Impersonal, Generic Store-Bought Box" Dilemma:**
   - **Solution:** **Interactive 3D-Style Custom Gift Box Builder** where customers select box size (4, 9, 16, or 25 pieces), pick individual truffles into a live visual tray, select luxury box finish & satin ribbon, and add personalized wax-sealed cards.
4. **Corporate & Wedding Bulk Order Guesswork:**
   - **Solution:** Real-time **Bulk Gifting Investment Estimator** with volume discounts, custom sleeve branding options, and instant tasting kit requests.
5. **Customer Flavor Indecision:**
   - **Solution:** Interactive **"Find Your Chocolate Soulmate"** 30-second taste quiz with instant personalized recommendations.

---

## 🎨 Brand Design Identity
- **Cocoa:** `#38231C`
- **Caramel:** `#D7C2A4`
- **Ivory:** `#F5EFE5`
- **Gold:** `#C4A15A`
- **Typography:** Playfair Display (Serif Headings) + Plus Jakarta Sans / Montserrat (Body)
- **Aesthetic:** Warm studio lighting, gold foils, high-definition chocolate photography, silky smooth animations.

---

## 📂 Project Architecture

```
melora-chocolate/
├── public/
│   └── favicon.svg                     # Luxury gold & cocoa M monogram
├── src/
│   ├── components/
│   │   ├── Navbar.jsx                  # Announcement bar, links, bag counter, quiz pill
│   │   ├── Hero.jsx                    # Hero with headline, buttons & floating badges
│   │   ├── ProblemSolution.jsx         # The 4 real problems MELORA solves
│   │   ├── ProductCatalog.jsx          # 6 Collections, search, cocoa filters, sorting
│   │   ├── CustomGiftBoxBuilder.jsx    # Interactive 4-step custom box studio
│   │   ├── WhyChooseMelora.jsx         # 5 Brand pillars + Couverture vs Mass-market comparison
│   │   ├── SpecialityGifting.jsx       # 6 Occasions + interactive bulk pricing estimator
│   │   ├── AboutUs.jsx                 # Story, Mission & Vision cards
│   │   ├── InnovationRoadmap.jsx       # 6-phase scalable startup roadmap
│   │   ├── QualityAndCommitment.jsx    # Food safety, clean room, FSSAI transparency
│   │   ├── FAQSection.jsx              # Interactive accordions
│   │   ├── ContactSection.jsx          # Haryana address, inquiry form & WhatsApp integration
│   │   ├── CartDrawer.jsx              # Slide-out drawer, promo code (MELORA10), confetti checkout
│   │   ├── ProductDetailModal.jsx      # Quick view modal with tasting notes & ingredients
│   │   ├── FlavorQuizModal.jsx         # 3-step interactive taste quiz
│   │   └── Footer.jsx                  # Navigation, statutory notice & policies
│   ├── data/
│   │   └── products.js                 # 18 rich products across 6 collections + truffles
│   ├── App.jsx                         # Main orchestrator & global state
│   ├── index.css                       # Tailwind directives, custom scrollbars, gold gradients
│   └── main.jsx                        # React root entry
├── index.html                          # Google fonts & meta tags
├── tailwind.config.js                  # MELORA custom palette
└── package.json
```

---

## 🚀 Running the Project

```bash
# Navigate to the project directory
cd "C:\Users\ankus\.gemini\antigravity\scratch\melora-chocolate"

# Run development server
npm run dev

# Or preview the production build
npm run preview
```
