# 🎄 Мои желания на Новый 2027 год

[![CI](https://github.com/ArtIgnat2000/Presents/actions/workflows/ci.yml/badge.svg)](https://github.com/ArtIgnat2000/Presents/actions/workflows/ci.yml)
[![Deploy GitHub Pages](https://github.com/ArtIgnat2000/Presents/actions/workflows/pages.yml/badge.svg)](https://github.com/ArtIgnat2000/Presents/actions/workflows/pages.yml)

Новогодний сайт со списком желаний и сгенерированными картинками.

**Желания:**
1. ⌚ Apple Watch 10
2. 🏠 Ходить и приглашать в гости (друзья-дети)
3. 💳 Кардхолдер от Apple
4. 🚗 Поехать в Солнечногорск
5. 🏓 Поиграть в настольный теннис
6. ❤️ Погулять с мамой

**Что на сайте:**
- ❄️ падающий снег и мигающая гирлянда
- ⏳ обратный отсчёт до Нового года
- 🎁 карточки желаний с картинками (папка `images/`)
- ✨ кнопка «Это сбылось!» — прогресс «из 6 сбылось» сохраняется в браузере
- 🎅 письмо Деду Морозу

## Запуск

```bash
python3 -m http.server 8000 --bind 0.0.0.0
# открыть http://localhost:8000
```

Файлы: `index.html`, `style.css`, `script.js`, картинки — в `images/`.

## 🤖 GitHub Actions

В репозитории настроены два workflow (папка `.github/workflows/`):

| Файл | Когда запускается | Что делает |
|---|---|---|
| `ci.yml` | push в `main`, любой PR, вручную | `node --check script.js`, проверка ссылок/картинок/карточек (`scripts/check_site.py`) и smoke-тест: сайт и все картинки должны отдаваться по HTTP |
| `pages.yml` | push в `main` (после мержа PR), вручную | Проверяет сайт и публикует его на GitHub Pages |

Локально ту же проверку можно прогнать одной командой:

```bash
python3 scripts/check_site.py
```

> ⚠️ Для публикации на Pages один раз нужно включить её в настройках репозитория:
> **Settings → Pages → Build and deployment → Source: GitHub Actions**.
> После этого каждый мерж в `main` будет автоматически обновлять сайт:
> `https://artignat2000.github.io/Presents/`
