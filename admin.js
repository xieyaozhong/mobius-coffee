(() => {
  'use strict';

  const store = window.MOBIUS_STORE;
  if (!store) return;

  const { escapeHtml } = store;
  const CAT_LABELS = { coffee: '咖啡', noncoffee: '非咖啡', dessert: '甜點', special: '限定', beans: '咖啡豆' };
  const RES_STATUS = { pending: '待確認', confirmed: '已確認', seated: '已到店', cancelled: '已取消' };
  const EVT_STATUS = { confirmed: '已報名', checkedin: '已報到', cancelled: '已取消' };

  function showToast(message) {
    const region = document.getElementById('toastRegion');
    if (!region) return;
    const node = document.createElement('div');
    node.className = 'toast';
    node.textContent = message;
    region.appendChild(node);
    setTimeout(() => {
      node.style.opacity = '0';
      node.style.transition = 'opacity 0.2s ease';
      setTimeout(() => node.remove(), 220);
    }, 2200);
  }

  function renderStats() {
    const reservations = store.getReservations();
    const events = store.getEvents();
    const menu = store.getMenu();
    document.getElementById('statReservations').textContent = String(reservations.length);
    document.getElementById('statPending').textContent = String(reservations.filter(r => r.status === 'pending').length);
    document.getElementById('statEvents').textContent = String(events.length);
    document.getElementById('statMenu').textContent = String(menu.filter(m => m.available !== false).length);

    const note = document.getElementById('adminSyncNote');
    const settings = store.getSettings();
    if (note) {
      note.innerHTML = store.isGoogleFormConfigured(settings)
        ? '✅ 已綁定 Google Form 訂位串接，新訂位將同步寫入 Google 表單與本機紀錄。'
        : '目前資料儲存在此瀏覽器本機（<code>localStorage</code>）。若需跨裝置正式收單，請切換至「門市設定與串接」填入 Google Form 網址與欄位 ID，或綁定 LINE 官方帳號連結。';
    }
  }

  function renderReservations() {
    const host = document.getElementById('reservationsContainer');
    if (!host) return;
    const filter = document.getElementById('resStatusFilter')?.value || 'all';
    const all = store.getReservations();
    const rows = filter === 'all' ? all : all.filter(r => r.status === filter);

    if (!rows.length) {
      host.innerHTML = '<div class="admin-empty">目前尚無符合條件的訂位紀錄。前台送出訂位後會立即顯示於此。</div>';
      return;
    }

    host.innerHTML = `
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>編號</th>
              <th>顧客</th>
              <th>電話</th>
              <th>預約時間</th>
              <th>人數</th>
              <th>備註 / 詢問</th>
              <th>狀態</th>
              <th>建立於</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(r => `
              <tr>
                <td><code>${escapeHtml(r.id)}</code></td>
                <td><strong>${escapeHtml(r.name)}</strong></td>
                <td><a href="tel:${escapeHtml(r.phone)}">${escapeHtml(r.phone)}</a></td>
                <td>${escapeHtml(r.date)} ${escapeHtml(r.time)}</td>
                <td>${r.people} 位</td>
                <td style="max-width:220px">${escapeHtml(r.note || '—')}</td>
                <td>
                  <select class="status-select" data-res-status="${escapeHtml(r.id)}" aria-label="變更狀態">
                    ${Object.entries(RES_STATUS).map(([k, v]) => `<option value="${k}" ${r.status === k ? 'selected' : ''}>${v}</option>`).join('')}
                  </select>
                </td>
                <td style="white-space:nowrap;color:var(--muted)">${escapeHtml(store.formatDateTime(r.createdAt))}</td>
                <td><button type="button" class="btn-danger-ghost" data-res-delete="${escapeHtml(r.id)}">刪除</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderEvents() {
    const host = document.getElementById('eventsContainer');
    if (!host) return;
    const rows = store.getEvents();
    if (!rows.length) {
      host.innerHTML = '<div class="admin-empty">目前尚無活動報名紀錄。前台「咖啡路人盃」報名送出後會立即顯示於此。</div>';
      return;
    }

    host.innerHTML = `
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>編號</th>
              <th>活動</th>
              <th>姓名</th>
              <th>電話</th>
              <th>備註</th>
              <th>狀態</th>
              <th>報名時間</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(r => `
              <tr>
                <td><code>${escapeHtml(r.id)}</code></td>
                <td>${escapeHtml(r.eventTitle)}</td>
                <td><strong>${escapeHtml(r.name)}</strong></td>
                <td><a href="tel:${escapeHtml(r.phone)}">${escapeHtml(r.phone)}</a></td>
                <td style="max-width:220px">${escapeHtml(r.note || '—')}</td>
                <td>
                  <select class="status-select" data-evt-status="${escapeHtml(r.id)}" aria-label="變更報名狀態">
                    ${Object.entries(EVT_STATUS).map(([k, v]) => `<option value="${k}" ${r.status === k ? 'selected' : ''}>${v}</option>`).join('')}
                  </select>
                </td>
                <td style="white-space:nowrap;color:var(--muted)">${escapeHtml(store.formatDateTime(r.createdAt))}</td>
                <td><button type="button" class="btn-danger-ghost" data-evt-delete="${escapeHtml(r.id)}">刪除</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderMenu() {
    const host = document.getElementById('menuContainer');
    if (!host) return;
    const rows = store.getMenu();
    host.innerHTML = `
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>圖片</th>
              <th>品項</th>
              <th>分類</th>
              <th>售價</th>
              <th>供應狀態</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map((m, idx) => {
              const available = m.available !== false;
              return `
                <tr>
                  <td><img class="admin-thumb" src="${escapeHtml(m.image || 'assets/photos/brand-mug.webp')}" alt="" /></td>
                  <td>
                    <strong>${escapeHtml(m.name)}</strong>
                    ${m.en ? `<div style="font-size:11px;color:var(--muted)">${escapeHtml(m.en)}</div>` : ''}
                    ${m.roast || m.origin ? `<div style="font-size:11px;color:var(--accent-bright)">${escapeHtml([m.roast, m.origin, m.process, m.weight].filter(Boolean).join(' · '))}</div>` : ''}
                  </td>
                  <td><span class="badge-soft">${escapeHtml(CAT_LABELS[m.category] || m.category)}</span></td>
                  <td>${escapeHtml(m.priceNote || `NT$ ${m.price}`)}</td>
                  <td>
                    <span class="badge-soft ${available ? 'badge-soft--ok' : 'badge-soft--off'}">${available ? '販售中' : '已售完'}</span>
                  </td>
                  <td style="white-space:nowrap">
                    <button type="button" class="btn btn-ghost btn-sm" data-menu-toggle="${idx}" style="margin-right:6px">${available ? '標記售完' : '恢復供應'}</button>
                    <button type="button" class="btn-danger-ghost" data-menu-delete="${idx}">刪除</button>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function populateSettingsForm() {
    const form = document.getElementById('settingsForm');
    if (!form) return;
    const s = store.getSettings();
    const set = (name, val) => {
      const el = form.querySelector(`[name="${name}"]`);
      if (el) el.value = val || '';
    };
    set('announcement', s.announcement);
    set('hoursText', s.hoursText);
    set('phone', s.phone);
    set('email', s.email);
    set('address', s.address);
    set('lineUrl', s.lineUrl);
    set('instagramUrl', s.instagramUrl);
    set('instagramHandle', s.instagramHandle);
    set('googleFormUrl', s.googleFormUrl);
    set('gf_name', s.googleFormFields?.name);
    set('gf_phone', s.googleFormFields?.phone);
    set('gf_date', s.googleFormFields?.date);
    set('gf_time', s.googleFormFields?.time);
    set('gf_people', s.googleFormFields?.people);
    set('gf_note', s.googleFormFields?.note);
  }

  function renderAll() {
    renderStats();
    renderReservations();
    renderEvents();
    renderMenu();
    populateSettingsForm();
  }

  function initTabs() {
    document.querySelectorAll('.admin-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        document.querySelectorAll('.admin-tab').forEach(t => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        document.querySelectorAll('[data-panel]').forEach(panel => {
          panel.classList.toggle('hidden', panel.dataset.panel !== target);
        });
      });
    });
  }

  function bindEvents() {
    document.getElementById('refreshAdminBtn')?.addEventListener('click', () => {
      renderAll();
      showToast('已更新最新資料');
    });

    document.getElementById('seedDemoBtn')?.addEventListener('click', () => {
      const today = store.todayIsoTaipei();
      store.addReservation({ name: '王先生', phone: '0912-345-678', date: today, time: '14:00', people: 2, note: '希望靠窗｜詢問品項：莫比烏斯拿鐵、黑糖焦糖布丁' });
      store.addReservation({ name: '林小姐', phone: '0928-111-222', date: today, time: '16:00', people: 4, note: '需要插座' });
      store.addEventRegistration({ eventTitle: '咖啡路人盃', name: '陳先生', phone: '0933-444-555', note: '使用 V60 手沖' });
      renderAll();
      showToast('已填入示範訂位與報名資料');
    });

    document.getElementById('resStatusFilter')?.addEventListener('change', renderReservations);

    document.getElementById('reservationsContainer')?.addEventListener('change', e => {
      const sel = e.target.closest('[data-res-status]');
      if (!sel) return;
      store.updateReservationStatus(sel.dataset.resStatus, sel.value);
      renderStats();
      showToast('已更新訂位狀態');
    });

    document.getElementById('reservationsContainer')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-res-delete]');
      if (!btn) return;
      store.deleteReservation(btn.dataset.resDelete);
      renderAll();
      showToast('已刪除該筆訂位');
    });

    document.getElementById('eventsContainer')?.addEventListener('change', e => {
      const sel = e.target.closest('[data-evt-status]');
      if (!sel) return;
      store.updateEventStatus(sel.dataset.evtStatus, sel.value);
      showToast('已更新報名狀態');
    });

    document.getElementById('eventsContainer')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-evt-delete]');
      if (!btn) return;
      store.deleteEventRegistration(btn.dataset.evtDelete);
      renderAll();
      showToast('已刪除該筆報名');
    });

    document.getElementById('exportResCsvBtn')?.addEventListener('click', () => {
      const rows = store.getReservations();
      if (!rows.length) return showToast('目前沒有可匯出的訂位資料');
      store.downloadCsv(
        `mobius-reservations-${store.todayIsoTaipei()}.csv`,
        ['編號', '姓名', '電話', '日期', '時間', '人數', '備註', '狀態', '來源', '建立時間'],
        rows.map(r => [r.id, r.name, r.phone, r.date, r.time, r.people, r.note, RES_STATUS[r.status] || r.status, r.channel, store.formatDateTime(r.createdAt)])
      );
      showToast(`已匯出 ${rows.length} 筆訂位 CSV`);
    });

    document.getElementById('exportEvtCsvBtn')?.addEventListener('click', () => {
      const rows = store.getEvents();
      if (!rows.length) return showToast('目前沒有可匯出的報名資料');
      store.downloadCsv(
        `mobius-events-${store.todayIsoTaipei()}.csv`,
        ['編號', '活動', '姓名', '電話', '備註', '狀態', '建立時間'],
        rows.map(r => [r.id, r.eventTitle, r.name, r.phone, r.note, EVT_STATUS[r.status] || r.status, store.formatDateTime(r.createdAt)])
      );
      showToast(`已匯出 ${rows.length} 筆報名 CSV`);
    });

    document.getElementById('addMenuForm')?.addEventListener('submit', e => {
      e.preventDefault();
      const raw = Object.fromEntries(new FormData(e.target).entries());
      const name = String(raw.name || '').trim();
      const price = Math.max(1, Math.round(Number(raw.price || 0)));
      if (!name || !price) return showToast('請填寫品項名稱與價格');
      const notes = String(raw.notes || '').split(/[、,，]/).map(s => s.trim()).filter(Boolean);
      const menu = store.getMenu();
      menu.push({
        id: `item-${Date.now().toString(36)}`,
        name,
        en: String(raw.en || '').trim(),
        category: raw.category || 'coffee',
        badge: String(raw.badge || raw.category || 'Coffee').trim(),
        price,
        priceNote: `NT$ ${price}`,
        description: String(raw.description || '').trim(),
        notes,
        image: raw.image || 'assets/photos/brand-mug.webp',
        available: true
      });
      store.saveMenu(menu);
      e.target.reset();
      renderAll();
      showToast(`已新增「${name}」至前台菜單`);
    });

    document.getElementById('menuContainer')?.addEventListener('click', e => {
      const toggle = e.target.closest('[data-menu-toggle]');
      if (toggle) {
        const idx = Number(toggle.dataset.menuToggle);
        const menu = store.getMenu();
        if (menu[idx]) {
          menu[idx].available = menu[idx].available === false;
          store.saveMenu(menu);
          renderAll();
          showToast(`已更新「${menu[idx].name}」為${menu[idx].available ? '販售中' : '已售完'}`);
        }
        return;
      }
      const del = e.target.closest('[data-menu-delete]');
      if (del) {
        const idx = Number(del.dataset.menuDelete);
        const menu = store.getMenu();
        const removed = menu.splice(idx, 1)[0];
        if (removed) {
          store.saveMenu(menu);
          renderAll();
          showToast(`已刪除「${removed.name}」`);
        }
      }
    });

    document.getElementById('resetMenuBtn')?.addEventListener('click', () => {
      store.resetMenu();
      renderAll();
      showToast('已還原預設菜單');
    });

    document.getElementById('settingsForm')?.addEventListener('submit', e => {
      e.preventDefault();
      const raw = Object.fromEntries(new FormData(e.target).entries());
      store.saveSettings({
        announcement: String(raw.announcement || '').trim(),
        hoursText: String(raw.hoursText || '').trim(),
        phone: String(raw.phone || '').trim(),
        email: String(raw.email || '').trim(),
        address: String(raw.address || '').trim(),
        lineUrl: String(raw.lineUrl || '').trim(),
        instagramUrl: String(raw.instagramUrl || '').trim(),
        instagramHandle: String(raw.instagramHandle || '').trim(),
        googleFormUrl: String(raw.googleFormUrl || '').trim(),
        googleFormFields: {
          name: String(raw.gf_name || '').trim(),
          phone: String(raw.gf_phone || '').trim(),
          date: String(raw.gf_date || '').trim(),
          time: String(raw.gf_time || '').trim(),
          people: String(raw.gf_people || '').trim(),
          note: String(raw.gf_note || '').trim()
        }
      });
      renderStats();
      showToast('設定已儲存，前台立即生效');
    });

    window.addEventListener('storage', renderAll);
  }

  function populateImageOptions() {
    const sel = document.getElementById('menuImageSelect');
    if (!sel || !Array.isArray(store.PHOTO_OPTIONS)) return;
    const groups = new Map();
    store.PHOTO_OPTIONS.forEach(opt => {
      const g = opt.group || '其他';
      if (!groups.has(g)) groups.set(g, []);
      groups.get(g).push(opt);
    });
    sel.innerHTML = [...groups.entries()].map(([g, opts]) => `
      <optgroup label="${escapeHtml(g)}">
        ${opts.map(o => `<option value="${escapeHtml(o.value)}">${escapeHtml(o.label)}</option>`).join('')}
      </optgroup>
    `).join('');
  }

  function init() {
    populateImageOptions();
    initTabs();
    bindEvents();
    renderAll();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
