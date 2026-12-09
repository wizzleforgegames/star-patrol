# ASSET_CATALOG.md — каталог графических ассетов

Все растровые ассеты игры — из двух CC0-пакетов Kenney (Kenney Vleugels, kenney.nl).
Проверка подлинности: побайтовое сравнение пиксельных данных с файлами исходных пакетов
(загружены в этом цикле: `SpaceShooterRedux.zip`, `kenney_spaceShooterExtension.zip`).

| Пакет | Источник | Лицензия | Подтверждение лицензии |
|---|---|---|---|
| Space Shooter Redux (295 ассетов) | https://kenney.nl/assets/space-shooter-redux , зеркало: https://opengameart.org/content/space-shooter-redux (`SpaceShooterRedux.zip`) | CC0 1.0 | `license.txt` в архиве: «License (Creative Commons Zero, CC0) … You may use these assets in personal and commercial projects.» |
| Space Shooter Extension (250+) | https://kenney.nl/assets/space-shooter-extension , зеркало: https://opengameart.org/content/space-shooter-extension-250 (`kenney_spaceShooterExtension.zip`) | CC0 1.0 | `License.txt` в архиве: «License (Creative Commons Zero, CC0) … personal and commercial projects.» |

Атрибуция по CC0 не обязательна, но указана: «Графика: Kenney (kenney.nl), Space Shooter Redux
и Space Shooter Extension, CC0».

**Единый стиль:** оба пакета нарисованы одним автором в одной манере (плоский вектор, белая
обводка, одна палитра). Программная отрисовка в `js/assets.js` — только эффекты: свечения,
частицы, кольца щита, градиентная туманность, HUD-полосы.

**Все файлы используются в игре** (неиспользуемые удалены: `fx/nebula.png`, `fx/stars_tile.png`,
`fx/star_big.png`, `fx/star_small.png` — неподтверждённая лицензия; `powerup/pill_green.png`,
`powerup/pill_yellow.png`, `powerup/powerupBlue_shield.png` — не применялись).

Всего файлов: **102** (все верифицированы по лицензии и просмотрены визуально, см. `docs/ASSET_QA.md`).

