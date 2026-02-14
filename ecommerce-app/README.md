# 🛠️ Home Assignment: Svelte & SvelteKit Frontend for eCommerce Backend

## 🎯 Objective

Develop a **SvelteKit-based frontend** for the eCommerce backend microservices you previously built. This app should integrate seamlessly with your existing backend APIs (login, product search, cart, order) to demonstrate your full-stack integration skills.

---

## 🧩 Scope & Requirements

### 1. User Authentication

* Create a **login page** that:

  * Calls the **login API** from your backend.
  * On success:

    * Store the **mock token and user info** in a Svelte store or `localStorage`.
    * Redirect to the **product listing** page.

---

### 2. Product Listing & Search

* On the **home page**:

  * Fetch products from your **Product Service API**.
  * Allow **filtering** by **name** and **category** via a search bar.
  * Display the product list using **cards** showing:

    * Name
    * Price
    * Category
    * Availability
  * Implement **pagination** and **sorting** (frontend or backend supported).

---

### 3. Product Detail & Add to Cart

* On clicking a product, navigate to a **detail page**.
* Show **full product info**.
* Allow users to **add items to cart**.
* Use a **Svelte store** for cart state.

  * Sync with your **Cart Service API** for user-specific carts.

---

### 4. Cart Page

* Display all **cart items** with quantity and subtotal.
* Allow:

  * Quantity updates
  * Item removal
* Provide a **"Place Order"** button that:

  * Calls your **Order Service API** with user and cart details.
  * Displays **success/failure message** based on order status.

---

### 5. Order Confirmation / Error Handling

* On successful order placement:

  * Show **confirmation page** with **order ID**.
* On failure (e.g., payment issues, out-of-stock):

  * Display a **clean error state**.
* Use **hooks or error boundaries** for route-level failures.

---

## ⚙️ Technical Requirements

### 🧭 Routing

* Use **SvelteKit routing** with:

  * `+page.svelte`
  * `+layout.svelte`

---

### 🔌 API Communication

* Use `load()` for route-level data fetching.
* Use `fetch()` or SvelteKit's **form actions** for interactions.

---

### 🗂️ State Management

* Use **Svelte stores** for:

  * Auth session
  * Cart contents
  * (Optional) Global notifications

---

### 🎨 Styling & UX

* Use **scoped styles** or a simple **utility-first CSS framework** (optional).
* Make the UI **responsive**.
* Add basic **UX transitions** (e.g., cart updates, navigation).

---

## 📦 Deliverables

1. **Repository with README**

   * Include steps to run the project.

2. **Working frontend app**

   * (Optional) Deploy on **Netlify**, **Vercel**, or **Docker**.

3. **Short screen-recording** (2–3 minutes) demonstrating:

   * Login
   * Product search
   * Cart operations
   * Successful and failed order placement

---

## ⭐ Bonus (Optional)

* Use **SSR** (e.g., for user-specific products or orders).
* Add **progressive enhancement** for forms.
* Implement **lazy loading** for routes.
* Provide a **Dockerized frontend** and compose with backend services.

---

