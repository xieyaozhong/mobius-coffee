(() => {
  'use strict';

  const store = window.MOBIUS_STORE;
  if (!store) return;

  const { escapeHtml } = store;
  let activeFilter = 'all';
  let activeRoast = 'all';
  let visibleMenuItems = [];
  let inquiryItems = store.getInquiry();
  let lightboxItems = store.GALLERY_ITEMS;
  let lightboxIndex = 0;
  let openLightboxWith = null;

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
    }, 2400);
  }

  function formatPhoneDisplay(raw) {
    const digits = String(raw || '').replace(/\D/g, '');
    if (digits.length === 10 && digits.startsWith('09')) {
      return `${digits.slice(0, 4)}-${digits.slice(4, 7)}-${digits.slice(7)}`;
    }
    return String(raw || '');
  }

  function applySettings() {
    const s = store.getSettings();
    const open = store.isOpenNow(s);
    const dot = document.getElementById('liveStatusDot');
    const label = document.getElementById('liveStatusLabel');
    if (dot && label) {
      dot.classList.toggle('is-open', open === true);
      dot.classList.toggle('is-closed', open === false);
      label.textContent = open === true
        ? `營業中 · 至 ${String(s.closeHour).padStart(2, '0')}:00`
        : open === false
          ? `目前休息中 · ${s.hoursText}`
          : s.hoursText;
    }

    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el && value) el.textContent = value;
    };

    setText('announcementText', s.announcement);
    setText('heroHours', s.hoursText);
    setText('locationHours', `${s.hoursText}（公休另於 IG 公告）`);
    setText('storeAddress', s.address);

    const phoneDisplay = formatPhoneDisplay(s.phone);
    ['heroPhone', 'locationPhone'].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.textContent = phoneDisplay;
        el.setAttribute('href', `tel:${s.phone}`);
      }
    });
    const reservePhoneLink = document.getElementById('reservePhoneLink');
    if (reservePhoneLink) {
      reservePhoneLink.setAttribute('href', `tel:${s.phone}`);
      const strong = reservePhoneLink.querySelector('strong');
      if (strong) strong.textContent = phoneDisplay;
    }
    const emailEl = document.getElementById('locationEmail');
    if (emailEl) {
      emailEl.textContent = s.email;
      emailEl.setAttribute('href', `mailto:${s.email}`);
    }
    const copyBtn = document.getElementById('copyAddressBtn');
    if (copyBtn) copyBtn.dataset.copy = s.address;

    const igLink = document.getElementById('igFollowLink');
    if (igLink && s.instagramUrl) {
      igLink.setAttribute('href', s.instagramUrl);
      igLink.textContent = s.instagramHandle ? `追蹤 ${s.instagramHandle}` : '追蹤 Instagram';
    }

    const yearEl = document.getElementById('copyrightYear');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const syncNote = document.getElementById('reserveSyncNote');
    if (syncNote) {
      syncNote.textContent = store.isGoogleFormConfigured(s)
        ? '預約座位保留 10 分鐘；送出後會自動同步至門市表單並產生預約編號。'
        : '預約座位保留 10 分鐘；送出後將產生預約編號並儲存於本機紀錄，您亦可一鍵透過 LINE 傳送確認。';
    }

    updateLineLinks();
  }

  function buildCurrentInquiryMessage() {
    const form = document.getElementById('reservationForm');
    const name = form?.querySelector('[name="name"]')?.value?.trim() || '';
    const date = form?.querySelector('[name="date"]')?.value?.trim() || '';
    const time = form?.querySelector('[name="time"]')?.value?.trim() || '';
    const people = form?.querySelector('[name="people"]')?.value?.trim() || '2';
    const note = form?.querySelector('[name="note"]')?.value?.trim() || '';
    const lines = ['您好，想向 Mobius Coffee 預約／詢問：'];
    if (name) lines.push(`姓名：${name}`);
    if (date || time) lines.push(`時間：${date || '待定'} ${time || ''}`.trim());
    if (date || time || name) lines.push(`人數：${people} 位`);
    if (inquiryItems.length) lines.push(`想詢問／預留品項：${inquiryItems.join('、')}`);
    if (note) lines.push(`備註：${note}`);
    return lines.join('\n');
  }

  function updateLineLinks() {
    const s = store.getSettings();
    const reserveLineBtn = document.getElementById('reserveLineBtn');
    if (reserveLineBtn) {
      reserveLineBtn.setAttribute('href', store.buildLineShareUrl(buildCurrentInquiryMessage(), s));
    }
  }

  function initNav() {
    const toggle = document.getElementById('navToggle');
    const nav = document.getElementById('nav');
    if (!toggle || !nav) return;

    const closeNav = () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', () => {
      const next = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', next);
      toggle.setAttribute('aria-expanded', String(next));
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('click', event => {
      if (nav.classList.contains('is-open') && !nav.contains(event.target) && !toggle.contains(event.target)) {
        closeNav();
      }
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) closeNav();
    });
  }

  function renderInquiryTray() {
    const tray = document.getElementById('inquiryTray');
    const chips = document.getElementById('inquiryChips');
    const countBadge = document.getElementById('floatingCount');
    if (chips) {
      chips.innerHTML = inquiryItems.map(item => `
        <span class="inquiry-chip">
          <span>${escapeHtml(item)}</span>
          <button type="button" data-remove-inquiry="${escapeHtml(item)}" aria-label="移除 ${escapeHtml(item)}">×</button>
        </span>
      `).join('');
    }
    if (tray) tray.classList.toggle('hidden', inquiryItems.length === 0);
    if (countBadge) {
      countBadge.textContent = String(inquiryItems.length);
      countBadge.classList.toggle('hidden', inquiryItems.length === 0);
    }
    updateLineLinks();
  }

  function toggleInquiryItem(productName) {
    const exists = inquiryItems.includes(productName);
    inquiryItems = store.saveInquiry(
      exists ? inquiryItems.filter(x => x !== productName) : [...inquiryItems, productName]
    );
    renderInquiryTray();
    renderMenu();
    showToast(exists ? `已從詢問清單移除「${productName}」` : `已加入詢問清單：${productName}（共 ${inquiryItems.length} 項）`);
  }

  function renderRoastMeter(level, label) {
    const n = Math.max(1, Math.min(5, Number(level || 0)));
    if (!label && !n) return '';
    const dots = Array.from({ length: 5 }, (_, i) => `<i class="roast-dot${i < n ? ' is-on' : ''}"></i>`).join('');
    return `<span class="roast-meter" aria-label="焙度 ${escapeHtml(label || '')}">${dots}<span>${escapeHtml(label || '')}</span></span>`;
  }

  function updateFilterCounts(allItems) {
    const counts = { all: allItems.length, coffee: 0, noncoffee: 0, special: 0, beans: 0, dessert: 0 };
    allItems.forEach(item => {
      if (Object.prototype.hasOwnProperty.call(counts, item.category)) counts[item.category] += 1;
    });
    document.querySelectorAll('[data-count-for]').forEach(el => {
      const key = el.dataset.countFor;
      if (Object.prototype.hasOwnProperty.call(counts, key)) el.textContent = String(counts[key]);
    });
  }

  function renderMenu() {
    const grid = document.getElementById('menuGrid');
    if (!grid) return;
    const allItems = store.getMenu();
    updateFilterCounts(allItems);

    const roastBar = document.getElementById('roastFilters');
    if (roastBar) roastBar.classList.toggle('hidden', activeFilter !== 'beans');

    let visible = activeFilter === 'all'
      ? allItems
      : allItems.filter(item => item.category === activeFilter);
    if (activeFilter === 'beans' && activeRoast !== 'all') {
      visible = visible.filter(item => item.roast === activeRoast);
    }
    visibleMenuItems = visible;

    if (!visible.length) {
      grid.innerHTML = '<div class="admin-empty" style="grid-column:1/-1">此分類目前尚無符合條件的供應品項。</div>';
      return;
    }

    grid.innerHTML = visible.map((item, idx) => {
      const added = inquiryItems.includes(item.name);
      const available = item.available !== false;
      const notes = Array.isArray(item.notes) ? item.notes : [];
      const priceLabel = item.priceNote || `NT$ ${Number(item.price || 0)}`;
      const originMeta = [item.origin, item.process, item.weight].filter(Boolean).join(' · ');
      const roastHtml = item.roast ? renderRoastMeter(item.roastLevel, item.roast) : '';
      return `
        <article class="menu-card ${available ? '' : 'is-soldout'}">
          <button type="button" class="menu-card-media" data-menu-preview="${idx}" aria-label="放大檢視：${escapeHtml(item.name)}">
            <img src="${escapeHtml(item.image || 'assets/photos/brand-mug.webp')}" alt="${escapeHtml(item.name)}" loading="lazy" />
            <span class="menu-badge">${escapeHtml(item.badge || item.category)}</span>
            <span class="menu-zoom-hint" aria-hidden="true">↗</span>
            ${available ? '' : '<span class="menu-soldout-tag">今日售完</span>'}
          </button>
          <div class="menu-card-body">
            <div class="menu-card-head">
              <h3>${escapeHtml(item.name)}</h3>
              <span class="menu-price">${escapeHtml(priceLabel)}</span>
            </div>
            ${item.en ? `<p class="menu-en">${escapeHtml(item.en)}</p>` : ''}
            ${(originMeta || roastHtml) ? `<div class="menu-bean-meta">${roastHtml}${originMeta ? `<span class="menu-origin">${escapeHtml(originMeta)}</span>` : ''}</div>` : ''}
            <p class="menu-desc">${escapeHtml(item.description || '')}</p>
            ${notes.length ? `<div class="menu-notes">${notes.map(n => `<span>${escapeHtml(n)}</span>`).join('')}</div>` : ''}
            <button
              type="button"
              class="menu-add-btn ${added ? 'is-added' : ''}"
              data-toggle-product="${escapeHtml(item.name)}"
              ${available ? '' : 'disabled'}
            >${!available ? '暫時售完' : added ? '✓ 已加入詢問清單' : '+ 加入詢問清單'}</button>
          </div>
        </article>
      `;
    }).join('');
  }

  function initMenu() {
    renderMenu();
    document.querySelectorAll('.filter').forEach(btn => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter || 'all';
        if (activeFilter !== 'beans') {
          activeRoast = 'all';
          document.querySelectorAll('.roast-filter').forEach(r => {
            const isAll = r.dataset.roast === 'all';
            r.classList.toggle('is-active', isAll);
            r.setAttribute('aria-pressed', String(isAll));
          });
        }
        document.querySelectorAll('.filter').forEach(other => {
          const active = other === btn;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-pressed', String(active));
        });
        renderMenu();
      });
    });

    document.querySelectorAll('.roast-filter').forEach(btn => {
      btn.addEventListener('click', () => {
        activeRoast = btn.dataset.roast || 'all';
        document.querySelectorAll('.roast-filter').forEach(other => {
          const active = other === btn;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-pressed', String(active));
        });
        renderMenu();
      });
    });

    document.getElementById('menuGrid')?.addEventListener('click', event => {
      const preview = event.target.closest('[data-menu-preview]');
      if (preview && typeof openLightboxWith === 'function') {
        const idx = Number(preview.dataset.menuPreview || 0);
        const mapped = visibleMenuItems.map(item => {
          const meta = [item.roast, item.origin, item.process, item.weight].filter(Boolean).join(' · ');
          const price = item.priceNote || `NT$ ${Number(item.price || 0)}`;
          return {
            src: item.image || 'assets/photos/brand-mug.webp',
            title: `${item.name} — ${price}`,
            category: meta || item.badge || item.category,
            caption: `${item.description || ''}${Array.isArray(item.notes) && item.notes.length ? `（風味：${item.notes.join('／')}）` : ''}`
          };
        });
        openLightboxWith(mapped, idx);
        return;
      }
      const btn = event.target.closest('[data-toggle-product]');
      if (!btn || btn.disabled) return;
      toggleInquiryItem(btn.dataset.toggleProduct);
    });

    document.getElementById('inquiryChips')?.addEventListener('click', event => {
      const btn = event.target.closest('[data-remove-inquiry]');
      if (!btn) return;
      toggleInquiryItem(btn.dataset.removeInquiry);
    });

    document.getElementById('clearInquiryBtn')?.addEventListener('click', () => {
      inquiryItems = store.saveInquiry([]);
      renderInquiryTray();
      renderMenu();
      showToast('已清空詢問清單');
    });
  }

  function renderGallery() {
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;
    grid.innerHTML = store.GALLERY_ITEMS.map((item, idx) => `
      <button type="button" class="gallery-item" data-gallery-index="${idx}" aria-label="檢視照片：${escapeHtml(item.title)}">
        <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" loading="lazy" />
        <span class="gallery-item-overlay">
          <span>${escapeHtml(item.category)}</span>
          <strong>${escapeHtml(item.title)}</strong>
        </span>
      </button>
    `).join('');
  }

  function initLightbox() {
    const box = document.getElementById('lightbox');
    if (!box) return;
    const img = document.getElementById('lightboxImg');
    const cat = document.getElementById('lightboxCat');
    const title = document.getElementById('lightboxTitle');
    const desc = document.getElementById('lightboxDesc');
    const counter = document.getElementById('lightboxCounter');

    const showAt = index => {
      const total = lightboxItems.length || 1;
      lightboxIndex = ((index % total) + total) % total;
      const item = lightboxItems[lightboxIndex];
      if (!item) return;
      img.src = item.src;
      img.alt = item.title;
      cat.textContent = item.category;
      title.textContent = item.title;
      desc.textContent = item.caption;
      counter.textContent = `${lightboxIndex + 1} / ${total}`;
    };

    const open = (items, index) => {
      lightboxItems = Array.isArray(items) && items.length ? items : store.GALLERY_ITEMS;
      showAt(index);
      box.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      box.querySelector('.lightbox-close')?.focus();
    };
    openLightboxWith = open;

    const close = () => {
      box.classList.add('hidden');
      document.body.style.overflow = '';
    };

    document.getElementById('galleryGrid')?.addEventListener('click', event => {
      const btn = event.target.closest('[data-gallery-index]');
      if (!btn) return;
      open(store.GALLERY_ITEMS, Number(btn.dataset.galleryIndex || 0));
    });

    box.addEventListener('click', event => {
      if (event.target.closest('[data-lightbox-close]')) close();
    });
    document.getElementById('lightboxPrev')?.addEventListener('click', () => showAt(lightboxIndex - 1));
    document.getElementById('lightboxNext')?.addEventListener('click', () => showAt(lightboxIndex + 1));

    document.addEventListener('keydown', event => {
      if (box.classList.contains('hidden')) return;
      if (event.key === 'Escape') close();
      else if (event.key === 'ArrowLeft') showAt(lightboxIndex - 1);
      else if (event.key === 'ArrowRight') showAt(lightboxIndex + 1);
    });
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg || '已複製至剪貼簿');
      return true;
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); showToast(successMsg || '已複製至剪貼簿'); }
      catch { showToast('請手動複製內容'); }
      ta.remove();
      return false;
    }
  }

  function validPhone(raw) {
    const digits = String(raw || '').replace(/\D/g, '');
    return digits.length >= 8 && digits.length <= 15;
  }

  function showFeedback(el, type, html) {
    if (!el) return;
    el.className = `form-feedback is-visible is-${type}`;
    el.innerHTML = html;
  }

  async function forwardToGoogleForm(url, fieldMap, payload) {
    const body = new FormData();
    let attached = 0;
    Object.entries(fieldMap || {}).forEach(([key, entryId]) => {
      const cleanId = String(entryId || '').trim();
      if (cleanId && cleanId.startsWith('entry.')) {
        body.append(cleanId, String(payload[key] ?? ''));
        attached += 1;
      }
    });
    if (!attached) return false;
    await fetch(url, { method: 'POST', mode: 'no-cors', body });
    return true;
  }

  function initReservationForm() {
    const form = document.getElementById('reservationForm');
    const status = document.getElementById('reservationStatus');
    const dateInput = document.getElementById('reserveDate');
    if (dateInput) {
      const today = store.todayIsoTaipei();
      dateInput.min = today;
      if (!dateInput.value) dateInput.value = today;
    }
    if (!form) return;

    form.addEventListener('input', updateLineLinks);
    form.addEventListener('change', updateLineLinks);

    form.addEventListener('submit', async event => {
      event.preventDefault();
      const raw = Object.fromEntries(new FormData(form).entries());
      const name = String(raw.name || '').trim();
      const phone = String(raw.phone || '').trim();
      const date = String(raw.date || '').trim();
      const time = String(raw.time || '').trim();
      const people = Number(raw.people || 0);
      const baseNote = String(raw.note || '').trim();
      const today = store.todayIsoTaipei();

      if (!name) return showFeedback(status, 'error', '請填寫您的姓名。');
      if (!validPhone(phone)) return showFeedback(status, 'error', '請填寫正確的聯絡電話（例如 09xx-xxx-xxx）。');
      if (!date || date < today) return showFeedback(status, 'error', '請選擇今日或未來的預約日期。');
      if (!time) return showFeedback(status, 'error', '請選擇預約時段。');
      if (!Number.isFinite(people) || people < 1 || people > 12) return showFeedback(status, 'error', '線上預約人數請填寫 1–12 位，超過請來電洽詢。');

      const combinedNote = [
        inquiryItems.length ? `詢問品項：${inquiryItems.join('、')}` : '',
        baseNote
      ].filter(Boolean).join('｜');

      const settings = store.getSettings();
      let synced = false;
      if (store.isGoogleFormConfigured(settings)) {
        try {
          synced = await forwardToGoogleForm(settings.googleFormUrl, settings.googleFormFields, {
            name, phone, date, time, people, note: combinedNote
          });
        } catch (err) {
          console.warn('Google Form forward failed:', err);
        }
      }

      const record = store.addReservation({
        name, phone, date, time, people, note: combinedNote,
        channel: synced ? 'google-form' : 'local'
      });

      const summary = [
        `【Mobius Coffee 預約確認】`,
        `編號：${record.id}`,
        `姓名：${record.name}`,
        `電話：${record.phone}`,
        `時間：${record.date} ${record.time}`,
        `人數：${record.people} 位`,
        record.note ? `備註：${record.note}` : ''
      ].filter(Boolean).join('\n');

      const lineHref = store.buildLineShareUrl(summary, settings);
      showFeedback(status, 'success', `
        <div>
          <strong>已收到您的預約（編號 ${escapeHtml(record.id)}）</strong><br />
          ${escapeHtml(record.name)} · ${escapeHtml(record.date)} ${escapeHtml(record.time)} · ${record.people} 位
          ${record.note ? `<br />備註：${escapeHtml(record.note)}` : ''}
          <br /><small>${synced ? '已同步傳送至門市預約表單並保留於本機紀錄。' : '已儲存於此裝置預約紀錄，建議點擊下方透過 LINE 傳送給門市確認。'}</small>
        </div>
        <div class="feedback-actions">
          <a class="btn btn-primary btn-sm" href="${escapeHtml(lineHref)}" target="_blank" rel="noopener">透過 LINE 傳送確認</a>
          <button type="button" class="btn btn-ghost btn-sm" data-copy-summary>複製預約摘要</button>
        </div>
      `);
      status.querySelector('[data-copy-summary]')?.addEventListener('click', () => copyText(summary, '已複製預約摘要'));

      form.reset();
      if (dateInput) dateInput.value = today;
      inquiryItems = store.saveInquiry([]);
      renderInquiryTray();
      renderMenu();
      showToast(`預約已登記：${record.id}`);
    });
  }

  function initEventForm() {
    const form = document.getElementById('eventForm');
    const status = document.getElementById('eventStatus');
    const lineBtn = document.getElementById('eventLineBtn');

    lineBtn?.addEventListener('click', () => {
      const url = store.buildLineShareUrl('您好，想詢問 Mobius Coffee「咖啡路人盃」近期場次與報名細節！');
      window.open(url, '_blank', 'noopener');
    });

    if (!form) return;
    form.addEventListener('submit', async event => {
      event.preventDefault();
      const raw = Object.fromEntries(new FormData(form).entries());
      const name = String(raw.eventName || '').trim();
      const phone = String(raw.eventPhone || '').trim();
      const note = String(raw.eventNote || '').trim();

      if (!name) return showFeedback(status, 'error', '請填寫參賽或參加姓名。');
      if (!validPhone(phone)) return showFeedback(status, 'error', '請填寫正確的聯絡電話。');

      const settings = store.getSettings();
      let synced = false;
      if (store.isEventFormConfigured(settings)) {
        try {
          synced = await forwardToGoogleForm(settings.eventFormUrl, settings.eventFormFields, {
            eventName: name, eventPhone: phone, eventTitle: '咖啡路人盃'
          });
        } catch (err) {
          console.warn('Event Google Form forward failed:', err);
        }
      }

      const record = store.addEventRegistration({
        eventTitle: '咖啡路人盃',
        name, phone, note,
        channel: synced ? 'google-form' : 'local'
      });

      const summary = `【Mobius Coffee 咖啡路人盃報名】\n編號：${record.id}\n姓名：${record.name}\n電話：${record.phone}${record.note ? `\n備註：${record.note}` : ''}`;
      showFeedback(status, 'success', `
        <div>
          <strong>報名成功（編號 ${escapeHtml(record.id)}）</strong><br />
          感謝 ${escapeHtml(record.name)} 報名「咖啡路人盃」，我們將於場次確認後與您聯繫。
        </div>
        <div class="feedback-actions">
          <a class="btn btn-primary btn-sm" href="${escapeHtml(store.buildLineShareUrl(summary, settings))}" target="_blank" rel="noopener">LINE 傳送報名紀錄</a>
        </div>
      `);
      form.reset();
      showToast(`活動報名已登記：${record.id}`);
    });
  }

  function initCopyAddress() {
    document.getElementById('copyAddressBtn')?.addEventListener('click', function () {
      copyText(this.dataset.copy || store.getSettings().address, '已複製門市地址');
    });
  }

  function initReveal() {
    const items = Array.from(document.querySelectorAll('.reveal'));
    const revealAllVisibleOrAbove = () => {
      const limit = window.innerHeight + 180;
      items.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= limit) el.classList.add('is-visible');
      });
    };
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '80px 0px 140px 0px' });
    items.forEach(el => observer.observe(el));
    revealAllVisibleOrAbove();
    window.addEventListener('hashchange', () => setTimeout(revealAllVisibleOrAbove, 60));
    window.addEventListener('scroll', revealAllVisibleOrAbove, { passive: true });
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', () => {
        const target = document.querySelector(link.getAttribute('href'));
        target?.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
        setTimeout(revealAllVisibleOrAbove, 120);
      });
    });
  }

  function initFloatingVisibility() {
    const cta = document.getElementById('floatingCta');
    const reserve = document.getElementById('reserve');
    if (!cta || !reserve || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      const inView = entries[0]?.isIntersecting;
      cta.style.opacity = inView ? '0' : '1';
      cta.style.pointerEvents = inView ? 'none' : 'auto';
    }, { threshold: 0.25 });
    observer.observe(reserve);
  }

  function init() {
    applySettings();
    initNav();
    renderInquiryTray();
    initMenu();
    renderGallery();
    initLightbox();
    initReservationForm();
    initEventForm();
    initCopyAddress();
    initReveal();
    initFloatingVisibility();

    window.addEventListener('storage', () => {
      applySettings();
      renderMenu();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
