# RIFT

Команды для пентеста в браузере. Выбираешь раздел, подставляешь адрес и порт, копируешь готовую команду.

**[Открыть сайт](https://pr4gmat.github.io/rift/)**

![Генератор команд RIFT](docs/preview.png)

## Что есть

102 команды в 10 разделах: DNS и OSINT, сеть, веб, SQL-инъекции, reverse shell, передача файлов, хеши, Linux, Windows, файлы и код.

У каждой команды есть кнопка копирования и короткое пояснение. Можно найти команду через поиск, переключить терминал между Linux/WSL и PowerShell или скачать выбранный раздел в текстовом виде.

В каталоге 32 инструмента. У каждого указаны назначение, установка, примеры запуска и ссылка на документацию. Адреса из формы подставляются и в примеры.

## Запуск у себя

Нужны Git и Node.js 20 или новее. Зависимостей у сайта нет.

```sh
git clone https://github.com/pr4gmat/rift.git
cd rift
npm start
```

Открой <http://127.0.0.1:4173>.

Команды запускаются в твоём терминале. Адреса, cookie и остальные значения остаются в памяти вкладки и сбрасываются после перезагрузки страницы.

## Обновление сайта

GitHub Pages берёт файлы из ветки `gh-pages`. После изменений сохрани коммит и выполни:

```sh
npm run publish:pages
```

Скрипт отправит содержимое `dist` в ветку публикации. GitHub Pages обновит сайт после сборки. Папку `dist` можно разместить и на другом статическом хостинге.

## Проверки и исходники

```sh
npm test
```

- `dist/commands.mjs` — команды, параметры и проверка значений.
- `dist/tools.mjs` — каталог софта и примеры.
- `dist/app.mjs` — интерфейс, поиск и копирование.
- `dist/styles.css` — оформление.
- `scripts/publish-pages.mjs` — публикация на GitHub Pages.

За основу по удобству взят [My Pentest Tools](https://tex2e.github.io/reverse-shell-generator/index.html). Синтаксис команд сверяется с документацией [Nmap](https://nmap.org/book/man.html), [sqlmap](https://github.com/sqlmapproject/sqlmap/wiki/Usage), [ffuf](https://github.com/ffuf/ffuf) и [Dalfox](https://dalfox.hahwul.com/reference/cli/).

Автор: [pr4gmat](https://github.com/pr4gmat). Лицензия MIT.
