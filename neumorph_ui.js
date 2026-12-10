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
            shadowDark: 'rgba(8, 10, 14, 0.82)',
            shadowLight: 'rgba(54, 62, 78, 0.34)',
            border: 'rgba(255, 255, 255, 0.04)',
            text: '#eef1f7',
            muted: '#949eb2'
        },
        oled: {
            name: 'Глибокий OLED',
            bg: '#0e1014',
            surface: '#13161c',
            surfaceAlt: '#0a0c0f',
            shadowDark: 'rgba(0, 0, 0, 0.92)',
            shadowLight: 'rgba(44, 50, 64, 0.28)',
            border: 'rgba(255, 255, 255, 0.05)',
            text: '#f3f5fa',
            muted: '#8892a6'
        },
        slate: {
            name: 'Холодний сланець',
            bg: '#161e29',
            surface: '#1b2533',
            surfaceAlt: '#121922',
            shadowDark: 'rgba(7, 11, 18, 0.84)',
            shadowLight: 'rgba(52, 72, 98, 0.36)',
            border: 'rgba(160, 195, 240, 0.06)',
            text: '#edf3fc',
            muted: '#8fa3bf'
        },
        warm: {
            name: 'Теплий антрацит',
            bg: '#1c1a19',
            surface: '#23201e',
            surfaceAlt: '#171514',
            shadowDark: 'rgba(10, 9, 8, 0.85)',
            shadowLight: 'rgba(68, 62, 57, 0.34)',
            border: 'rgba(255, 240, 225, 0.04)',
            text: '#f5f1ed',
            muted: '#a69d95'
        },
        light: {
            name: 'Світлий софт (Денний)',
            bg: '#dfe4ec',
            surface: '#e6ebf2',
            surfaceAlt: '#d5dbe5',
            shadowDark: 'rgba(163, 174, 192, 0.72)',
            shadowLight: 'rgba(255, 255, 255, 0.92)',
            border: 'rgba(255, 255, 255, 0.65)',
            text: '#1f2633',
            muted: '#5c677d'
        }
    };

    var ACCENTS = {
        blue: { name: 'Блакитний (Tokyo)', color: '#7aa2f7', rgb: '122, 162, 247', contrast: '#0f141f' },
        emerald: { name: 'Смарагдовий', color: '#34d399', rgb: '52, 211, 153', contrast: '#081c15' },
        amber: { name: 'Бурштиновий', color: '#fbbf24', rgb: '251, 191, 36', contrast: '#1f1604' },
        violet: { name: 'Фіолетовий', color: '#a78bfa', rgb: '167, 139, 250', contrast: '#160f29' },
        coral: { name: 'Кораловий', color: '#fb7185', rgb: '251, 113, 133', contrast: '#240b10' },
        white: { name: 'Чистий білий', color: '#f8fafc', rgb: '248, 250, 252', contrast: '#0f172a' }
    };

    var DEPTHS = {
        soft: { dist: 5, blur: 11, insetDist: 3, insetBlur: 7 },
        medium: { dist: 8, blur: 18, insetDist: 5, insetBlur: 11 },
        deep: { dist: 12, blur: 24, insetDist: 7, insetBlur: 15 }
    };

    var RADII = {
        compact: '0.75em',
        medium: '1.15em',
        round: '1.6em'
    };

    function getSetting(key, def) {
        return Lampa.Storage.get(PLUGIN_ID + '_' + key, def);
    }

    function buildCSS() {
        var enabled = getSetting('enabled', true);
        if (!enabled) return '';

        var p = PALETTES[getSetting('palette', 'graphite')] || PALETTES.graphite;
        var a = ACCENTS[getSetting('accent', 'blue')] || ACCENTS.blue;
        var d = DEPTHS[getSetting('depth', 'medium')] || DEPTHS.medium;
        var radius = RADII[getSetting('radius', 'medium')] || RADII.medium;
        var liteMode = getSetting('lite_mode', false);

        var outShadow = d.dist + 'px ' + d.dist + 'px ' + d.blur + 'px var(--neu-sh-dark), ' +
            '-' + Math.round(d.dist * 0.75) + 'px -' + Math.round(d.dist * 0.75) + 'px ' + Math.round(d.blur * 0.8) + 'px var(--neu-sh-light)';

        var inShadow = 'inset ' + d.insetDist + 'px ' + d.insetDist + 'px ' + d.insetBlur + 'px var(--neu-sh-dark), ' +
            'inset -' + Math.round(d.insetDist * 0.75) + 'px -' + Math.round(d.insetDist * 0.75) + 'px ' + Math.round(d.insetBlur * 0.8) + 'px var(--neu-sh-light)';

        var smallOutShadow = Math.max(3, Math.round(d.dist * 0.5)) + 'px ' + Math.max(3, Math.round(d.dist * 0.5)) + 'px ' + Math.max(6, Math.round(d.blur * 0.5)) + 'px var(--neu-sh-dark), ' +
            '-' + Math.max(2, Math.round(d.dist * 0.4)) + 'px -' + Math.max(2, Math.round(d.dist * 0.4)) + 'px ' + Math.max(5, Math.round(d.blur * 0.45)) + 'px var(--neu-sh-light)';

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
                --neu-accent-contrast: ${a.contrast};
                --neu-radius: ${radius};
                --neu-out: ${outShadow};
                --neu-in: ${inShadow};
                --neu-out-sm: ${secondaryShadow};
            }

            /* Базовий фон застосунку */
            body,
            .wrap,
            .wrap__content,
            .activity,
            .activity__body {
                background-color: var(--neu-bg) !important;
                color: var(--neu-text) !important;
            }

            /* Прибираємо важкий blur, замінюємо на чисту поверхню */
            .background,
            .background__one,
            .background__two {
                opacity: 0.14 !important;
                filter: saturate(0.8);
            }

            /* Верхня панель (Head) */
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
                transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
            }
            .head__action.focus,
            .head__action:hover {
                background: var(--neu-surface-alt) !important;
                color: var(--neu-accent) !important;
                border-color: rgba(var(--neu-accent-rgb), 0.45) !important;
                box-shadow: var(--neu-in), 0 0 0 2px rgba(var(--neu-accent-rgb), 0.25) !important;
                transform: scale(0.98);
            }

            /* Ліве бокове меню */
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
                border-color: rgba(var(--neu-accent-rgb), 0.25) !important;
            }
            .menu__item.focus,
            .menu__item:hover {
                background: var(--neu-surface-alt) !important;
                color: var(--neu-accent) !important;
                border-color: rgba(var(--neu-accent-rgb), 0.5) !important;
                box-shadow: var(--neu-in), 0 0 0 2px rgba(var(--neu-accent-rgb), 0.28) !important;
                transform: translateX(3px);
            }

            /* Заголовки рядків категорій */
            .items-line__title {
                color: var(--neu-text) !important;
                font-weight: 700 !important;
                letter-spacing: 0.01em;
            }

            /* Картки фільмів та серіалів */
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

            /* Бейджі на картці (втиснуті капсули) */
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

            /* Фокус на картці */
            .card.focus,
            .card:hover {
                transform: translateY(-3px) scale(1.025) !important;
                background: var(--neu-surface-alt) !important;
                border-color: rgba(var(--neu-accent-rgb), 0.55) !important;
                box-shadow: var(--neu-in), 0 0 0 2px rgba(var(--neu-accent-rgb), 0.32) !important;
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
            .full-start__title,
            .full-start__title-original {
                color: var(--neu-text) !important;
            }
            .full-descr__text,
            .full-start__details,
            .full-start__pg,
            .full-start__status {
                color: var(--neu-muted) !important;
            }

            /* Кнопки на повній картці */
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
                border-color: rgba(var(--neu-accent-rgb), 0.55) !important;
                box-shadow: var(--neu-in), 0 0 0 2px rgba(var(--neu-accent-rgb), 0.3) !important;
            }

            /* Теги, рейтинги, плашки на повній сторінці */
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
                border-color: rgba(var(--neu-accent-rgb), 0.55) !important;
                box-shadow: var(--neu-in), 0 0 0 2px rgba(var(--neu-accent-rgb), 0.3) !important;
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
                border-color: rgba(var(--neu-accent-rgb), 0.55) !important;
                box-shadow: var(--neu-in), 0 0 0 2px rgba(var(--neu-accent-rgb), 0.3) !important;
            }

            /* Пошук та клавіатура */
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
                box-shadow: var(--neu-in), 0 0 0 2px rgba(var(--neu-accent-rgb), 0.35) !important;
            }

            /* Прогрес-бари перегляду */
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
            param: {
                name: PLUGIN_ID + '_enabled',
                type: 'trigger',
                default: true
            },
            field: {
                name: 'Увімкнути неоморфний дизайн',
                description: 'Застосовує м’який рельєфний стиль до карток, меню та вікон'
            },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: PLUGIN_ID + '_palette',
                type: 'select',
                values: mapValues(PALETTES),
                default: 'graphite'
            },
            field: {
                name: 'Кольорова схема фону',
                description: 'Оберіть відтінок основної поверхні інтерфейсу'
            },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: PLUGIN_ID + '_accent',
                type: 'select',
                values: mapValues(ACCENTS),
                default: 'blue'
            },
            field: {
                name: 'Акцентний колір фокусу',
                description: 'Колір підсвічування активних кнопок, карток та бейджів'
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
                description: 'Налаштування об’єму та ефекту втискання при фокусі'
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
                description: 'Радіус скруглення карток, меню та модальних блоків'
            },
            onChange: applyStyles
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: PLUGIN_ID + '_lite_mode',
                type: 'trigger',
                default: false
            },
            field: {
                name: 'Режим продуктивності (TV-бокс)',
                description: 'Вимикає тіні на дрібних елементах для плавнішого скролу'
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