| Файл в игре | Размер | Пакет | Исходный путь в пакете | Проверка лицензии | Где используется |
|---|---|---|---|---|---|
| bio/astronaut_orange.png | 50×44 | Space Shooter Extension | `Sprites/Astronauts/spaceAstronauts_009.png` | PASS (байт-в-байт) | декорации (астронавты) |
| bio/astronaut_white.png | 34×44 | Space Shooter Extension | `Sprites/Astronauts/spaceAstronauts_001.png` | PASS (байт-в-байт) | декорации (астронавты) |
| boss/boss_1.png | 126×108 | Space Shooter Extension | `Sprites/Ships/spaceShips_004.png` | PASS (байт-в-байт) | босс финального сектора |
| boss/boss_2.png | 114×82 | Space Shooter Extension | `Sprites/Ships/spaceShips_009.png` | PASS (байт-в-байт) | босс финального сектора |
| debris/deb_circuit1.png | 37×72 | Space Shooter Redux | `Parts/wingGreen_1.png` | PASS (байт-в-байт) | обломки/ресурсы (6 типов) |
| debris/deb_circuit2.png | 42×80 | Space Shooter Redux | `Parts/wingGreen_4.png` | PASS (байт-в-байт) | обломки/ресурсы (6 типов) |
| debris/deb_crystal1.png | 14×28 | Space Shooter Extension | `Sprites/Parts/spaceParts_063.png` | PASS (байт-в-байт) | обломки/ресурсы (6 типов) |
| debris/deb_crystal2.png | 24×29 | Space Shooter Extension | `Sprites/Parts/spaceParts_065.png` | PASS (байт-в-байт) | обломки/ресурсы (6 типов) |
| debris/deb_fuel1.png | 82×49 | Space Shooter Extension | `Sprites/Rocket parts/spaceRocketParts_011.png` | PASS (байт-в-байт) | обломки/ресурсы (6 типов) |
| debris/deb_fuel2.png | 38×36 | Space Shooter Extension | `Sprites/Rocket parts/spaceRocketParts_013.png` | PASS (байт-в-байт) | обломки/ресурсы (6 типов) |
| debris/deb_girder1.png | 15×67 | Space Shooter Redux | `Parts/beamLong1.png` | PASS (байт-в-байт) | обломки/ресурсы (6 типов) |
| debris/deb_girder2.png | 25×64 | Space Shooter Redux | `Parts/beamLong2.png` | PASS (байт-в-байт) | обломки/ресурсы (6 типов) |
| debris/deb_girder3.png | 58×28 | Space Shooter Extension | `Sprites/Parts/spaceParts_088.png` | PASS (байт-в-байт) | обломки/ресурсы (6 типов) |
| debris/deb_hull1.png | 39×71 | Space Shooter Extension | `Sprites/Parts/spaceParts_001.png` | PASS (байт-в-байт) | обломки/ресурсы (6 типов) |
| debris/deb_hull2.png | 48×70 | Space Shooter Extension | `Sprites/Parts/spaceParts_012.png` | PASS (байт-в-байт) | обломки/ресурсы (6 типов) |
| debris/deb_magnet1.png | 26×84 | Space Shooter Redux | `Parts/wingBlue_2.png` | PASS (байт-в-байт) | обломки/ресурсы (6 типов) |
| debris/deb_magnet2.png | 42×74 | Space Shooter Redux | `Parts/wingBlue_6.png` | PASS (байт-в-байт) | обломки/ресурсы (6 типов) |
| debris/deb_module1.png | 16×38 | Space Shooter Extension | `Sprites/Parts/spaceParts_093.png` | PASS (байт-в-байт) | обломки/ресурсы (6 типов) |
| debris/deb_module2.png | 14×32 | Space Shooter Extension | `Sprites/Parts/spaceParts_094.png` | PASS (байт-в-байт) | обломки/ресурсы (6 типов) |
| debris/deb_panel1.png | 42×42 | Space Shooter Extension | `Sprites/Building/spaceBuilding_001.png` | PASS (байт-в-байт) | обломки/ресурсы (6 типов) |
| debris/deb_panel2.png | 84×84 | Space Shooter Extension | `Sprites/Building/spaceBuilding_009.png` | PASS (байт-в-байт) | обломки/ресурсы (6 типов) |
| debris/deb_quantum1.png | 26×26 | Space Shooter Extension | `Sprites/Parts/spaceParts_079.png` | PASS (байт-в-байт) | обломки/ресурсы (6 типов) |
| debris/deb_quantum2.png | 26×26 | Space Shooter Extension | `Sprites/Parts/spaceParts_080.png` | PASS (байт-в-байт) | обломки/ресурсы (6 типов) |
| debris/deb_scrap1.png | 40×20 | Space Shooter Redux | `Parts/beam1.png` | PASS (байт-в-байт) | обломки/ресурсы (6 типов) |
| debris/deb_scrap2.png | 41×17 | Space Shooter Redux | `Parts/beam4.png` | PASS (байт-в-байт) | обломки/ресурсы (6 типов) |
| debris/deb_scrap3.png | 42×28 | Space Shooter Redux | `Parts/engine2.png` | PASS (байт-в-байт) | обломки/ресурсы (6 типов) |
| enemy/enemy_black1.png | 93×84 | Space Shooter Redux | `Enemies/enemyBlack1.png` | PASS (байт-в-байт) | дроны (угрозы) |
| enemy/enemy_black2.png | 104×84 | Space Shooter Redux | `Enemies/enemyBlack2.png` | PASS (байт-в-байт) | дроны (угрозы) |
| enemy/enemy_black3.png | 103×84 | Space Shooter Redux | `Enemies/enemyBlack3.png` | PASS (байт-в-байт) | дроны (угрозы) |
| enemy/enemy_black4.png | 82×84 | Space Shooter Redux | `Enemies/enemyBlack4.png` | PASS (байт-в-байт) | дроны (угрозы) |
| enemy/enemy_black5.png | 97×84 | Space Shooter Redux | `Enemies/enemyBlack5.png` | PASS (байт-в-байт) | дроны (угрозы) |
| enemy/enemy_blue1.png | 93×84 | Space Shooter Redux | `Enemies/enemyBlue1.png` | PASS (байт-в-байт) | дроны (угрозы) |
| enemy/enemy_blue2.png | 104×84 | Space Shooter Redux | `Enemies/enemyBlue2.png` | PASS (байт-в-байт) | дроны (угрозы) |
| enemy/enemy_blue3.png | 103×84 | Space Shooter Redux | `Enemies/enemyBlue3.png` | PASS (байт-в-байт) | дроны (угрозы) |
| enemy/enemy_red1.png | 93×84 | Space Shooter Redux | `Enemies/enemyRed1.png` | PASS (байт-в-байт) | дроны (угрозы) |
| enemy/enemy_red2.png | 104×84 | Space Shooter Redux | `Enemies/enemyRed2.png` | PASS (байт-в-байт) | дроны (угрозы) |
| enemy/enemy_red3.png | 103×84 | Space Shooter Redux | `Enemies/enemyRed3.png` | PASS (байт-в-байт) | дроны (угрозы) |
| enemy/enemy_red4.png | 82×84 | Space Shooter Redux | `Enemies/enemyRed4.png` | PASS (байт-в-байт) | дроны (угрозы) |
| enemy/enemy_red5.png | 97×84 | Space Shooter Redux | `Enemies/enemyRed5.png` | PASS (байт-в-байт) | дроны (угрозы) + мини-босс «пиратский дрон» (событие) + иконка достижения |
| flame/flame_blue.png | 14×32 | Space Shooter Redux | `Effects/fire12.png` | PASS (байт-в-байт) | пламя двигателя |
| flame/flame_blue2.png | 14×31 | Space Shooter Redux | `Effects/fire14.png` | PASS (байт-в-байт) | пламя двигателя |
| flame/flame_yellow.png | 14×34 | Space Shooter Redux | `Effects/fire13.png` | PASS (байт-в-байт) | пламя двигателя |
| fx/cloud1.png | 37×36 | Space Shooter Extension | `PNG/Sprites/Effects/spaceEffects_013.png` | PASS (копия файла пакета) | дуги щита, искры/звёзды фона, дым, облака туманности, линии скорости |
| fx/cloud2.png | 50×52 | Space Shooter Extension | `PNG/Sprites/Effects/spaceEffects_016.png` | PASS (копия файла пакета) | дуги щита, искры/звёзды фона, дым, облака туманности, линии скорости |
| fx/cloud3.png | 26×26 | Space Shooter Extension | `PNG/Sprites/Effects/spaceEffects_011.png` | PASS (копия файла пакета) | дуги щита, искры/звёзды фона, дым, облака туманности, линии скорости |
| fx/shield1.png | 133×108 | Space Shooter Redux | `Effects/shield1.png` | PASS (байт-в-байт) | дуги щита, искры/звёзды фона, дым, облака туманности, линии скорости |
| fx/shield2.png | 143×119 | Space Shooter Redux | `Effects/shield2.png` | PASS (байт-в-байт) | дуги щита, искры/звёзды фона, дым, облака туманности, линии скорости |
| fx/shield3.png | 144×137 | Space Shooter Redux | `Effects/shield3.png` | PASS (байт-в-байт) | дуги щита, искры/звёзды фона, дым, облака туманности, линии скорости |
| fx/smoke1.png | 21×21 | Space Shooter Extension | `Sprites/Effects/spaceEffects_008.png` | PASS (байт-в-байт) | дуги щита, искры/звёзды фона, дым, облака туманности, линии скорости |
| fx/smoke2.png | 30×28 | Space Shooter Extension | `Sprites/Effects/spaceEffects_010.png` | PASS (байт-в-байт) | дуги щита, искры/звёзды фона, дым, облака туманности, линии скорости |
| fx/smoke3.png | 32×32 | Space Shooter Extension | `Sprites/Effects/spaceEffects_012.png` | PASS (байт-в-байт) | дуги щита, искры/звёзды фона, дым, облака туманности, линии скорости |
| fx/smoke4.png | 44×50 | Space Shooter Extension | `Sprites/Effects/spaceEffects_015.png` | PASS (байт-в-байт) | дуги щита, искры/звёзды фона, дым, облака туманности, линии скорости |
| fx/spark1.png | 25×24 | Space Shooter Redux | `Effects/star1.png` | PASS (байт-в-байт) | дуги щита, искры/звёзды фона, дым, облака туманности, линии скорости |
| fx/spark2.png | 25×24 | Space Shooter Redux | `Effects/star2.png` | PASS (байт-в-байт) | дуги щита, искры/звёзды фона, дым, облака туманности, линии скорости |
| fx/spark3.png | 24×24 | Space Shooter Redux | `Effects/star3.png` | PASS (байт-в-байт) | дуги щита, искры/звёзды фона, дым, облака туманности, линии скорости |
| fx/speed.png | 7×108 | Space Shooter Redux | `Effects/speed.png` | PASS (байт-в-байт) | дуги щита, искры/звёзды фона, дым, облака туманности, линии скорости |
| laser/laser_blue.png | 13×37 | Space Shooter Redux | `Lasers/laserBlue02.png` | PASS (байт-в-байт) | пули игрока и врагов |
| laser/laser_blue2.png | 9×37 | Space Shooter Redux | `Lasers/laserBlue05.png` | PASS (байт-в-байт) | пули игрока и врагов |
| laser/laser_red.png | 13×37 | Space Shooter Redux | `Lasers/laserRed02.png` | PASS (байт-в-байт) | пули игрока и врагов |
| laser/laser_red2.png | 9×37 | Space Shooter Redux | `Lasers/laserRed05.png` | PASS (байт-в-байт) | пули игрока и врагов |
| mine/mine_1.png | 46×46 | Space Shooter Extension | `Sprites/Building/spaceBuilding_006.png` | PASS (байт-в-байт) | мины |
| mine/mine_2.png | 28×28 | Space Shooter Extension | `Sprites/Building/spaceBuilding_008.png` | PASS (байт-в-байт) | мины |
| powerup/pill_blue.png | 22×21 | Space Shooter Redux | `PNG/Power-ups/pill_blue.png` | PASS (копия файла пакета) | редкие обломки + иконки ежедневных контрактов |
| powerup/powerupBlue_bolt.png | 34×33 | Space Shooter Redux | `PNG/Power-ups/powerupBlue_bolt.png` | PASS (копия файла пакета) | редкие обломки + иконки ежедневных контрактов |
| powerup/powerupBlue_star.png | 34×33 | Space Shooter Redux | `PNG/Power-ups/powerupBlue_star.png` | PASS (копия файла пакета) | редкие обломки + иконки ежедневных контрактов |
| powerup/star_bronze.png | 31×30 | Space Shooter Redux | `PNG/Power-ups/star_bronze.png` | PASS (копия файла пакета) | редкие обломки + иконки ежедневных контрактов |
| powerup/star_gold.png | 31×30 | Space Shooter Redux | `PNG/Power-ups/star_gold.png` | PASS (копия файла пакета) | редкие обломки + иконки ежедневных контрактов |
| powerup/star_silver.png | 31×30 | Space Shooter Redux | `PNG/Power-ups/star_silver.png` | PASS (копия файла пакета) | редкие обломки + иконки ежедневных контрактов |
| prop/prop_derelict.png | 276×400 | Space Shooter Extension | `Sprites/Station/spaceStation_024.png` | PASS (байт-в-байт) | декорации секторов (фон, без коллизий) + аварийный маяк (событие, кольцо-таймер поверх) + иконка достижения |
| prop/prop_dish.png | 124×347 | Space Shooter Extension | `Sprites/Station/spaceStation_020.png` | PASS (байт-в-байт) | декорации секторов (фон, без коллизий) |
| prop/prop_dome.png | 20×66 | Space Shooter Extension | `Sprites/Station/spaceStation_027.png` | PASS (байт-в-байт) | декорации секторов (фон, без коллизий) |
| prop/prop_relay.png | 55×57 | Space Shooter Extension | `Sprites/Building/spaceBuilding_012.png` | PASS (байт-в-байт) | декорации секторов (фон, без коллизий) |
| prop/prop_solar_blue.png | 172×52 | Space Shooter Extension | `Sprites/Station/spaceStation_018.png` | PASS (байт-в-байт) | декорации секторов (фон, без коллизий) |
| prop/prop_solar_yellow.png | 172×52 | Space Shooter Extension | `Sprites/Station/spaceStation_019.png` | PASS (байт-в-байт) | декорации секторов (фон, без коллизий) |
| prop/prop_station_yellow.png | 168×40 | Space Shooter Extension | `Sprites/Building/spaceBuilding_014.png` | PASS (байт-в-байт) | декорации секторов (фон, без коллизий) + торговец (событие, зелёное кольцо + подпись «×1.25») + иконка достижения |
| rock/rock_big1.png | 101×84 | Space Shooter Redux | `Meteors/meteorGrey_big1.png` | PASS (байт-в-байт) | астероиды и камни |
| rock/rock_big2.png | 120×98 | Space Shooter Redux | `Meteors/meteorGrey_big2.png` | PASS (байт-в-байт) | астероиды и камни |
| rock/rock_big3.png | 89×82 | Space Shooter Redux | `Meteors/meteorGrey_big3.png` | PASS (байт-в-байт) | астероиды и камни |
| rock/rock_big4.png | 98×96 | Space Shooter Redux | `Meteors/meteorGrey_big4.png` | PASS (байт-в-байт) | астероиды и камни |
| rock/rock_brown_big1.png | 101×84 | Space Shooter Redux | `Meteors/meteorBrown_big1.png` | PASS (байт-в-байт) | астероиды и камни |
| rock/rock_brown_big2.png | 120×98 | Space Shooter Redux | `Meteors/meteorBrown_big2.png` | PASS (байт-в-байт) | астероиды и камни |
| rock/rock_brown_big3.png | 89×82 | Space Shooter Redux | `Meteors/meteorBrown_big3.png` | PASS (байт-в-байт) | астероиды и камни |
| rock/rock_brown_big4.png | 98×96 | Space Shooter Redux | `Meteors/meteorBrown_big4.png` | PASS (байт-в-байт) | астероиды и камни |
| rock/rock_brown_med1.png | 43×43 | Space Shooter Redux | `Meteors/meteorBrown_med1.png` | PASS (байт-в-байт) | астероиды и камни |
| rock/rock_brown_med2.png | 45×40 | Space Shooter Redux | `Meteors/meteorBrown_med3.png` | PASS (байт-в-байт) | астероиды и камни |
| rock/rock_brown_small1.png | 28×28 | Space Shooter Redux | `Meteors/meteorBrown_small1.png` | PASS (байт-в-байт) | астероиды и камни |
| rock/rock_brown_small2.png | 29×26 | Space Shooter Redux | `Meteors/meteorBrown_small2.png` | PASS (байт-в-байт) | астероиды и камни |
| rock/rock_med1.png | 43×43 | Space Shooter Redux | `Meteors/meteorGrey_med1.png` | PASS (байт-в-байт) | астероиды и камни |
| rock/rock_med2.png | 45×40 | Space Shooter Redux | `Meteors/meteorGrey_med2.png` | PASS (байт-в-байт) | астероиды и камни |
| rock/rock_small1.png | 28×28 | Space Shooter Redux | `Meteors/meteorGrey_small1.png` | PASS (байт-в-байт) | астероиды и камни |
| rock/rock_small2.png | 29×26 | Space Shooter Redux | `Meteors/meteorGrey_small2.png` | PASS (байт-в-байт) | астероиды и камни |
| rock/rock_tiny1.png | 18×18 | Space Shooter Redux | `Meteors/meteorGrey_tiny1.png` | PASS (байт-в-байт) | астероиды и камни |
| rock/rock_tiny2.png | 16×15 | Space Shooter Redux | `Meteors/meteorGrey_tiny2.png` | PASS (байт-в-байт) | астероиды и камни |
| ship/ship_blue.png | 99×75 | Space Shooter Redux | `playerShip1_blue.png` | PASS (байт-в-байт) | игрок (5 скинов) + превью в экране скинов; обломки при гибели |
| ship/ship_dmg1.png | 99×76 | Space Shooter Redux | `Damage/playerShip1_damage1.png` | PASS (байт-в-байт) | игрок (5 скинов) + превью в экране скинов; обломки при гибели |
| ship/ship_dmg2.png | 99×76 | Space Shooter Redux | `Damage/playerShip1_damage2.png` | PASS (байт-в-байт) | игрок (5 скинов) + превью в экране скинов; обломки при гибели |
| ship/ship_dmg3.png | 100×76 | Space Shooter Redux | `Damage/playerShip1_damage3.png` | PASS (байт-в-байт) | игрок (5 скинов) + превью в экране скинов; обломки при гибели |
| ship/ship_green.png | 99×75 | Space Shooter Redux | `playerShip1_green.png` | PASS (байт-в-байт) | игрок (5 скинов) + превью в экране скинов; обломки при гибели |
| ship/ship_orange.png | 99×75 | Space Shooter Redux | `playerShip1_orange.png` | PASS (байт-в-байт) | игрок (5 скинов) + превью в экране скинов; обломки при гибели |
| ship/ship_red.png | 99×75 | Space Shooter Redux | `playerShip1_red.png` | PASS (байт-в-байт) | игрок (5 скинов) + превью в экране скинов; обломки при гибели |
| ship/ship_void.png | 98×75 | Space Shooter Redux | `playerShip3_blue.png` | PASS (байт-в-байт) | игрок (5 скинов) + превью в экране скинов; обломки при гибели |
| station/station_base.png | 172×288 | Space Shooter Extension | `Sprites/Station/spaceStation_021.png` | PASS (байт-в-байт) | станция «Гелиос» (док) |


