# Utility — Quick-Dispatch Local Home & Utility Repair Marketplace

A responsive, minimal, and high-trust web application inspired by the speed and clarity of **Zepto** and **Urban Company**, built for everyday fixing and maintenance professionals: **Tailor, Plumber, Electrician, Painter, Carpenter, and Gardener**.

---

## 🚀 Live Preview & Running Locally

### Option 1: Direct Browser Launch (Instant Zero-Dependency)
Simply double-click or open `index.html` in Chrome, Edge, or any modern web browser:
```bash
file:///c:/Users/DELL/OneDrive/Desktop/Project Website/index.html
```

### Option 2: Built-in PowerShell Local Server
Run the included lightweight local server from PowerShell:
```powershell
.\server.ps1 -Port 3000
```
Then visit: **[http://localhost:3000](http://localhost:3000)**

---

## ✨ Features Built

### 1. Brand Identity & Minimalist UX
- **Brand Name:** **Utility** — clearly featured in the sticky header, hero, page title, and footer.
- **Visual Design:** Clean typography, generous whitespace, high-contrast badges, mobile + desktop responsiveness, and zero external dependency risk.
- **Trust Indicators:** Verified Pro badges, verified customer tags, transparent base inspection fees, and real-time response ETAs (e.g. `⚡ 10-15 min dispatch`).

### 2. Service Categories & Quick Search
- **Categories:** Quick category pills with live professional counts for:
  - 🔧 **Plumber** (3 registered pros)
  - ⚡ **Electrician** (3 registered pros)
  - 🪚 **Carpenter** (3 registered pros)
  - 🎨 **Painter** (2 registered pros)
  - 🧵 **Tailor** (2 registered pros)
  - 🌿 **Gardener** (2 registered pros)
  - ⚡ **All Pros** (14 registered pros)
- **Instant Search:** Real-time search bar that filters dynamically across pro names, trades, neighborhoods (Indiranagar, Defence Colony, HAL, Koramangala, etc.), and specific repair specialties (e.g., "mixer", "short circuit", "blouse", "terrace garden").

### 3. Filterable & Sortable Directory
- **Distance Filters:** Any distance, within 2 km (Walking distance), within 5 km (Neighborhood), within 10 km (City Zone).
- **Rating Filters:** All ratings, 4.0+ ★, 4.5+ ★, Top Rated (4.8+ ★).
- **Completed Services Filters:** All experience levels, 50+ jobs, 100+ jobs, 250+ veteran pros.
- **Sorting Options:** Nearest first, Highest rated, Most experienced (jobs done), Lowest base visit fee.
- **Card Metrics:** Each pro card clearly displays:
  - Initials avatar with trade-specific accent color & green online dispatch beacon
  - Pro name with verified identity checkmark
  - Distance (e.g., `0.9 km away`) and neighborhood
  - Star rating with total review count
  - Total completed jobs (e.g., `380+ Jobs Done`)
  - Response speed indicator (e.g., `10-15 min dispatch`)
  - Specialty tag pills
  - Base fee preview (e.g., `₹149 Base Inspection`)
  - Direct actions: **Reviews** button and **Request Pro** button

### 4. Verified Reviews Modal & Live Submission
- Click **"Reviews"** on any professional card to open the reviews drawer.
- Shows current average rating and count backed by verified customers.
- Displays full list of verified customer reviews with star rating, service type, date, and feedback text.
- **Interactive Review Submission Form:**
  - Interactive 5-star rating picker with hover effects
  - Name and service type inputs
  - Review commentary textarea
  - Clicking **"Post Live Review"** instantly updates the professional's reviews list, dynamically recalculates their overall star rating (e.g. from 4.8 to 4.9), increments jobs completed, and persists the data to `localStorage`.

### 5. Service Request & Provider Notification Flow
- **Direct Request ("Request Pro"):**
  - Click on any professional's card.
  - Pre-fills professional's details and base inspection rate.
  - Collects problem description, service address, preferred time slot, and contact number.
- **General Requirement Broadcast ("Raise a Request"):**
  - Click the **"Raise a Request"** header button or the hero alert banner.
  - Select service trade and neighborhood broadcast radius (2 km, 5 km, 10 km).
  - Broadcasts the job alert simultaneously to all registered professionals matching that trade in the selected radius.
- **Real-Time Notification Dispatch Simulation:**
  - Shows simulated real-time alert dispatch to provider devices.
  - Displays live progression states:
    1. **Notified:** Alert beamed to nearby professionals.
    2. **Viewing:** Provider opens app and inspects job details (after ~2.5s).
    3. **Responded:** Provider responds with ETA and availability (after ~5.5s).
    4. **Accepted & En Route:** Job confirmed with live status update (after ~9s).
  - **"My Requests" Drawer:** Tracks active and historical requests with live provider notification cards and a cancel request option.

### 6. Interactive Local Persistence & Reset
- Changes to professionals, reviews, ratings, and service requests automatically save to browser `localStorage`.
- Includes a **"Reset Demo Data"** button in the header to easily restore clean default state.

---

## 🧪 Testing Checklist

1. **Search Test:** Type `plumber` in the search bar. The directory filters to plumbers only. Clear the search bar to restore all.
2. **Category Chips:** Click `Electrician`. The directory displays 3 electrician pros with their distance and rating.
3. **Filter Test:** Select `Distance: Within 2 km`. The directory filters down to pros within 2 km of Indiranagar.
4. **Sort Test:** Select `Sort By: Highest Rated`. Cards reorder with the highest star ratings first.
5. **Add a Review:** Click `Reviews (2)` on *Vikram Hydro Fix*. Submit a 5-star review. Notice the review count increases to 3 and the star rating recalculates live.
6. **Raise a Direct Request:** Click `Request Pro` on any card, enter issue details & address, and submit. The tracker opens showing the alert sent to the pro, transitioning from *Notified* → *Viewing* → *Responded* → *Accepted*.
7. **Broadcast Request:** Click `⚡ Raise a Request` in the header, choose *Plumber*, radius *5 km*, and submit. Multiple matching nearby plumbers receive the alert in parallel.
