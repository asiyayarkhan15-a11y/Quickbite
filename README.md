# 🍔 QuickBite — Food Delivery App

A complete React Native (Expo SDK 54) food delivery app built for the
Mobile Application Development lab exam. Covers all 5 questions.

## ▶️ How to Run

```bash
npm install
npx expo start
```

Then scan the QR code with the **Expo Go** app on your phone (SDK 54).

## 🔥 Firebase Setup (one-time, in the Firebase Console) — REQUIRED

The app uses project **`quickbite-e03db`**. Orders will NOT save until
both of these are done in https://console.firebase.google.com:

1. **Build → Authentication → Get started → Sign-in method →**
   enable **Email/Password**. (Auth users appear here, NOT in Firestore —
   that is normal and correct.)
2. **Build → Firestore Database → Create database →** start in
   **test mode**.

### Firestore collections the app creates automatically
- `users` — one document per registered user (uid, name, email, timestamps).
  Created on signup so users are visible in the Database too.
- `orders` — one document per placed order.

No composite index is needed — the app sorts orders in JavaScript.

Suggested Firestore test rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## ✅ Exam Requirements Coverage

| Q | Requirement | Where |
|---|-------------|-------|
| **Q1** | Firebase Authentication | `WelcomeScreen`, `SignupScreen`, `LoginScreen`, `DashboardScreen`, `AuthContext` |
| **Q2** | Firestore Orders (place / view / delete) | `OrdersScreen` (uses `firebase/firestore`) |
| **Q3** | AsyncStorage Favorites (add / view / remove / clear) | `FavoritesScreen`, `FavoritesContext` |
| **Q4** | 2 APIs + search + loading + errors + details | `BrowseScreen`, `FoodDetailsScreen`, `services/foodApi.js` |
| **Q5** | Modern UI: tabs, header, splash, reusable components | `navigation/`, `components/`, `theme/` |

### APIs Used
- **API 1 — TheMealDB** — food image, name, category, instructions, price.
- **API 2 — RandomUser** — used to generate restaurant name, address,
  rating and opening hours.

## 📁 Project Structure

```
App.js                      App root (providers + navigation)
src/
  config/firebase.js        Firebase init (Auth + Firestore)
  context/
    AuthContext.js          Auth state + signup/login/logout
    FavoritesContext.js     AsyncStorage favorites
  services/foodApi.js       API 1 + API 2 calls
  utils/validation.js       Form validation + error messages
  navigation/AppNavigator.js  Auth stack / bottom tabs / details stack
  theme/colors.js           Colors, sizes, shadows
  components/                Reusable: FoodCard, CustomButton, SearchBar,
                             CustomInput, Header, Loader, EmptyState
  screens/                   All 9 screens
```

## ✨ Bonus Features Included
- Pull-to-refresh on the Browse screen
- Animated splash screen
- Order pre-fill from the food details screen
- Live (real-time) Firestore order updates