---

# Аудио-ассеты (30 файлов, все CC0)

Проверка в этом цикле: скачаны исходные CC0-пакеты (kenney.nl) и исходники музыки
(opengameart.org), файлы игры сравнены с ними по ауди-отпечатку (длительность +
профиль энергии по 200 окнам + RMS). Совпадение подтверждено для всех 30 файлов.
Скрипт проверки: `/tmp/amatch.py`, `/tmp/aver.py` (вне проекта, запускать повторно
при замене звуков).

| Пакет / источник | Ссылка | Лицензия | Подтверждение |
|---|---|---|---|
| Kenney — Interface Sounds | https://kenney.nl/assets/interface-sounds | CC0 1.0 | `License.txt` в архиве пакета |
| Kenney — Impact Sounds | https://kenney.nl/assets/impact-sounds | CC0 1.0 | `License.txt` в архиве пакета |
| Kenney — Sci-Fi Sounds | https://kenney.nl/assets/sci-fi-sounds | CC0 1.0 | `License.txt` в архиве пакета |
| Kenney — Digital Audio | https://kenney.nl/assets/digital-audio | CC0 1.0 | `License.txt` в архиве пакета |
| Kenney — Music Jingles | https://kenney.nl/assets/music-jingles | CC0 1.0 | `License.txt` в архиве пакета |
| «Space Music: Out There», автор yd | https://opengameart.org/content/space-music-out-there | CC0 1.0 | страница OGA: License(s): CC0; файл `OutThere_0.ogg` |
| «Another space background track» (Observing The Star), автор yd | https://opengameart.org/content/another-space-background-track | CC0 1.0 | страница OGA: License(s): CC0; файл `ObservingTheStar.zip` |
| «Futuristic-Resources», автор section31 | https://opengameart.org/content/futuristic-resources | CC0 1.0 | страница OGA: License(s): CC0; файл `S31-Futuristic-Resources.ogg` |

