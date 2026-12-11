/*
 * Lampa plugin: Neumorphism (Soft UI) theme
 * Налаштування: Налаштування -> Неоморфізм
 * Код навмисно написаний на ES5 без CSS-змінних, щоб працювати на старих Smart TV (WebOS/Tizen).
 */
(function () {
    'use strict';

    if (window.plugin_neumorphism_ready) return;
    window.plugin_neumorphism_ready = true;

    var COMPONENT = 'neumorphism';
    var STYLE_ID = 'neumorphism-style';
    var BODY_CLASS = 'neu--on';

    /* ---------- Палітри ---------- */
    var PALETTES = {
        graphite: { name: 'Графіт (темна)',  bg: '#2b2f36', text: '#e6e9ef', dim: '#9aa3b2', dark: true },
        midnight: { name: 'Північ (темно-синя)', bg: '#1f2633', text: '#e3e8f2', dim: '#92a0b8', dark: true },
        black:    { name: 'Глибока чорна',   bg: '#17181b', text: '#e8e8ea', dim: '#8d8f96', dark: true },
        light:    { name: 'Світла',          bg: '#e0e5ec', text: '#3d4552', dim: '#7b8596', dark: false }
    };

    var ACCENTS = {
        blue:   { name: 'Синій',       color: '#5b8def' },
        purple: { name: 'Фіолетовий',  color: '#9b7bff' },
        green:  { name: 'Зелений',     color: '#3ecf8e' },
        orange: { name: 'Помаранчевий', color: '#ff9f43' },
        pink:   { name: 'Рожевий',     color: '#ff6b9d' },
        red:    { name: 'Червоний',    color: '#ff5c5c' }
    };

    var INTENSITY = { soft: 0.6, medium: 1, strong: 1.5 };
    var RADIUS    = { small: 0.7, medium: 1.1, large: 1.6 };

    /* ---------- Утиліти кольору ---------- */
    function hex2rgb(h) {
        h = h.replace('#', '');
        return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)];
    }

    function rgb2hex(a) {
        var s = '#';
        for (var i = 0; i < 3; i++) {
            var v = Math.max(0, Math.min(255, Math.round(a[i])));
            s += (v < 16 ? '0' : '') + v.toString(16);
        }
        return s;
    }

    // amt > 0 - до білого, amt < 0 - до чорного (0..1)
    function shade(hex, amt) {
        var c = hex2rgb(hex), t = amt < 0 ? 0 : 255, p = Math.abs(amt);
        return rgb2hex([c[0] + (t - c[0]) * p, c[1] + (t - c[1]) * p, c[2] + (t - c[2]) * p]);
    }

    function rgba(hex, a) {
        var c = hex2rgb(hex);
        return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';
    }

    function bool(v, def) {
        if (v === undefined || v === null || v === '') return def;
        return v === true || v === 'true' || v === 1 || v === '1';
    }

    function opt(name, def) {
        return Lampa.Storage.get(name, def);
    }

    /* ---------- Генерація CSS ---------- */
    function buildCss() {
        var pal = PALETTES[opt('neu_palette', 'graphite')] || PALETTES.graphite;
        var accent = (ACCENTS[opt('neu_accent', 'blue')] || ACCENTS.blue).color;
        var k = INTENSITY[opt('neu_intensity', 'medium')] || 1;
        var rad = (RADIUS[opt('neu_radius', 'medium')] || 1.1) + 'em';
        var cards = bool(opt('neu_cards', true), true);
        var flat = bool(opt('neu_flat_bg', true), true);

        var bg = pal.bg;
        var hi = pal.dark ? shade(bg, 0.07 + 0.03 * k) : '#ffffff';
        var lo = pal.dark ? shade(bg, -0.38 - 0.1 * k) : shade(bg, -0.12 - 0.05 * k);

        var d = (0.22 * k).toFixed(2) + 'em';
        var b = (0.55 * k).toFixed(2) + 'em';
        var ds = (0.12 * k).toFixed(2) + 'em';
        var bs = (0.3 * k).toFixed(2) + 'em';

        var raised = d + ' ' + d + ' ' + b + ' ' + lo + ',-' + d + ' -' + d + ' ' + b + ' ' + hi;
        var raisedS = ds + ' ' + ds + ' ' + bs + ' ' + lo + ',-' + ds + ' -' + ds + ' ' + bs + ' ' + hi;
        var pressed = 'inset ' + d + ' ' + d + ' ' + b + ' ' + lo + ',inset -' + d + ' -' + d + ' ' + b + ' ' + hi;
        var pressedS = 'inset ' + ds + ' ' + ds + ' ' + bs + ' ' + lo + ',inset -' + ds + ' -' + ds + ' ' + bs + ' ' + hi;

        var P = 'body.' + BODY_CLASS + ' ';
        var css = [];

        function rule(sel, body) {
            var parts = sel.split(','), out = [];
            for (var i = 0; i < parts.length; i++) out.push(P + parts[i].replace(/^\s+|\s+$/g, ''));
            css.push(out.join(',') + '{' + body + '}');
        }

        /* База */
        css.push('body.' + BODY_CLASS + '{background:' + bg + ' !important;color:' + pal.text + ';}');
        rule('.wrap,.wrap__content', 'background:transparent;');

        if (flat) {
            rule('.background', 'background:' + bg + ' !important;');
            rule('.background img', 'opacity:0 !important;');
        }

        /* Текст */
        rule('.menu__text,.head__title,.items-line__title,.card__title,.card__age,.full-start__title,.full-start-new__title,' +
             '.settings-param__name,.settings-folder__name,.selectbox-item__title,.modal__title,.torrent-item__title',
             'color:' + pal.text + ';');
        rule('.settings-param__descr,.settings-param__value,.card__vote,.full-start__tagline,.items-line__more,.selectbox-item__subtitle',
             'color:' + pal.dim + ';');

        /* Бокове меню */
        rule('.menu', 'background:transparent;');
        rule('.menu__item', 'border-radius:' + rad + ';background:transparent;transition:box-shadow .2s,color .2s;');
        rule('.menu__item.focus,.menu__item.traverse,.menu__item.hover',
             'background:' + bg + ' !important;color:' + accent + ' !important;box-shadow:' + pressedS + ' !important;');
        rule('.menu__item.focus .menu__text,.menu__item.traverse .menu__text,.menu__item.hover .menu__text', 'color:' + accent + ' !important;');
        rule('.menu__ico svg,.menu__ico path', 'color:inherit;');

        /* Верхня панель */
        rule('.head__action', 'background:' + bg + ';border-radius:50%;box-shadow:' + raisedS + ';color:' + pal.text + ';');
        rule('.head__action.focus,.head__action.hover',
             'background:' + bg + ' !important;color:' + accent + ' !important;box-shadow:' + pressedS + ' !important;');

        /* Кнопки */
        var btn = '.full-start__button,.full-start-new__button,.simple-button,.button,.filter__item,.torrent-serial__btn';
        rule(btn, 'background:' + bg + ';color:' + pal.text + ';border-radius:' + rad + ';box-shadow:' + raisedS + ';transition:box-shadow .2s,color .2s;');
        rule('.full-start__button.focus,.full-start-new__button.focus,.simple-button.focus,.button.focus,.filter__item.focus',
             'background:' + bg + ' !important;color:' + accent + ' !important;box-shadow:' + pressedS + ' !important;');

        /* Панелі, модальні вікна, налаштування */
        var panel = '.settings__content,.settings-input__content,.selectbox__content,.modal__content,.navigation-bar__body';
        rule(panel, 'background:' + bg + ' !important;color:' + pal.text + ';box-shadow:' + raised + ';');
        rule('.settings-folder,.settings-param,.selectbox-item,.settings-param-title',
             'border-radius:' + rad + ';background:transparent;color:' + pal.text + ';');
        rule('.settings-folder.focus,.settings-param.focus,.selectbox-item.focus,.selectbox-item.hover,.settings-folder.hover,.settings-param.hover',
             'background:' + bg + ' !important;color:' + accent + ' !important;box-shadow:' + pressedS + ' !important;');
        rule('.settings-folder.focus .settings-folder__name,.settings-param.focus .settings-param__name,.selectbox-item.focus .selectbox-item__title',
             'color:' + accent + ' !important;');
        rule('.settings-param__status', 'background:' + shade(bg, pal.dark ? -0.3 : -0.1) + ';');
        rule('.settings-param__status.active', 'background:' + accent + ';');

        /* Навігація на мобільних */
        rule('.navigation-bar__item', 'border-radius:' + rad + ';');
        rule('.navigation-bar__item.active,.navigation-bar__item.focus', 'color:' + accent + ';box-shadow:' + pressedS + ';');

        /* Рядки з торрентами / онлайн */
        rule('.torrent-item,.online-prestige,.extensions__item,.search-source',
             'background:' + bg + ';border-radius:' + rad + ';box-shadow:' + raisedS + ';color:' + pal.text + ';');
        rule('.torrent-item.focus,.online-prestige.focus,.extensions__item.focus,.search-source.focus',
             'background:' + bg + ' !important;box-shadow:' + pressedS + ' !important;color:' + accent + ' !important;');

        /* Картки */
        if (cards) {
            rule('.card__view', 'border-radius:' + rad + ';background:' + bg + ';box-shadow:' + raisedS + ';');
            rule('.card__img', 'border-radius:' + rad + ';');
            rule('.card.focus .card__view::after,.card.hover .card__view::after',
                 'border:0.14em solid ' + accent + ' !important;border-radius:' + rad + ';');
            rule('.card.focus .card__view,.card.hover .card__view',
                 'box-shadow:' + raised + ',0 0 1.1em ' + rgba(accent, 0.35) + ';');
            rule('.card__vote,.card__quality,.card__type', 'background:' + bg + ';color:' + accent + ';border-radius:0.6em;box-shadow:' + raisedS + ';');
        }

        return css.join('\n');
    }

    /* ---------- Застосування ---------- */
    function apply() {
        var enabled = bool(opt('neu_enabled', true), true);
        var old = document.getElementById(STYLE_ID);

        if (!enabled) {
            if (old && old.parentNode) old.parentNode.removeChild(old);
            document.body.classList.remove(BODY_CLASS);
            return;
        }

        var style = old || document.createElement('style');
        style.id = STYLE_ID;
        style.textContent = buildCss();
        if (!old) document.head.appendChild(style);

        document.body.classList.add(BODY_CLASS);
    }

    /* ---------- Меню "Налаштування" ---------- */
    function addSettings() {
        Lampa.SettingsApi.addComponent({
            component: COMPONENT,
            name: 'Неоморфізм',
            icon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">' +
                  '<rect x="3" y="3" width="18" height="18" rx="6" stroke="currentColor" stroke-width="2"/>' +
                  '<circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2"/></svg>'
        });

        var palNames = {}, accNames = {};
        for (var p in PALETTES) palNames[p] = PALETTES[p].name;
        for (var a in ACCENTS) accNames[a] = ACCENTS[a].name;

        var params = [
            {
                param: { name: 'neu_enabled', type: 'trigger', default: true },
                field: { name: 'Неоморфна тема', description: 'Увімкнути або вимкнути оформлення' }
            },
            {
                param: { name: 'neu_palette', type: 'select', values: palNames, default: 'graphite' },
                field: { name: 'Колірна схема', description: 'Основний колір поверхонь' }
            },
            {
                param: { name: 'neu_accent', type: 'select', values: accNames, default: 'blue' },
                field: { name: 'Акцентний колір', description: 'Колір виділення та фокуса' }
            },
            {
                param: {
                    name: 'neu_intensity', type: 'select', default: 'medium',
                    values: { soft: 'М\'яка', medium: 'Середня', strong: 'Виражена' }
                },
                field: { name: 'Глибина тіней', description: 'Наскільки об\'ємними виглядають елементи' }
            },
            {
                param: {
                    name: 'neu_radius', type: 'select', default: 'medium',
                    values: { small: 'Малі', medium: 'Середні', large: 'Великі' }
                },
                field: { name: 'Заокруглення', description: 'Радіус кутів елементів' }
            },
            {
                param: { name: 'neu_cards', type: 'trigger', default: true },
                field: { name: 'Стиль для карток', description: 'Застосувати до постерів фільмів' }
            },
            {
                param: { name: 'neu_flat_bg', type: 'trigger', default: true },
                field: { name: 'Однотонний фон', description: 'Прибрати розмите зображення на тлі' }
            }
        ];

        params.forEach(function (item) {
            item.component = COMPONENT;
            item.onChange = function () { apply(); };
            Lampa.SettingsApi.addParam(item);
        });
    }

    /* ---------- Старт ---------- */
    function start() {
        addSettings();
        apply();
    }

    if (window.appready) start();
    else Lampa.Listener.follow('app', function (e) {
        if (e.type === 'ready') start();
    });
})();
