(function () {
    'use strict';

    if (window.plugin_neumorph_ui_ready) return;
    window.plugin_neumorph_ui_ready = true;

    var PLUGIN_ID = 'neumorph_ui';
    var STYLE_ID = 'neumorph-ui-styles';

    var PALETTES = {
        graphite: {
            name: 'Темний графіт',
            bg: '#181b22',
            surface: '#1d212a',
            surfaceAlt: '#15181f',
            shadowDark: 'rgba(7, 9, 13, 0.86)',
            shadowLight: 'rgba(58, 66, 84, 0.36)',
            border: 'rgba(255, 255, 255, 0.04)',
            text: '#eef1f7',
            muted: '#949eb2'
        },
        oled: {
            name: 'Глибокий OLED',
            bg: '#0d0f13',
            surface: '#12151b',
            surfaceAlt: '#090b0e',
            shadowDark: 'rgba(0, 0, 0, 0.94)',
            shadowLight: 'rgba(46, 52, 66, 0.28)',
            border: 'rgba(255, 255, 255, 0.05)',
            text: '#f3f5fa',
            muted: '#8892a6'
        },
        slate: {
            name: 'Холодний сланець',
            bg: '#161e29',
            surface: '#1b2533',
            surfaceAlt: '#121922',
            shadowDark: 'rgba(7, 11, 18, 0.86)',
            shadowLight: 'rgba(54, 75, 102, 0.38)',
            border: 'rgba(160, 195, 240, 0.06)',
            text: '#edf3fc',
            muted: '#8fa3bf'
        },
        warm: {
            name: 'Теплий антрацит',
            bg: '#1c1a19',
            surface: '#23201e',
            surfaceAlt: '#171514',
            shadowDark: 'rgba(9, 8, 7, 0.88)',
            shadowLight: 'rgba(70, 64, 59, 0.35)',
            border: 'rgba(255, 240, 225, 0.04)',
            text: '#f5f1ed',
            muted: '#a69d95'
        },
        light: {
            name: 'Світлий софт (Денний)',
            bg: '#dfe4ec',
            surface: '#e6ebf2',
            surfaceAlt: '#d4dae4',
            shadowDark: 'rgba(158, 170, 188, 0.76)',
            shadowLight: 'rgba(255, 255, 255, 0.95)',
            border: 'rgba(255, 255, 255, 0.65)',
            text: '#1f2633',
            muted: '#5c677d'
        }
    };

    var ACCENTS = {
        blue: { name: 'Блакитний (Tokyo)', color: '#7aa2f7', rgb: '122, 162, 247' },
        emerald: { name: 'Смарагдовий', color: '#34d399', rgb: '52, 211, 153' },
        amber: { name: 'Бурштиновий', color: '#fbbf24', rgb: '251, 191, 36' },
        violet: { name: 'Фіолетовий', color: '#a78bfa', rgb: '167, 139, 250' },
        coral: { name: 'Кораловий', color: '#fb7185', rgb: '251, 113, 133' },
        white: { name: 'Чистий білий', color: '#f8fafc', rgb: '248, 250, 252' }
    };

    var DEPTHS = {
        soft: { dist: 5, blur: 11, insetDist: 3, insetBlur: 7 },
        medium: { dist: 8, blur: 18, insetDist: 5, insetBlur: 12 },
        deep: { dist: 12, blur: 24, insetDist: 7, insetBlur: 16 }
    };

    var RADII = {
        compact: '0.75em',
        medium: '1.15em',
        round: '1.65em'
    };

    function getSetting(key, def) {
        return Lampa.Storage.get(PLUGIN_ID + '_' + key, def);
    }

    function buildCSS() {
        if (!getSetting('enabled', true)) return '';

        var p = PALETTES[getSetting('palette', 'graphite')] || PALETTES.graphite;
        var a = ACCENTS[getSetting('accent', 'blue')] || ACCENTS.blue;
        var d = DEPTHS[getSetting('depth', 'medium')] || DEPTHS.medium;
        var radius = RADII[getSetting('radius', 'medium')] || RADII.medium;
        var liteMode = getSetting('lite_mode', false);
        var strongFocus = getSetting('strong_focus', true);

        var outShadow = d.dist + 'px ' + d.dist + 'px ' + d.blur + 'px var(--neu-sh-dark), ' +
            '-' + Math.round(d.dist * 0.75) + 'px -' + Math.round(d.dist * 0.75) + 'px ' + Math.round(d.blur * 0.8) + 'px var(--neu-sh-light)';

        var inShadow = 'inset ' + d.insetDist + 'px ' + d.insetDist + 'px ' + d.insetBlur + 'px var(--neu-sh-dark), ' +
            'inset -' + Math.round(d.insetDist * 0.75) + 'px -' + Math.round(d.insetDist * 0.75) + 'px ' + Math.round(d.insetBlur * 0.8) + 'px var(--neu-sh-light)';

        var smallOutShadow = Math.max(3, Math.round(d.dist * 0.5)) + 'px ' + Math.max(3, Math.round(d.dist * 0.5)) + 'px ' + Math.max(6, Math.round(d.blur * 0.5)) + 'px var(--neu-sh-dark), ' +
            '-' + Math.max(2, Math.round(d.dist * 0.4)) + 'px -' + Math.max(2, Math.round(d.dist * 0.4)) + 'px ' + Math.max(5, Math.round(d.blur * 0.45)) + 'px var(--neu-sh-light)';

        var focusRing = strongFocus
            ? ', 0 0 0 2px rgba(var(--neu-accent-rgb), 0.45)'
            : '';

        var secondaryShadow = liteMode ? 'none' : smallOutShadow;

        return `
            :root {
                --neu-bg: ${p.bg};
                --neu-surface: ${p.surface};
                --neu-surface-alt: ${p.surfaceAlt};
                --neu-sh-dark: ${p.shadowDark};
                --neu-sh-light: ${p.shadowLight};
                --neu-border: ${p.border};
                --neu-text: ${p.text};
                --neu-muted: ${p.muted};
                --neu-accent: ${a.color};
                --neu-accent-rgb: ${a.rgb};
                --neu-radius: ${radius};
                --neu-out: ${outShadow};
                --neu-in: ${inShadow};
                --neu-out-sm: ${secondaryShadow};
            }

            body,
            .wrap,
            .wrap__content,
            .activity,
            .activity__body {
                background-color: var(--neu-bg) !important;
                color: var(--neu-text) !important;
            }

            .background,
            .background__one,
            .background__two {
                opacity: 0.12 !important;
            }

            /* Шапка та круглі контролери в стилі плеєра/панелей */
            .head {
                background: transparent !important;
            }
            .head__action,
            .head__time {
                background: var(--neu-surface) !important;
                color: var(--neu-text) !important;
                border-radius: 999px !important;
                border: 1px solid var(--neu-border) !important;
                box-shadow: var(--neu-out-sm) !important;
                transition: all 0.15s ease;
            }
            .head__action.focus,
            .head__action:hover {
                background: var(--neu-surface-alt) !important;
                color: var(--neu-accent) !important;
                border-color: rgba(var(--neu-accent-rgb), 0.55) !important;
                box-shadow: var(--neu-in)${focusRing} !important;
            }

            /* Бічне меню */
            .menu__list {
                padding: 0.6em !important;
            }
            .menu__item {
                background: var(--neu-surface) !important;
                color: var(--neu-muted) !important;
                border-radius: var(--neu-radius) !important;
                margin-bottom: 0.65em !important;
                border: 1px solid var(--neu-border) !important;
                box-shadow: var(--neu-out-sm) !important;
                transition: all 0.16s ease;
            }
            .menu__item .menu__ico svg,
            .menu__item .menu__ico path {
                fill: currentColor !important;
            }
            .menu__item.active {
                color: var(--neu-accent) !important;
                box-shadow: var(--neu-in) !important;
            }
            .menu__item.focus,
            .menu__item:hover {
                background: var(--neu-surface-alt) !important;
                color: var(--neu-accent) !important;
                border-color: rgba(var(--neu-accent-rgb), 0.55) !important;
                box-shadow: var(--neu-in)${focusRing} !important;
                transform: translateX(3px);
            }

            /* Картки */
            .card {
                background: var(--neu-surface) !important;
                border-radius: var(--neu-radius) !important;
                padding: 0.55em !important;
                border: 1px solid var(--neu-border) !important;
                box-shadow: var(--neu-out) !important;
                transition: transform 0.16s ease, box-shadow 0.16s ease, border-color 0.16s ease;
            }
            .card__view {
                border-radius: calc(var(--neu-radius) - 0.25em) !important;
                overflow: hidden !important;
                background: var(--neu-surface-alt) !important;
                box-shadow: var(--neu-in) !important;
            }
            .card__view::after {
                display: none !important;
            }
            .card__img {
                border-radius: calc(var(--neu-radius) - 0.25em) !important;
            }
            .card__title {
                color: var(--neu-text) !important;
                font-weight: 600 !important;
                margin-top: 0.5em !important;
            }
            .card__age {
                color: var(--neu-muted) !important;
            }
            .card__vote,
            .card__quality,
            .card__type {
                background: var(--neu-bg) !important;
                color: var(--neu-accent) !important;
                border-radius: 999px !important;
                border: 1px solid var(--neu-border) !important;
                box-shadow: var(--neu-in) !important;
                padding: 0.2em 0.55em !important;
                font-weight: 700 !important;
            }
            .card.focus,
            .card:hover {
                transform: translateY(-3px) scale(1.025) !important;
                background: var(--neu-surface-alt) !important;
                border-color: rgba(var(--neu-accent-rgb), 0.6) !important;
                box-shadow: var(--neu-in)${focusRing} !important;
            }
            .card.focus .card__title {
                color: var(--neu-accent) !important;
            }

            /* Повна сторінка фільму / серіалу */
            .full-start__poster,
            .full-descr__details,
            .full-person,
            .full-review,
            .torrent-item,
            .online-prestige,
            .videos__item {
                background: var(--neu-surface) !important;
                border-radius: var(--neu-radius) !important;
                border: 1px solid var(--neu-border) !important;
                box-shadow: var(--neu-out) !important;
                color: var(--neu-text) !important;
            }
            .full-descr__text,
            .full-start__details,
            .full-start__pg,
            .full-start__status {
                color: var(--neu-muted) !important;
            }
            .full-start__button,
            .simple-button {
                background: var(--neu-surface) !important;
                color: var(--neu-text) !important;
                border-radius: 999px !important;
                border: 1px solid var(--neu-border) !important;
                box-shadow: var(--neu-out-sm) !important;
                transition: all 0.15s ease;
            }
            .full-start__button svg path,
            .simple-button svg path {
                fill: currentColor !important;
            }
            .full-start__button.focus,
            .full-start__button:hover,
            .simple-button.focus,
            .simple-button:hover,
            .torrent-item.focus,
            .online-prestige.focus,
            .full-person.focus,
            .full-review.focus,
            .videos__item.focus {
                background: var(--neu-surface-alt) !important;
                color: var(--neu-accent) !important;
                border-color: rgba(var(--neu-accent-rgb), 0.6) !important;
                box-shadow: var(--neu-in)${focusRing} !important;
            }
            .full-start__rate,
            .tag-count,
            .extensions__item {
                background: var(--neu-surface) !important;
                color: var(--neu-text) !important;
                border-radius: var(--neu-radius) !important;
                border: 1px solid var(--neu-border) !important;
                box-shadow: var(--neu-out-sm) !important;
            }
            .extensions__item.focus {
                background: var(--neu-surface-alt) !important;
                border-color: rgba(var(--neu-accent-rgb), 0.6) !important;
                box-shadow: var(--neu-in)${focusRing} !important;
            }

            /* Налаштування, Selectbox, Модальні вікна */
            .settings__content,
            .selectbox__content,
            .modal__content {
                background: var(--neu-bg) !important;
                color: var(--neu-text) !important;
                border-radius: var(--neu-radius) !important;
                border: 1px solid var(--neu-border) !important;
                box-shadow: var(--neu-out) !important;
            }
            .settings-param,
            .settings-folder,
            .selectbox-item {
                background: var(--neu-surface) !important;
                color: var(--neu-text) !important;
                border-radius: calc(var(--neu-radius) * 0.8) !important;
                margin-bottom: 0.55em !important;
                padding: 0.85em 1.1em !important;
                border: 1px solid var(--neu-border) !important;
                box-shadow: var(--neu-out-sm) !important;
                transition: all 0.14s ease;
            }
            .settings-param__descr,
            .selectbox-item__subtitle {
                color: var(--neu-muted) !important;
            }
            .settings-param__value {
                color: var(--neu-accent) !important;
                font-weight: 600 !important;
            }
            .settings-param.focus,
            .settings-folder.focus,
            .selectbox-item.focus,
            .selectbox-item:hover {
                background: var(--neu-surface-alt) !important;
                color: var(--neu-accent) !important;
                border-color: rgba(var(--neu-accent-rgb), 0.6) !important;
                box-shadow: var(--neu-in)${focusRing} !important;
            }

            /* Пошук, клавіатура та прогрес */
            .search__input,
            .simple-keyboard .hg-button {
                background: var(--neu-surface) !important;
                color: var(--neu-text) !important;
                border-radius: calc(var(--neu-radius) * 0.7) !important;
                border: 1px solid var(--neu-border) !important;
                box-shadow: var(--neu-out-sm) !important;
            }
            .search__input {
                box-shadow: var(--neu-in) !important;
            }
            .simple-keyboard .hg-button.focus {
                background: var(--neu-surface-alt) !important;
                color: var(--neu-accent) !important;
                box-shadow: var(--neu-in)${focusRing} !important;
            }
            .time-line {
                background: var(--neu-surface-alt) !important;
                box-shadow: var(--neu-in) !important;
                border-radius: 999px !important;
                overflow: hidden;
            }
            .time-line > div {
                background: var(--neu-accent) !important;
            }
        `;
    }

    function applyStyles() {
        var styleEl = document.getElementById(STYLE_ID);
        if (!styleEl) {
            styleEl = document.createElement('style');
            styleEl.id = STYLE_ID;
            document.head.appendChild(styleEl);
        }
        styleEl.textContent = buildCSS();
    }

    function mapValues(dict) {
        var res = {};
        Object.keys(dict).forEach(function (k) {
            res[k] = dict[k].name;
        });
        return res;
    }

    function registerSettings() {
        if (!Lampa.SettingsApi) return;

        Lampa.SettingsApi.addComponent({
            component: PLUGIN_ID,
            name: 'Неоморфізм (UI)',
            icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><rect x="7" y="7" width="10" height="10" rx="3"/></svg>'
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: PLUGIN_ID + '_enabled', type: 'trigger', default: true },
            field: {
                name: 'Увімкнути неоморфний дизайн',
                description: 'Застосовує неоморфні поверхні та тіні до інтерфейсу'
            },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: PLUGIN_ID + '_palette', type: 'select', values: mapValues(PALETTES), default: 'graphite' },
            field: {
                name: 'Кольорова схема фону',
                description: 'Вибір темної або світлої неоморфної палітри'
            },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: PLUGIN_ID + '_accent', type: 'select', values: mapValues(ACCENTS), default: 'blue' },
            field: {
                name: 'Акцентний колір фокусу',
                description: 'Колір активного стану, індикаторів та бейджів'
            },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: PLUGIN_ID + '_depth',
                type: 'select',
                values: {
                    soft: 'М’яка (стримана)',
                    medium: 'Середня (збалансована)',
                    deep: 'Глибока (виразна)'
                },
                default: 'medium'
            },
            field: {
                name: 'Глибина тіней (рельєф)',
                description: 'Інтенсивність зовнішніх та внутрішніх (inset) тіней'
            },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: PLUGIN_ID + '_radius',
                type: 'select',
                values: {
                    compact: 'Стриманий (12px)',
                    medium: 'Середній (18px)',
                    round: 'Округлий (24px)'
                },
                default: 'medium'
            },
            field: {
                name: 'Заокруглення кутів',
                description: 'Радіус скруглення карток, меню та вікон'
            },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: PLUGIN_ID + '_strong_focus', type: 'trigger', default: true },
            field: {
                name: 'Чіткий контур фокусу (ТБ)',
                description: 'Додає тонку акцентну рамку до inset-ефекту для зручної навігації пультом'
            },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: { name: PLUGIN_ID + '_lite_mode', type: 'trigger', default: false },
            field: {
                name: 'Режим продуктивності (TV-бокс)',
                description: 'Прибирає тіні на дрібних елементах для плавного скролу'
            },
            onChange: applyStyles
        });
    }

    function init() {
        applyStyles();
        registerSettings();
    }

    if (window.appready) {
        init();
    } else {
        Lampa.Listener.follow('app', function (e) {
            if (e.type === 'ready') init();
        });
    }
})();
