# DINAM — Privacy Policy / Политика конфиденциальности

*Last updated / Обновлено: December 24, 2026*

[English](#english) · [Русский](#русский)

---

## English

### Profile customization

You can set a display name, a unique @username, an “About me” text of up to 160 characters, a favorite badge, an avatar, a banner, a frame and availability. Images are cropped and re-encoded on your device. When you save, we store these settings and compressed images in Cloudflare D1 until you replace or remove them or delete your account. Badges earned in DINAM for Windows are linked to your account so you can choose one on the website; paid badges are calculated from your purchases. If you use the free Pro trial in DINAM for Windows while signed in, the app tells our server how much of it is left, and we keep its end date with your account so that avatar frames work during the trial. In “Privacy and search” you choose what current friends see: display name, @username, About me, date joined, favorite badge, badge collection, avatar, banner, frame, pet, card color, days with DINAM, online status, last seen, music, game, and your Discord name and avatar. Hidden sections are not sent to friends. Your display name and @username may appear in friend requests unless you hide them. People can find you by @username or Discord username only if you turn that on; your friend code always works. Invisible mode hides your activity and last seen; Do not disturb mutes social notifications.

### Optional email sign-in

If you enter your email, we send it to Resend to deliver a one-time code. Codes expire in 10 minutes. Cloudflare D1 stores the verified address until you delete the account. We use it for authentication, never show it to friends and do not request it from Discord. We temporarily store keyed hashes for code verification and abuse prevention, including a keyed hash of the IP address for hourly limits. Expired entries are cleared on subsequent requests. Web sessions use sessionStorage and expire after 24 hours. You can link Discord or unlink it after verifying email. Delete your account in the Windows app under Settings → Profile.

DINAM ("the app") is a utility for Windows that shows music, notifications, volume and other live activities in an "island" at the top of the screen. We respect your privacy: **we never sell your data, there is no advertising, and most of what the app does happens only on your computer.** The app sends only what is described below: anonymous usage statistics (can be turned off), error reports (only if you turn them on), and — only if you choose to use them — your optional DINAM account, friends and Pro license.

### What the app processes — on your device only
To show live activities, the app reads information from Windows. It is processed in memory on your computer, is **never sent to us or to third parties**, and is not stored unless noted:

| Data | Why | Stored? |
|---|---|---|
| Now-playing media (title, artist, artwork) via Windows media controls | Show the current track and playback controls | No |
| Windows notifications (app name, title, text), with your permission | Show notifications in the island | No |
| Buttons of those notifications and the reply you type (can be turned off in Settings → Activities) | Open the right chat and pass your reply or your answer to a call to the program the notification came from (for example Telegram or Discord). That program sends it, not DINAM. The last few messages of a chat are kept only in memory, to show them above the reply box | No |
| Clipboard contents at the moment you copy | Show a short "Copied" preview. Content marked by password managers as private is ignored | No |
| Clipboard history: texts, pictures and file paths you copied (can be turned off in Settings → Activities) | Let you paste something you copied earlier. Content marked by password managers as private never gets in | Locally and encrypted with your Windows account (`%LOCALAPPDATA%\DINAM\Clipboard`), for up to 45 days; entries you pin stay until you remove them. "Erase" deletes it at once |
| Which apps use the camera or microphone (from the Windows privacy log) | Show the camera/microphone indicator | No |
| Camera, only while you keep the "Mirror" card open | Let you see yourself before a call. The picture is only shown on your screen | No |
| Microphone, only if you turn it on for screen recordings, and only while recording | Add your voice to the video you record | Only inside the video you save |
| The computer's sound, only while you record the screen (can be turned off) | Add sound to the video you record | Only inside the video you save |
| The part of the screen you select for "Text from screen" or the color picker | Copy its text or color. Recognition is done by Windows on your computer | No |
| The picture of a window, only while you keep that window in the island (can be turned off) | Show the window live inside the island | No |
| Average colors of a thin strip of the screen right above the DINAM dock (can be turned off) | Make the background behind the dock match the window above it. Only the colors are kept, in memory; no picture is saved | No |
| Which apps are playing sound and how loud they are | Show a volume slider for each app | No |
| Volume, battery, audio devices, downloads folder progress, file copy progress | Show the corresponding activities | No |
| Volume media keys; DINAM hotkeys; the PrtScn key and the Win key if you turn those features on | Show the volume indicator, open DINAM tools, take a screenshot, open DINAM Start. No other keystrokes are read or recorded | No |
| Screenshots and screen recordings you take | Save them where you expect | Locally (`Pictures\Screenshots`, `Videos\Screen Recordings`) |
| Photos you open in the photo editor | Edit them; background removal also runs on your computer | Only the copies you save |
| Steam game sessions (which Steam game is running, from the Steam registry keys) | Show your play time | Totals per day, locally (`%APPDATA%\DINAM\playtime.json`) |
| To-dos and note you type | Show them under the clock | Locally (`settings.json`) |
| Files you drop on the shelf | Remember the shelf between launches | Paths only, locally (`%APPDATA%\DINAM\shelf.json`) |
| Settings (city, calendar link, preferences) | Remember your choices | Locally (`%APPDATA%\DINAM\settings.json`) |

### Network requests
The app connects to the internet only for features you use:
- **Weather** — the city name you enter (to find coordinates) and the coordinates are sent to [Open-Meteo](https://open-meteo.com/) to get the forecast. No personal identifiers are sent.
- **Calendar** — if you add an iCal link, the app downloads it directly from the address you provided (e.g. Google, Outlook, Yandex, iCloud).
- **Lyrics** — when music is playing and "Lyrics" is on (Settings → Content → Player), the app looks up synced lyrics in the open [LRCLIB](https://lrclib.net/) database: only the track title, artist name and track length are sent. Nothing about you is sent.
- **Updates** — the version downloaded from our website checks [GitHub](https://github.com/Aqiro/DINAM/releases) for a newer version (can be turned off in Settings → About). The Microsoft Store version checks for updates through the Store. Nothing about you is sent.
- **Exchange rates and crypto** — for the clipboard converter and the clock widgets the app downloads public rates from [open.er-api.com](https://www.exchangerate-api.com/) (hourly) and [CoinGecko](https://www.coingecko.com/) (every 5 minutes, only if the crypto widget is on). Nothing about you or your clipboard is sent.
- **Translation (optional, off by default)** — if you turn on "Translate copied text", the copied text is sent to the [MyMemory](https://mymemory.translated.net/) translation service to get the translation.
- **Background removal model (Pro)** — the first time you remove a background, the app downloads the open IS-Net model (about 180 MB) from GitHub. Your photos are never uploaded; the work is done on your computer.
- **Phone link (optional, off by default)** — when you turn it on, the app runs a small server **inside your home network only** so your phone can open the DINAM page. Access requires the key from the QR code; requests from outside the local network are refused. Track info, artwork, volume, the PC sound (if you choose to listen on the phone), clipboard text and files you send travel only between your phone and your computer and never go through our servers. Files from the phone are saved to `Downloads\From phone`.
- **Error reports (optional, off by default)** — if you enable "Send error reports" (in Settings → General or on the welcome screen) and the app crashes, a report is sent to [Sentry](https://sentry.io/) (Functional Software, Inc.), which we use to find and fix bugs. A report contains only: the app and Windows version, the error message and the list of code functions where it happened, language and time zone, memory and processor information. Before sending, the app removes your user name, computer name, folder paths and links. Reports **do not** contain what you play, notifications, clipboard contents, files or any account identifiers. Reports are kept for up to 90 days. You can turn this off at any time.
- **Anonymous statistics (on by default, can be turned off)** — so we know how many people use DINAM, about every 15 minutes while it runs the app sends to our counter on [Cloudflare](https://www.cloudflare.com/) (Cloudflare Workers): a random install number created on your computer (not linked to you, your account or your device), the app version, whether it came from Microsoft Store or the website, whether Pro or the Pro trial is on, the interface language, the Windows build number, the number of monitors, the current local hour, how many minutes DINAM was in use today, and short labels of which DINAM features are turned on (for example "dock", "pet", "lyrics" — no file names, paths or texts). Cloudflare tells the counter your country (a two-letter code); we keep only that code, never your IP address. We do not store your name, computer name or anything about what you do in other apps. Only totals are shown (how many people use DINAM, per day, per version, per country, which features are popular). Turn it off in Settings → General → "Anonymous statistics". Your total time with DINAM and your day streak shown in your profile stay on your computer.
- **DINAM account (optional)** — DINAM tabs can share your active session in the same browser when you open the site from Windows. After you approve sign-in, the browser returns a one-time code to DINAM on this computer. The app keeps its session in Windows Credential Manager. If you link Discord, we store your Discord ID, username, display name, avatar and sign-in times on [Cloudflare](https://www.cloudflare.com/). We do not request your email, servers or messages from Discord or keep its access token. Deleting the account removes your profile, verified email and sessions.
- **DINAM Pro purchases (optional)** — sign in with a verified email to buy Pro. We associate your order and license with your DINAM account and send a random order ID to [Paddle](https://www.paddle.com/) (Paddle.com Market Ltd), our reseller and Merchant of Record. You enter billing details directly with Paddle. We do not receive your card number. We store the order ID, account ID, license key, plan, status, expiration and Paddle transaction, customer and subscription IDs on Cloudflare. DINAM checks your account for Pro access. For existing keys, it sends the key and a random installation ID to check activation on up to three computers. Deleting your DINAM account does not cancel a Paddle subscription.
- **Community and friends (optional, beta)** — if you are signed in, DINAM gives you a friend code and, every 1–3 minutes, sends our server what your friends may see: your pet (kind, growth stage, outfit), your accent color, your badges, the number of days you used DINAM and, if you allow it, the title and artist of the music playing now and the name of the Steam game you are playing. Only your friends see this; strangers only see your display name and @username (unless you hide them) when you send them a friend request. Our server keeps your friends list, pending requests, blocks, your latest status and undelivered waves and shared tracks (deleted once delivered, or after a day). There is no free-text chat. You can turn off music and game sharing, become invisible, remove or block anyone, and deleting your account removes all of this.

### Children
The app is not directed at children and does not knowingly collect any data from anyone.

### Deleting data
Uninstalling the app removes it; settings and the shelf can be deleted by removing the `%APPDATA%\DINAM` folder (the classic installer offers to do this).

### Changes and contact
If this policy changes, the updated version will be published at this address. Questions: open an issue in this repository.

---

## Русский

### Оформление профиля

Можно выбрать ник, уникальный @username, текст «О себе» до 160 символов, любимый бейдж, аватар, баннер, рамку и статус. Изображения обрезаются и сжимаются на вашем устройстве. После сохранения настройки и сжатые изображения хранятся в Cloudflare D1 до замены, сброса или удаления аккаунта. Бейджи, полученные в DINAM для Windows, привязываются к аккаунту, чтобы их можно было выбрать на сайте; платные бейджи рассчитываются по покупкам. Если вы вошли в аккаунт и пользуетесь пробным Pro в DINAM для Windows, приложение сообщает нашему серверу, сколько его осталось, а мы храним дату его окончания вместе с аккаунтом, чтобы во время пробного работала рамка аватара. В разделе «Приватность и поиск» вы выбираете, что видят ваши текущие друзья: ник, @username, «О себе», дату регистрации, любимый бейдж, коллекцию бейджей, аватар, баннер, рамку, питомца, цвет карточки, дни с DINAM, статус в сети, последний вход, музыку, игру, а также ник и аватар Discord. Скрытые разделы друзьям не передаются. Ник и @username видны в заявках в друзья, если вы их не скрыли. Найти вас по @username или нику Discord можно, только если вы это включили; код друга работает всегда. «Невидимка» скрывает активность и время последнего входа, «Не беспокоить» отключает уведомления сообщества.

### Вход по почте по желанию

Введённый адрес мы передаём Resend для доставки одноразового кода. Код действует 10 минут. Подтверждённый адрес хранится в Cloudflare D1 до удаления аккаунта. Он нужен для входа, скрыт от друзей и не запрашивается у Discord. Для проверки кода и защиты от злоупотреблений временно храним хеши с секретным ключом, включая хеш IP для часового лимита. Просроченные записи удаляются при следующих запросах. Сессия сайта хранится в sessionStorage и действует 24 часа. После подтверждения почты можно привязать или отвязать Discord. Удалить аккаунт можно в приложении Windows: Настройки → Профиль.

DINAM («приложение») — утилита для Windows, которая показывает музыку, уведомления, громкость и другие «живые активности» в «острове» вверху экрана. **Мы никогда не продаём ваши данные, в приложении нет рекламы, и почти всё, что оно делает, происходит только на вашем компьютере.** Приложение отправляет только то, что описано ниже: анонимную статистику (можно выключить), отчёты об ошибках (только если вы их включили) и — только если вы сами ими пользуетесь — необязательный аккаунт DINAM, друзей и лицензию Pro.

### Что обрабатывается — только на вашем компьютере
Чтобы показывать активности, приложение читает данные Windows. Они обрабатываются в памяти на вашем компьютере, **никогда не отправляются нам или третьим лицам** и не сохраняются, если не указано иное:

| Данные | Зачем | Хранится? |
|---|---|---|
| Что играет (название, исполнитель, обложка) — через системное управление медиа | Показать трек и кнопки | Нет |
| Уведомления Windows (приложение, заголовок, текст) — с вашего разрешения | Показать уведомление в острове | Нет |
| Кнопки этих уведомлений и ответ, который вы пишете (можно выключить в «Настройки → Активности») | Открыть нужный чат и передать ваш ответ или решение по звонку той программе, от которой пришло уведомление (например, Telegram или Discord). Отправляет ответ она, а не DINAM. Несколько последних сообщений чата хранятся только в памяти, чтобы показать их над полем ответа | Нет |
| Содержимое буфера обмена в момент копирования | Короткое «Скопировано». То, что менеджеры паролей помечают как личное, игнорируется | Нет |
| История буфера: скопированные тексты, картинки и пути к файлам (можно выключить в «Настройки → Активности») | Вставить то, что вы копировали раньше. То, что менеджеры паролей помечают как личное, туда не попадает | На компьютере, зашифровано ключом вашей учётной записи Windows (`%LOCALAPPDATA%\DINAM\Clipboard`), до 45 дней; закреплённое — пока вы его не уберёте. «Стереть» удаляет сразу |
| Какие приложения используют камеру или микрофон (из журнала конфиденциальности Windows) | Индикатор камеры/микрофона | Нет |
| Камера — только пока открыта карточка «Зеркало» | Посмотреть на себя перед звонком. Картинка видна только на вашем экране | Нет |
| Микрофон — только если вы включили его для записи экрана и только во время записи | Добавить ваш голос в видео | Только в видео, которое вы сохранили |
| Звук компьютера — только во время записи экрана (можно выключить) | Добавить звук в видео | Только в видео, которое вы сохранили |
| Часть экрана, выделенная для «Текста с экрана» или пипетки | Скопировать текст или цвет. Распознаёт сама Windows на вашем компьютере | Нет |
| Картинка окна — только пока это окно лежит в острове (можно выключить) | Показать окно внутри острова вживую | Нет |
| Средние цвета узкой полоски экрана прямо над доком DINAM (можно выключить) | Подобрать фон за доком под окно над ним. Остаются только цвета, в памяти; картинка не сохраняется | Нет |
| Какие программы сейчас звучат и как громко | Показать ползунок громкости у каждой программы | Нет |
| Громкость, батарея, аудиоустройства, загрузки, копирование файлов | Показать соответствующие активности | Нет |
| Клавиши громкости; горячие клавиши DINAM; клавиши PrtScn и Win, если вы включили эти функции | Индикатор громкости, инструменты DINAM, снимок экрана, «Пуск» DINAM. Другие нажатия не читаются и не записываются | Нет |
| Снимки и записи экрана, которые вы делаете | Сохранить их туда, где вы ждёте | На компьютере (`Изображения\Screenshots`, `Видео\Screen Recordings`) |
| Фото, открытые в фоторедакторе | Редактирование; удаление фона тоже идёт на вашем компьютере | Только копии, которые вы сохранили |
| Игровые сессии Steam (какая игра Steam запущена — из ключей реестра Steam) | Показать время в играх | Итоги по дням, на компьютере (`%APPDATA%\DINAM\playtime.json`) |
| Дела и заметка, которые вы пишете | Показать их под часами | На компьютере (`settings.json`) |
| Файлы, положенные на полку | Помнить полку между запусками | Только пути, на компьютере (`%APPDATA%\DINAM\shelf.json`) |
| Настройки (город, ссылка календаря и т. п.) | Помнить ваш выбор | На компьютере (`%APPDATA%\DINAM\settings.json`) |

### Сетевые запросы
Приложение выходит в интернет только для функций, которыми вы пользуетесь:
- **Погода** — введённое название города (чтобы найти координаты) и координаты отправляются в [Open-Meteo](https://open-meteo.com/) для получения прогноза. Личные идентификаторы не передаются.
- **Календарь** — если вы добавили ссылку iCal, приложение скачивает её напрямую по указанному вами адресу (Google, Outlook, Яндекс, iCloud и т. п.).
- **Текст песни** — если играет музыка и включён «Текст песни» («Настройки → Содержимое → Плеер»), приложение ищет синхронный текст в открытой базе [LRCLIB](https://lrclib.net/): передаются только название трека, исполнитель и длительность. Данные о вас не передаются.
- **Обновления** — версия с нашего сайта проверяет наличие новой версии на [GitHub](https://github.com/Aqiro/DINAM/releases) (можно выключить в «Настройки → О программе»). Версия из Microsoft Store проверяет обновления через Store. Данные о вас не передаются.
- **Курсы валют и криптовалют** — для конвертера в буфере и виджетов под часами приложение скачивает публичные курсы с [open.er-api.com](https://www.exchangerate-api.com/) (раз в час) и [CoinGecko](https://www.coingecko.com/) (раз в 5 минут, только если включён виджет криптовалюты). Данные о вас и содержимое буфера не передаются.
- **Перевод (по желанию, по умолчанию выключено)** — если включить «Перевод скопированного», скопированный текст отправляется в сервис перевода [MyMemory](https://mymemory.translated.net/), чтобы получить перевод.
- **Модель удаления фона (Pro)** — при первом удалении фона приложение скачивает с GitHub открытую модель IS-Net (около 180 МБ). Ваши фото никуда не загружаются — всё делается на компьютере.
- **Связь с телефоном (по желанию, по умолчанию выключено)** — когда вы её включаете, приложение запускает небольшой сервер **только внутри вашей домашней сети**, чтобы телефон мог открыть страницу DINAM. Нужен ключ из QR-кода; запросы не из локальной сети отклоняются. Сведения о треке, обложка, громкость, звук компьютера (если вы слушаете его на телефоне), текст из буфера и отправленные файлы идут только между вашим телефоном и компьютером и не проходят через наши серверы. Файлы с телефона сохраняются в «Загрузки\С телефона».
- **Отчёты об ошибках (по желанию, по умолчанию выключено)** — если вы включили «Отправлять отчёты об ошибках» (в «Настройки → Общие» или в окне приветствия) и приложение упало, отчёт отправляется в [Sentry](https://sentry.io/) (Functional Software, Inc.) — сервис, через который мы находим и исправляем ошибки. В отчёте только: версия приложения и Windows, текст ошибки и список функций кода, где она произошла, язык и часовой пояс, сведения о памяти и процессоре. Перед отправкой приложение удаляет имя пользователя, имя компьютера, пути к папкам и ссылки. В отчётах **нет** того, что вы слушаете, уведомлений, содержимого буфера обмена, файлов и идентификаторов учётных записей. Отчёты хранятся до 90 дней. Выключить отправку можно в любой момент.
- **Анонимная статистика (по умолчанию включена, можно выключить)** — чтобы понимать, сколько людей пользуются DINAM, примерно раз в 15 минут, пока приложение запущено, оно отправляет на наш счётчик в [Cloudflare](https://www.cloudflare.com/) (Cloudflare Workers): случайный номер установки, созданный на вашем компьютере (не связан с вами, вашей учётной записью или устройством), версию приложения, откуда оно установлено (Microsoft Store или сайт), включён ли Pro или пробный Pro, язык интерфейса, номер сборки Windows, число мониторов, текущий местный час, сколько минут DINAM работал сегодня и короткие метки включённых функций DINAM (например «док», «питомец», «текст песни» — без имён файлов, путей и текстов). Cloudflare сообщает счётчику вашу страну (двухбуквенный код) — мы храним только этот код, а IP-адрес не храним никогда. Мы не храним ваше имя, имя компьютера и ничего о том, что вы делаете в других программах. Видны только итоги (сколько людей с DINAM, по дням, версиям, странам, какие функции популярны). Выключить — «Настройки → Общие → Анонимная статистика». Общее время с DINAM и серия дней в профиле остаются на вашем компьютере.
- **Аккаунт DINAM (необязательно)** — когда вы открываете сайт из приложения Windows, вкладки DINAM в одном браузере могут использовать общую активную сессию. После подтверждения входа браузер передаёт одноразовый код приложению на этом компьютере. Сессия приложения хранится в диспетчере учётных данных Windows. Если вы привязали Discord, мы храним в [Cloudflare](https://www.cloudflare.com/) номер пользователя Discord, логин, отображаемое имя, аватар и время входа. Почту, серверы и сообщения у Discord не запрашиваем, токен Discord не сохраняем. При удалении аккаунта удаляются профиль, подтверждённая почта и все сессии.
- **Покупка DINAM Pro (необязательно)** — для покупки войдите в аккаунт с подтверждённой почтой. Мы привязываем заказ и лицензию к аккаунту DINAM и передаём случайный номер заказа нашему продавцу и реселлеру [Paddle](https://www.paddle.com/) (Paddle.com Market Ltd). Платёжные данные вы вводите в Paddle. Номер карты мы не получаем. В Cloudflare хранятся номера заказа и аккаунта, ключ, тариф, статус и срок лицензии, номера транзакции, подписки и покупателя в Paddle. DINAM проверяет доступ к Pro через аккаунт. Для ранее выданных ключей программа отправляет ключ и случайный номер установки для проверки активации на трёх компьютерах. Удаление аккаунта DINAM не отменяет подписку в Paddle.
- **Сообщество и друзья (необязательно, бета)** — если вы вошли, DINAM выдаёт вам код друга и раз в 1–3 минуты отправляет на наш сервер то, что видят ваши друзья: питомца (вид, ступень, наряд), цвет акцента, бейджики, сколько дней вы с DINAM и, если вы разрешили, название и исполнителя музыки, которая играет сейчас, и название игры Steam, в которую вы играете. Это видят только друзья; посторонние видят только ник и @username (если вы их не скрыли), когда вы отправляете им заявку. Сервер хранит список друзей, заявки, блокировки, ваш последний статус и недоставленные приветы и треки (удаляются после доставки или через сутки). Свободной переписки нет. Делиться музыкой и игрой можно выключить, можно стать невидимкой, удалить или заблокировать любого, а удаление аккаунта стирает всё это.

### Дети
Приложение не предназначено специально для детей и ни у кого не собирает данные.

### Удаление данных
Удаление приложения удаляет его; настройки и полку можно удалить, стерев папку `%APPDATA%\DINAM` (классический установщик предлагает это сделать).

### Изменения и связь
Если политика изменится, новая версия будет опубликована по этому адресу. Вопросы — через Issues в этом репозитории.
