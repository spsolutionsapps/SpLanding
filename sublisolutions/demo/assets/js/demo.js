/* TorcuatoSublimacion — DEMO estática.
   Inyecta el menú lateral, la barra superior y el aviso de DEMO en cada página.
   Además bloquea cualquier acción de guardado (la demo no persiste datos). */
(function () {
    'use strict';

    var APP = 'TorcuatoSublimacion';
    var USER = { nombre: 'SEBASTIAN', usuario: 'sebastian', letra: 'S' };

    var ICONS = {
        panel: '<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
        tickets: '<path d="M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1.5a2.5 2.5 0 0 0 0 5V17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3.5a2.5 2.5 0 0 0 0-5V7Z"/><path d="M14 7v10"/>',
        clientes: '<path d="M16 20v-1.6a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V20"/><circle cx="9.5" cy="7.5" r="3.2"/><path d="M18 8.5a3 3 0 0 1 0 6"/>',
        entregados: '<path d="m4 12.5 5 5L20 6.5"/>',
        control: '<path d="M12 3l7 3v5.5c0 4.2-2.9 7.4-7 9-4.1-1.6-7-4.8-7-9V6l7-3Z"/><path d="m9 12 2 2 4-4"/>',
        nuevo: '<path d="M12 5v14M5 12h14"/>',
        finanzas: '<path d="M5 20v-9M12 20V4M19 20v-6"/><path d="M3 20h18"/>',
        stock: '<path d="M21 8.5 12 3 3 8.5v7L12 21l9-5.5v-7Z"/><path d="m3 8.5 9 5.5 9-5.5"/><path d="M12 21v-7"/>',
        papelera: '<path d="M3 6h18"/><path d="M8 6V4.5A1.5 1.5 0 0 1 9.5 3h5A1.5 1.5 0 0 1 16 4.5V6"/><path d="M6 6v13a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V6"/><path d="M10 11v6M14 11v6"/>',
        feriados: '<rect x="3" y="4.5" width="18" height="17" rx="2.5"/><path d="M8 2.5v4M16 2.5v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01"/>',
        admins: '<circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9 2 2 0 1 1-2.8 2.8 1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6 2 2 0 1 1-4 0 1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3 2 2 0 1 1-2.8-2.8 1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1 2 2 0 1 1 0-4 1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9 2 2 0 1 1 2.8-2.8 1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6 2 2 0 1 1 4 0 1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3 2 2 0 1 1 2.8 2.8 1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1 2 2 0 1 1 0 4 1.7 1.7 0 0 0-1.6 1Z"/>',
        respaldos: '<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
        comprobantes: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>'
    };

    var NAV = [
        { group: 'PRINCIPAL', items: [
            { id: 'panel', href: 'dashboard.html', label: 'Panel', icon: 'panel' },
            { id: 'tickets', href: 'tickets.html', label: 'Tickets', icon: 'tickets' },
            { id: 'clientes', href: 'clientes.html', label: 'Clientes', icon: 'clientes' },
            { id: 'entregados', href: 'entregados.html', label: 'Entregados', icon: 'entregados' },
            { id: 'control', href: 'control.html', label: 'Control', icon: 'control', badge: 1, hot: true },
            { id: 'nuevo', href: 'ticket-new.html', label: 'Nuevo ticket', icon: 'nuevo' }
        ] },
        { group: 'PRODUCCIÓN', items: [
            { id: 'finanzas', href: 'finanzas.html', label: 'Finanzas', icon: 'finanzas' },
            { id: 'stock', href: 'stock.html', label: 'Stock', icon: 'stock' },
            { id: 'papelera', href: 'papelera.html', label: 'Papelera', icon: 'papelera', badge: 2 }
        ] },
        { group: 'GESTIÓN', items: [
            { id: 'comprobantes', href: 'comprobantes.html', label: 'Comprobantes', icon: 'comprobantes' },
            { id: 'feriados', href: 'feriados.html', label: 'Feriados', icon: 'feriados' },
            { id: 'admins', href: 'admins.html', label: 'Administradores', icon: 'admins' },
            { id: 'respaldos', href: 'respaldos.html', label: 'Respaldos', icon: 'respaldos' }
        ] }
    ];

    var NOTIFS = [
        { txt: 'Ticket <b>TK-1042</b> creado', user: 'SEBASTIAN', ago: 'hace 5 min', href: 'ticket-view.html' },
        { txt: '<b>TK-1036</b> entró a CONTROL', user: 'NAHUEL', ago: 'hace 20 min', href: 'control.html' },
        { txt: 'Pago registrado en <b>TK-1034</b>', user: 'SEBASTIAN', ago: 'hace 1 h', href: 'ticket-view.html' },
        { txt: '<b>TK-1035</b> listo para entregar', user: 'NAHUEL', ago: 'hace 2 h', href: 'ticket-view.html' },
        { txt: 'Cliente <b>Colegio Belgrano</b> actualizado', user: 'SEBASTIAN', ago: 'hace 3 h', href: 'cliente-view.html' }
    ];

    function el(html) {
        var t = document.createElement('template');
        t.innerHTML = html.trim();
        return t.content.firstElementChild;
    }

    function buildSidebar(active) {
        var nav = '';
        NAV.forEach(function (grp) {
            var items = grp.items.map(function (it) {
                var badge = it.badge ? '<span class="nav-badge' + (it.hot ? ' hot' : '') + '">' + it.badge + '</span>' : '';
                return '<a class="nav-item' + (active === it.id ? ' active' : '') + '" href="' + it.href + '">' +
                    '<span class="nav-icon"><svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[it.icon] || '') + '</svg></span>' +
                    '<span class="nav-label">' + it.label + '</span>' + badge +
                    '<span class="nav-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></span>' +
                    '</a>';
            }).join('');
            nav += '<div class="nav-group">' + items + '</div>';
        });
        return '<aside class="sidebar" id="sidebar">' +
            '<div class="brand">' +
                '<img class="brand-logo" src="logo-torcuato.png" alt="' + APP + '">' +
                '<span class="demo-brand-badge">DEMO</span>' +
                '<button class="sidebar-close" id="btnMenuClose" type="button" aria-label="Cerrar menú">' +
                    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>' +
                '</button>' +
            '</div>' +
            '<nav class="nav">' + nav + '</nav>' +
            '</aside>';
    }

    function buildTopbar(title) {
        var notifs = NOTIFS.map(function (n) {
            return '<div class="notif-item">' +
                '<a class="notif-body" href="' + n.href + '">' +
                    '<span class="notif-ico n-pending" aria-hidden="true">•</span>' +
                    '<span class="notif-txt"><strong>' + n.txt + '</strong>' +
                        '<span class="notif-meta"><b>demo</b><span class="notif-sep">·</span>' +
                        '<span class="notif-user">' + n.user + '</span>' +
                        '<span class="notif-sep">·</span>' + n.ago + '</span>' +
                    '</span>' +
                '</a>' +
            '</div>';
        }).join('');

        return '<header class="topbar"><div class="topbar-inner">' +
            '<button class="hamburger" id="btnMenu" type="button" aria-label="Menú">\u2630</button>' +
            '<h1 class="page-title">' + title + '</h1>' +
            '<div class="topbar-right">' +
                '<a class="control-pill" href="control.html" title="Pedidos pendientes de control">1 en control</a>' +
                '<div class="menu" data-menu>' +
                    '<button class="icon-btn" id="notifToggle" type="button" data-menu-toggle aria-haspopup="true" aria-expanded="false" aria-label="Notificaciones" title="Notificaciones">' +
                        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>' +
                        '<span class="notif-badge" aria-hidden="true">' + NOTIFS.length + '</span>' +
                    '</button>' +
                    '<div class="menu-pop notif-pop" data-menu-panel hidden>' +
                        '<div class="menu-pop-head notif-head"><div class="notif-head-row"><span>Notificaciones</span></div>' +
                        '<span class="notif-head-sub">Todo lo que hacen los usuarios (demo)</span></div>' +
                        '<div class="notif-list">' + notifs + '</div>' +
                    '</div>' +
                '</div>' +
                '<button class="theme-toggle" id="themeToggle" type="button" role="switch" aria-checked="false" aria-label="Modo oscuro" title="Cambiar a modo oscuro">' +
                    '<span class="tt-thumb">' +
                        '<svg class="tt-ico tt-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>' +
                        '<svg class="tt-ico tt-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>' +
                    '</span>' +
                '</button>' +
                '<div class="menu user-menu" data-menu>' +
                    '<button class="user-menu-btn" type="button" data-menu-toggle aria-haspopup="true" aria-expanded="false">' +
                        '<span class="avatar avatar-sm" aria-hidden="true">' + USER.letra + '</span>' +
                        '<span class="user-menu-name">' + USER.nombre + '</span>' +
                        '<svg class="user-menu-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' +
                    '</button>' +
                    '<div class="menu-pop user-pop" data-menu-panel hidden>' +
                        '<div class="user-pop-head"><span class="avatar" aria-hidden="true">' + USER.letra + '</span>' +
                        '<div class="user-pop-info"><strong>' + USER.nombre + '</strong><span>@' + USER.usuario + '</span></div></div>' +
                        '<a class="menu-item" href="configuracion.html"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.1"/><path d="M19.4 13a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-2.87 1.2V21a2 2 0 1 1-4 0v-.11a1.7 1.7 0 0 0-2.87-1.2l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 3.6 13H3.5a2 2 0 1 1 0-4h.11a1.7 1.7 0 0 0 1.2-2.87l-.06-.06A2 2 0 1 1 7.58 3.24l.06.06A1.7 1.7 0 0 0 10.5 2.1V2a2 2 0 1 1 4 0v.11a1.7 1.7 0 0 0 2.87 1.2l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 21.4 9h.1a2 2 0 1 1 0 4h-.1Z"/></svg>Configuración</a>' +
                        '<a class="menu-item menu-item-danger" href="index.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg>Cerrar sesión</a>' +
                    '</div>' +
                '</div>' +
            '</div>' +
        '</div></header>';
    }

    function banner() {
        return '<div class="demo-banner" role="note">' +
            '<span class="demo-banner-tag">DEMO</span>' +
            '<span class="demo-banner-txt">Estás viendo una <strong>versión de demostración</strong> de ' + APP +
            '. Los datos son de ejemplo y <strong>no se guarda nada</strong>: podés navegar y probar todas las pantallas libremente.</span>' +
            '</div>';
    }

    function injectStyles() {
        if (document.getElementById('demoStyles')) return;
        var css = [
            '.demo-banner{display:flex;align-items:center;gap:10px;margin:0 0 16px;padding:11px 14px;border-radius:12px;',
            'background:rgba(255,183,3,.14);border:1px solid rgba(255,183,3,.55);font-size:.9rem;line-height:1.35;color:inherit}',
            '.demo-banner-tag{flex:0 0 auto;background:#ffb703;color:#3a2a00;font-weight:800;font-size:.68rem;letter-spacing:.08em;',
            'padding:3px 8px;border-radius:999px}',
            '.demo-banner-txt{opacity:.95}',
            '.demo-brand-badge{position:absolute;bottom:-9px;left:50%;transform:translateX(-50%);background:#ffb703;color:#3a2a00;',
            'font-size:.6rem;font-weight:800;letter-spacing:.1em;padding:2px 7px;border-radius:999px}',
            '.brand{position:relative}',
            '.demo-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%) translateY(20px);background:#12203a;color:#fff;',
            'padding:12px 18px;border-radius:12px;font-size:.9rem;box-shadow:0 10px 30px rgba(0,0,0,.35);opacity:0;',
            'pointer-events:none;transition:opacity .2s ease,transform .2s ease;z-index:99999;max-width:90vw;text-align:center}',
            '.demo-toast.show{opacity:1;transform:translateX(-50%) translateY(0)}'
        ].join('');
        var s = document.createElement('style');
        s.id = 'demoStyles';
        s.textContent = css;
        document.head.appendChild(s);
    }

    var toastTimer = null;
    function toast(msg) {
        var t = document.getElementById('demoToast');
        if (!t) {
            t = el('<div class="demo-toast" id="demoToast"></div>');
            document.body.appendChild(t);
        }
        t.textContent = msg;
        void t.offsetWidth;
        t.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2600);
    }

    function boot() {
        injectStyles();

        var shell = document.getElementById('appShell');
        var main = document.querySelector('.main');
        var content = document.querySelector('main.content');
        var nav = document.body.getAttribute('data-nav') || '';
        var title = document.body.getAttribute('data-title') || document.title || 'Panel';

        if (shell && !document.getElementById('sidebar')) {
            shell.insertBefore(el(buildSidebar(nav)), shell.firstChild);
        }
        if (main && !main.querySelector('.topbar')) {
            main.insertBefore(el(buildTopbar(title)), main.firstChild);
        }
        if (content && !content.querySelector('.demo-banner')) {
            content.insertBefore(el(banner()), content.firstChild);
        }

        // Bloquear cualquier acción de guardado (la demo es de solo lectura).
        document.addEventListener('click', function (ev) {
            var block = ev.target.closest('[data-demo-block]');
            if (block) {
                ev.preventDefault();
                var msg = block.getAttribute('data-demo-block');
                toast(msg && msg.length > 2 ? msg : 'En la versión DEMO no se guardan datos.');
                return;
            }
            var a = ev.target.closest('a[href]');
            if (a) {
                var href = a.getAttribute('href') || '';
                if (href.indexOf('actions.php') !== -1 || href.indexOf('backup.php') !== -1 || href === '#') {
                    ev.preventDefault();
                    toast('En la versión DEMO esta acción está deshabilitada.');
                }
            }
        }, true);

        document.addEventListener('submit', function (ev) {
            var form = ev.target;
            var action = form.getAttribute('action') || '';
            var blocked = form.hasAttribute('data-demo-block') ||
                (ev.submitter && ev.submitter.hasAttribute && ev.submitter.hasAttribute('data-demo-block')) ||
                action.indexOf('actions.php') !== -1 || action.indexOf('backup.php') !== -1;
            if (blocked) {
                ev.preventDefault();
                toast('En la versión DEMO no se guardan datos.');
            }
        }, true);
    }

    // El chrome se inyecta de forma sincrónica: demo.js se carga al final del
    // <body> (antes de app.js), cuando #appShell y .main ya existen. Así app.js
    // encuentra el menú lateral y la barra superior listos al inicializarse.
    if (document.getElementById('appShell')) {
        boot();
    } else if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
