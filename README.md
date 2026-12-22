<div align="center">

<img src="apps/windows/src-tauri/icons/128x128@2x.png" width="112" alt="HAniMori">

# HAniMori


## ⚠️ ВНИМАНИЕ: Контент 18+ / NSFW
Этот репозиторий содержит материалы, предназначенные только для совершеннолетних. 
Продолжая просмотр, вы подтверждаете свое совершеннолетие.


### Смотрите аниме и ведите списки AniList на русском — на ПК и ТВ. 
### Доступен просмотр 18+ контента только на ПК версии. Форк AniMori, обновления не планируются.

Неофициальный клиент AniList для Windows, Android TV и телефона.

[![Версия](https://img.shields.io/badge/версия-3.1.0-02A9FF?style=flat-square&labelColor=0B1622)](https://github.com/greg6821-debug/HAnimori/releases)
[![Лицензия](https://img.shields.io/badge/лицензия-MIT-02A9FF?style=flat-square&labelColor=0B1622)](LICENSE)
[![Windows](https://img.shields.io/badge/Windows%2010%2F11-0078D4?style=flat-square&logo=windows&logoColor=white)](apps/windows)

**[Скачать для Windows](https://github.com/greg6821-debug/HAnimori/releases/latest)** ·
[Сборка из исходников](#сборка)

</div>

## Актуальные версии

| Приложение | Версия | Скачать |
| :--- | :--- | :--- |
| **Windows** 10/11 | 3.4.1 | [MSI, NSIS и Portable (x64)](https://github.com/foulnike/Animori/releases/latest) |
| **Android TV** 7.0+ | 3.4.1 | [APK arm64 и armv7](https://github.com/foulnike/Animori/releases/tag/android-tv-v3.4.1) |
| **Телефон** (Android 7.0+) | 3.4.1 | [APK arm64 и armv7](https://github.com/foulnike/Animori/releases/tag/android-v3.4.1) |

## Связь с разработчиком

Вопросы по работе AniMori и предложения по улучшению можно обсудить в [Discussions](https://github.com/foulnike/Animori/discussions). Об ошибках сообщайте в [Issues](https://github.com/foulnike/Animori/issues), а для личных обращений пишите на [foulnike@protonmail.com](mailto:foulnike@protonmail.com).

---

> [!WARNING]
> **Видеоисточники.** Встроенный плеер открывает потоки сторонних сервисов
> (Kodik, Anilibria), не связанных с AniMori и не являющихся
> правообладателями. Программа не размещает, не хранит и не копирует
> видеоматериал, лицензий на него не получает и прав на распространение не
> имеет; источники не проверяются, законность и доступность контента не
> гарантируются. За выбор источника и за просмотр отвечает пользователь.

## Настольное приложение

**Windows 10/11**, мышь и клавиатура. Установщик, MSI или портативный архив без
установки — в [выпусках](https://github.com/greg6821-debug/HAnimori/releases/latest).

<table>
  <tr>
    <td width="50%"><a href="apps/windows/assets/screenshots/home.png"><img src="apps/windows/assets/screenshots/home.png" alt="Главная с баннером «Ковбой Бибоп» и полками личного списка"></a><br><sub><b>Главная.</b> Продолжение просмотра и планы.</sub></td>
    <td width="50%"><a href="apps/windows/assets/screenshots/discovery.png"><img src="apps/windows/assets/screenshots/discovery.png" alt="Главная с подборкой Kyoto Animation, жанрами и рейтингом AniList"></a><br><sub><b>Подборки.</b> Студии, жанры и топ-100 AniList.</sub></td>
  </tr>
  <tr>
    <td width="50%"><a href="apps/windows/assets/screenshots/lists.png"><img src="apps/windows/assets/screenshots/lists.png" alt="Личный список аниме с сортировкой по оценке"></a><br><sub><b>Моё.</b> Статусы, оценки и прогресс просмотра.</sub></td>
    <td width="50%"><a href="apps/windows/assets/screenshots/stats.png"><img src="apps/windows/assets/screenshots/stats.png" alt="Сводка просмотров и сравнение личных оценок с рейтингом AniList"></a><br><sub><b>Статистика.</b> Время просмотра и сравнение оценок.</sub></td>
  </tr>
  <tr>
    <td width="50%"><a href="apps/windows/assets/screenshots/media.png"><img src="apps/windows/assets/screenshots/media.png" alt="Карточка аниме «Ковбой Бибоп»"></a><br><sub><b>Карточка аниме.</b> Описание, кадры, франшиза и персонажи.</sub></td>
    <td width="50%"><a href="apps/windows/assets/screenshots/player.png"><img src="apps/windows/assets/screenshots/player.png" alt="Плеер со списком серий и кадрами превью"></a><br><sub><b>Плеер.</b> Выбор серии и озвучки.</sub></td>
  </tr>
</table>

Перенос списка — из AniList, с Шикимори по нику или файлом выгрузки MyAnimeList.
Экспорт — в тот же XML, который принимают AniList, Шикимори и Kitsu, или копия в облако.
Смотрите в отдельном окне или передавайте на телевизор.
Подробности — в [apps/windows](apps/windows).

## Приложение для телевизора

**Android TV, Android 7.0 и новее**, управление с пульта.

<p align="center">
  <img src="apps/android-tv/screens/preview-calendar.png" width="23%" alt="Календарь выхода серий">
  <img src="apps/android-tv/screens/preview-recs.png" width="23%" alt="Полки рекомендаций">
  <img src="apps/android-tv/screens/preview-lists.png" width="23%" alt="Мои списки">
  <img src="apps/android-tv/screens/preview-card.png" width="23%" alt="Карточка тайтла">
</p>

<p align="center"><sub>Календарь · Рекомендации · Списки · Карточка</sub></p>

APK в [выпусках](https://github.com/foulnike/Animori/releases):



## Сборка

Нужен Node.js 24 или новее (npm 11): lock репозитория сгенерирован npm 11 и не
встаёт под npm 10 с Node 20/22.

```bash
npm ci
npm test
npm run typecheck
```

Разработка — из каталога приложения:

```bash
cd apps/windows   && npm run tauri dev
cd apps/android-tv && npm run tauri -- android dev
cd apps/android   && npm run tauri -- android dev   # туннель adb: см. apps/android
```

Для выпуска 3.4.1 используются теги `windows-v3.4.1`, `android-tv-v3.4.1` и `android-v3.4.1`.

## Устройство репозитория

[Индекс доступности Kodik](docs/KODIK.md) общий для Windows, Android и Android TV. Обновляется из [animori-data](https://github.com/foulnike/animori-data).

| Каталог | Что в нём |
| :--- | :--- |
| `packages/core` | Общее ядро: данные, снимок, облачная копия, видео |
| `apps/windows` | Настольное приложение: экраны и оболочка |
| `apps/android-tv` | Приложение для телевизора: экраны и оболочка |
| `apps/android` | Приложение для телефона: экраны и оболочка |
| `docs` | Документация: правовая и для разработчиков — [оглавление](docs/README.md) |

## Лицензия

[MIT](LICENSE). Зависимости приходят со своими лицензиями — перечень в
[THIRD-PARTY.md](docs/THIRD-PARTY.md), он собирается из `package-lock.json`. Русские названия и
описания приходят из [Shikimori](https://shiki-mori.com);
датасет собирается в [animori-data](https://github.com/foulnike/animori-data). Проект
неофициальный и с командой AniList не связан.

> [!WARNING]
> В разработке приложения использовались нейросети.

## Правовые документы

- [Политика обработки персональных данных](docs/PRIVACY.md) (русская и английская версии)
- [Условия использования](docs/TERMS.md) (русская и английская версии)
- [Безопасность](docs/SECURITY.md) — как сообщить об уязвимости