Атрибуция по CC0 не обязательна. Все звуки перекодированы в Ogg Vorbis (libsndfile),
что не меняет их содержания; изменения отмечены в таблице ниже.

## Звуковые эффекты (27 файлов)

| Файл в игре | Исходный файл пакета | Пакет | Лицензия | Результат проверки |
|---|---|---|---|---|
| `ambience.ogg` | `sci-fi-sounds/Audio/computerNoise_001.ogg` | Kenney — Sci-Fi Sounds | CC0 | dur 5.00 с, dist 0.0113 |
| `back.ogg` | `interface-sounds/Audio/back_001.ogg` | Kenney — Interface Sounds | CC0 | dur 0.06 с, dist 0.0106 |
| `boost.ogg` | `digital-audio/Audio/phaseJump1.ogg` | Kenney — Digital Audio | CC0 | dur 0.47 с, dist 0.0070 |
| `click.ogg` | `interface-sounds/Audio/click_001.ogg` | Kenney — Interface Sounds | CC0 | dur 0.10 с, dist 0.0010 |
| `collect.ogg` | `interface-sounds/Audio/drop_001.ogg` | Kenney — Interface Sounds | CC0 | dur 0.11 с, dist 0.0044 |
| `collect_rare.ogg` | `digital-audio/Audio/phaserUp2.ogg` | Kenney — Digital Audio | CC0 | dur 0.42 с, dist 0.0109 |
| `combo.ogg` | `digital-audio/Audio/highUp.ogg` | Kenney — Digital Audio | CC0 | dur 0.55 с, dist 0.0092 |
| `confirm.ogg` | `interface-sounds/Audio/confirmation_003.ogg` | Kenney — Interface Sounds | CC0 | dur 0.32 с, dist 0.0061 |
| `dock.ogg` | `sci-fi-sounds/Audio/doorOpen_000.ogg` | Kenney — Sci-Fi Sounds | CC0 | dur 0.53 с, dist 0.0086 |
| `engine.ogg` | `sci-fi-sounds/Audio/spaceEngineLow_000.ogg` | Kenney — Sci-Fi Sounds | CC0 | dur 5.00 с, dist 0.0102 |
| `error.ogg` | `interface-sounds/Audio/error_002.ogg` | Kenney — Interface Sounds | CC0 | dur 0.17 с, dist 0.0142 |
| `explode.ogg` | `sci-fi-sounds/Audio/explosionCrunch_002.ogg` | Kenney — Sci-Fi Sounds | CC0 | dur 1.26 с, dist 0.0070 |
| `explode_big.ogg` | `sci-fi-sounds/Audio/lowFrequency_explosion_000.ogg` | Kenney — Sci-Fi Sounds | CC0 | dur 2.00 с, dist 0.0018 |
| `hit.ogg` | `impact-sounds/Audio/impactMetal_light_001.ogg` | Kenney — Impact Sounds | CC0 | dur 0.25 с, dist 0.0027 |
| `hit_heavy.ogg` | `sci-fi-sounds/Audio/impactMetal_001.ogg` | Kenney — Sci-Fi Sounds | CC0 | dur 0.69 с, dist 0.0005 |
| `hurt.ogg` | `sci-fi-sounds/Audio/forceField_002.ogg` | Kenney — Sci-Fi Sounds | CC0 | dur 0.95 с, dist 0.0011 |
| `jingle_contract.ogg` | `music-jingles/Audio/Steel jingles/jingles_STEEL11.ogg` | Kenney — Music Jingles | CC0 | dur 0.82 с, dist 0.0033 |
| `jingle_lose.ogg` | `music-jingles/Audio/Steel jingles/jingles_STEEL07.ogg` | Kenney — Music Jingles | CC0 | dur 1.55 с, dist 0.0029 |
| `jingle_win.ogg` | `music-jingles/Audio/Steel jingles/jingles_STEEL02.ogg` | Kenney — Music Jingles | CC0 | dur 1.39 с, dist 0.0026 |
| `magnet.ogg` | `digital-audio/Audio/phaserUp4.ogg` | Kenney — Digital Audio | CC0 | dur 0.37 с, dist 0.0110 |
| `open.ogg` | `interface-sounds/Audio/open_001.ogg` | Kenney — Interface Sounds | CC0 | dur 0.15 с, dist 0.0318 |
| `select.ogg` | `interface-sounds/Audio/select_002.ogg` | Kenney — Interface Sounds | CC0 | dur 0.04 с, dist 0.0062 |
| `shield.ogg` | `sci-fi-sounds/Audio/forceField_000.ogg` | Kenney — Sci-Fi Sounds | CC0 | dur 0.95 с, dist 0.0012 |
| `shoot.ogg` | `sci-fi-sounds/Audio/laserSmall_001.ogg` | Kenney — Sci-Fi Sounds | CC0 | dur 0.25 с, dist 0.0172 |
| `shoot_heavy.ogg` | `sci-fi-sounds/Audio/laserLarge_001.ogg` | Kenney — Sci-Fi Sounds | CC0 | dur 0.72 с, dist 0.0021 |
| `tick.ogg` | `interface-sounds/Audio/tick_001.ogg` | Kenney — Interface Sounds | CC0 | dur 0.02 с, dist 0.0125 |
| `warn.ogg` | `interface-sounds/Audio/question_002.ogg` | Kenney — Interface Sounds | CC0 | dur 0.33 с, dist 0.0031 |

