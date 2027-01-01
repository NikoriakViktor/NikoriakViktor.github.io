"""Browser regression suite for the built site. Requires Playwright and Chrome."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import sys
import re
import shutil
import threading
from playwright.sync_api import sync_playwright, expect
from test_book_exercises import SOLUTIONS, ROOT

ANSWERS = {"django": ("1", "0"), "fastapi": ("2", "1"), "architecture": ("0", "2")}


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def run_code(button, output):
    button.click()
    expect(button).to_be_enabled(timeout=100000)
    return output.text_content().strip()


def check_book(browser, base, lang, book):
    context = browser.new_context(viewport={"width": 390 if lang else 1280, "height": 850})
    page = context.new_page()
    page.set_default_timeout(15000)
    page.on("pageerror", lambda err: print("JS:", str(err)[:300]))
    page.on("requestfailed", lambda req: print("Network:", req.url[:100], req.failure))
    site = base + lang
    route = f"knowledge-map-{book}/"
    page.on("response", lambda r: print(r.status, r.url, flush=True) if r.request.resource_type == "document" and r.url.startswith(base) else None)
    page.goto(site + route)
    decline = page.get_by_role("button", name=re.compile("^(Decline|Відхилити)$"))
    if decline.is_visible():
        decline.click()
    bar = page.locator(".km-summary progress")
    expect(bar).to_have_attribute("max", "17")
    expect(bar).to_have_attribute("value", "0")
    page.locator(".km-stage label input").first.check()
    page.goto(site + book + "-practice/")
    expect(page).to_have_url(site + book + "-practice/")
    tasks = page.locator(".book-exercises section")
    expect(tasks).to_have_count(8)
    for i in range(8):
        item = tasks.nth(i)
        item.locator(".lab-toggle").click()
        area = item.locator(".lab-editor textarea").first
        run = item.locator(".lab-run")
        output = item.locator("pre[role=status]")
        before, after = item.locator(":scope > details code").all_text_contents()
        original = area.input_value()
        assert before in original, original
        msg = run_code(run, output)
        assert "AssertionError" in msg or "KeyError" in msg, msg[:300]
        area.fill(original.replace(before, after, 1))
        assert run_code(run, output) == "OK", output.text_content()[:300]
        item.locator("input[data-exercise]").check()
        print(book, lang or "uk", i+1, "starter rejected, fix passed", flush=True)
    page.reload()
    expect(page.locator("input[data-exercise]:checked")).to_have_count(8)
    page.goto(site + route)
    expect(bar).to_have_attribute("value", "9")
    page.locator(".km-exam").click()
    expect(page).to_have_url(site + book + "-exam/")
    page.locator(".sx-vote button").first.click()
    output = page.locator(".sx-editor pre")
    check = page.locator(".sx-editor .lab-run")
    run = page.locator(".sx-editor button").first
    msg = run_code(check, output)
    assert re.search(r"\d+/\d+", msg), msg[:300]
    expect(page.locator(".sx-found")).to_be_hidden()
    page.locator(".sx-editor textarea").fill(SOLUTIONS[book])
    assert "3/3" in run_code(run, output), output.text_content()
    expect(page.locator(".sx-found")).to_be_hidden()
    msg = run_code(check, output)
    expect(page.locator(".sx-found")).to_be_visible()
    print(book, lang or "uk", msg[:80], flush=True)
    form = page.locator(".sx-transfer")
    for field in ("q0","q1"):
        form.locator(f"[name={field}]").select_option("0")
    form.locator("button").click()
    expect(page.locator(".sx-final")).to_be_hidden()
    for i, answer in enumerate(ANSWERS[book]):
        form.locator(f"[name=q{i}]").select_option(answer)
    form.locator("button").click()
    expect(page.locator(".sx-final")).to_be_visible()
    page.reload()
    expect(page.locator(".sx-history")).not_to_be_empty()
    for language in [lang, "" if lang else "en/"]:
        page.goto(base + language + route)
        page.reload()
        expect(page).to_have_url(base + language + route)
        expect(bar).to_have_attribute("value","10")
        expect(page.locator(".km-stage li input:checked")).to_have_count(8)
        expect(page.locator(".km-stage label input:checked")).to_have_count(1)
        expect(page.locator(".km-exam + .km-state")).to_contain_text("✓")
        print(language or "uk", page.locator(".km-summary strong").inner_text())
    other = "django" if book != "django" else "fastapi"
    page.goto(site + "knowledge-map-" + other + "/")
    expect(bar).to_have_attribute("value","0")
    context.close()


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1",0),partial(Handler,directory=str(ROOT / "site"))) as server, sync_playwright() as pw:
        threading.Thread(target=server.serve_forever,daemon=True).start()
        browser = pw.chromium.launch(executable_path=shutil.which("google-chrome") or shutil.which("chromium"))
        base = "https://nikoriak.dev/" if "--published" in sys.argv else f"http://127.0.0.1:{server.server_port}/"
        print("Browser target:", base, flush=True)
        failures = []
        for book in SOLUTIONS:
            for lang in ("","en/"):
                try:
                    check_book(browser, base, lang, book)
                except Exception as exc:
                    failures.append((book,lang,str(exc)[:650]))
                    print(failures[-1],flush=True)
        browser.close()
        server.shutdown()
        assert not failures, failures
