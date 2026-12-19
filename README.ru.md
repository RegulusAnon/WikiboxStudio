# WikiBox Studio

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md) · [Français](README.fr.md) · [Русский](README.ru.md) · [العربية](README.ar.md)

Универсальный редактор карточек в стиле Википедии (wikibox) — 14 типов карточек, полноценный симулятор страницы MediaWiki, около 1100 флагов, конструктор логотипов и генератор статей. Работает офлайн, онлайн и как приложение для Windows, на 6 языках.

## 🌐 Онлайн-версия

Ничего не нужно устанавливать — откройте в браузере:

| Язык | Ссылка |
|---|---|
| Английский | [https://regulusanon.github.io/WikiboxStudio/github-pages/en/](https://regulusanon.github.io/WikiboxStudio/github-pages/en/) |
| Португальский (Бразилия) | [https://regulusanon.github.io/WikiboxStudio/github-pages/pt-BR/](https://regulusanon.github.io/WikiboxStudio/github-pages/pt-BR/) |
| Испанский | [https://regulusanon.github.io/WikiboxStudio/github-pages/es/](https://regulusanon.github.io/WikiboxStudio/github-pages/es/) |
| Французский | [https://regulusanon.github.io/WikiboxStudio/github-pages/fr/](https://regulusanon.github.io/WikiboxStudio/github-pages/fr/) |
| Русский | [https://regulusanon.github.io/WikiboxStudio/github-pages/ru/](https://regulusanon.github.io/WikiboxStudio/github-pages/ru/) |
| Арабский (RTL) | [https://regulusanon.github.io/WikiboxStudio/github-pages/ar/](https://regulusanon.github.io/WikiboxStudio/github-pages/ar/) |
| Выбор языка | [https://regulusanon.github.io/WikiboxStudio/github-pages/](https://regulusanon.github.io/WikiboxStudio/github-pages/) |

## ⬇️ Загрузка

- **Windows 1.4.0 (установщик):** [WikiBox-Studio_1.4.0_x64-setup.exe](https://github.com/RegulusAnon/WikiboxStudio/raw/main/desktop/windows/WikiBox-Studio_1.4.0_x64-setup.exe)
- **Windows 1.4.0 (портативная версия, без установки):** [desktop/windows/portable](https://github.com/RegulusAnon/WikiboxStudio/tree/main/desktop/windows/portable) — держите `WikiBox-Studio.exe` и `WebView2Loader.dll` в одной папке
- **Офлайн-версия (любая система):** [скачайте репозиторий в ZIP](https://github.com/RegulusAnon/WikiboxStudio/archive/refs/heads/main.zip), откройте `offline/` и дважды щёлкните `index.html` (или `offline/<язык>/index.html`)

## 🧩 Типы карточек

**[v1.4.0](RELEASE-1.4.0.md)** · **[v1.3.1](RELEASE-1.3.1.md)** · **[v1.3.0](RELEASE-1.3.0.md)** · Парламент · События (прошедшие, текущие и предстоящие) · Языки · Научные теории · Техника

- 👤 **Персона** — биография, должностное лицо, монарх, с модулями (военная служба, наука, музыка, литература, религия, спорт, криминал)
- 🎩 **Политики и лидеры** — 272 должности, статус и срок мандата, преемственность, история выборов; импорт проектов Wikibox Political & Leadership Emulator
- 🏛️ **Государство** — страны и исторические государства, предшественники/преемники с флагами
- 🗳️ **Выборы** — кандидаты, парламентская сетка и референдумы
- 🎗️ **Партия**
- 🤝 **Альянс** — автоматическая карта мира с участниками
- 🌐 **Организация** — наднациональные и геополитические организации
- 🏢 **Компания** — Infobox company, конструктор логотипов, финансы с динамикой
- 🎖️ **Военная** — вооружённые силы, подразделения, ополчения, вооружённые группы
- ⚔️ **Конфликт** — до 4 сторон, вкладка для каждой стороны, флаг у каждого пункта

## ✨ Возможности

- **Симулятор вики-страницы:** Vector 2022, Vector (2010), MonoBook и Minerva (мобильная), светлая/тёмная тема, оглавление, комментарии и нумерованные сноски с обратными ссылками ^ a b, навигационные шаблоны, категории
- **Около 1100 флагов** в одном окне: современные, Англосфера (266), исторические, Вторая мировая, международные организации, непризнанные/безгосударственные, Strangereal, TNO, упрощённые — или загрузите свои
- **Редактор пунктов** (как в wikiboxmileditor) в Конфликте, Альянсе и Военной карточке: флаг, стиль, подпункты, разделители, судьба командира
- **Конструктор логотипов** (оригинальные SVG) и **генератор статьи** по данным карточки
- **Экспорт:** HTML, полная вики-страница (HTML), Markdown, вики-текст (`{{Infobox …}}`, универсальный `{{Infobox}}` или вся статья), PNG и JSON
- Живой предпросмотр, автосохранение в браузере, отмена/повтор, импорт/резервная копия JSON и ссылки для отправки

## 📖 Полная документация

Подробное руководство (использование, экспорт, структура папок, требования) находится в папке каждого языка:

[English](offline/en/README.md) · [Português](offline/pt-BR/README.md) · [Español](offline/es/README.md) · [Français](offline/fr/README.md) · [Русский](offline/ru/README.md) · [العربية](offline/ar/README.md)

## 📁 Структура репозитория

```
offline/        то же приложение, открывается двойным щелчком (file://), папка на каждый язык
github-pages/   то же приложение с относительными путями — версия по ссылкам выше
desktop/        проект Tauri 2 + windows/ (установщик и портативный .exe)
```

**Требования:** любой современный браузер (Chrome, Edge, Firefox, Safari). Приложению для Windows нужна Windows 10/11 с WebView2 (уже входит в Windows 11).

## ⚖️ Авторы и лицензии

Флаги: flag-icons (MIT), Викисклад (у каждого файла своя лицензия), наборы wikiboxmileditor и набор «Anglosphere Flags» (схематичные реконструкции). Вымышленные флаги (Strangereal, TNO) принадлежат их авторам. Подробности — в `LICENSES.md` в папке каждого языка.