## Музыка (3 трека)

| Файл в игре | Источник | Автор | Лицензия | Результат проверки |
|---|---|---|---|---|
| `music_menu.ogg` | «Another space background track» (Observing The Star), https://opengameart.org/content/another-space-background-track | yd | CC0 | PASS: MD5 совпадает с исходным `ObservingTheStar.ogg` (байт-в-байт), 134.43 с |
| `music_sector.ogg` | «Space Music: Out There», https://opengameart.org/content/space-music-out-there | yd | CC0 | PASS: фрагмент 16.00–111.88 с исходного трека, отпечаток dist 0.00019; применён кроссфейд 120 мс для бесшовного лупа (1.90 МБ → 1.11 МБ) |
| `music_boss.ogg` | «Futuristic-Resources», https://opengameart.org/content/futuristic-resources | section31 | CC0 | PASS: фрагмент 20.00–81.32 с исходного трека, отпечаток dist 0.00026; применён кроссфейд 120 мс для лупа (783 КБ → 491 КБ) |

## Изменения формы (не меняющие содержания)

- `engine.ogg`: пик был 1.048 (клиппинг) → нормализован до 0.964; кроссфейд 60 мс для лупа
  (скачок на границе лупа 69× типового шага → 3.3×).
- `music_sector.ogg`, `music_boss.ogg`: кроссфейд 120 мс (скачки 50× → 6.9× и 21.5× → 1.8×).
- `music_menu.ogg`, `ambience.ogg`: оставлены без изменений (граница лупа уже непрерывна:
  0.0× и 1.4× типового шага).

