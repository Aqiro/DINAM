# DINAM — Privacy Policy / Политика конфиденциальности

*Last updated / Обновлено: December 10, 2026*

[English](#english) · [Русский](#русский)

---

## English

DINAM ("the app") is a utility for Windows that shows music, notifications, volume and other live activities in an "island" at the top of the screen. We respect your privacy: **the app does not collect, sell or share your personal data, has no accounts, no advertising and no analytics.** The only diagnostic data it can send is an error report when the app crashes — and only if you turn this on (it is off by default).

### What the app processes — on your device only
To show live activities, the app reads information from Windows. It is processed in memory on your computer, is **never sent to us or to third parties**, and is not stored unless noted:

| Data | Why | Stored? |
|---|---|---|
| Now-playing media (title, artist, artwork) via Windows media controls | Show the current track and playback controls | No |
| Windows notifications (app name, title, text), with your permission | Show notifications in the island | No |
| Clipboard contents at the moment you copy | Show a short "Copied" preview. Content marked by password managers as private is ignored | No |
| Which apps use the camera or microphone (from the Windows privacy log) | Show the camera/microphone indicator. The app never accesses the camera or microphone itself | No |
| Volume, battery, audio devices, downloads folder progress, file copy progress | Show the corresponding activities | No |
| Volume media keys | Show the volume indicator. No other keystrokes are read or recorded | No |
| Files you drop on the shelf | Remember the shelf between launches | Paths only, locally (`%APPDATA%\DINAM\shelf.json`) |
| Settings (city, calendar link, preferences) | Remember your choices | Locally (`%APPDATA%\DINAM\settings.json`) |

### Network requests
The app connects to the internet only for features you use:
- **Weather** — the city name you enter (to find coordinates) and the coordinates are sent to [Open-Meteo](https://open-meteo.com/) to get the forecast. No personal identifiers are sent.
- **Calendar** — if you add an iCal link, the app downloads it directly from the address you provided (e.g. Google, Outlook, Yandex, iCloud).
- **Lyrics** — when music is playing and "Lyrics" is on (Settings → Activities), the app looks up synced lyrics in the open [LRCLIB](https://lrclib.net/) database: only the track title, artist name and track length are sent. Nothing about you is sent.
- **Updates** — the version downloaded from our website checks [GitHub](https://github.com/Aqiro/DINAM/releases) for a newer version (can be turned off in Settings → About). The Microsoft Store version checks for updates through the Store. Nothing about you is sent.
- **Error reports (optional, off by default)** — if you enable "Send error reports" (in Settings → General or on the welcome screen) and the app crashes, a report is sent to [Sentry](https://sentry.io/) (Functional Software, Inc.), which we use to find and fix bugs. A report contains only: the app and Windows version, the error message and the list of code functions where it happened, language and time zone, memory and processor information. Before sending, the app removes your user name, computer name, folder paths and links. Reports **do not** contain what you play, notifications, clipboard contents, files or any account identifiers. Reports are kept for up to 90 days. You can turn this off at any time.

### Children
The app is not directed at children and does not knowingly collect any data from anyone.

### Deleting data
Uninstalling the app removes it; settings and the shelf can be deleted by removing the `%APPDATA%\DINAM` folder (the classic installer offers to do this).

### Changes and contact
If this policy changes, the updated version will be published at this address. Questions: open an issue in this repository.

---

## Русский

DINAM («приложение») — утилита для Windows, которая показывает музыку, уведомления, громкость и другие «живые активности» в «острове» вверху экрана. **Приложение не собирает, не продаёт и не передаёт ваши личные данные. В нём нет учётных записей, рекламы и аналитики.** Единственное, что оно может отправить, — отчёт об ошибке, если приложение упало, и только если вы это включили (по умолчанию выключено).

### Что обрабатывается — только на вашем компьютере
Чтобы показывать активности, приложение читает данные Windows. Они обрабатываются в памяти на вашем компьютере, **никогда не отправляются нам или третьим лицам** и не сохраняются, если не указано иное:

| Данные | Зачем | Хранится? |
|---|---|---|
| Что играет (название, исполнитель, обложка) — через системное управление медиа | Показать трек и кнопки | Нет |
| Уведомления Windows (приложение, заголовок, текст) — с вашего разрешения | Показать уведомление в острове | Нет |
| Содержимое буфера обмена в момент копирования | Короткое «Скопировано». То, что менеджеры паролей помечают как личное, игнорируется | Нет |
| Какие приложения используют камеру или микрофон (из журнала конфиденциальности Windows) | Индикатор камеры/микрофона. Само приложение к камере и микрофону не обращается | Нет |
| Громкость, батарея, аудиоустройства, загрузки, копирование файлов | Показать соответствующие активности | Нет |
| Клавиши громкости | Показать индикатор громкости. Другие нажатия не читаются и не записываются | Нет |
| Файлы, положенные на полку | Помнить полку между запусками | Только пути, на компьютере (`%APPDATA%\DINAM\shelf.json`) |
| Настройки (город, ссылка календаря и т. п.) | Помнить ваш выбор | На компьютере (`%APPDATA%\DINAM\settings.json`) |

### Сетевые запросы
Приложение выходит в интернет только для функций, которыми вы пользуетесь:
- **Погода** — введённое название города (чтобы найти координаты) и координаты отправляются в [Open-Meteo](https://open-meteo.com/) для получения прогноза. Личные идентификаторы не передаются.
- **Календарь** — если вы добавили ссылку iCal, приложение скачивает её напрямую по указанному вами адресу (Google, Outlook, Яндекс, iCloud и т. п.).
- **Текст песни** — если играет музыка и включён «Текст песни» («Настройки → Активности»), приложение ищет синхронный текст в открытой базе [LRCLIB](https://lrclib.net/): передаются только название трека, исполнитель и длительность. Данные о вас не передаются.
- **Обновления** — версия с нашего сайта проверяет наличие новой версии на [GitHub](https://github.com/Aqiro/DINAM/releases) (можно выключить в «Настройки → О программе»). Версия из Microsoft Store проверяет обновления через Store. Данные о вас не передаются.
- **Отчёты об ошибках (по желанию, по умолчанию выключено)** — если вы включили «Отправлять отчёты об ошибках» (в «Настройки → Общие» или в окне приветствия) и приложение упало, отчёт отправляется в [Sentry](https://sentry.io/) (Functional Software, Inc.) — сервис, через который мы находим и исправляем ошибки. В отчёте только: версия приложения и Windows, текст ошибки и список функций кода, где она произошла, язык и часовой пояс, сведения о памяти и процессоре. Перед отправкой приложение удаляет имя пользователя, имя компьютера, пути к папкам и ссылки. В отчётах **нет** того, что вы слушаете, уведомлений, содержимого буфера обмена, файлов и идентификаторов учётных записей. Отчёты хранятся до 90 дней. Выключить отправку можно в любой момент.

### Дети
Приложение не предназначено специально для детей и ни у кого не собирает данные.

### Удаление данных
Удаление приложения удаляет его; настройки и полку можно удалить, стерев папку `%APPDATA%\DINAM` (классический установщик предлагает это сделать).

### Изменения и связь
Если политика изменится, новая версия будет опубликована по этому адресу. Вопросы — через Issues в этом репозитории.
