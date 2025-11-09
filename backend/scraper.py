import requests
from bs4 import BeautifulSoup

def scrape_wikipedia(url: str) -> str:
    try:
        headers = {"User-Agent": "Mozilla/5.0"}  # Avoid 403 errors
        response = requests.get(url, headers=headers)
        response.raise_for_status()
        soup = BeautifulSoup(response.text, "html.parser")
        content = soup.find("div", {"id": "bodyContent"})
        if not content:
            return "No valid Wikipedia content found."
        paragraphs = content.find_all("p")
        text = " ".join(p.get_text() for p in paragraphs)
        return " ".join(text.split())[:4000]
    except Exception as e:
        return f"Error while scraping: {e}"
