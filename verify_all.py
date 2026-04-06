from playwright.sync_api import sync_playwright
import os

def run_cuj(page):
    # Step 1: Home page
    print("Navigating to home...")
    page.goto("http://localhost:3000")
    page.wait_for_timeout(2000)
    page.screenshot(path="/home/jules/verification/screenshots/home.png")

    # Step 2: Shop page
    print("Navigating to shop...")
    page.get_by_role("link", name="Shop", exact=True).click()
    page.wait_for_timeout(2000)
    page.screenshot(path="/home/jules/verification/screenshots/shop.png")

    # Step 3: Search
    print("Testing search...")
    page.get_by_label("Open search").click()
    page.wait_for_timeout(500)
    page.get_by_placeholder("Search sneakers...").fill("Nike")
    page.get_by_placeholder("Search sneakers...").press("Enter")
    page.wait_for_timeout(2000)
    page.screenshot(path="/home/jules/verification/screenshots/search_results.png")

    # Step 4: Product Detail (Try to find any product link)
    print("Navigating to a product...")
    # Use a more generic locator for product links
    product_link = page.locator("a[href*='/product/']").first
    if product_link.is_visible():
        product_link.click()
        page.wait_for_timeout(2000)
        page.screenshot(path="/home/jules/verification/screenshots/pdp.png")

        # Step 5: Add to Cart
        print("Adding to cart...")
        # Find a size button that is not disabled
        size_btn = page.locator("button").filter(has_text="EU").first
        if size_btn.is_visible() and size_btn.is_enabled():
            size_btn.click()
            page.wait_for_timeout(500)
            page.get_by_role("button", name="Add to Bag").click()
            page.wait_for_timeout(2000)
            page.screenshot(path="/home/jules/verification/screenshots/cart_drawer.png")

            # Step 6: Checkout Redirect
            print("Verifying checkout redirect...")
            checkout_btn = page.get_by_role("button", name="Checkout")
            if checkout_btn.is_visible():
                 print("Checkout button found.")
    else:
        print("No products found to test PDP/Cart flow.")

    page.wait_for_timeout(1000)

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            record_video_dir="/home/jules/verification/videos"
        )
        page = context.new_page()
        try:
            run_cuj(page)
        finally:
            context.close()
            browser.close()
