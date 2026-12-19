# TechZone – Test Cases Sheet

**Project:** TechZone – Electronics E-commerce Website UI Automation Testing Using Playwright  
**Browsers Covered:** Chromium & Firefox (`playwright.config.js`)  
**Total Test Cases:** 16 (32 automated executions across 2 browsers)  
**Test Data Source:** [`test-data/testdata.json`](test-data/testdata.json)

| Test ID | Category | Title | Preconditions | Test Data | Steps | Expected Result |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-01** | UI / Theme | Default dark theme toggles to light mode and persists | App open with cleared `localStorage` | Theme toggle button | 1. Verify initial theme.<br>2. Click theme toggle.<br>3. Reload page. | Starts in `dark` mode; switches to `light` mode with updated button label; remains `light` after reload. |
| **TC-02** | Auth | Register a new dummy account | App open, user logged out | `newUser` (`Priya Verma`, `priya.bca@techzone.in`, `SecurePass@99`) | 1. Open Auth modal → Register tab.<br>2. Fill Name, Email, Password, Confirm.<br>3. Submit. | Modal closes, navbar shows logged-in user `Priya`, welcome toast appears. |
| **TC-03** | Auth (Negative) | Submit empty login and registration forms | Auth modal accessible | Empty fields | 1. Open Login modal and click Sign In.<br>2. Switch to Register and click Create Account. | Inline validation errors and alert banner display for required fields on both forms. |
| **TC-04** | Auth (Negative) | Login with invalid credentials | Auth modal open | `invalidLogin` (`wrong@techzone.in`, `BadPassword1`) | 1. Enter wrong email & password.<br>2. Submit login form. | Error banner displays `Invalid email or password`; user stays logged out. |
| **TC-05** | Auth | Login with valid seeded account and logout | Seeded user exists in `localStorage` | `seeded` (`demo@techzone.in`, `Password@123`) | 1. Open Login modal and sign in.<br>2. Click Logout. | Navbar displays `Aryan`; clicking Logout restores `Sign In` button and shows logout toast. |
| **TC-06** | Catalogue | Live search returns match and empty state | Store page loaded (12 products) | `"AeroBook"`, `"QuantumToaster999"` | 1. Enter `"AeroBook"` in search box.<br>2. Enter `"QuantumToaster999"`. | Matching search shows 1 product (`AeroBook Pro 14`); unmatched search shows `0` count and empty state. |
| **TC-07** | Catalogue | Spec-based filters narrow products accurately | Store page loaded | Category: `Laptops`, Brand: `NovaTech`, RAM: `16GB`, Max Price: `80000` | 1. Apply all filters.<br>2. Verify filtered grid.<br>3. Click Reset Filters. | Grid narrows to `1` product (`AeroBook Pro 14`) and readout displays `₹80,000`; Reset restores all `12` items. |
| **TC-08** | Compare | Side-by-side product comparison modal | Store page loaded | `prod-1` (AeroBook Pro 14), `prod-4` (PixelWave X5 Pro) | 1. Click Compare on both cards.<br>2. Click Compare Now.<br>3. Remove one item, then Clear All. | Floating bar shows `2`; modal displays both products side-by-side with specs (`16GB`, etc.); removal & clear update UI. |
| **TC-09** | Wishlist | Add and remove product from wishlist | Store page loaded | `prod-7` (SonicPulse ANC 700) | 1. Click heart icon on product card.<br>2. Navigate to Wishlist.<br>3. Click heart icon to remove. | Badge increments to `1`, toast confirms addition, product appears in Wishlist, removal resets badge to `0` and shows empty state. |
| **TC-10** | Cart | Live subtotal, 18% GST tax, grand total & removal | Store page loaded | `prod-1` (₹74,999 × 2) + `prod-7` (₹14,999 × 1) | 1. Add both items.<br>2. Open cart drawer & increment laptop qty to 2.<br>3. Remove headphones. | Subtotal, 18% GST, and Grand Total match exact calculation before and after item removal; cart count updates live. |
| **TC-11** | Cart (Boundary) | Setting cart quantity to `0` | Laptop added to cart | Quantity: `"0"` | 1. Open cart drawer.<br>2. Enter `0` in quantity input and trigger change. | Quantity stays safely at `1` and inline error explains minimum quantity is 1. |
| **TC-12** | Cart (Boundary) | Entering negative cart quantity | Laptop added to cart | Quantity: `"-2"` | 1. Open cart drawer.<br>2. Enter `-2` in quantity input and trigger change. | Negative value is rejected, quantity resets to `1`, inline error message appears. |
| **TC-13** | Cart (Boundary) | Exceeding available stock limit | Low-stock laptop (`prod-2`, stock `2`) | Quantity: `"5"` | 1. Verify `Only 2 Left` badge.<br>2. Add to cart and enter `5` in quantity input. | Quantity is capped at `2` and inline error shows `Only 2 unit(s) available in stock`. |
| **TC-14** | Cart (Boundary) | Out of stock product cannot be added | Store page loaded | `prod-6` (Helios Fold Ultra, stock `0`) | 1. Locate product card.<br>2. Inspect badge & Add to Cart button. | Badge displays `Out of Stock`; button is disabled and labeled `Out of Stock`. |
| **TC-15** | Checkout (Negative) | Invalid & empty checkout form validation | At least 1 item in cart, Checkout view open | `checkout.invalid` | 1. Fill invalid email, phone, PIN, card, expiry, CVV & empty city.<br>2. Click Place Demo Order. | Alert banner and all 9 field-level inline validation errors display clearly; order is not submitted. |
| **TC-16** | End-to-End | Complete purchase flow & order persistence | App open with cleared `localStorage` | `seeded` user, search/filter data, `prod-1`, `checkout.valid` | 1. Login.<br>2. Search & filter.<br>3. Add to cart & verify totals.<br>4. Checkout.<br>5. Confirm Order ID & total.<br>6. Open Order History & reload page. | Order confirmation shows generated `TZ-XXXXXX` ID and exact grand total; cart resets to `0`; order persists inside Order History after page reload. |

---

### Automated Coverage Summary
- **Minimum required:** 12 tests → **Delivered:** 16 tests (32 cross-browser runs)
- **Negative tests:** TC-03, TC-04, TC-15 (3 dedicated negative test cases)
- **Boundary tests:** TC-11, TC-12, TC-13, TC-14 (4 dedicated boundary test cases)
- **End-to-End workflow:** TC-16 (Login → Search & Filter → Cart → Checkout → Confirmation → Order History)
- **Key-step screenshots:** Generated under `screenshots/chromium/` and `screenshots/firefox/`
