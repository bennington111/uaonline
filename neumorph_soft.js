(function () {
    'use strict';

    if (window.plugin_neumorph_soft_ready) return;
    window.plugin_neumorph_soft_ready = true;

    var PLUGIN_ID = 'neumorph_soft';
    var STYLE_ID = 'neumorph-soft-styles';

    var THEMES = {
        obsidian: {
            name: 'Темний шовк (Dark Soft)',
            bg: '#1c1f26',
            surface: '#1c1f26',
            pressed: '#171a20',
            shDark: 'rgba(11, 13, 17, 0.85)',
            shLight: 'rgba(43, 48, 59, 0.55)',
            text: '#eceff4',
            muted: '#7f8899'
        },
        nordic: {
            name: 'Холодний туман (Nordic)',
            bg: '#232832',
            surface: '#232832',
            pressed: '#1d222b',
            shDark: 'rgba(15, 18, 24, 0.82)',
            shLight: 'rgba(52, 60, 75, 0.55)',
            text: '#f0f4f8',
            muted: '#8b96a8'
        },
        porcelain: {
            name: 'Світла кераміка (Light Soft)',
            bg: '#e4e9f0',
            surface: '#e4e9f0',
            pressed: '#dce2eb',
            shDark: 'rgba(174, 184, 201, 0.75)',
            shLight: 'rgba(255, 255, 255, 0.95)',
            text: '#252c38',
            muted: '#737f94'
        },
        sand: {
            name: 'Теплий камінь (Warm Stone)',
            bg: '#242220',
            surface: '#242220',
            pressed: '#1e1c1a',
            shDark: 'rgba(13, 12, 11, 0.86)',
            shLight: 'rgba(54, 51, 48, 0.52)',
            text: '#f3efe9',
            muted: '#948d84'
        }
    };

    var ACCENTS = {
        sky: { name: 'Крижаний блакитний', hex: '#64b5f6', glow: 'rgba(100, 181, 246, 0.35)' },
        mint: { name: 'М’ятний неон', hex: '#4fd1c5', glow: 'rgba(79, 209, 197, 0.35)' },
        sunset: { name: 'Теплий персик', hex: '#f6ad55', glow: 'rgba(246, 173, 85, 0.35)' },
        lavender: { name: 'М’яка лаванда', hex: '#b794f4', glow: 'rgba(183, 148, 244, 0.35)' },
        rose: { name: 'Кораловий блік', hex: '#fc8181', glow: 'rgba(252, 129, 129, 0.35)' }
    };

    function getParam(key, def) {
        return Lampa.Storage.get(PLUGIN_ID + '_' + key, def);
    }

    function generateCSS() {
        if (!getParam('enabled', true)) return '';

        var t = THEMES[getParam('theme', 'obsidian')] || THEMES.obsidian;
        var a = ACCENTS[getParam('accent', 'sky')] || ACCENTS.sky;
        var intensity = parseFloat(getParam('intensity', '1')) || 1;

        var d1 = Math.round(7 * intensity);
        var b1 = Math.round(16 * intensity);
        var d2 = Math.round(5 * intensity);
        var b2 = Math.round(12 * intensity);

        var convex = d1 + 'px ' + d1 + 'px ' + b1 + 'px ' + t.shDark + ', -' + d2 + 'px -' + d2 + 'px ' + b2 + 'px ' + t.shLight;
        var concave = 'inset ' + d2 + 'px ' + d2 + 'px ' + b2 + 'px ' + t.shDark + ', inset -' + Math.max(3, d2 - 1) + 'px -' + Math.max(3, d2 - 1) + 'px ' + Math.max(8, b2 - 2) + 'px ' + t.shLight;
        var pillShadow = '4px 4px 10px ' + t.shDark + ', -3px -3px 8px ' + t.shLight;

        return `
            :root {
                --ns-bg: ${t.bg};
                --ns-surface: ${t.surface};
                --ns-pressed: ${t.pressed};
                --ns-text: ${t.text};
                --ns-muted: ${t.muted};
                --ns-accent: ${a.hex};
                --ns-glow: ${a.glow};
                --ns-convex: ${convex};
                --ns-concave: ${concave};
                --ns-pill: ${pillShadow};
            }

            /* Єдиний монолітний простір без візуального шуму */
            body,
            .wrap,
            .wrap__content,
            .activity,
            .activity__body {
                background: var(--ns-bg) !important;
                color: var(--ns-text) !important;
            }

            .background,
            .background__one,
            .background__two {
                opacity: 0.06 !important;
            }

            /* Верхня панель — легкі круглі кнопки як у плеєрах зі статті */
            .head {
                background: transparent !important;
            }
            .head__action {
                background: var(--ns-surface) !important;
                color: var(--ns-muted) !important;
                border: none !important;
                border-radius: 50% !important;
                box-shadow: var(--ns-pill) !important;
                transition: all 0.2s cubic-bezier(0.22, 1, 0.36, 1);
            }
            .head__action.focus,
            .head__action:hover {
                background: var(--ns-pressed) !important;
                color: var(--ns-accent) !important;
                box-shadow: var(--ns-concave) !important;
            }
            .head__time {
                background: transparent !important;
                color: var(--ns-muted) !important;
                box-shadow: none !important;
            }

            /* Ліве меню: спокійне у стані спокою, втиснута капсула у фокусі */
            .menu__item {
                background: transparent !important;
                color: var(--ns-muted) !important;
                border: none !important;
                border-radius: 1.2em !important;
                box-shadow: none !important;
                transition: all 0.2s ease;
            }
            .menu__item .menu__ico svg,
            .menu__item .menu__ico path {
                fill: currentColor !important;
            }
            .menu__item.active {
                color: var(--ns-accent) !important;
            }
            .menu__item.focus,
            .menu__item:hover {
                background: var(--ns-pressed) !important;
                color: var(--ns-accent) !important;
                box-shadow: var(--ns-concave) !important;
            }

            /* Заголовки рядків */
            .items-line__title {
                color: var(--ns-text) !important;
                font-weight: 600 !important;
                opacity: 0.9;
            }

            /* КАРТКИ: легкий постер у м'якій оправі без зайвих коробок */
            .card {
                background: transparent !important;
                border: none !important;
                box-shadow: none !important;
                padding: 0.35em !important;
                transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
            }
            .card__view {
                background: var(--ns-surface) !important;
                border-radius: 1.25em !important;
                padding: 0.35em !important;
                box-shadow: var(--ns-convex) !important;
                transition: all 0.22s cubic-bezier(0.22, 1, 0.36, 1);
            }
            .card__view::after {
                display: none !important;
            }
            .card__img {
                border-radius: 0.95em !important;
                display: block;
            }
            .card__title {
                color: var(--ns-text) !important;
                font-weight: 500 !important;
                margin-top: 0.65em !important;
                padding: 0 0.25em;
            }
            .card__age {
                color: var(--ns-muted) !important;
                padding: 0 0.25em;
            }

            /* Мініатюрні втиснуті капсули рейтингу та якості */
            .card__vote,
            .card__quality,
            .card__type {
                background: var(--ns-bg) !important;
                color: var(--ns-accent) !important;
                border: none !important;
                border-radius: 999px !important;
                box-shadow: var(--ns-concave) !important;
                padding: 0.22em 0.65em !important;
                font-size: 0.78em !important;
                font-weight: 600 !important;
            }

            /* Фокус картки: оправа м'яко "втискається", а заголовок підсвічується */
            .card.focus,
            .card:hover {
                transform: translateY(-4px) scale(1.02) !important;
            }
            .card.focus .card__view,
            .card:hover .card__view {
                background: var(--ns-pressed) !important;
                box-shadow: var(--ns-concave), 0 0 18px var(--ns-glow) !important;
            }
            .card.focus .card__title {
                color: var(--ns-accent) !important;
            }

            /* Повна картка фільму — повітряна верстка */
            .full-start__poster {
                background: var(--ns-surface) !important;
                border-radius: 1.4em !important;
                padding: 0.45em !important;
                border: none !important;
                box-shadow: var(--ns-convex) !important;
            }
            .full-start__poster img {
                border-radius: 1.05em !important;
            }

            /* Кнопки на повній картці (капсули як у мобільних UI зі статті) */
            .full-start__button,
            .simple-button {
                background: var(--ns-surface) !important;
                color: var(--ns-text) !important;
                border: none !important;
                border-radius: 999px !important;
                box-shadow: var(--ns-pill) !important;
                padding: 0.75em 1.35em !important;
                transition: all 0.18s ease;
            }
            .full-start__button svg path,
            .simple-button svg path {
                fill: currentColor !important;
            }
            .full-start__button.focus,
            .full-start__button:hover,
            .simple-button.focus,
            .simple-button:hover {
                background: var(--ns-pressed) !important;
                color: var(--ns-accent) !important;
                box-shadow: var(--ns-concave) !important;
            }

            /* Блоки опису, акторів, роздач — чисті, без важкого нагромадження */
            .full-descr__details,
            .full-person,
            .full-review,
            .torrent-item,
            .online-prestige,
            .videos__item {
                background: var(--ns-surface) !important;
                border: none !important;
                border-radius: 1.2em !important;
                box-shadow: var(--ns-pill) !important;
                color: var(--ns-text) !important;
            }
            .torrent-item.focus,
            .online-prestige.focus,
            .full-person.focus,
            .full-review.focus,
            .videos__item.focus {
                background: var(--ns-pressed) !important;
                color: var(--ns-accent) !important;
                box-shadow: var(--ns-concave) !important;
            }

            /* Налаштування та Selectbox */
            .settings__content,
            .selectbox__content,
            .modal__content {
                background: var(--ns-bg) !important;
                border: none !important;
                border-radius: 1.5em !important;
                box-shadow: var(--ns-convex) !important;
            }
            .settings-param,
            .settings-folder,
            .selectbox-item {
                background: transparent !important;
                border: none !important;
                border-radius: 1em !important;
                box-shadow: none !important;
                color: var(--ns-text) !important;
                transition: all 0.16s ease;
            }
            .settings-param__descr,
            .selectbox-item__subtitle {
                color: var(--ns-muted) !important;
            }
            .settings-param__value {
                color: var(--ns-accent) !important;
            }
            .settings-param.focus,
            .settings-folder.focus,
            .selectbox-item.focus,
            .selectbox-item:hover {
                background: var(--ns-pressed) !important;
                color: var(--ns-accent) !important;
                box-shadow: var(--ns-concave) !important;
            }

            /* Втиснутий прогрес-бар (як слайдер плеєра) */
            .time-line {
                height: 0.45em !important;
                background: var(--ns-pressed) !important;
                box-shadow: var(--ns-concave) !important;
                border-radius: 999px !important;
                overflow: hidden;
            }
            .time-line > div {
                background: var(--ns-accent) !important;
                border-radius: 999px !important;
                box-shadow: 0 0 8px var(--ns-glow);
            }

            /* Пошук */
            .search__input {
                background: var(--ns-pressed) !important;
                color: var(--ns-text) !important;
                border: none !important;
                border-radius: 999px !important;
                box-shadow: var(--ns-concave) !important;
            }
            .simple-keyboard .hg-button {
                background: var(--ns-surface) !important;
                color: var(--ns-text) !important;
                border: none !important;
                border-radius: 0.8em !important;
                box-shadow: var(--ns-pill) !important;
            }
            .simple-keyboard .hg-button.focus {
                background: var(--ns-pressed) !important;
                color: var(--ns-accent) !important;
                box-shadow: var(--ns-concave) !important;
            }
        `;
    }

    function applyCSS() {
        var el = document.getElementById(STYLE_ID);
        if (!el) {
            el = document.createElement('style');
            el.id = STYLE_ID;
            document.head.appendChild(el);
        }
        el.textContent = generateCSS();
    }

    function toSelectMap(obj) {
        var out = {};
        Object.keys(obj).forEach(function (k) {
            out[k] = obj[k].name;
        });
        return out;
    }

    function setupMenu() {
        if (!Lampa.SettingsApi) return;

        Lampa.SettingsApi.addComponent({
            component: PLUGIN_ID,
            name: 'Neumorph Soft UI',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/></svg>'
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: PLUGIN_ID + '_enabled', type: 'trigger', default: true },
            field: { name: 'Увімкнути стиль', description: 'Легкий неоморфний інтерфейс без зайвих рамок' },
            onChange: applyCSS
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: PLUGIN_ID + '_theme', type: 'select', values: toSelectMap(THEMES), default: 'obsidian' },
            field: { name: 'Поверхня фону', description: 'Темні або світлі м’які відтінки' },
            onChange: applyCSS
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: PLUGIN_ID + '_accent', type: 'select', values: toSelectMap(ACCENTS), default: 'sky' },
            field: { name: 'Акцентне підсвічування', description: 'Колір активного фокусу та індикаторів' },
            onChange: applyCSS
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: PLUGIN_ID + '_intensity',
                type: 'select',
                values: {
                    '0.7': 'Ледь помітна (повітряна)',
                    '1': 'Збалансована',
                    '1.35': 'Виразна'
                },
                default: '1'
            },
            field: { name: 'М’якість рельєфу', description: 'Сила світлотіні навколо елементів' },
            onChange: applyCSS
        });
    }

    function start() {
        applyCSS();
        setupMenu();
    }

    if (window.appready) {
        start();
    } else {
        Lampa.Listener.follow('app', function (e) {
            if (e.type === 'ready') start();
        });
    }
})();