## Планеты фона (добавлено 2026-10-21, цикл DS-036)

| Пакет | Источник | Лицензия | Подтверждение лицензии |
|---|---|---|---|
| Kenney — Planets (1.0) | https://kenney.nl/assets/planets (архив `kenney_planets.zip`, скачан с kenney.nl 2026-10-21) | CC0 1.0 | `License.txt` в архиве: «License: (Creative Commons Zero, CC0) … This content is free to use in personal, educational and commercial projects.» |

Автор тот же, что у двух уже используемых пакетов (Kenney Vleugels), стиль — плоская
живописная графика; планеты используются только как фон (далёний слой), игровые спрайты
остаются из Space Shooter Redux/Extension.

**Что сделано с ассетом:** исходные `Planets/planetNN.png` 1280×1280 (RGBA, ~300 КБ)
уменьшены до 1024×1024 и пересохранены в JPEG q85 на чёрном фоне (~46–84 КБ). Прозрачность
не нужна: спрайт рисуется по круговой маске (`arc` + `clip`), углы квадрата не видны.
Пакет лицензирован CC0, модификации разрешены.

| Файл в игре | Размер | Исходный путь в пакете | Пакет | Проверка лицензии | Где используется |
|---|---|---|---|---|---|
| planet/planet00.jpg | 1024×1024 | `Planets/planet00.png` | Kenney Planets | PASS (в архиве `License.txt` CC0) | фон сектора 8 «Дрейф» + карточка сектора |
| planet/planet01.jpg | 1024×1024 | `Planets/planet01.png` | Kenney Planets | PASS | фон сектора 9 «Кольцо», карточка |
| planet/planet02.jpg | 1024×1024 | `Planets/planet02.png` | Kenney Planets | PASS | фон сектора 4 «Буря» и 12 «Сердце катастрофы», карточки |
| planet/planet03.jpg | 1024×1024 | `Planets/planet03.png` | Kenney Planets | PASS | фон сектора 1 «Периферия», 11 «Разлом», сцена меню, карточки |
| planet/planet04.jpg | 1024×1024 | `Planets/planet04.png` | Kenney Planets | PASS | фон сектора 2 «Пояс обломков», карточка |
| planet/planet05.jpg | 1024×1024 | `Planets/planet05.png` | Kenney Planets | PASS | фон сектора 3 «Поле руин», карточка |
| planet/planet06.jpg | 1024×1024 | `Planets/planet06.png` | Kenney Planets | PASS | фон сектора 7 «Кладбище кораблей», карточка |
| planet/planet07.jpg | 1024×1024 | `Planets/planet07.png` | Kenney Planets | PASS | фон сектора 10 «Аномалия», карточка |
| planet/planet08.jpg | 1024×1024 | `Planets/planet08.png` | Kenney Planets | PASS | фон сектора 5 «Туманность», карточка |
| planet/planet09.jpg | 1024×1024 | `Planets/planet09.png` | Kenney Planets | PASS | фон сектора 6 «Ядро орбиты», карточка |

Итог по графике: **112 файлов** (102 прежних + 10 планет), `dist/` = 3 568 КБ.
