/* TorcuatoSublimacion — DEMO estática.
   Aviso de DEMO + bloqueo de cualquier acción que en el sistema real guardaría datos. */
(function () {
    'use strict';
    var APP = 'TorcuatoSublimacion';
    var MSG = 'En la versión DEMO no se guardan datos.';

    function el(html) {
        var t = document.createElement('template');
        t.innerHTML = html.trim();
        return t.content.firstElementChild;
    }

    function injectStyles() {
        if (document.getElementById('demoStyles')) { return; }
        var css = [
            '.demo-banner{display:flex;align-items:center;gap:10px;margin:0 0 16px;padding:11px 14px;border-radius:12px;',
            'background:rgba(255,183,3,.14);border:1px solid rgba(255,183,3,.55);font-size:.9rem;line-height:1.35;color:inherit}',
            '.demo-banner-tag{flex:0 0 auto;background:#ffb703;color:#3a2a00;font-weight:800;font-size:.68rem;letter-spacing:.08em;',
            'padding:3px 8px;border-radius:999px}',
            '.demo-banner-txt{opacity:.95}',
            '.demo-brand-badge{position:absolute;bottom:-9px;left:50%;transform:translateX(-50%);background:#ffb703;color:#3a2a00;',
            'font-size:.6rem;font-weight:800;letter-spacing:.1em;padding:2px 7px;border-radius:999px}',
            '.brand{position:relative}',
            '.demo-ribbon{position:fixed;top:12px;left:50%;transform:translateX(-50%);background:#ffb703;color:#3a2a00;',
            'font-size:.68rem;font-weight:800;letter-spacing:.14em;padding:5px 12px;border-radius:999px;z-index:9999}',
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

    function banner() {
        return '<div class="demo-banner" role="note">' +
            '<span class="demo-banner-tag">DEMO</span>' +
            '<span class="demo-banner-txt">Estás viendo una <strong>versión de demostración</strong> de ' + APP +
            '. Los datos son de ejemplo y <strong>no se guarda nada</strong>: podés navegar y probar todas las pantallas libremente.</span>' +
            '</div>';
    }

    function boot() {
        injectStyles();

        var content = document.querySelector('main.content');
        if (content && !content.querySelector('.demo-banner')) {
            content.insertBefore(el(banner()), content.firstChild);
        }
        var brand = document.querySelector('.brand');
        if (brand && !brand.querySelector('.demo-brand-badge')) {
            brand.appendChild(el('<span class="demo-brand-badge">DEMO</span>'));
        }
        if (!document.querySelector('.demo-ribbon') && !content) {
            document.body.insertBefore(el('<div class="demo-ribbon">VERSIÓN DEMO</div>'), document.body.firstChild);
        }

        // Bloquear acciones que en el sistema real persistirían o ejecutarían lógica de servidor.
        document.addEventListener('click', function (ev) {
            var block = ev.target.closest('[data-demo-block]');
            if (block) {
                ev.preventDefault();
                ev.stopImmediatePropagation();
                var m = block.getAttribute('data-demo-block');
                toast(m && m.length > 2 ? m : MSG);
                return;
            }
            var a = ev.target.closest('a[href]');
            if (a) {
                var h = a.getAttribute('href') || '';
                if (h === '#' || h.indexOf('.php') !== -1) {
                    ev.preventDefault();
                    ev.stopImmediatePropagation();
                    toast('En la versión DEMO esta acción está deshabilitada.');
                }
            }
        }, true);

        document.addEventListener('submit', function (ev) {
            ev.preventDefault();
            ev.stopImmediatePropagation();
            toast(MSG);
        }, true);
    }

    if (document.getElementById('appShell') || document.readyState === 'loading' || true) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', boot);
        } else {
            boot();
        }
    }
})();