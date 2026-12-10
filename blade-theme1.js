/*
 * Lampa plugin: Blade Theme («клинки»)
 * ------------------------------------------------------------------
 * Автор: bennington111
 * Версия плагіна: 1.3
 * Повний редизайн інтерфейсу Lampa у стилі «Клинки»:
 * зрізані кути, косі кнопки-леза, акцентний колір, display-шрифт,
 * hero-акордеон на головній.
 *
 * Підключення: Налаштування → Розширення → додати URL цього файлу.
 * Налаштування теми: Налаштування → «Blade Theme».
 *
 * Принципи:
 *  - чистий CSS-оверрайд, шаблони Lampa НЕ перевизначаються;
 *  - усе кольорове керується CSS-змінними --km-* (тема + акцент);
 *  - фокус (.focus) стилізовано для всіх інтерактивних елементів;
 *  - мінімально інтегруємося з Controller лише для hero-навігації;
 *  - поважаємо glass--style / black--style та вимкнені анімації;
 *  - режим «Полегшений» вимикає clip-path/тіні для слабких приставок;
 *  - без arrow-функцій, let/const, inset, :has() — для старих ТВ.
 */
(function () {
    'use strict';

    // Єдина точка перевірки метаданих плагіна. Значення також показані в налаштуваннях.
    var PLUGIN_AUTHOR = 'bennington111';
    var PLUGIN_VERSION = '1.3';

    if (window.km_blade_theme) return;
    window.km_blade_theme = true;

    var STYLE_ID = 'km-blade-theme';
    var FONT_ID  = 'km-blade-font';

    /* ================================================================
     * 1. ТЕМИ ТА АКЦЕНТИ
     * ================================================================ */
    var themes = [
        { id: 'blade',  bg: '#050b30', deep: '#020519', royal: '#10246f', panel: '#0b1850', text: '#ffffff', muted: '#aebbe8' },
        { id: 'carbon', bg: '#0b0b0d', deep: '#000000', royal: '#1d1d24', panel: '#141418', text: '#ffffff', muted: '#a3a3b0' },
        { id: 'ember',  bg: '#1a0a08', deep: '#0d0403', royal: '#4a1d14', panel: '#2a100c', text: '#ffffff', muted: '#d9aaa0' },
        { id: 'forest', bg: '#04180f', deep: '#010b07', royal: '#0f4a30', panel: '#0a2a1b', text: '#ffffff', muted: '#a3d4bc' }
    ];

    var accents = [
        { id: 'gold',    color: '#ffc62e' },
        { id: 'crimson', color: '#ff3d54' },
        { id: 'cyan',    color: '#22d3ee' },
        { id: 'emerald', color: '#2ee59d' },
        { id: 'violet',  color: '#a78bfa' },
        { id: 'orange',  color: '#ff8a1f' }
    ];

    /* ================================================================
     * 2. ЛОКАЛІЗАЦІЯ
     * ================================================================ */
    var LANG = {
        km_title:        { ru: 'Blade Theme',            uk: 'Blade Theme',               en: 'Blade Theme' },
        km_about:        { ru: 'О плагине',              uk: 'Про нас',                   en: 'About' },
        km_about_title:  { ru: 'Blade Theme',            uk: 'Blade Theme',               en: 'Blade Theme' },
        km_author:       { ru: 'Автор',                  uk: 'Автор',                     en: 'Author' },
        km_author_value: { ru: 'bennington111',          uk: 'bennington111',             en: 'bennington111' },
        km_version:      { ru: 'Версия',                 uk: 'Версія',                    en: 'Version' },
        km_version_value:{ ru: '1.3',                    uk: '1.3',                       en: '1.3' },
        km_enabled:      { ru: 'Включить тему',         uk: 'Увімкнути тему',            en: 'Enable theme' },
        km_enabled_d:    { ru: 'Выключено — стандартный вид Lampa', uk: 'Вимкнено — стандартний вигляд Lampa', en: 'Off = stock Lampa look' },
        km_more:         { ru: 'Подробнее',              uk: 'Детальніше',                en: 'Details' },
        km_theme:        { ru: 'Тема оформления',        uk: 'Тема оформлення',           en: 'Theme' },
        km_theme_d:      { ru: 'Цветовая схема интерфейса', uk: 'Колірна схема інтерфейсу', en: 'Interface colour scheme' },
        km_theme_blade:  { ru: 'Blade (синяя)',          uk: 'Blade (синя)',              en: 'Blade (navy)' },
        km_theme_carbon: { ru: 'Carbon (чёрная)',        uk: 'Carbon (чорна)',            en: 'Carbon (black)' },
        km_theme_ember:  { ru: 'Ember (тёплая)',         uk: 'Ember (тепла)',             en: 'Ember (warm)' },
        km_theme_forest: { ru: 'Forest (зелёная)',       uk: 'Forest (зелена)',           en: 'Forest (green)' },
        km_accent:       { ru: 'Акцентный цвет',         uk: 'Акцентний колір',           en: 'Accent colour' },
        km_accent_d:     { ru: 'Цвет фокуса, рамок и бейджей', uk: 'Колір фокусу, рамок і бейджів', en: 'Focus, frames and badges colour' },
        km_acc_gold:     { ru: 'Золотой',                uk: 'Золотий',                   en: 'Gold' },
        km_acc_crimson:  { ru: 'Малиновый',              uk: 'Малиновий',                 en: 'Crimson' },
        km_acc_cyan:     { ru: 'Бирюзовый',              uk: 'Бірюзовий',                 en: 'Cyan' },
        km_acc_emerald:  { ru: 'Изумрудный',             uk: 'Смарагдовий',               en: 'Emerald' },
        km_acc_violet:   { ru: 'Фиолетовый',             uk: 'Фіолетовий',                en: 'Violet' },
        km_acc_orange:   { ru: 'Оранжевый',              uk: 'Помаранчевий',              en: 'Orange' },
        km_cut:          { ru: 'Срезанные углы',         uk: 'Зрізані кути',              en: 'Cut corners' },
        km_cut_d:        { ru: 'Размер среза на карточках', uk: 'Розмір зрізу на картках', en: 'Corner cut size on cards' },
        km_cut_big:      { ru: 'Большие',                uk: 'Великі',                    en: 'Large' },
        km_cut_small:    { ru: 'Малые',                  uk: 'Малі',                      en: 'Small' },
        km_cut_none:     { ru: 'Выключены',              uk: 'Вимкнені',                  en: 'Off' },
        km_perf:         { ru: 'Режим производительности', uk: 'Режим продуктивності',    en: 'Performance mode' },
        km_perf_d:       { ru: 'Для слабых ТВ-приставок: без clip-path и свечения', uk: 'Для слабких ТБ-приставок: без clip-path і світіння', en: 'For weak TV boxes: no clip-path and glow' },
        km_perf_full:    { ru: 'Полный',                 uk: 'Повний',                    en: 'Full' },
        km_perf_lite:    { ru: 'Облегчённый',            uk: 'Полегшений',                en: 'Lite' },
        km_font:         { ru: 'Фирменный шрифт',        uk: 'Фірмовий шрифт',            en: 'Display font' },
        km_font_d:       { ru: 'Sofia Sans Extra Condensed (нужен интернет)', uk: 'Sofia Sans Extra Condensed (потрібен інтернет)', en: 'Sofia Sans Extra Condensed (needs internet)' },
        km_year:         { ru: 'Год на карточке',        uk: 'Рік на картці',             en: 'Year on card' },
        km_year_d:       { ru: 'Бейдж с годом над рейтингом', uk: 'Бейдж з роком над рейтингом', en: 'Year badge above the rating' },
        km_hero:         { ru: 'Hero-акордеон на главной', uk: 'Hero-акордеон на головній', en: 'Hero accordion on Main' },
        km_hero_d:       { ru: 'Баннер с «клинками» для мыши, касаний и пульта', uk: 'Банер із «клинками» для миші, дотиків і пульта', en: 'Blade banner for mouse, touch and remote control' }
    };

    function T(key) {
        try { if (window.Lampa && Lampa.Lang) return Lampa.Lang.translate(key); } catch (e) {}
        return LANG[key] ? LANG[key].en : key;
    }

    // «Детальніше» для uk / ru / en, для всіх інших мов — англійською
    function moreText() {
        var l = '';
        try { l = String(Lampa.Storage.get('language', '') || '').toLowerCase(); } catch (e) {}
        if (l === 'uk') return LANG.km_more.uk;
        if (l === 'ru') return LANG.km_more.ru;
        return LANG.km_more.en;
    }

    /* ================================================================
     * 3. ДОПОМІЖНІ ФУНКЦІЇ
     * ================================================================ */
    function store(name, def) {
        try {
            if (window.Lampa && Lampa.Storage) {
                var v = Lampa.Storage.get(name, def);
                return (v === undefined || v === null || v === '') ? def : v;
            }
        } catch (e) {}
        return def;
    }

    function flag(name, def) {
        var v = store(name, def);
        return v === true || v === 'true';
    }

    function pick(list, id) {
        for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
        return list[0];
    }

    function hexToRgb(h) {
        h = h.replace('#', '');
        return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)];
    }

    function mixWhite(rgb, w) {
        return rgb.map(function (c) { return Math.round(c + (255 - c) * w); });
    }

    function luminance(rgb) {
        return (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
    }

    function setClass(el, cls, on) {
        if (!el) return;
        if (on) el.classList.add(cls); else el.classList.remove(cls);
    }

    function esc(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;')
            .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    /* ================================================================
     * 4. CSS
     * ================================================================ */

    /* 4.1 Змінні (залежать від теми, акценту та налаштувань) */
    function buildVars() {
        var th  = pick(themes, store('km_theme', 'blade'));
        var ac  = pick(accents, store('km_accent', 'gold'));
        var rgb = hexToRgb(ac.color);
        var a2  = mixWhite(rgb, 0.55);
        var on  = luminance(rgb) > 0.55 ? '#020519' : '#ffffff';
        var cutMap = { big: '20px', small: '10px', none: '0px' };
        var cut = cutMap[store('km_cut', 'big')] || '20px';
        var display = flag('km_font', true)
            ? '"Sofia Sans Extra Condensed","Arial Narrow",Impact,sans-serif'
            : 'inherit';

        return ':root{' +
            '--km-bg:' + th.bg + ';' +
            '--km-deep:' + th.deep + ';' +
            '--km-royal:' + th.royal + ';' +
            '--km-panel:' + th.panel + ';' +
            '--km-text:' + th.text + ';' +
            '--km-muted:' + th.muted + ';' +
            '--km-accent:' + ac.color + ';' +
            '--km-accent2:rgb(' + a2.join(',') + ');' +
            '--km-accent-rgb:' + rgb.join(',') + ';' +
            '--km-on:' + on + ';' +
            '--km-cut:' + cut + ';' +
            '--km-display:' + display + ';' +
            '--km-notch:polygon(0 0,calc(100% - var(--km-cut)) 0,100% var(--km-cut),100% 100%,var(--km-cut) 100%,0 calc(100% - var(--km-cut)));' +
            '--km-blade:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%);' +
            '--km-ease:cubic-bezier(.2,.8,.2,1);' +
            '}';
    }

    /* 4.2 Основні стилі (статичні, все через змінні) */
    var css_main = `
/* ---------- ГЛОБАЛЬНЕ ---------- */
body:not(.black--style){background-color:var(--km-bg);color:var(--km-text)}
body:not(.black--style) .background{background-color:var(--km-bg)}
::-webkit-scrollbar{width:6px;height:6px}
::-webkit-scrollbar-thumb{background:var(--km-accent)}

/* display-шрифт: заголовки */
.head__title,.items-line__title,.settings__title,.modal__title,.selectbox__title,
.full-start__title,.full-start-new__title,.empty__title,.menu__text,.head__time{
  font-family:var(--km-display);
}
.items-line__title,.settings__title,.modal__title,.selectbox__title,
.full-start__title,.full-start-new__title,.empty__title,.head__title{
  font-style:italic;font-weight:900;text-transform:uppercase;letter-spacing:.02em;
}

/* ---------- ШАПКА ---------- */
.head__action{color:var(--km-accent);transition:background-color .2s,color .2s}
body .head__action.focus,body .head__action.hover{
  background:var(--km-accent);color:var(--km-on);
  clip-path:polygon(16% 0,100% 0,84% 100%,0 100%);border-radius:0;
}
.head__split{background:rgba(var(--km-accent-rgb),.35)}

/* ---------- ГОЛОВНЕ МЕНЮ ---------- */
.menu__item{border-radius:0;transition:background-color .2s,color .2s}
body .menu__item.focus,body .menu__item.traverse,body .menu__item.hover{
  background:var(--km-accent);color:var(--km-on);
  clip-path:polygon(0 0,100% 0,calc(100% - 14px) 100%,0 100%);
}
body .menu__item.focus .menu__ico [fill]:not([fill="none"]),
body .menu__item.hover .menu__ico [fill]:not([fill="none"]),
body .menu__item.traverse .menu__ico [fill]:not([fill="none"]){fill:var(--km-on)}
body .menu__item.focus .menu__ico [stroke]:not([stroke="none"]),
body .menu__item.hover .menu__ico [stroke]:not([stroke="none"]),
body .menu__item.traverse .menu__ico [stroke]:not([stroke="none"]){stroke:var(--km-on)}
.menu__split{background:rgba(var(--km-accent-rgb),.3)}

/* ---------- КАРТКИ ---------- */
.card{border-radius:0;transition:transform .16s var(--km-ease)}
.card .card__box{position:relative;border-radius:0;overflow:visible}
.card .card__view{
  position:relative;border-radius:0;overflow:hidden;
  clip-path:var(--km-notch);background-color:var(--km-royal);
}
.card .card__view::before,.card .card__view::after{display:none;content:none}
.card .card__img{border-radius:0}
.card .card__title{transition:color .15s}

/* рамка по контуру (елемент додає JS) */
.card .km-card-frame{
  position:absolute;top:0;right:0;bottom:0;left:0;z-index:5;pointer-events:none;
  opacity:0;background:var(--km-accent);transition:opacity .15s;
  clip-path:polygon(evenodd,
    0 0,calc(100% - var(--km-cut)) 0,100% var(--km-cut),100% 100%,var(--km-cut) 100%,0 calc(100% - var(--km-cut)),0 0,
    4px 4px,4px calc(100% - var(--km-cut) - 2px),calc(var(--km-cut) + 2px) calc(100% - 4px),
    calc(100% - 4px) calc(100% - 4px),calc(100% - 4px) calc(var(--km-cut) + 2px),
    calc(100% - var(--km-cut) - 2px) 4px,4px 4px);
}
.card.hover .km-card-frame{opacity:.65}
.card.focus .km-card-frame{opacity:1}
body:not(.km-lite) .card.focus .card__view{filter:drop-shadow(0 0 12px rgba(var(--km-accent-rgb),.6))}
.card.focus .card__box{transform:translateY(-4px)}
.card.focus .card__title,.card.hover .card__title{color:var(--km-accent2)}

/* бейджі */
.card .card__vote,.card .card__year,.card .card__type,.card .card__quality{
  z-index:6;border-radius:0;border:0;
  background:var(--km-accent);color:var(--km-on);
  font-weight:800;line-height:1.15;pointer-events:none;
}
.card .card__vote{
  position:absolute;right:0;bottom:0;left:auto;top:auto;
  font-size:.86em;padding:.28em .7em .28em 1.1em;
  clip-path:polygon(9px 0,100% 0,100% 100%,0 100%);
}
.card .card__year{
  position:absolute;right:0;bottom:2.05em;left:auto;top:auto;
  font-size:.82em;padding:.24em .68em .24em 1.05em;
  clip-path:polygon(9px 0,100% 0,100% 100%,0 100%);
}
.card:not(.km-has-vote) .card__year{bottom:0}
.card .card__type,.card .card__quality{
  left:0;right:auto;
  clip-path:polygon(0 0,100% 0,calc(100% - 9px) 100%,0 100%);
  padding:.25em 1.1em .25em .6em;line-height:1.2;
}
.card .card__type{top:0}
.card .card__quality{bottom:3em}
.card .card__icons-inner,.card .card__marker{
  border-radius:0;background:rgba(var(--km-accent-rgb),.0);background-color:rgba(2,5,25,.82);
}
.card .card__icon{border-radius:0}

/* ---------- СТРІЧКИ ---------- */
.items-line__more{border-radius:0;clip-path:var(--km-blade);padding-left:1.3em;padding-right:1.3em}
.items-line__title{position:relative;padding-left:.7em}
.items-line__title::before{
  content:"";position:absolute;left:0;top:.12em;bottom:.12em;width:.26em;
  background:var(--km-accent);transform:skewX(-14deg);
}
body .items-line__more.focus,body .items-line__more.hover{
  background:var(--km-accent);color:var(--km-on);
  clip-path:var(--km-blade);border-radius:0;
}

/* ---------- СТОРІНКА ФІЛЬМУ ---------- */
.full-start__poster,.full-start-new__poster{border-radius:0;clip-path:var(--km-notch);overflow:hidden}
.full-start__poster img,.full-start-new__poster img{border-radius:0}
.full-start__rate,.full-start-new__rate,.full-start__tag,.full-start-new__tag{border-radius:0}
.full-start__title,.full-start-new__title{text-shadow:3px 3px 0 rgba(var(--km-accent-rgb),.25)}
.full-person,.full-review,.full-trailer{border-radius:0}
.full-descr__text{color:inherit}

/* ---------- КНОПКИ-ЛЕЗА ---------- */
.full-start__button,.full-start-new__buttons .full-start__button,
.simple-button,.button,.torrent-filter .simple-button,.filter--back,.filter__item,
.modal__button,.navigation-tabs__button{
  border-radius:0;transition:background-color .2s,color .2s;
}
body .full-start__button.focus,body .full-start__button.hover,
body .simple-button.focus,body .simple-button.hover,
body .button.focus,body .button.hover,
body .filter--back.focus,body .filter__item.focus,
body .modal__button.focus,body .modal__button.hover,
body .navigation-tabs__button.focus,body .navigation-tabs__button.hover{
  background:var(--km-accent);color:var(--km-on);
  clip-path:var(--km-blade);
}
body .full-start__button.focus svg [fill]:not([fill="none"]){fill:var(--km-on)}
body .full-start__button.focus svg [stroke]:not([stroke="none"]){stroke:var(--km-on)}
body .full-start__button{clip-path:var(--km-blade)}

/* ---------- НАЛАШТУВАННЯ ---------- */
/* Вкладена сторінка About відкривається тільки кнопкою всередині Blade Theme.
   Не показуємо автоматично зареєстрований нею компонент у кореневому списку Settings. */
.settings-folder[data-component="km_blade_about"]{display:none}
body:not(.glass--style) .settings__content{background-color:var(--km-panel)}
.settings-param,.settings-folder{border-radius:0;transition:background-color .2s,color .2s}
.settings-param__value{color:var(--km-accent)}
body .settings-param.focus,body .settings-param.hover,
body .settings-folder.focus,body .settings-folder.hover,
body .settings-input.focus{
  background:var(--km-accent);color:var(--km-on);
  clip-path:polygon(0 0,100% 0,calc(100% - 12px) 100%,0 100%);
}
body .settings-param.focus .settings-param__value,
body .settings-param.focus .settings-param__descr,
body .settings-param.focus .settings-param__name{color:var(--km-on)}
body .settings-folder.focus svg [fill]:not([fill="none"]){fill:var(--km-on)}

/* ---------- МОДАЛКИ, СЕЛЕКТБОКС, СПОВІЩЕННЯ ---------- */
body:not(.glass--style) .modal__content,body:not(.glass--style) .selectbox__content{
  background-color:var(--km-panel);color:var(--km-text);
  border-top:5px solid var(--km-accent);border-radius:0;
}
.selectbox-item{border-radius:0;transition:background-color .2s,color .2s}
body .selectbox-item.focus,body .selectbox-item.hover{
  background:var(--km-accent);color:var(--km-on);
  clip-path:polygon(0 0,100% 0,calc(100% - 12px) 100%,0 100%);
}
body .selectbox-item.focus .selectbox-item__subtitle{color:var(--km-on);opacity:.8}
.noty,.notice,.info,.about{border-radius:0}
.noty{background-color:var(--km-panel);border-left:5px solid var(--km-accent);color:var(--km-text)}

/* ---------- ПЛЕЄР ---------- */
.player-panel__position{background:var(--km-accent)}
.player-panel__position>div{background:var(--km-accent)}
body .player-panel__timeline.focus .player-panel__position>div{
  box-shadow:0 0 0 .3em rgba(var(--km-accent-rgb),.4);
}
body .player-panel .selector:not(.player-panel__timeline).focus,
body .player-panel .selector:not(.player-panel__timeline).hover{
  background:var(--km-accent);color:var(--km-on);
}
body .player-panel .selector.focus svg [fill]:not([fill="none"]){fill:var(--km-on)}
.player-video__paused svg [fill]:not([fill="none"]){fill:var(--km-accent)}

/* ---------- ПОШУК І КЛАВІАТУРА ---------- */
body .simple-keyboard .hg-button.focus,body .simple-keyboard .hg-button.hover,
body .simple-keyboard-buttons .simple-button.focus,
body .search-history-key.focus,body .search-source.focus{
  background:var(--km-accent);color:var(--km-on);
}

/* ---------- ІНШІ ФОКУС-РАМКИ → АКЦЕНТ ---------- */
.torrent-item.focus::after,.online-prestige.focus::after,.online.focus::after,
.register.focus::after,.card-parser.focus::after,.full-episode.focus::after,
.card-episode.focus .full-episode::after,.full-review-add.focus::after,
.full-person.focus::after,.extensions__item.focus::after,
.bookmarks-folder.focus::after,.timetable__item.focus::after,
.notice__item.focus::after,.card--collection.focus .card__view::after{
  border-color:var(--km-accent);
}
.torrent-item,.online-prestige,.register,.card-parser,.full-episode,.extensions__item{border-radius:0}

/* ---------- ПОРОЖНІ СТАНИ, ЗАВАНТАЖЕННЯ ---------- */
.empty__title{color:var(--km-accent)}
.empty__descr{color:var(--km-muted)}
.screensaver{background-color:var(--km-deep)}


/* ---------- ШРИФТ У ПРАВИХ ПАНЕЛЯХ (налаштування, вибір, модалки) ---------- */
.settings-folder__name,.settings-param__name,.settings-param-title>span,
.selectbox-item__title,.modal__text,.modal__button,.about,
.torrent-item__title,.online__title,.explorer-card__title,.info__title,
.full-person__name,.full-descr__tag,.simple-button,.full-start__button,
.items-line__more,.card__title{
  font-family:var(--km-display);
}
.settings-folder__name,.settings-param__name,.selectbox-item__title,
.modal__button,.simple-button>span,.full-start__button>span,
.full-person__name,.full-descr__tag,.items-line__more,.online__title,.torrent-item__title{
  font-style:italic;font-weight:900;text-transform:uppercase;letter-spacing:.03em;
}
.settings-folder__name,.settings-param__name,.selectbox-item__title{font-size:1.65em}
.settings-param__value,.settings-param__descr{font-family:var(--km-display);letter-spacing:.02em}
.settings-param__value{font-size:1.35em}
.settings-param__descr{opacity:.6}
.card__title{font-size:1.5em;font-weight:800;letter-spacing:.01em}
.card__age{font-family:var(--km-display);font-size:1.1em;color:var(--km-muted)}
.explorer-card__title,.info__title{font-style:italic;font-weight:900;text-transform:uppercase}

/* ---------- ПЕРСОНИ, ТЕГИ, ОЦІНКА, ЕПІЗОДИ (сторінка фільму) ---------- */
.full-person{border-radius:0;transition:background-color .2s,color .2s}
.full-person .full-person__photo{border-radius:0;clip-path:var(--km-notch);background-color:var(--km-royal)}
.full-person__name{font-size:1.8em;line-height:1.05}
.full-person__role{font-family:var(--km-display);color:var(--km-muted);letter-spacing:.02em}
body .full-person.hover{background-color:rgba(var(--km-accent-rgb),.28)}
body .full-person.focus{
  background-color:var(--km-accent);color:var(--km-on);
  clip-path:polygon(0 0,100% 0,calc(100% - 16px) 100%,0 100%);
}
body .full-person.focus .full-person__role{color:var(--km-on);opacity:.75}

.full-start__tag,.full-descr__tag{
  border-radius:0;clip-path:polygon(7px 0,100% 0,calc(100% - 7px) 100%,0 100%);
  padding-left:.9em;padding-right:.9em;
}
body .full-start__tag.tag--quality{background:var(--km-accent);color:var(--km-on);font-weight:800}
body .full-descr__tag.focus{background-color:var(--km-accent);color:var(--km-on)}
.full-start__rate,.full-start-new__rate{background:transparent;border-radius:0}
.full-start__rate>div:first-child,.full-start-new__rate>div:first-child{
  background:var(--km-accent);color:var(--km-on);border-radius:0;font-weight:800;
  clip-path:polygon(7px 0,100% 0,calc(100% - 7px) 100%,0 100%);
}
.full-descr__text{line-height:1.5}
.full-episode__img,.full-episode__body,.card-episode .full-episode__img{border-radius:0}
.full-episode__img{clip-path:var(--km-notch)}
.full-episode.focus::after,.card-episode.focus .full-episode::after,
.full-review-add.focus::after,.torrent-item.focus::after,.register.focus::after,
.card-parser.focus::after,.timetable__item.focus::after{border-radius:0}
.full-review,.full-review-add,.register,.card-parser{border-radius:0}
body .full-start__poster.focus img,body .full-start-new__poster.focus img{box-shadow:0 0 0 .3em var(--km-accent)}
.explorer-card__head-img>img{border-radius:0}
.explorer-card__head-img{clip-path:var(--km-notch)}
.explorer-card__head-rate>span{color:var(--km-accent);font-weight:800}

/* ---------- ОНЛАЙН / ДЖЕРЕЛА / ФІЛЬТРИ ---------- */
body .simple-button,
body .explorer__files .torrent-filter .simple-button,
body .torrent-filter .simple-button{
  border-radius:0;clip-path:var(--km-blade);
  padding-left:1.5em;padding-right:1.5em;
}
body:not(.glass--style) .simple-button:not(.focus),
body:not(.glass--style) .explorer__files .torrent-filter .simple-button:not(.focus){
  background-color:rgba(var(--km-accent-rgb),.14);
}
body .explorer__files .torrent-filter .simple-button.focus,
body .torrent-filter .simple-button.focus{
  background:var(--km-accent);color:var(--km-on);
}
.simple-button--filter>div{
  border-radius:0;clip-path:polygon(5px 0,100% 0,calc(100% - 5px) 100%,0 100%);
  padding:.3em .9em;background-color:rgba(255,255,255,.18);
}
body .simple-button.focus .simple-button--filter>div,
body .simple-button--filter.focus>div{background-color:rgba(2,5,25,.2);color:var(--km-on)}
body .simple-button.focus svg [fill]:not([fill="none"]){fill:var(--km-on)}
body .simple-button.focus svg [stroke]:not([stroke="none"]){stroke:var(--km-on)}
.explorer__search>svg [stroke]:not([stroke="none"]){stroke:var(--km-accent)}

.online,.torrent-item{border-radius:0;transition:background-color .2s}
body .online.focus{box-shadow:inset .35em 0 0 var(--km-accent),0 0 0 .15em rgba(var(--km-accent-rgb),.55);background-color:rgba(var(--km-accent-rgb),.16)}
.online .time-line>div,.timeline>div{background-color:var(--km-accent)}
.online__quality>div{border-radius:0}


/* ---------- СПИСОК ТОРЕНТІВ ---------- */
body .torrent-item{border-radius:0;background-color:rgba(2,5,25,.45)}
body .torrent-item__title{
  font-size:1.5em;font-style:normal;font-weight:800;text-transform:none;letter-spacing:.01em;line-height:1.15;
}
body .torrent-item__details{color:var(--km-muted)}
body .torrent-item__size{
  background:var(--km-accent);color:var(--km-on);border-radius:0;font-weight:800;
  clip-path:polygon(7px 0,100% 0,calc(100% - 7px) 100%,0 100%);padding:.3em .9em;
}
body .torrent-item__bitrate>span,body .torrent-item__grabs>span,body .torrent-item__seeds>span{
  background:rgba(var(--km-accent-rgb),.25);color:var(--km-text);border-radius:0;font-weight:800;
  clip-path:polygon(5px 0,100% 0,calc(100% - 5px) 100%,0 100%);padding:.1em .6em .15em;
}
body .torrent-item__stat{border-radius:0;background-color:rgba(2,5,25,.5)}
body .torrent-item__ffprobe>div{border-radius:0;background:rgba(var(--km-accent-rgb),.16)}
body .torrent-item__ffprobe>div.m-resolution{background:rgba(2,5,25,.4);box-shadow:inset 0 0 0 .1em rgba(var(--km-accent-rgb),.6)}
body .torrent-item__ffprobe>div.m-general{background:transparent;outline-color:rgba(var(--km-accent-rgb),.6)}
body .torrent-item__ffprobe>div.m-general>div:nth-child(1){background:var(--km-accent);color:var(--km-on);border-radius:0}
body .torrent-item__viewed{background-color:var(--km-accent);color:var(--km-on);border-radius:0}

/* ---------- ОНЛАЙН: ВАРІАНТИ ТА ВИДАЧА (плагін online, класи .online-prestige*) ---------- */
body .online-prestige,body .online-prestige-watched,body .online-prestige__img,
body .online-prestige__loader,body .online-prestige--folder{border-radius:0}
body .online-prestige,body .online-prestige-watched{background-color:rgba(2,5,25,.45)}
body .online-prestige__img{clip-path:var(--km-notch)}
body .online-prestige__title{
  font-family:var(--km-display);font-size:1.9em;font-style:normal;font-weight:800;
  text-transform:none;letter-spacing:.01em;
}
body .online-prestige__time{color:var(--km-accent);font-family:var(--km-display);font-weight:800;font-size:1.2em}
body .online-prestige__info{color:var(--km-muted)}
body .online-prestige__quality{color:var(--km-accent);font-weight:800;font-family:var(--km-display);font-size:1.2em}
body .online-prestige .time-line>div,body .time-line>div{background-color:var(--km-accent)}
body .online-prestige-watched__icon svg [fill]:not([fill="none"]){fill:var(--km-accent)}
body .online-prestige-watched__icon svg [stroke]:not([stroke="none"]){stroke:var(--km-accent)}

/* фокус для рядків списків: смуга акценту + тонке світіння замість білої рамки */
body .torrent-item.focus::after,body .online-prestige.focus::after,body .online.focus::after{display:none}
body .torrent-item.focus,body .online-prestige.focus{
  background-color:rgba(var(--km-accent-rgb),.18);
  box-shadow:inset .4em 0 0 var(--km-accent),0 0 0 .15em rgba(var(--km-accent-rgb),.6);
}
body.km-lite .torrent-item.focus,body.km-lite .online-prestige.focus{box-shadow:inset .4em 0 0 var(--km-accent)}
body.km-lite .torrent-item__size,body.km-lite .online-prestige__img,
body.km-lite .torrent-item__bitrate>span,body.km-lite .torrent-item__grabs>span,
body.km-lite .torrent-item__seeds>span{clip-path:none}

/* ---------- АНІМАЦІЇ / ПРОДУКТИВНІСТЬ ---------- */
body.no--animation .card,body.no--animation .card .card__box,
body.no--animation .menu__item,body.no--animation .km-card-frame,
body.no--animation .km-blade,body.no--animation .km-pic,body.no--animation .km-info{
  transition:none;
}
body.no--animation .km-timer b{animation:none}
body.km-lite .card .card__view,body.km-lite .menu__item.focus,body.km-lite .menu__item.hover,
body.km-lite .settings-param.focus,body.km-lite .selectbox-item.focus,body.km-lite .head__action.focus{
  clip-path:none;
}
body.km-lite .simple-button,body.km-lite .full-start__button,body.km-lite .full-person.focus,
body.km-lite .full-person .full-person__photo,body.km-lite .full-episode__img,
body.km-lite .explorer-card__head-img,body.km-lite .full-start__poster,body.km-lite .full-start-new__poster,
body.km-lite .full-start__tag,body.km-lite .full-descr__tag,body.km-lite .items-line__more,
body.km-lite .simple-button--filter>div{clip-path:none}
body.km-lite .card,body.km-lite .card .card__box{transition:none}
body.km-lite .card.focus .card__box{transform:none}
body.km-lite .card.focus .km-card-frame{opacity:1}
body.km-lite .km-card-frame{clip-path:none;background:transparent;border:3px solid var(--km-accent)}
`;

    /* 4.3 Hero-акордеон (ізольовано префіксом .km-) */
    var css_hero = `
.km-hero{position:relative;height:56vh;min-height:420px;overflow:hidden;background:var(--km-deep);
  --cut:60px;margin-bottom:1.5em}
.km-blades{position:absolute;top:0;bottom:0;left:-60px;right:-60px;display:flex}
.km-blade{position:relative;flex:1 1 0;min-width:0;min-height:0;margin-left:-52px;overflow:hidden;
  background:var(--km-royal);
  clip-path:polygon(var(--cut) 0,100% 0,calc(100% - var(--cut)) 100%,0 100%);
  transition:flex-grow .8s cubic-bezier(.75,0,.15,1);cursor:pointer}
.km-blade:first-child{margin-left:0}
.km-blade.on{flex-grow:5;cursor:default}
.km-pic{position:absolute;top:0;right:0;bottom:0;left:0;background-position:center;background-size:cover;
  transition:opacity .6s,transform .8s,filter .5s}
.km-pic.tall{filter:saturate(.75) brightness(.55)}
.km-pic.wide{opacity:0;background-position:center 20%;transform:scale(1.15)}
.km-blade.on .km-pic.tall{opacity:0}
.km-blade.on .km-pic.wide{opacity:1;transform:scale(1)}
.km-blade.on::before{content:"";position:absolute;top:0;right:0;bottom:0;left:0;z-index:1;
  background:linear-gradient(0deg,rgba(2,5,25,.97) 4%,rgba(5,11,48,.62) 42%,transparent 72%),
             linear-gradient(90deg,rgba(5,11,48,.75),transparent 65%)}
.km-vname{position:absolute;z-index:2;left:26px;bottom:30px;max-height:62%;
  writing-mode:vertical-rl;transform:rotate(180deg);font-size:1.9em;line-height:1;
  font-family:var(--km-display);font-style:italic;font-weight:900;text-transform:uppercase;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
  text-shadow:0 2px 14px #000;pointer-events:none;color:#fff}
.km-blade.on .km-vname{display:none}
.km-info{position:absolute;z-index:4;left:calc(var(--cut) + 2.5em);bottom:2.5em;
  width:55%;max-width:55em;visibility:hidden;opacity:0;transform:translateX(-50px);transition:.2s;color:#fff}
.km-blade.on .km-info{visibility:visible;opacity:1;transform:none;
  transition:opacity .45s .5s,transform .6s .5s cubic-bezier(.2,.8,.2,1),visibility 0s .5s}
.km-info h1{font-family:var(--km-display);font-size:3.6em;line-height:.9;margin:0 0 .3em;
  font-style:italic;font-weight:900;text-transform:uppercase;color:#fff;
  text-shadow:4px 4px 0 rgba(2,5,25,.7);display:-webkit-box;-webkit-line-clamp:3;
  -webkit-box-orient:vertical;overflow:hidden}
.km-meta{display:flex;flex-wrap:wrap;align-items:center;font-weight:600;margin-bottom:.8em}
.km-meta>*{margin:0 1.2em .3em 0}
.km-score,.km-yearb{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;
  height:1.8em;min-width:2.9em;padding:0 .95em;line-height:1;font-weight:800;
  background:var(--km-accent);color:var(--km-on);
  clip-path:polygon(7px 0,100% 0,calc(100% - 7px) 100%,0 100%)}
.km-yearb{min-width:3.6em}
.km-ring{position:absolute;top:0;right:0;bottom:0;left:0;z-index:7;pointer-events:none;
  border:5px solid var(--km-accent);opacity:0;transition:opacity .15s}
.km-hero.km-focused .km-ring{opacity:1}
.km-hero .km-blades.selector{outline:0}
.km-desc{max-width:36em;margin-bottom:1em;color:#e1e7ff;
  display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.km-open{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;
  height:2.3em;padding:0 1.9em;margin-bottom:.4em;line-height:1;cursor:pointer;
  background:var(--km-accent);color:var(--km-on);font-weight:800;text-transform:uppercase;
  letter-spacing:.03em;clip-path:var(--km-blade)}
.km-timer{display:block;height:5px;margin-top:1em;max-width:36em;background:rgba(255,255,255,.18)}
.km-timer b{display:block;height:100%;background:var(--km-accent);transform-origin:left}
.km-blade.on .km-timer b{animation:kmtimer 7s linear forwards}
@keyframes kmtimer{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@media(max-width:760px){
  .km-hero{height:70vh;--cut:20px}
  .km-blades{left:0;right:0;flex-direction:column}
  .km-blade{margin:-15px 0 0;clip-path:polygon(0 var(--cut),100% 0,100% calc(100% - var(--cut)),0 100%)}
  .km-blade:first-child{margin-top:0}
  .km-blade.on{flex-grow:10}
  .km-vname{writing-mode:horizontal-tb;transform:none;left:1em;right:1em;bottom:auto;top:40%;font-size:1.4em}
  .km-info{left:1.5em;right:1.5em;width:auto;bottom:1.5em}
  .km-info h1{font-size:2.4em}
}
body.km-lite .km-blade{clip-path:none}
`;

    /* ================================================================
     * 5. ДЕКОРУВАННЯ КАРТОК (рамка + рік)
     * ================================================================ */
    function looksLikeCard(v) {
        return v && typeof v === 'object' && v.id && (v.poster_path || v.backdrop_path || v.title || v.name);
    }

    function cardData(el) {
        var $c = $(el), d = $c.data('card') || $c.data('item') || $c.data('data');
        if (looksLikeCard(d)) return d;
        // шукаємо будь-який об'єкт-картку серед jQuery-даних
        var all = $c.data() || {};
        for (var k in all) if (looksLikeCard(all[k])) return all[k];
        // і серед власних властивостей DOM-елемента (card_data тощо)
        var keys = Object.keys(el);
        for (var i = 0; i < keys.length; i++) {
            try { if (looksLikeCard(el[keys[i]])) return el[keys[i]]; } catch (e) {}
        }
        var raw = $c.attr('data-card');
        if (raw) { try { d = JSON.parse(raw); if (looksLikeCard(d)) return d; } catch (e) {} }
        return {};
    }

    function cardYear(el, d) {
        var c = [d.release_date, d.first_air_date, d.year,
                 d.card && d.card.release_date, d.card && d.card.first_air_date];
        for (var i = 0; i < c.length; i++) {
            if (c[i] == null) continue;
            var m = String(c[i]).match(/\b(19\d{2}|20\d{2})\b/);
            if (m) return m[1];
        }
        var t = $(el).find('.card__age').first().text();
        var mm = t && t.match(/\b(19\d{2}|20\d{2})\b/);
        return mm ? mm[1] : '';
    }

    var decoratePending = false;
    var showYear = true;

    function decorateNow() {
        $('.card:not(.km-d)').each(function () {
            var card = $(this);
            var view = card.find('.card__view').first();
            if (!view.length) return;          // шаблон ще не готовий — спробуємо пізніше
            card.addClass('km-d');

            if (!view.find('.km-card-frame').length) view.append('<div class="km-card-frame"></div>');
            if (card.find('.card__vote').length) card.addClass('km-has-vote');

            if (showYear && !card.find('.card__year').length) {
                var y = cardYear(this, cardData(this));
                if (y) view.append('<div class="card__year km-year">' + y + '</div>');
            }
        });
    }

    function decorateSoon() {
        if (decoratePending) return;
        decoratePending = true;
        (window.requestAnimationFrame || setTimeout)(function () {
            decoratePending = false;
            decorateNow();
            try { heroTick(); } catch (e) {}
        });
    }

    var observer = null;
    function startObserver() {
        if (observer || !window.MutationObserver) return;
        observer = new MutationObserver(decorateSoon);
        observer.observe(document.body, { childList: true, subtree: true });
    }
    function stopObserver() {
        if (observer) { observer.disconnect(); observer = null; }
    }

    /* ================================================================
     * 6. HERO-АКОРДЕОН (головна сторінка)
     * ================================================================ */
    var heroTimers = [];
    var heroLog = [];
    function log(m) { heroLog.push(m); if (heroLog.length > 50) heroLog.shift(); try { console.log('[Blade]', m); } catch (e) {} }

    function imgUrl(path, size) {
        if (!path) return '';
        try {
            if (window.Lampa && Lampa.TMDB && Lampa.TMDB.image) return Lampa.TMDB.image('t/p/' + size + path);
        } catch (e) {}
        return 'https://image.tmdb.org/t/p/' + size + path;
    }

    function clearHero() {
        heroTimers.forEach(clearInterval);
        heroTimers = [];
        $('.km-hero').remove();
    }

    function buildHero(items, container) {
        if (!items || !items.length) return;

        var movies = items.slice(0, 5), cur = 0;

        var blades = movies.map(function (m, i) {
            var title = m.title || m.name || '';
            var year  = String(m.release_date || m.first_air_date || '').slice(0, 4);
            var vote  = m.vote_average ? Number(m.vote_average).toFixed(1) : '';
            return '<div class="km-blade' + (i === 0 ? ' on' : '') + '" data-i="' + i + '">' +
                '<div class="km-pic tall" style="background-image:url(' + imgUrl(m.poster_path, 'w500') + ')"></div>' +
                '<div class="km-pic wide" style="background-image:url(' + imgUrl(m.backdrop_path || m.poster_path, 'w1280') + ')"></div>' +
                '<div class="km-vname">' + esc(title) + '</div>' +
                '<div class="km-info">' +
                    '<h1>' + esc(title) + '</h1>' +
                    '<div class="km-meta">' +
                        (vote ? '<span class="km-score">' + vote + '</span>' : '') +
                        (year ? '<span class="km-yearb">' + year + '</span>' : '') +
                    '</div>' +
                    '<div class="km-desc">' + esc(m.overview || '') + '</div>' +
                    '<span class="km-open">' + esc(moreText()) + '</span>' +
                    '<span class="km-timer"><b></b></span>' +
                '</div></div>';
        }).join('');

        var hero = $('<div class="km-hero"><div class="km-blades">' + blades + '</div><div class="km-ring"></div></div>');
        container.prepend(hero);

        function activate(i) {
            cur = i;
            hero.find('.km-blade').removeClass('on').eq(i).addClass('on');
        }

        function open(i) {
            var m = movies[i];
            if (!m || !window.Lampa || !Lampa.Activity) return;
            Lampa.Activity.push({
                url: '', component: 'full', id: m.id, source: m.source || 'tmdb',
                method: m.name && !m.title ? 'tv' : 'movie', card: m
            });
        }

        // миша / дотик
        hero.find('.km-blade').on('click', function () {
            var i = +$(this).data('i');
            if (i !== cur) return activate(i);
            open(i);
        });

        // API для керування пультом (див. секцію «Контролер hero»)
        hero.data('km', {
            cur: function () { return cur; },
            last: movies.length - 1,
            activate: activate,
            open: function () { open(cur); }
        });
        ensureHeroController();
        noteContent();

        var timer = setInterval(function () {
            if (!document.documentElement.contains(hero[0])) { clearInterval(timer); return; }
            if (!hero[0].offsetParent) return;           // сторінка не активна — пауза
            if (hero.hasClass('km-focused')) return;     // користувач керує сам — пауза
            activate((cur + 1) % movies.length);
        }, 7000);
        heroTimers.push(timer);
        log('hero built: ' + movies.length + ' slides');
    }

    function activeActivity() {
        try { return Lampa.Activity.active(); } catch (e) { return null; }
    }

    function activeRoot() {
        var act = activeActivity(), r = null;
        try {
            if (act && act.activity && typeof act.activity.render === 'function') r = $(act.activity.render());
        } catch (e) {}
        if (!r || !r.length) r = $('.activity--active').last();
        if (!r || !r.length) r = $('.activity').last();
        return r;
    }

    function isMain() {
        var act = activeActivity();
        if (act && act.component) return act.component === 'main';
        return document.body.getAttribute('data-km-page') === 'main';
    }

    function heroTarget(root) {
        var t = root.find('.scroll__body').first();
        if (!t.length) t = root.find('.scroll__content').first();
        if (!t.length) t = root.find('.activity__body').first();
        return t;
    }

    function collectItems(scope) {
        var items = [], seen = {};
        scope.find('.items-line .card, .card').each(function () {
            var d = cardData(this);
            if (d && d.id && (d.poster_path || d.backdrop_path) && !seen[d.id]) {
                seen[d.id] = 1; items.push(d);
            }
        });
        return items;
    }

    // Рядок «Зараз дивляться» (шукаємо за заголовком, будь-якою мовою інтерфейсу)
    var WATCHING_RE = /зараз\s+дивл|сейчас\s+смотр|смотрят\s+сейчас|now\s+watching|watching\s+now|currently\s+watching/i;

    function findWatchingLine(root) {
        var found = null, extra = '';
        try { extra = String(Lampa.Lang.translate('title_now_watch') || ''); } catch (e) {}
        root.find('.items-line').each(function () {
            var t = $(this).find('.items-line__title').first().text().replace(/\s+/g, ' ').trim();
            if (WATCHING_RE.test(t) || (extra && extra !== 'title_now_watch' && t.toLowerCase() === extra.toLowerCase())) {
                found = $(this); return false;
            }
        });
        return found;
    }

    // Запасний варіант: карток із даними на сторінці не знайшли — беремо тренди з TMDB
    function fetchHero(root, target) {
        try {
            // У поточному API Lampa мережевий запит доступний через Lampa.Network;
            // старого конструктора Lampa.Reguest у цьому білді немає.
            var net = Lampa.Network;
            var lang = Lampa.Storage.get('tmdb_lang', '') || Lampa.Storage.get('language', 'uk');
            var url = Lampa.TMDB.api('trending/all/week?api_key=' + Lampa.TMDB.key() + '&language=' + lang);
            log('card data not found, fetching TMDB trending');
            net.silent(url, function (j) {
                var list = ((j && j.results) || []).filter(function (m) { return m.backdrop_path; });
                if (list.length >= 3 && !root.find('.km-hero').length) buildHero(list, target);
            }, function () { log('TMDB fetch failed'); });
        } catch (e) { log('fetchHero error: ' + e); }
    }

    // true — акордеон на цій сторінці вже є (або щойно побудований)
    function heroTick() {
        if (!flag('km_enabled', true) || !flag('km_hero', true)) return false;
        if (!isMain()) return false;
        var root = activeRoot();
        if (!root || !root.length) return false;
        if (root.find('.km-hero').length) return true;
        var target = heroTarget(root);
        if (!target.length) return false;

        // 1) основне джерело — рядок «Зараз дивляться»
        var line = findWatchingLine(root);
        var items = line ? collectItems(line) : [];
        if (items.length >= 3) { buildHero(items, target); return true; }

        // 2) дочекалися? якщо за 10 с рядка немає — беремо всі картки сторінки
        var t0 = root.data('km-t0');
        if (!t0) { root.data('km-t0', Date.now()); return false; }
        if (Date.now() - t0 < 10000) return false;

        log(line ? 'watching line has <3 cards, fallback' : 'watching line not found, fallback');
        items = collectItems(root);
        if (items.length >= 3) { buildHero(items, target); return true; }

        // 3) даних у картках немає — тренди з TMDB
        if (root.find('.card').length >= 3 && !root.data('km-fetch')) {
            root.data('km-fetch', 1);
            fetchHero(root, target);
        }
        return false;
    }

    function injectHeroLater() {
        var tries = 0;
        var t = setInterval(function () {
            var done = false;
            try { done = heroTick(); } catch (e) { log('heroTick error: ' + e); }
            if (done || ++tries > 45) clearInterval(t);
        }, 500);
    }

    // Повернути сторінку нагору, щоб акордеон було видно (Lampa сама його не показує —
    // він не фокусується пультом, тож скрол лишається на першому рядку)
    function revealHero() {
        var root = activeRoot();
        if (!root || !root.length || !root.find('.km-hero').length) return;
        heroTarget(root).css('transform', 'translate3d(0px,0px,0px)');
    }

    /* ---------- Контролер hero: фокус і навігація пультом ---------- */
    var lastContent = 'content';      // ім'я контролера списку на головній (запам'ятовуємо)
    var heroCtrlReady = false;
    var NOT_CONTENT = ['km_hero', 'head', 'menu', 'modal', 'select', 'settings', 'settings_component',
                       'settings_param', 'search', 'player', 'keyboard', 'navigation_bar'];

    function ctrlName() {
        try { var e = Lampa.Controller.enabled(); return e && e.name; } catch (x) { return ''; }
    }

    function overlayOpen() {
        // лише за іменем активного контролера: DOM-ознаки (.modal, .selectbox, settings--open)
        // виявились ненадійними — ці елементи можуть лишатися в DOM після закриття
        return /^(modal|select|settings|search|player|keyboard)/.test(ctrlName() || '');
    }

    function noteContent() {
        var n = ctrlName();
        if (/^items_line/.test(n)) return;          // контролер горизонтального рядка — не підходить
        if (n && NOT_CONTENT.indexOf(n) < 0 && !overlayOpen()) lastContent = n;
    }

    function heroApi() {
        var root = activeRoot();
        return root && root.length ? root.find('.km-hero').first().data('km') : null;
    }

    function focusHero() {
        var root = activeRoot(), hero = root.find('.km-hero').first();
        if (!hero.length) return false;
        var sel = hero.find('.km-blades');

        // прибрати фокус зі старих елементів сторінки
        root.find('.selector.focus, .card.focus').removeClass('focus');
        sel.addClass('selector');
        hero.addClass('km-focused');
        try {
            Lampa.Controller.collectionSet(hero);
            Lampa.Controller.collectionFocus(sel[0], hero);
        } catch (e) { sel.addClass('focus'); }
        revealHero();
        return true;
    }

    function blurHero() {
        $('.km-hero').removeClass('km-focused').find('.km-blades').removeClass('focus selector');
    }

    var bypassHook = false;

    function leaveTo(name) {
        blurHero();
        bypassHook = true;
        try { Lampa.Controller.toggle(name); } catch (e) {}
        finally { bypassHook = false; }
    }

    // Вихід вниз з hero повинен передати керування нативному контролеру контенту.
    // Controller.toggle('content') викликає вбудовану Main.toggle():
    // restoresPosition() і item.toggle() відновлюють позицію вертикального скролу,
    // додають контролер items_line і передають фокус лайн-картці.
    // Викликати Navigator.move('down') тут НЕ потрібно: він знаходить сусідню
    // картку в поточній колекції, але не відтворює нативний перехід на перший лайн.
    function leaveHeroToContentAndMoveDown() {
        blurHero();
        bypassHook = true;

        try {
            // Нативний контент-контролер сам прокручує вертикальний scroll:
            // Main.toggle() викликає items_line.toggle(), а items_line.toggle()
            // collectionSet() + collectionFocus() запускають штатне оновлення Scroll.
            Lampa.Controller.toggle('content');
        } catch (e) {
            log('leave hero to content failed: ' + e);
        } finally {
            bypassHook = false;
        }

        // Hero є дочірнім елементом scroll__content, а не рядком-карток.
        // Main.toggle() повертає останню позицію контенту, але не прокручує
        // вертикальний scroll до конкретного items-line після вставки hero.
        // Тому після нативного перемикання шукаємо зовнішній Scroll головної
        // сторінки і явно прокручуємо його до першого лайн-фільмів.
        setTimeout(function () {
            var root = activeRoot();
            var line = root && root.find('.items-line').first();
            var card = line && line.find('.card.selector, .card').first();
            if (!line || !line.length || !card || !card.length) return;

            var mainScroll = null;
            root.find('.scroll').each(function () {
                // Горизонтальний Scroll рядка НЕ містить самого wrapper .items-line.
                // Саме тому this.contains(line[0]) знаходить зовнішній scroll головної.
                if (this.contains && this.contains(line[0]) &&
                    this.Scroll && typeof this.Scroll.update === 'function') {
                    mainScroll = this.Scroll;
                    return false;
                }
            });

            try {
                // immediate() задає точну позицію без конфлікту з restorePosition
                // і не викликає анімацію, яка могла перехопити/скасувати прокрутку.
                var enabled = Lampa.Controller.enabled();
                if (enabled && enabled.name === 'items_line' &&
                    enabled.controller && typeof enabled.controller.toggle === 'function') {
                    // Нативний items_line.toggle() відновлює колекцію секції і ставить
                    // фокус на збережену картку рядка. Викликаємо його до прокрутки,
                    // щоб фокус не залишився поза активним лайн-контролером.
                    enabled.controller.toggle();
                }
                if (mainScroll && typeof mainScroll.immediate === 'function') {
                    // Нативний items_line.toggle() і Main.restorePosition() можуть
                    // завершити свої зміни пізніше. Повторна стабілізація після 280 ms
                    // повертає зовнішній Scroll до реального верхнього лайн-фокуса.
                    mainScroll.immediate(line, false);

                    // Нативний фокус повторно повідомляє hover:focus; в цей момент
                    // ще раз утримуємо зовнішній Scroll на першому items-line.
                    card.off('hover:focus.kmHeroLine').on('hover:focus.kmHeroLine', function () {
                        if (ctrlName() === 'items_line') mainScroll.immediate(line, false);
                    });

                    setTimeout(function () {
                        if (ctrlName() !== 'items_line') return;
                        mainScroll.immediate(line, false);
                    }, 280);
                } else if (mainScroll && typeof mainScroll.update === 'function') {
                    mainScroll.update(line, false);
                }
                log('hero down: line=' + String(line.find('.items-line__title').text()).trim() +
                    ' card=' + String(card.find('.card__title').text()).trim());
            } catch (e) {
                log('hero down line focus failed: ' + e);
            }
        }, 50);
    }

    /* Головний механізм: обгортка Lampa.Controller.toggle.
     * Lampa сама перемикає контролери (меню→контент, шапка→контент, перший рядок→шапка).
     * Ми підміняємо ціль на 'km_hero', якщо на сторінці є акордеон — тоді він стає
     * «нульовим рядком» навігації і одразу отримує фокус. */
    var toggleHooked = false;

    function shouldRedirect(target) {
        if (bypassHook || target === 'km_hero') return false;
        if (!flag('km_enabled', true) || !flag('km_hero', true)) return false;
        if (!isMain() || overlayOpen()) return false;
        var root = activeRoot();
        if (!root || !root.length || !root.find('.km-hero').length) return false;
        var cur = ctrlName();
        if (cur === 'km_hero') return false;
        var targetIsContent = !!target && NOT_CONTENT.indexOf(target) < 0;
        var curIsContent = !!cur && NOT_CONTENT.indexOf(cur) < 0;
        if (targetIsContent && (cur === 'menu' || cur === 'head')) return true;       // меню/шапка → контент
        if (target === 'head' && curIsContent && isInFirstLine(root)) return true;     // перший рядок → вгору
        return false;
    }

    function installToggleHook() {
        if (toggleHooked || !window.Lampa || !Lampa.Controller || typeof Lampa.Controller.toggle !== 'function') return;
        toggleHooked = true;
        var orig = Lampa.Controller.toggle;
        Lampa.Controller.toggle = function (name) {
            var args = Array.prototype.slice.call(arguments);
            try {
                noteContent();
                if (!bypassHook && isMain() && $('.km-hero').length) {
                    var rr = activeRoot();
                    log('toggle ' + ctrlName() + ' -> ' + name +
                        ' | firstLine=' + isInFirstLine(rr) + ' overlay=' + overlayOpen());
                }
                if (shouldRedirect(name)) {
                    log('toggle ' + ctrlName() + ' -> ' + name + '  REDIRECT to km_hero');
                    ensureHeroController();
                    args[0] = 'km_hero';
                }
            } catch (e) { log('hook error: ' + e); }
            return orig.apply(this, args);
        };
    }

    function ensureHeroController() {
        if (heroCtrlReady || !window.Lampa || !Lampa.Controller) return;
        heroCtrlReady = true;
        Lampa.Controller.add('km_hero', {
            toggle: function () {
                if (!focusHero()) leaveTo(lastContent);
            },
            left: function () {
                var api = heroApi();
                if (api && api.cur() > 0) api.activate(api.cur() - 1);
                else leaveTo('menu');
            },
            right: function () {
                var api = heroApi();
                if (api && api.cur() < api.last) api.activate(api.cur() + 1);
            },
            up: function () { leaveTo('head'); },
            down: function () {
                leaveHeroToContentAndMoveDown();
            },
            enter: function () { var api = heroApi(); if (api) api.open(); },
            back: function () {
                blurHero();
                try { Lampa.Activity.backward(); } catch (e) {}
            }
        });
    }

    // Перехоплюємо стрілки ДО Lampa: шлях  меню → hero → (вгору: шапка / вниз: рядки)
    function isInFirstLine(root) {
        var f = root.find('.selector.focus').first();
        var line = root.find('.items-line').first();
        return !!(f.length && line.length && $.contains(line[0], f[0]));
    }

    function onKeyCapture(e) {
        var k = e.keyCode;
        if (k !== 38 && k !== 39 && k !== 40) return;
        if (!flag('km_enabled', true) || !flag('km_hero', true)) return;
        if (!isMain()) return;
        var root = activeRoot();
        if (!root || !root.length || !root.find('.km-hero').length) return;

        var name = ctrlName();
        if (name === 'km_hero' || overlayOpen()) return;
        noteContent();
        log('key ' + k + ' ctrl=' + name + ' firstLine=' + isInFirstLine(root));

        var go = false;
        if (k === 39 && name === 'menu') go = true;
        else if (k === 40 && name === 'head') go = true;
        else if (k === 38 && NOT_CONTENT.indexOf(name) < 0 && isInFirstLine(root)) go = true;
        if (!go) return;

        e.preventDefault();
        e.stopPropagation();
        if (e.stopImmediatePropagation) e.stopImmediatePropagation();
        ensureHeroController();
        try { Lampa.Controller.toggle('km_hero'); } catch (x) {}
    }

    // Діагностика: у консолі виконайте  BladeTheme.debug()
    function debug() {
        var act = activeActivity(), root = activeRoot();
        var first = root.find('.items-line .card').first();
        var info = {
            component: act && act.component,
            bodyPage: document.body.getAttribute('data-km-page'),
            isMain: isMain(),
            heroEnabled: flag('km_hero', true),
            rootFound: root.length, rootClass: root.attr('class'),
            scrollBody: heroTarget(root).length,
            cardsInDom: root.find('.items-line .card').length,
            cardsWithData: collectItems(root).length,
            watchingLine: !!findWatchingLine(root),
            firstCardJqueryDataKeys: first.length ? Object.keys(first.data() || {}) : null,
            firstCardOwnKeys: first.length ? Object.keys(first[0]).slice(0, 15) : null,
            heroInDom: $('.km-hero').length,
            controller: ctrlName(), lastContent: lastContent, toggleHooked: toggleHooked, overlay: overlayOpen(), firstLine: isInFirstLine(root),
            log: heroLog.slice(-25)
        };
        console.log('[Blade] debug', info);
        return info;
    }

    /* ================================================================
     * 7. ОБ'ЄКТ THEME: css / apply() / remove()
     * ================================================================ */
    var Theme = {
        name: 'Blade Theme',

        css: function () {
            return buildVars() + css_main + css_hero;
        },

        injectCSS: function () {
            var el = document.getElementById(STYLE_ID);
            if (!el) {
                el = document.createElement('style');
                el.id = STYLE_ID;
                document.head.appendChild(el);
            }
            el.textContent = Theme.css();
        },

        injectFont: function () {
            var exists = document.getElementById(FONT_ID);
            if (flag('km_font', true)) {
                if (exists) return;
                var l = document.createElement('link');
                l.id = FONT_ID;
                l.rel = 'stylesheet';
                l.href = 'https://fonts.googleapis.com/css2?family=Sofia+Sans+Extra+Condensed:ital,wght@1,900&display=swap';
                document.head.appendChild(l);
            } else if (exists) {
                exists.parentNode.removeChild(exists);
            }
        },

        apply: function () {
            if (!flag('km_enabled', true)) { Theme.remove(); return; }
            Theme.injectCSS();
            Theme.injectFont();
            window.removeEventListener('keydown', onKeyCapture, true);
            window.addEventListener('keydown', onKeyCapture, true);
            // фокус на елементах шапки (Вгору з першого рядка) → показати акордеон
            $(document.body).off('hover:focus.km').on('hover:focus.km', '.head .selector', function () {
                setTimeout(revealHero, 40);
            });

            var b = document.body;
            setClass(b, 'km-theme', true);
            setClass(b, 'km-lite', store('km_perf', 'full') === 'lite');

            showYear = flag('km_year', true);
            if (!showYear) $('.km-year').remove();
            $('.card.km-d').removeClass('km-d');   // перемалювати рамки/роки
            decorateNow();
            startObserver();

            if (!flag('km_hero', true)) clearHero();
        },

        remove: function () {
            stopObserver();
            $(document.body).off('.km');
            window.removeEventListener('keydown', onKeyCapture, true);
            blurHero();
            clearHero();
            var s = document.getElementById(STYLE_ID); if (s) s.parentNode.removeChild(s);
            var f = document.getElementById(FONT_ID);  if (f) f.parentNode.removeChild(f);
            var b = document.body;
            setClass(b, 'km-theme', false);
            setClass(b, 'km-lite', false);
            b.removeAttribute('data-km-page');
            $('.km-card-frame,.km-year').remove();
            $('.card.km-d').removeClass('km-d km-has-vote');
        }
    };

    Theme.debug = debug;
    Theme.author = PLUGIN_AUTHOR;
    Theme.version = PLUGIN_VERSION;
    // тест із консолі: BladeTheme.focusHero() — вручну передати фокус на акордеон
    Theme.focusHero = function () { ensureHeroController(); Lampa.Controller.toggle('km_hero'); return ctrlName(); };
    window.BladeTheme = Theme;   // для відладки з консолі: BladeTheme.remove() / .apply()

    /* ================================================================
     * 8. НАЛАШТУВАННЯ (SettingsApi)
     * ================================================================ */
    var applyTimer = null;
    var started = false;

    function applyDeferred() {
        // Storage може оновитись уже після onChange — даємо йому мить
        clearTimeout(applyTimer);
        applyTimer = setTimeout(Theme.apply, 60);
    }

    function registerSettings() {
        if (!window.Lampa || !Lampa.SettingsApi) return;

        Lampa.Lang.add(LANG);

        // Вкладена сторінка «Про нас». Компонент реєструється для Settings.create(),
        // але приховується в кореневому списку налаштувань через CSS нижче.
        Lampa.SettingsApi.addComponent({
            component: 'km_blade_about',
            name: T('km_about'),
            icon: '<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="26" stroke="currentColor" stroke-width="5"/><circle cx="32" cy="20" r="4" fill="currentColor"/><path d="M28 30h6v18h-6z" fill="currentColor"/></svg>'
        });
        Lampa.SettingsApi.addParam({
            component: 'km_blade_about',
            param: { type: 'title' },
            field: { name: T('km_about_title') }
        });
        Lampa.SettingsApi.addParam({
            component: 'km_blade_about',
            param: { type: 'static' },
            field: { name: T('km_author'), description: T('km_author_value') }
        });
        Lampa.SettingsApi.addParam({
            component: 'km_blade_about',
            param: { type: 'static' },
            field: { name: T('km_version'), description: T('km_version_value') }
        });

        Lampa.SettingsApi.addComponent({
            component: 'km_blade',
            name: T('km_title'),
            icon: '<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M26 6h30L38 58H8z" fill="currentColor"/></svg>'
        });

        function select(name, def, values, fieldKey) {
            Lampa.SettingsApi.addParam({
                component: 'km_blade',
                param: { name: name, type: 'select', values: values, default: def },
                field: { name: T(fieldKey), description: T(fieldKey + '_d') },
                onChange: applyDeferred
            });
        }

        function trigger(name, def, fieldKey) {
            Lampa.SettingsApi.addParam({
                component: 'km_blade',
                param: { name: name, type: 'trigger', default: def },
                field: { name: T(fieldKey), description: T(fieldKey + '_d') },
                onChange: applyDeferred
            });
        }

        var themeValues = {}, accentValues = {};
        themes.forEach(function (t)  { themeValues[t.id]  = T('km_theme_' + t.id); });
        accents.forEach(function (a) { accentValues[a.id] = T('km_acc_' + a.id); });

        trigger('km_enabled', true, 'km_enabled');
        select('km_theme',  'blade', themeValues, 'km_theme');
        select('km_accent', 'gold',  accentValues, 'km_accent');
        select('km_cut',    'big',   { big: T('km_cut_big'), small: T('km_cut_small'), none: T('km_cut_none') }, 'km_cut');
        select('km_perf',   'full',  { full: T('km_perf_full'), lite: T('km_perf_lite') }, 'km_perf');
        trigger('km_font', true, 'km_font');
        trigger('km_year', true, 'km_year');
        trigger('km_hero', true, 'km_hero');

        // Пункт «Про нас» відкриває вкладений нативний компонент Settings,
        // а не модальне вікно поверх налаштувань.
        Lampa.SettingsApi.addParam({
            component: 'km_blade',
            param: { name: 'km_about', type: 'button' },
            field: { name: T('km_about') },
            onChange: function () {
                try {
                    Lampa.Settings.create('km_blade_about', {
                        onBack: function () {
                            Lampa.Settings.create('km_blade');
                        }
                    });
                } catch (e) {
                    console.log('Blade Theme: cannot open About component', e);
                }
            }
        });
    }

    /* ================================================================
     * 9. РЕАКЦІЯ НА СТОРІНКИ (Activity.listener)
     * ================================================================ */
    function bindActivity() {
        if (!window.Lampa || !Lampa.Listener) return;

        Lampa.Listener.follow('activity', function (e) {
            var obj  = e.object || {};
            var comp = obj.component || e.component || '';

            if (!flag('km_enabled', true)) return;

            if (e.type === 'start' || e.type === 'archive') {
                // data-km-page дозволяє додавати правки під конкретну сторінку:
                //   body[data-km-page="full"] .head{ ... }
                document.body.setAttribute('data-km-page', comp);
            }

            if (e.type === 'start' && comp === 'main' && flag('km_hero', true)) {
                injectHeroLater();
            }
        });
    }

    /* ================================================================
     * 10. СТАРТ
     * ================================================================ */
    function start() {
        if (started) return;
        started = true;
        try { registerSettings(); } catch (e) { console.log('Blade Theme: settings error', e); }
        Theme.apply();
        installToggleHook();
        bindActivity();
    }

    if (window.appready) start();
    else if (window.Lampa && Lampa.Listener) {
        Lampa.Listener.follow('app', function (e) {
            if (e.type === 'ready') start();
        });
    } else {
        document.addEventListener('DOMContentLoaded', start);
    }
})();
