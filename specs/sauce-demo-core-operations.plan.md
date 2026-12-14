# Sauce Demo E-commerce Core Operations Test Plan

## Application Overview

Explore and test the five main customer operations on https://www.saucedemo.com: sign in, browse the catalog, manage a cart, provide checkout information, and review/place an order. Use the public demo account standard_user / secret_sauce and the demo site's non-production test data. Unless a test says otherwise, start each scenario independently in a fresh browser context with a logged-out user and an empty cart. Verify visible UI state, values, navigation, and validation; do not rely on state left by another test.

## Test Scenarios

### 1. Typical customer shopping journey

**Seed:** `tests/seed.spec.ts`

#### 1.1. 1. Sign in with valid and invalid credentials

**File:** `tests/sauce-demo/login.spec.ts`

**Steps:**
  1. Starting state: fresh browser context at https://www.saucedemo.com, logged out. Submit the login form with an invalid username and password.
    - expect: Login remains unsuccessful and the user stays on the login page.
    - expect: A clear login error is displayed; no catalog or cart is exposed.
  2. Replace the credentials with username standard_user and password secret_sauce, then select Login.
    - expect: The user is authenticated and navigated to the Products inventory page.
    - expect: The page shows the Swag Labs storefront and an initially empty cart.

#### 1.2. 2. Browse, sort, and inspect products

**File:** `tests/sauce-demo/catalog.spec.ts`

**Steps:**
  1. Starting state: fresh browser context, logged out, empty cart. Sign in as standard_user / secret_sauce.
    - expect: The Products page loads with six demo products.
    - expect: Products are initially ordered by Name (A to Z).
  2. Inspect product names and prices, then change Sort products to Price (low to high).
    - expect: The product list is sorted from lowest to highest price; the Onesie ($7.99) appears before the Bike Light ($9.99), and the Fleece Jacket ($49.99) is last.
  3. Open the Sauce Labs Backpack product details, then return to the product listing.
    - expect: The detail page identifies Sauce Labs Backpack, shows its description and $29.99 price, and offers an add-to-cart action.
    - expect: Returning to Products restores the catalog without adding an item to the cart.

#### 1.3. 3. Add, verify, and remove cart items

**File:** `tests/sauce-demo/cart.spec.ts`

**Steps:**
  1. Starting state: fresh browser context, logged out, empty cart. Sign in as standard_user / secret_sauce.
    - expect: The Products page is displayed with an empty cart.
  2. Add Sauce Labs Backpack and Sauce Labs Bike Light to the cart.
    - expect: Each product's action changes to Remove.
    - expect: The cart badge shows 2.
  3. Open the cart and inspect its contents, quantities, names, and prices.
    - expect: The cart contains one Backpack ($29.99) and one Bike Light ($9.99), matching the two-item badge.
    - expect: Continue Shopping and Checkout actions are available.
  4. Remove the Bike Light from the cart.
    - expect: The cart contains only the Backpack and the badge shows 1.
  5. Select Continue Shopping.
    - expect: The Products page is shown and the remaining Backpack stays in the cart.

#### 1.4. 4. Enter checkout information and verify required-field validation

**File:** `tests/sauce-demo/checkout-information.spec.ts`

**Steps:**
  1. Starting state: fresh browser context, logged out, empty cart. Sign in as standard_user / secret_sauce, add the Backpack, open the cart, and select Checkout.
    - expect: Checkout: Your Information is displayed with First Name, Last Name, and Zip/Postal Code fields.
  2. Leave all fields blank and select Continue.
    - expect: Checkout does not advance and displays the validation message Error: First Name is required.
  3. Enter a first name and last name, leave Zip/Postal Code blank, and select Continue.
    - expect: Checkout remains on the information page and displays Error: Postal Code is required.
  4. Enter a valid sample postal code (for example 10001) and select Continue.
    - expect: The form advances to Checkout: Overview.
    - expect: The checkout overview contains the Backpack and displays the payment, shipping, and price summary.

#### 1.5. 5. Review totals and place the order

**File:** `tests/sauce-demo/place-order.spec.ts`

**Steps:**
  1. Starting state: fresh browser context, logged out, empty cart. Sign in as standard_user / secret_sauce, add one Sauce Labs Backpack, open the cart, and select Checkout.
    - expect: Checkout: Your Information is displayed.
  2. Enter First Name Taylor, Last Name Tester, and Zip/Postal Code 10001, then select Continue.
    - expect: Checkout: Overview shows exactly one Backpack priced at $29.99.
    - expect: The summary shows item total $29.99, tax $2.40, and total $32.39.
    - expect: Cancel and Finish actions are available.
  3. Select Finish to place the demo order.
    - expect: The Checkout: Complete! page is displayed with Thank you for your order! and the dispatch confirmation message.
    - expect: The cart is empty.
    - expect: Back Home is available.
  4. Select Back Home.
    - expect: The Products page is displayed and the cart remains empty.
