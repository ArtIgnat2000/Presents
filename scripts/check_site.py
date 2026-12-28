#!/usr/bin/env python3
"""Проверка статического сайта перед деплоем (без внешних зависимостей).

Проверяет:
  * все локальные ссылки из index.html (src/href) ведут на существующие файлы;
  * все url(...) из style.css ведут на существующие файлы;
  * картинки — настоящие JPEG и не пустые (> 10 КБ);
  * на странице ровно 6 карточек желаний и есть заголовок.
"""

from __future__ import annotations

import re
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
errors: list[str] = []


def fail(message: str) -> None:
    errors.append(message)
    print(f"❌ {message}")


class RefParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.refs: list[str] = []
        self.card_count = 0

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr = dict(attrs)
        for key in ("src", "href"):
            value = attr.get(key)
            if value:
                self.refs.append(value)
        if "card" in (attr.get("class") or "").split():
            self.card_count += 1


def check_local_ref(ref: str, origin: str) -> None:
    ref = ref.strip()
    if not ref or ref.startswith(("#", "http://", "https://", "mailto:", "data:")):
        return
    target = (ROOT / ref.split("#")[0].split("?")[0]).resolve()
    if not str(target).startswith(str(ROOT)):
        fail(f"{origin}: ссылка выходит за корень сайта: {ref}")
    elif not target.is_file():
        fail(f"{origin}: нет файла для ссылки '{ref}'")


def main() -> int:
    index = ROOT / "index.html"
    style = ROOT / "style.css"

    if not index.is_file():
        fail("Нет index.html в корне репозитория")
        return 1
    if not style.is_file():
        fail("Нет style.css в корне репозитория")

    html = index.read_text(encoding="utf-8")
    parser = RefParser()
    parser.feed(html)

    for ref in parser.refs:
        check_local_ref(ref, "index.html")

    if style.is_file():
        css = style.read_text(encoding="utf-8")
        for ref in re.findall(r"""url\(\s*['"]?([^'")]+)['"]?\s*\)""", css):
            check_local_ref(ref, "style.css")

    if parser.card_count != 6:
        fail(f"Ожидалось 6 карточек желаний, найдено: {parser.card_count}")
    else:
        print("✅ Карточек желаний: 6")

    if not re.search(r"<title>[^<]*желани", html, re.IGNORECASE):
        fail("В index.html нет нормального <title> с словом «желания»")

    images_dir = ROOT / "images"
    if not images_dir.is_dir():
        fail("Нет папки images/")
    else:
        jpgs = sorted(images_dir.glob("*.jpg"))
        if not jpgs:
            fail("В папке images/ нет .jpg картинок")
        for img in jpgs:
            data = img.read_bytes()
            if len(data) < 10_000:
                fail(f"{img.name}: слишком маленький файл ({len(data)} байт)")
            elif data[:3] != b"\xff\xd8\xff":
                fail(f"{img.name}: не JPEG (нет сигнатуры FF D8 FF)")
        print(f"✅ Картинок JPEG проверено: {len(jpgs)}")

    if errors:
        print(f"\n❌ Проверка не пройдена: {len(errors)} ошиб(ок)")
        return 1

    print("✅ Сайт целый: все ссылки, картинки и карточки на месте")
    return 0


if __name__ == "__main__":
    sys.exit(main())
