/* TorcuatoSublimacion Tickets — tema claro / oscuro.
   Se carga en el <head> para aplicar el tema antes del primer pintado
   y así evitar el "flash" al recargar.

   Reglas:
   - Por defecto el panel abre en modo CLARO.
   - La preferencia se guarda por usuario (localStorage) y se recuerda
     aunque el usuario cierre sesión y vuelva a entrar. */

(function () {
    'use strict';

    var root = document.documentElement;
    var LIGHT_META = '#0f2747';
    var DARK_META = '#0b1220';

    // Clave de almacenamiento por usuario (cada admin recuerda su propio tema).
    var user = root.getAttribute('data-user');
    var STORAGE_KEY = 'theme' + (user && user !== '0' ? ':' + user : '');

    function saved() {
        try {
            var v = localStorage.getItem(STORAGE_KEY);
            return (v === 'light' || v === 'dark') ? v : null;
        } catch (e) {
            return null;
        }
    }

    // Por defecto: claro. Solo oscuro si el usuario lo eligió antes.
    function preferred() {
        return saved() || 'light';
    }

    function current() {
        return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    }

    function apply(theme) {
        root.setAttribute('data-theme', theme);
        var toggle = document.getElementById('themeToggle');
        if (toggle) {
            var isDark = theme === 'dark';
            toggle.setAttribute('aria-checked', isDark ? 'true' : 'false');
            var label = isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro';
            toggle.setAttribute('aria-label', label);
            toggle.setAttribute('title', label);
        }
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', theme === 'dark' ? DARK_META : LIGHT_META);
    }

    // 1) Aplicar el tema antes del primer pintado.
    apply(preferred());

    // 2) Conectar el switch cuando el DOM esté listo.
    function bind() {
        var toggle = document.getElementById('themeToggle');
        if (!toggle) return;
        apply(current()); // sincroniza aria/estado del switch
        toggle.addEventListener('click', function () {
            var next = current() === 'dark' ? 'light' : 'dark';
            try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
            apply(next);
        });
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bind);
    } else {
        bind();
    }
})();
