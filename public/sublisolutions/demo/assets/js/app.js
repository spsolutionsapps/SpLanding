/* TorcuatoSublimacion Tickets — lógica de interfaz */

(function () {
    'use strict';

    // --- Menú lateral en móvil ---
    const shell = document.getElementById('appShell');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    const btnMenu = document.getElementById('btnMenu');
    const btnMenuClose = document.getElementById('btnMenuClose');

    function closeMenu() {
        if (sidebar) sidebar.classList.remove('open');
        if (overlay) overlay.classList.remove('open');
    }
    if (btnMenu && sidebar) {
        btnMenu.addEventListener('click', function () {
            sidebar.classList.toggle('open');
            if (overlay) overlay.classList.toggle('open');
        });
    }
    if (btnMenuClose) btnMenuClose.addEventListener('click', closeMenu);
    if (overlay) overlay.addEventListener('click', closeMenu);

    // --- Menús desplegables del topbar (usuario / notificaciones) ---
    function closeTopMenus(except) {
        document.querySelectorAll('[data-menu].is-open').forEach(function (m) {
            if (m === except) return;
            m.classList.remove('is-open');
            const panel = m.querySelector('[data-menu-panel]');
            const btn = m.querySelector('[data-menu-toggle]');
            if (panel) panel.hidden = true;
            if (btn) btn.setAttribute('aria-expanded', 'false');
        });
    }
    document.addEventListener('click', function (ev) {
        const toggle = ev.target.closest('[data-menu-toggle]');
        if (toggle) {
            const menu = toggle.closest('[data-menu]');
            const panel = menu.querySelector('[data-menu-panel]');
            const abrir = !menu.classList.contains('is-open');
            closeTopMenus();
            if (abrir) {
                menu.classList.add('is-open');
                if (panel) panel.hidden = false;
                toggle.setAttribute('aria-expanded', 'true');
            }
            return;
        }
        if (!ev.target.closest('[data-menu]')) closeTopMenus();
    });

    // --- Modales genéricos: [data-modal-open="id"] abre, [data-modal-close] cierra ---
    document.addEventListener('click', function (ev) {
        const finEditBtn = ev.target.closest('[data-fin-edit]');
        if (finEditBtn) {
            const modal = document.getElementById('modalFinEdit');
            const form = modal && modal.querySelector('form');
            if (form) {
                form.elements.namedItem('mov_id').value = finEditBtn.dataset.id || '';
                form.elements.namedItem('categoria').value = finEditBtn.dataset.categoria || '';
                form.elements.namedItem('monto').value = finEditBtn.dataset.monto || '';
                form.elements.namedItem('fecha').value = finEditBtn.dataset.fecha || '';
                form.elements.namedItem('medio_pago').value = finEditBtn.dataset.medio || '';
                form.elements.namedItem('cliente').value = finEditBtn.dataset.cliente || '';
                form.elements.namedItem('descripcion').value = finEditBtn.dataset.descripcion || '';
                const motivoField = form.elements.namedItem('motivo');
                if (motivoField) motivoField.value = '';

                const esSena = finEditBtn.dataset.sena === '1';
                form.elements.namedItem('categoria').disabled = esSena;
                form.elements.namedItem('cliente').disabled = esSena;
                form.elements.namedItem('descripcion').disabled = esSena;
                const notaSena = document.getElementById('finEditSenaNote');
                if (notaSena) notaSena.hidden = !esSena;
            }
        }

        const finDeleteBtn = ev.target.closest('[data-fin-delete]');
        if (finDeleteBtn) {
            const modal = document.getElementById('modalFinDelete');
            const idInput = modal && modal.querySelector('input[name="mov_id"]');
            if (idInput) idInput.value = finDeleteBtn.dataset.id || '';
            const motivoInput = modal && modal.querySelector('[name="motivo"]');
            if (motivoInput) motivoInput.value = '';
        }

        // Stock: precargar el insumo y el tipo al abrir el modal de movimiento
        const stockMovBtn = ev.target.closest('[data-stock-mov]');
        if (stockMovBtn) {
            const modal = document.getElementById('modalStockMov');
            const form = modal && modal.querySelector('form');
            if (form) {
                const tipo = stockMovBtn.dataset.tipo || 'ingreso';
                const itemId = stockMovBtn.dataset.item || '';
                const nombre = stockMovBtn.dataset.nombre || '';
                const salida = tipo === 'egreso';
                const itemField = form.elements.namedItem('item_id');
                const tipoField = form.elements.namedItem('tipo');
                const itemWrap = document.getElementById('stm-item-wrap');
                const title = document.getElementById('stm-title');
                const sub = document.getElementById('stm-sub');
                const submit = document.getElementById('stm-submit');
                const more = document.getElementById('stm-more');
                const cant = form.elements.namedItem('cantidad');
                const motivo = form.elements.namedItem('motivo');
                const fecha = form.elements.namedItem('fecha');
                if (tipoField) tipoField.value = tipo;
                if (itemField) {
                    if (itemId) itemField.value = itemId;
                    else if (itemField.options.length) itemField.selectedIndex = 0;
                }
                if (itemWrap) itemWrap.hidden = itemId !== '';
                if (title) {
                    title.textContent = itemId
                        ? (salida ? '¿Cuánto salió de ' + nombre + '?' : '¿Cuánto entró de ' + nombre + '?')
                        : 'Registrar una entrada';
                }
                if (sub) sub.hidden = itemId !== '';
                if (submit) submit.textContent = salida ? 'Registrar salida' : 'Registrar entrada';
                if (more) more.open = false;
                if (cant) cant.value = '';
                if (motivo) motivo.value = '';
                if (fecha && fecha.dataset.hoy) fecha.value = fecha.dataset.hoy;
                if (cant) setTimeout(function () { cant.focus(); }, 40);
            }
        }

        // Stock: ficha del insumo (historial, edición, baja)
        const stockFichaBtn = ev.target.closest('[data-stock-ficha]');
        if (stockFichaBtn) {
            const nombre = stockFichaBtn.dataset.nombre || 'Insumo';
            const id = stockFichaBtn.dataset.id || '';
            const on = stockFichaBtn.dataset.activo !== '0';
            const title = document.getElementById('ficha-title');
            const stock = document.getElementById('ficha-stock');
            const idInput = document.getElementById('ficha-id');
            const nombreInput = document.getElementById('ficha-nombre');
            const catSel = document.getElementById('ficha-categoria');
            const unidadSel = document.getElementById('ficha-unidad');
            const nueva = document.getElementById('ficha-categoria-nueva');
            const edit = document.getElementById('ficha-edit');
            const baja = document.getElementById('ficha-baja');
            const reactivar = document.getElementById('ficha-reactivar');
            const reactivarId = document.getElementById('ficha-reactivar-id');
            const list = document.getElementById('ficha-movs');
            const empty = document.getElementById('ficha-movs-empty');
            if (title) title.textContent = nombre;
            if (stock) {
                stock.textContent = 'Stock actual: ' + (stockFichaBtn.dataset.stock || '0');
                stock.classList.toggle('is-zero', stockFichaBtn.dataset.zero === '1');
            }
            if (idInput) idInput.value = id;
            if (nombreInput) nombreInput.value = nombre;
            if (catSel) setStockSelect(catSel, stockFichaBtn.dataset.categoria || '');
            if (unidadSel) unidadSel.value = stockFichaBtn.dataset.unidad || 'unidad';
            const minInput = document.getElementById('ficha-minimo');
            if (minInput) minInput.value = stockFichaBtn.dataset.minimo || '';
            if (nueva) { nueva.hidden = true; nueva.required = false; nueva.value = ''; }
            if (edit) edit.open = false;
            if (baja) { baja.hidden = !on; baja.dataset.id = id; }
            if (reactivar) reactivar.hidden = on;
            if (reactivarId) reactivarId.value = id;
            if (list) {
                list.replaceChildren();
                const movs = (window.__stockFicha && window.__stockFicha[id]) || [];
                movs.forEach(function (m) {
                    const li = document.createElement('li');
                    li.className = 'stock-ficha-mov';
                    const when = document.createElement('span');
                    when.className = 'muted small';
                    when.textContent = m.fecha || '';
                    const kind = document.createElement('span');
                    kind.className = 'badge ' + (m.in ? 'in' : 'out');
                    kind.textContent = m.tipo || '';
                    const qty = document.createElement('span');
                    qty.className = m.in ? 'stock-sign-in' : 'stock-sign-out';
                    qty.textContent = (m.signo || '') + (m.qty || '');
                    li.append(when, kind, qty);
                    if (m.motivo) {
                        const why = document.createElement('span');
                        why.className = 'muted small';
                        why.textContent = m.motivo;
                        li.append(why);
                    }
                    const voidBtn = document.createElement('button');
                    voidBtn.type = 'button';
                    voidBtn.className = 'btn btn-ghost stock-void';
                    voidBtn.setAttribute('aria-label', 'Anular movimiento de ' + nombre);
                    voidBtn.setAttribute('data-modal-open', 'modalStockVoid');
                    voidBtn.setAttribute('data-stock-void', '');
                    voidBtn.dataset.id = String(m.id || '');
                    voidBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6m4-6v6M5 7l1 14h12l1-14M9 7V4h6v3"/></svg>';
                    li.append(voidBtn);
                    list.append(li);
                });
                if (empty) empty.hidden = movs.length !== 0;
            }
        }

        // Stock: precargar el movimiento a anular
        const stockVoidBtn = ev.target.closest('[data-stock-void]');
        if (stockVoidBtn) {
            const modal = document.getElementById('modalStockVoid');
            const idInput = modal && modal.querySelector('input[name="mov_id"]');
            if (idInput) idInput.value = stockVoidBtn.dataset.id || '';
        }

        // Stock: precargar el insumo a dar de baja
        const stockItemBajaBtn = ev.target.closest('[data-stock-item-baja]');
        if (stockItemBajaBtn) {
            const modal = document.getElementById('modalStockItemBaja');
            const idInput = modal && modal.querySelector('input[name="id"]');
            if (idInput) idInput.value = stockItemBajaBtn.dataset.id || '';
        }

        // Clientes: precargar el modal de edición
        const cliEditBtn = ev.target.closest('[data-cliente-edit]');
        if (cliEditBtn) {
            const modal = document.getElementById('modalClienteEdit');
            const form = modal && modal.querySelector('form');
            if (form) {
                form.elements.namedItem('id').value = cliEditBtn.dataset.id || '';
                form.elements.namedItem('nombre').value = cliEditBtn.dataset.nombre || '';
                form.elements.namedItem('apellido').value = cliEditBtn.dataset.apellido || '';
                form.elements.namedItem('whatsapp').value = cliEditBtn.dataset.whatsapp || '';
                form.elements.namedItem('email').value = cliEditBtn.dataset.email || '';
            }
        }

        // Clientes: precargar el modal de baja / reactivar
        const cliToggleBtn = ev.target.closest('[data-cliente-toggle]');
        if (cliToggleBtn) {
            const activo = cliToggleBtn.dataset.activo !== '0';
            const modal = document.getElementById('modalClienteBaja');
            const form = modal && modal.querySelector('form');
            if (form) form.elements.namedItem('id').value = cliToggleBtn.dataset.id || '';
            const title = document.getElementById('cliBajaTitle');
            const sub = document.getElementById('cliBajaSub');
            const confirm = document.getElementById('cliBajaConfirm');
            if (title) title.textContent = activo ? '¿Dar de baja este cliente?' : '¿Reactivar este cliente?';
            if (sub) sub.textContent = activo
                ? 'Deja de aparecer en la agenda. Sus tickets no se modifican.'
                : 'Vuelve a aparecer en la agenda de clientes.';
            if (confirm) {
                confirm.textContent = activo ? 'Sí, dar de baja' : 'Sí, reactivar';
                confirm.classList.toggle('btn-bad', activo);
                confirm.classList.toggle('btn-ok', !activo);
            }
        }

        // Clientes: precargar el modal de eliminación definitiva
        const cliDeleteBtn = ev.target.closest('[data-cliente-delete]');
        if (cliDeleteBtn) {
            const modal = document.getElementById('modalClienteDelete');
            const form = modal && modal.querySelector('form');
            if (form) form.elements.namedItem('id').value = cliDeleteBtn.dataset.id || '';
            const nameEl = document.getElementById('cliDeleteName');
            if (nameEl) nameEl.textContent = cliDeleteBtn.dataset.nombre || 'este cliente';
        }

        // Visor de archivos: [data-file-preview] abre #modalFilePreview con la imagen o el PDF
        const prevBtn = ev.target.closest('[data-file-preview]');
        if (prevBtn) {
            const modal = document.getElementById('modalFilePreview');
            if (modal) {
                const src  = prevBtn.getAttribute('data-src') || '';
                const kind = prevBtn.getAttribute('data-kind') || 'image';
                const name = prevBtn.getAttribute('data-name') || 'Archivo';
                const nameEl = modal.querySelector('[data-preview-name]');
                const imgEl  = modal.querySelector('[data-preview-img]');
                const pdfEl  = modal.querySelector('[data-preview-pdf]');
                const dlEl   = modal.querySelector('[data-preview-download]');
                if (nameEl) nameEl.textContent = name;
                if (dlEl) dlEl.setAttribute('href', src + (src.indexOf('?') === -1 ? '?' : '&') + 'dl=1');
                if (kind === 'pdf') {
                    if (imgEl) { imgEl.hidden = true; imgEl.removeAttribute('src'); }
                    if (pdfEl) { pdfEl.hidden = false; pdfEl.setAttribute('src', src); }
                } else {
                    if (pdfEl) { pdfEl.hidden = true; pdfEl.removeAttribute('src'); }
                    if (imgEl) { imgEl.hidden = false; imgEl.setAttribute('src', src); }
                }
                modal.classList.add('open');
                return;
            }
        }

        const openBtn = ev.target.closest('[data-modal-open]');
        if (openBtn) {
            const id = openBtn.getAttribute('data-modal-open');
            const m = document.getElementById(id);
            if (m) { m.classList.add('open'); }
        }
        const closeBtn = ev.target.closest('[data-modal-close]');
        if (closeBtn) {
            const m = closeBtn.closest('.modal-backdrop');
            if (m) m.classList.remove('open');
        }
        // Cerrar al hacer click en el fondo
        if (ev.target.classList && ev.target.classList.contains('modal-backdrop')) {
            ev.target.classList.remove('open');
        }

        // Progreso por etapas (mobile): colapsar/expandir el detalle al tocar
        const stepsToggle = ev.target.closest('[data-steps-toggle]');
        if (stepsToggle) {
            const steps = stepsToggle.closest('.tv-steps');
            if (steps) {
                const open = steps.classList.toggle('open');
                stepsToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            }
        }

        // Filtros colapsables (Entregados, mobile): mostrar/ocultar el panel al tocar
        const filterToggle = ev.target.closest('[data-filter-toggle]');
        if (filterToggle) {
            const card = filterToggle.closest('.filter-card');
            if (card) {
                const open = card.classList.toggle('open');
                filterToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            }
        }
    });
    document.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape') {
            document.querySelectorAll('.modal-backdrop.open').forEach(function (m) { m.classList.remove('open'); });
            closeTopMenus();
            closeMenu();
        }
    });

    // --- Confirmación en formularios marcados con data-confirm ---
    document.addEventListener('submit', function (ev) {
        const form = ev.target;
        if (form.dataset && form.dataset.confirm) {
            if (!window.confirm(form.dataset.confirm)) {
                ev.preventDefault();
            }
        }
    });

    // --- Envío AJAX para formularios con data-ajax ---
    document.addEventListener('submit', function (ev) {
        const form = ev.target;
        if (!(form.dataset && form.dataset.ajax === '1')) return;
        ev.preventDefault();
        const btn = form.querySelector('[type=submit]');
        if (btn) btn.disabled = true;
        fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { 'X-Requested-With': 'XMLHttpRequest' }
        })
        .then(function (r) { return r.json().catch(function () { return { ok: false, error: 'Respuesta inválida' }; }); })
        .then(function (data) {
            if (data.ok) {
                window.location.reload();
            } else {
                alert(data.error || 'Ocurrió un error.');
                if (btn) btn.disabled = false;
            }
        })
        .catch(function () {
            alert('Error de conexión.');
            if (btn) btn.disabled = false;
        });
    });

    // --- Copiar al portapapeles: [data-copy="texto"] ---
    document.addEventListener('click', function (ev) {
        const el = ev.target.closest('[data-copy]');
        if (!el) return;
        ev.preventDefault();
        const text = el.getAttribute('data-copy');
        navigator.clipboard.writeText(text).then(function () {
            const prev = el.textContent;
            el.textContent = '¡Copiado!';
            setTimeout(function () { el.textContent = prev; }, 1400);
        });
    });

    // --- Habilita/deshabilita el submit según un checkbox [data-enable-submit] ---
    document.addEventListener('change', function (ev) {
        const cb = ev.target;
        if (!cb.matches || !cb.matches('[data-enable-submit]')) return;
        const form = cb.closest('form');
        if (!form) return;
        const btn = form.querySelector('button[type="submit"]');
        if (btn) btn.disabled = !cb.checked;
    });

    function setStockSelect(sel, value) {
        let found = false;
        Array.prototype.forEach.call(sel.options, function (opt) {
            if (opt.value === value) found = true;
        });
        if (!found && value && value !== '__new__') {
            const opt = document.createElement('option');
            opt.value = value;
            opt.textContent = value;
            const nuevo = sel.querySelector('option[value="__new__"]');
            sel.insertBefore(opt, nuevo);
        }
        sel.value = value;
    }

    // --- Stock: al elegir "＋ Nueva categoría…" se muestra el campo de texto ---
    document.addEventListener('change', function (ev) {
        const sel = ev.target;
        if (!sel.matches || !sel.matches('#st-categoria, #ficha-categoria')) return;
        const box = document.getElementById(sel.id === 'st-categoria' ? 'st-categoria-nueva' : 'ficha-categoria-nueva');
        if (!box) return;
        const isNew = sel.value === '__new__';
        box.hidden = !isNew;
        box.required = isNew;
        if (isNew) box.focus();
    });

    // --- Stock: historial por insumo, búsqueda y filtro de categoría ---
    (function () {
        const dataEl = document.getElementById('stock-ficha-data');
        window.__stockFicha = {};
        if (dataEl) {
            try { window.__stockFicha = JSON.parse(dataEl.textContent || '{}'); }
            catch (e) { window.__stockFicha = {}; }
        }

        const q = document.getElementById('st-items-q');
        const root = document.getElementById('st-items');
        if (!root) return;
        const empty = document.getElementById('st-items-empty');
        const catChips = document.querySelectorAll('[data-stock-cat]');
        const sigChips = document.querySelectorAll('[data-stock-sig]');
        let cat = '';
        let sig = '';

        function matchesSig(row) {
            if (sig === 'cero') return row.getAttribute('data-zero') === '1';
            if (sig === 'bajo') return row.getAttribute('data-low') === '1';
            if (sig === 'hoy') return row.getAttribute('data-today') === '1';
            return true;
        }

        function apply() {
            const s = q ? q.value.trim().toLowerCase() : '';
            let visibles = 0;
            root.querySelectorAll('[data-stock-group]').forEach(function (group) {
                let enGrupo = 0;
                group.querySelectorAll('[data-stock-row]').forEach(function (row) {
                    const matchQ = s === '' || (row.getAttribute('data-search') || '').indexOf(s) !== -1;
                    const matchC = cat === '' || (row.getAttribute('data-cat') || '') === cat;
                    const show = matchQ && matchC && matchesSig(row);
                    row.hidden = !show;
                    if (show) enGrupo++;
                });
                group.hidden = enGrupo === 0;
                visibles += enGrupo;
            });
            if (empty) empty.hidden = visibles !== 0;
        }

        function wireChips(chips, attr, set) {
            chips.forEach(function (chip) {
                chip.addEventListener('click', function () {
                    set(chip.getAttribute(attr) || '');
                    chips.forEach(function (other) {
                        const on = other === chip;
                        other.classList.toggle('is-on', on);
                        other.setAttribute('aria-pressed', on ? 'true' : 'false');
                    });
                    apply();
                });
            });
        }

        if (q) q.addEventListener('input', apply);
        wireChips(catChips, 'data-stock-cat', function (v) { cat = v; });
        wireChips(sigChips, 'data-stock-sig', function (v) { sig = v; });
    })();


    // --- Auto-adjuntar: form[data-autosubmit] envía al elegir un archivo ---
    // Se envía con un clic real sobre el botón de submit (no con form.submit()),
    // porque en varios navegadores de celular form.submit() no adjunta el archivo
    // ni dispara el envío. El botón queda además como respaldo manual.
    document.addEventListener('change', function (ev) {
        const input = ev.target;
        if (!input.matches || !input.matches('form[data-autosubmit] input[type="file"]')) return;
        if (!input.files || !input.files.length) return;
        const form = input.form || input.closest('form');
        if (!form) return;
        form.classList.add('is-uploading');
        const btn = form.querySelector('button[type="submit"], input[type="submit"]');
        if (btn) {
            btn.click();
        } else {
            form.submit();
        }
    });

    // --- Botón de guardado bloqueado hasta elegir archivo: form[data-upload-gate] ---
    document.addEventListener('change', function (ev) {
        const input = ev.target;
        if (!input.matches || !input.matches('form[data-upload-gate] input[type="file"]')) return;
        const form = input.form || input.closest('form');
        const btn = form && form.querySelector('button[type="submit"]');
        if (!btn) return;
        const listo = !!(input.files && input.files.length);
        btn.disabled = !listo;
        btn.classList.toggle('is-locked', !listo);
    });

    // --- Restaurar respaldo: habilita "Restaurar" solo con archivo elegido y confirmación marcada ---
    (function () {
        const form = document.querySelector('form[data-restore-gate]');
        if (!form) return;
        const file   = form.querySelector('[data-bk-file]');
        const check  = form.querySelector('[data-bk-confirm]');
        const btn    = form.querySelector('button[type="submit"]');
        const nameEl = document.getElementById('restoreFileName');
        if (!file || !btn) return;
        function sync() {
            const hasFile = !!(file.files && file.files.length);
            const listo = hasFile && !!(check && check.checked);
            btn.disabled = !listo;
            btn.classList.toggle('is-locked', !listo);
            if (nameEl) {
                nameEl.textContent = hasFile
                    ? 'Archivo seleccionado: ' + file.files[0].name
                    : 'Formatos admitidos: .zip (backup completo) o .sqlite (solo base de datos).';
            }
        }
        file.addEventListener('change', sync);
        if (check) check.addEventListener('change', sync);
        sync();
    })();

    // --- Seleccionar el texto del campo al hacer click: [data-select] ---
    document.addEventListener('click', function (ev) {
        const el = ev.target.closest('[data-select]');
        if (el && typeof el.select === 'function') el.select();
    });

    // --- Selector de vista Cards / Tabla: [data-view-toggle] con [data-view-set] ---
    // El estado se guarda en <html data-ticket-view="cards|table"> y en localStorage.
    (function () {
        const groups = document.querySelectorAll('[data-view-toggle]');
        if (!groups.length) return;
        const root = document.documentElement;
        const STORAGE_KEY = 'ticketView';

        function apply(view) {
            root.setAttribute('data-ticket-view', view);
            groups.forEach(function (group) {
                group.querySelectorAll('[data-view-set]').forEach(function (btn) {
                    btn.classList.toggle('is-active', btn.getAttribute('data-view-set') === view);
                });
            });
        }

        let saved = 'cards';
        try { saved = localStorage.getItem(STORAGE_KEY) || 'cards'; } catch (e) {}
        if (saved !== 'table') saved = 'cards';
        apply(saved);

        groups.forEach(function (group) {
            group.addEventListener('click', function (ev) {
                const btn = ev.target.closest('[data-view-set]');
                if (!btn) return;
                const view = btn.getAttribute('data-view-set');
                apply(view);
                try { localStorage.setItem(STORAGE_KEY, view); } catch (e) {}
            });
        });
    })();

    // --- Botón flotante "Nuevo ticket" (aparece al scrollear hacia abajo) ---
    const fab = document.getElementById('fabNuevo');
    if (fab) {
        let lastY = window.scrollY;
        const SHOW_THRESHOLD = 120; // mostrar después de scrollear 120px hacia abajo
        let ticking = false;

        function updateFab() {
            const y = window.scrollY;
            // Mostrar cuando bajamos más del umbral; ocultar cuando volvemos arriba
            if (y > SHOW_THRESHOLD) {
                fab.classList.add('is-visible');
            } else {
                fab.classList.remove('is-visible');
            }
            lastY = y;
            ticking = false;
        }

        window.addEventListener('scroll', function () {
            if (!ticking) {
                window.requestAnimationFrame(updateFab);
                ticking = true;
            }
        }, { passive: true });

        // Estado inicial
        updateFab();
    }

    // --- Formulario de ticket: validación inline, borrador local y feedback de envío ---
    (function () {
        const form = document.querySelector('form[data-ticket-form]');
        if (!form) return;

        // Campos editables (excluye archivos, ocultos y botones)
        const fields = Array.prototype.filter.call(form.elements, function (el) {
            return el.name && el.type !== 'file' && el.type !== 'hidden' &&
                   el.type !== 'submit' && el.type !== 'button' && el.type !== 'reset';
        });

        function needsCheck(el) {
            return el.hasAttribute('required') || el.hasAttribute('data-error');
        }
        function msgFor(el) {
            if (el.getAttribute('data-error')) return el.getAttribute('data-error');
            if (el.tagName === 'SELECT') return 'Elegí una opción.';
            return 'Completá este campo.';
        }
        function clearError(el) {
            el.removeAttribute('aria-invalid');
            const box = el.nextElementSibling;
            if (box && box.classList && box.classList.contains('field-error')) box.remove();
        }
        function showError(el) {
            let box = el.nextElementSibling;
            if (!box || !box.classList || !box.classList.contains('field-error')) {
                box = document.createElement('div');
                box.className = 'field-error';
                el.insertAdjacentElement('afterend', box);
            }
            box.textContent = msgFor(el);
            el.setAttribute('aria-invalid', 'true');
        }
        function isFilled(el) {
            const val = (el.value || '').trim();
            let ok = val !== '';
            if (ok && el.type === 'number') {
                const n = Number(val);
                ok = !isNaN(n) && (el.min === '' || n >= Number(el.min));
            }
            return ok;
        }
        function validate(el) {
            if (!needsCheck(el)) return true;
            const ok = isFilled(el);
            if (ok) { clearError(el); } else { showError(el); }
            return ok;
        }

        // El botón de envío se habilita recién cuando están completos los campos obligatorios.
        const submitBtn = form.querySelector('button[type="submit"]');
        let submitting = false;
        function refreshSubmit() {
            if (!submitBtn || submitting) return;
            const ok = fields.every(function (el) {
                return !el.hasAttribute('required') || isFilled(el);
            });
            submitBtn.disabled = !ok;
        }

        fields.forEach(function (el) {
            el.addEventListener('blur', function () { if (needsCheck(el)) validate(el); });
            el.addEventListener('input', function () {
                if (el.getAttribute('aria-invalid') === 'true' || needsCheck(el)) validate(el);
                refreshSubmit();
            });
            el.addEventListener('change', function () {
                if (needsCheck(el)) validate(el);
                refreshSubmit();
            });
        });
        refreshSubmit();

        // --- Cálculo en vivo del saldo (precio total − seña) ---
        (function () {
            const precio = form.querySelector('[data-fin-precio]');
            const sena = form.querySelector('[data-fin-sena]');
            const saldo = form.querySelector('[data-fin-saldo]');
            if (!precio || !saldo) return;
            function num(el) {
                if (!el) return 0;
                const n = Number(String(el.value).replace(',', '.'));
                return isNaN(n) ? 0 : n;
            }
            function update() {
                const s = num(precio) - num(sena);
                saldo.value = (precio.value === '' ? '—' : s.toFixed(2));
            }
            [precio, sena].forEach(function (el) {
                if (el) el.addEventListener('input', update);
            });
            update();
        })();

        // --- Borrador local (solo en el alta) ---
        const DRAFT_KEY = 'ticketDraft:v1';
        const canDraft = form.hasAttribute('data-draft');
        let saveTimer = null;

        function collect() {
            const data = {};
            fields.forEach(function (el) {
                if (el.type === 'checkbox') data[el.name] = el.checked ? 1 : 0;
                else if (el.type === 'radio') { if (el.checked) data[el.name] = el.value; }
                else data[el.name] = el.value;
            });
            return data;
        }
        function applyDraft(data) {
            Object.keys(data).forEach(function (name) {
                form.querySelectorAll('[name="' + name + '"]').forEach(function (el) {
                    if (el.type === 'checkbox') el.checked = !!data[name];
                    else if (el.type === 'radio') el.checked = (el.value === data[name]);
                    else el.value = data[name];
                });
            });
        }
        function clearDraft() { try { localStorage.removeItem(DRAFT_KEY); } catch (e) {} }

        if (canDraft) {
            const initial = JSON.stringify(collect());

            function saveDraft() {
                try {
                    const now = JSON.stringify(collect());
                    if (now === initial) { localStorage.removeItem(DRAFT_KEY); return; }
                    localStorage.setItem(DRAFT_KEY, now);
                } catch (e) {}
            }

            let saved = null;
            try { saved = localStorage.getItem(DRAFT_KEY); } catch (e) {}
            if (saved && saved !== initial) {
                let parsed = null;
                try { parsed = JSON.parse(saved); } catch (e) {}
                const banner = document.getElementById('draftBanner');
                if (parsed && banner) {
                    banner.hidden = false;
                    const restoreBtn = banner.querySelector('[data-draft-restore]');
                    const discardBtn = banner.querySelector('[data-draft-discard]');
                    if (restoreBtn) restoreBtn.addEventListener('click', function () {
                        applyDraft(parsed);
                        banner.hidden = true;
                        refreshSubmit();
                        saveDraft();
                    });
                    if (discardBtn) discardBtn.addEventListener('click', function () {
                        clearDraft();
                        banner.hidden = true;
                    });
                }
            }

            const onEdit = function () {
                if (saveTimer) clearTimeout(saveTimer);
                saveTimer = setTimeout(saveDraft, 600);
            };
            form.addEventListener('input', onEdit);
            form.addEventListener('change', onEdit);

            const cancel = form.querySelector('.form-actions a[href]');
            if (cancel) cancel.addEventListener('click', clearDraft);
        }

        // --- Validación + feedback al enviar ---
        form.addEventListener('submit', function (ev) {
            let firstBad = null;
            fields.forEach(function (el) {
                if (needsCheck(el) && !validate(el) && !firstBad) firstBad = el;
            });
            if (firstBad) {
                ev.preventDefault();
                const sec = firstBad.closest('details.form-section');
                if (sec) sec.open = true;
                firstBad.focus({ preventScroll: true });
                firstBad.scrollIntoView({ behavior: 'smooth', block: 'center' });
                return;
            }
            clearDraft();
            if (submitBtn && !submitBtn.disabled) {
                submitting = true;
                submitBtn.setAttribute('aria-busy', 'true');
                const label = submitBtn.querySelector('.btn-label') || submitBtn;
                if (submitBtn.dataset.loadingText) label.textContent = submitBtn.dataset.loadingText;
                submitBtn.disabled = true;
            }
        });
    })();

    // --- Chips con los archivos elegidos (cámara + galería) ---
    (function () {
        function fmt(bytes) {
            if (!bytes && bytes !== 0) return '';
            if (bytes < 1024) return bytes + ' B';
            if (bytes < 1048576) return Math.round(bytes / 1024) + ' KB';
            return (bytes / 1048576).toFixed(1) + ' MB';
        }
        function wireChipsGroup(listId, inputName) {
            const list = document.getElementById(listId);
            const inputs = document.querySelectorAll('form[data-ticket-form] input[type="file"][name="' + inputName + '"]');
            if (!list || !inputs.length) return;
            function render() {
                list.innerHTML = '';
                let n = 0;
                Array.prototype.forEach.call(inputs, function (inp) {
                    Array.prototype.forEach.call(inp.files || [], function (f) {
                        n++;
                        const li = document.createElement('li');
                        li.className = 'file-chip';
                        const span = document.createElement('span');
                        span.textContent = f.name + (f.size ? ' · ' + fmt(f.size) : '');
                        li.appendChild(span);
                        list.appendChild(li);
                    });
                });
                list.hidden = n === 0;
            }
            Array.prototype.forEach.call(inputs, function (inp) { inp.addEventListener('change', render); });
        }
        wireChipsGroup('fileChips', 'archivos[]');
        wireChipsGroup('comprobanteChips', 'comprobantes[]');
    })();

    // --- Zonas de arrastrar y soltar (alta de ticket) ---
    (function () {
        function assignFiles(input, fileList) {
            const dt = new DataTransfer();
            Array.prototype.forEach.call(input.files || [], function (f) { dt.items.add(f); });
            Array.prototype.forEach.call(fileList, function (f) { dt.items.add(f); });
            input.files = dt.files;
            input.dispatchEvent(new Event('change', { bubbles: true }));
        }
        Array.prototype.forEach.call(document.querySelectorAll('[data-dropzone]'), function (zone) {
            const input = document.getElementById(zone.getAttribute('data-target') || '');
            if (!input) return;
            ['dragenter', 'dragover'].forEach(function (ev) {
                zone.addEventListener(ev, function (e) {
                    e.preventDefault();
                    e.stopPropagation();
                    zone.classList.add('is-drag');
                });
            });
            ['dragleave', 'drop'].forEach(function (ev) {
                zone.addEventListener(ev, function (e) {
                    e.preventDefault();
                    e.stopPropagation();
                    if (ev === 'dragleave' && zone.contains(e.relatedTarget)) return;
                    zone.classList.remove('is-drag');
                });
            });
            zone.addEventListener('drop', function (e) {
                const files = e.dataTransfer && e.dataTransfer.files;
                if (files && files.length) assignFiles(input, files);
            });
        });
    })();

    // --- Resumen del ticket en vivo (alta de ticket) ---
    (function () {
        const form = document.querySelector('form[data-ticket-form]');
        if (!form) return;
        const el = {
            titulo:  document.getElementById('sumTitulo'),
            cliente: document.getElementById('sumCliente'),
            fecha:   document.getElementById('sumFecha'),
            total:   document.getElementById('sumTotal'),
            sena:    document.getElementById('sumSena'),
            saldo:   document.getElementById('sumSaldo'),
        };
        if (!el.total) return;

        let hset = {};
        try {
            (JSON.parse(form.getAttribute('data-holidays') || '[]') || []).forEach(function (h) { hset[h] = true; });
        } catch (e) { hset = {}; }

        function num(v) {
            const n = Number(String(v == null ? '' : v).replace(',', '.'));
            return isNaN(n) ? 0 : n;
        }
        function money(v) {
            if (v === '' || v === null || v === undefined) return '—';
            const n = Number(String(v).replace(',', '.'));
            if (isNaN(n)) return '—';
            return '$ ' + n.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        }
        function pad(n) { return String(n).padStart(2, '0'); }
        function isoOf(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
        function addBusinessDays(iso, days) {
            if (!iso) return null;
            const d = new Date(iso + 'T00:00:00');
            if (isNaN(d.getTime())) return null;
            let added = 0, guard = 0;
            while (added < days && guard++ < 2000) {
                d.setDate(d.getDate() + 1);
                const w = d.getDay();
                if (w === 0 || w === 6) continue;
                if (hset[isoOf(d)]) continue;
                added++;
            }
            return d;
        }
        function fmtDate(d) {
            if (!d) return '—';
            return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear();
        }

        const fTitulo = form.querySelector('#f-titulo');
        const fCliente = form.querySelector('#f-cliente');
        const fEstimada = form.querySelector('#f-estimada');
        const fIngreso = form.querySelector('#f-ingreso');
        const fDias = form.querySelector('#f-dias');
        const fPrecio = form.querySelector('[data-fin-precio]');
        const fSena = form.querySelector('[data-fin-sena]');

        function update() {
            const titulo = fTitulo ? fTitulo.value.trim() : '';
            const cliente = fCliente ? fCliente.value.trim() : '';
            if (el.titulo) el.titulo.textContent = titulo || '—';
            if (el.cliente) el.cliente.textContent = cliente || '—';

            // Fecha estimada: manual si está cargada, si no calculada por días hábiles.
            let d = null;
            if (fEstimada && fEstimada.value) {
                const tmp = new Date(fEstimada.value + 'T00:00:00');
                d = isNaN(tmp.getTime()) ? null : tmp;
            } else if (fIngreso && fIngreso.value) {
                const dias = Math.max(0, parseInt((fDias && fDias.value) || '0', 10) || 0);
                d = addBusinessDays(fIngreso.value, dias);
            }
            if (el.fecha) el.fecha.textContent = fmtDate(d);

            const p = fPrecio ? fPrecio.value : '';
            const s = fSena ? fSena.value : '';
            if (el.total) el.total.textContent = money(p);
            if (el.sena) el.sena.textContent = money(s);
            if (el.saldo) el.saldo.textContent = (p === '') ? '—' : money(num(p) - num(s));
        }

        form.addEventListener('input', update);
        form.addEventListener('change', update);
        update();
    })();

    // --- Buscador de cliente agendado (combobox propio, alta/edición de ticket) ---
    (function () {
        const input = document.getElementById('f-cliente');
        const idInput = document.getElementById('f-cliente-id');
        const list = document.getElementById('cliComboList');
        if (!input || !idInput || !list) return;

        let clientes = [];
        const dataEl = document.getElementById('clientesData');
        if (dataEl) {
            try { clientes = JSON.parse(dataEl.textContent || '[]') || []; }
            catch (e) { clientes = []; }
        }

        const form = input.closest('form');
        const telInput = form ? form.querySelector('#f-telefono') : null;
        const MAX = 8;

        // Búsqueda sin distinguir mayúsculas ni acentos. Índice listo para reusar.
        function norm(s) {
            return String(s || '').toLowerCase()
                .normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
        }
        clientes.forEach(function (c) {
            c._q = norm(c.nom);
            c._w = String(c.wa || '').replace(/\D+/g, '');
        });

        let results = [];
        let active = -1;
        let open = false;
        let programmatic = false;

        function close() {
            open = false;
            active = -1;
            list.hidden = true;
            list.innerHTML = '';
            input.setAttribute('aria-expanded', 'false');
        }

        function highlight() {
            const opts = list.querySelectorAll('.cli-opt');
            Array.prototype.forEach.call(opts, function (el, i) {
                const on = i === active;
                el.classList.toggle('is-active', on);
                el.setAttribute('aria-selected', on ? 'true' : 'false');
            });
            const el = opts[active];
            if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
        }

        function render() {
            const nq = norm(input.value);
            const digits = input.value.replace(/\D+/g, '');
            const matches = clientes.filter(function (c) {
                if (nq === '') return true;
                if (c._q.indexOf(nq) !== -1) return true;
                return digits !== '' && c._w.indexOf(digits) !== -1;
            });
            results = matches.slice(0, MAX);

            if (!results.length) { close(); return; }

            list.innerHTML = '';
            results.forEach(function (c, i) {
                const opt = document.createElement('div');
                opt.className = 'cli-opt';
                opt.setAttribute('role', 'option');
                opt.setAttribute('data-idx', i);
                const name = document.createElement('span');
                name.className = 'cli-opt-name';
                name.textContent = c.nom;
                opt.appendChild(name);
                if (c.wa) {
                    const wa = document.createElement('span');
                    wa.className = 'cli-opt-wa';
                    wa.textContent = c.wa;
                    opt.appendChild(wa);
                }
                list.appendChild(opt);
            });

            // Si hay más coincidencias que las mostradas, avisamos al pie para que no
            // parezca que "esos son todos" y se entienda que conviene seguir escribiendo.
            if (matches.length > results.length) {
                const foot = document.createElement('div');
                foot.className = 'cli-combo-foot';
                foot.textContent = 'Mostrando ' + results.length + ' de ' + matches.length +
                    (nq === '' ? ' clientes · escribí para filtrar' : ' coincidencias · seguí escribiendo');
                list.appendChild(foot);
            }

            active = 0;
            highlight();
            list.hidden = false;
            open = true;
            input.setAttribute('aria-expanded', 'true');
        }

        // Elige un cliente: fija el id, completa el teléfono (si está vacío) y avisa al
        // resto de la UI (resumen en vivo, borrador) como si se hubiese escrito a mano.
        function choose(c) {
            programmatic = true;
            input.value = c.nom;
            input.dispatchEvent(new Event('input', { bubbles: true }));
            programmatic = false;
            idInput.value = c.id;
            if (telInput && c.wa && !telInput.value.trim()) telInput.value = c.wa;
            close();
        }

        input.addEventListener('input', function () {
            if (programmatic) return;
            idInput.value = ''; // lo escrito a mano desvincula hasta que coincida con uno agendado
            render();
        });

        input.addEventListener('focus', render);

        input.addEventListener('keydown', function (ev) {
            if (!open && (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') && results.length) {
                render();
                ev.preventDefault();
                return;
            }
            if (!open) return;
            if (ev.key === 'ArrowDown') {
                active = (active + 1) % results.length; highlight(); ev.preventDefault();
            } else if (ev.key === 'ArrowUp') {
                active = (active - 1 + results.length) % results.length; highlight(); ev.preventDefault();
            } else if (ev.key === 'Enter') {
                if (results[active]) { choose(results[active]); ev.preventDefault(); }
            } else if (ev.key === 'Escape') {
                close(); ev.preventDefault();
            }
        });

        // mousedown en vez de click: se adelanta al blur del input.
        list.addEventListener('mousedown', function (ev) {
            const opt = ev.target.closest('[data-idx]');
            if (!opt) return;
            ev.preventDefault();
            const c = results[Number(opt.getAttribute('data-idx'))];
            if (c) choose(c);
        });
        list.addEventListener('mousemove', function (ev) {
            const opt = ev.target.closest('[data-idx]');
            if (!opt) return;
            const i = Number(opt.getAttribute('data-idx'));
            if (i !== active) { active = i; highlight(); }
        });

        input.addEventListener('blur', function () {
            window.setTimeout(close, 120);
            // Si escribió el nombre completo a mano (coincidencia exacta y única), lo vinculamos.
            if (idInput.value) return;
            const nq = norm(input.value);
            if (nq === '') return;
            const exact = clientes.filter(function (c) { return c._q === nq; });
            if (exact.length === 1) {
                idInput.value = exact[0].id;
                if (telInput && exact[0].wa && !telInput.value.trim()) telInput.value = exact[0].wa;
            }
        });

        // Alta lanzada desde la ficha: viene el id ya fijado; respetamos el vínculo.
        if (!idInput.value && input.value.trim() !== '') {
            const nq = norm(input.value);
            const exact = clientes.filter(function (c) { return c._q === nq; });
            if (exact.length === 1) idInput.value = exact[0].id;
        }
    })();

    // --- Apertura automática de modal: [data-modal-auto="idModal"] ---
    (function () {
        document.querySelectorAll('[data-modal-auto]').forEach(function (el) {
            const id = el.getAttribute('data-modal-auto');
            if (!id) return;
            const m = document.getElementById(id);
            if (m) m.classList.add('open');
        });
    })();
})();
