/**
 * Interactive 6-step Website Project Planner (EN / AR / TR).
 * Editable, copyable brief with zero invented pricing or timelines.
 */

const COPY = {
  en: {
    stepOf: 'Step', back: 'Back', next: 'Next step', finish: 'View brief',
    copy: 'Copy brief', copied: 'Brief copied.', reset: 'Start over',
    title: 'Your website brief',
    note: 'No fixed price or delivery date is estimated automatically. Share this brief when contacting TAB to discuss scope.',
    steps: [
      { key: 'business', q: 'What kind of business is the website for?', multi: false, opts: ['Restaurant or cafe', 'Clinic or healthcare', 'Local service', 'Retail / product brand', 'Studio or portfolio', 'Other'] },
      { key: 'goal', q: 'What is the primary goal?', multi: false, opts: ['Explain services clearly', 'Generate direct inquiries', 'Present a menu or catalog', 'Build credibility & trust', 'Launch a new brand online'] },
      { key: 'pages', q: 'Which pages or sections do you need?', multi: true, opts: ['Home', 'About', 'Services / Menu', 'Showcase / Work', 'FAQ', 'Contact / Location'] },
      { key: 'features', q: 'Any specific features?', multi: true, opts: ['Multilingual (EN / AR / TR)', 'Custom industry illustrations', 'Filterable menu / catalog', 'RTL Arabic layout', 'Not sure yet'] },
      { key: 'content', q: 'Content and visuals status?', multi: false, opts: ['Ready to share', 'Partially ready', 'Need custom visuals & structuring', 'Starting from scratch'] },
      { key: 'pace', q: 'Preferred timeline?', multi: false, opts: ['As soon as scope is clear', 'Within 1–2 months', 'Flexible / planning ahead', 'Still exploring'] }
    ]
  },
  ar: {
    stepOf: 'الخطوة', back: 'رجوع', next: 'التالي', finish: 'عرض الملخص',
    copy: 'نسخ الملخص', copied: 'تم نسخ الملخص.', reset: 'البدء من جديد',
    title: 'ملخص موقعك الإلكتروني',
    note: 'لا يتم تقدير سعر أو مدة ثابتة تلقائياً. شارك هذا الملخص عند التواصل لمناقشة النطاق.',
    steps: [
      { key: 'business', q: 'ما نوع النشاط التجاري؟', multi: false, opts: ['مطعم أو مقهى', 'عيادة أو رعاية صحية', 'خدمة محلية', 'متجر أو علامة منتجات', 'استوديو أو أعمال', 'آخر'] },
      { key: 'goal', q: 'ما الهدف الأساسي من الموقع؟', multi: false, opts: ['شرح الخدمات بوضوح', 'استقبال استفسارات مباشرة', 'عرض قائمة أو كتالوج', 'بناء الثقة والمصداقية', 'إطلاق نشاط جديد'] },
      { key: 'pages', q: 'ما الصفحات أو الأقسام المطلوبة؟', multi: true, opts: ['الرئيسية', 'من نحن', 'الخدمات / القائمة', 'المعرض / الأعمال', 'الأسئلة الشائعة', 'التواصل / الموقع'] },
      { key: 'features', q: 'هل توجد ميزات محددة؟', multi: true, opts: ['تعدد اللغات (EN / AR / TR)', 'رسومات/صور مخصصة للمجال', 'قائمة قابلة للتصفية', 'دعم عربي RTL', 'غير متأكد بعد'] },
      { key: 'content', q: 'حالة المحتوى والصور حالياً؟', multi: false, opts: ['جاهز للمشاركة', 'جاهز جزئياً', 'نحتاج صوراً مخصصة وتنظيماً', 'نبدأ من الصفر'] },
      { key: 'pace', q: 'الوتيرة المفضلة؟', multi: false, opts: ['فور وضوح النطاق', 'خلال شهر إلى شهرين', 'مرن / تخطيط مسبق', 'ما زلنا نستكشف'] }
    ]
  },
  tr: {
    stepOf: 'Adım', back: 'Geri', next: 'Sonraki', finish: 'Özeti gör',
    copy: 'Özeti kopyala', copied: 'Özet kopyalandı.', reset: 'Baştan başla',
    title: 'Web sitesi özetiniz',
    note: 'Otomatik olarak sabit fiyat veya teslim tarihi verilmez. Kapsamı konuşmak için bu özeti paylaşabilirsiniz.',
    steps: [
      { key: 'business', q: 'Web sitesi hangi tür işletme için?', multi: false, opts: ['Restoran veya kafe', 'Klinik veya sağlık', 'Yerel hizmet', 'Perakende / ürün markası', 'Stüdyo veya portfolyo', 'Diğer'] },
      { key: 'goal', q: 'Temel hedef nedir?', multi: false, opts: ['Hizmetleri net anlatmak', 'Doğrudan talep almak', 'Menü veya katalog sunmak', 'Güven oluşturmak', 'Yeni bir marka başlatmak'] },
      { key: 'pages', q: 'Hangi sayfalar veya bölümler gerekli?', multi: true, opts: ['Ana sayfa', 'Hakkımızda', 'Hizmetler / Menü', 'Vitrin / Çalışmalar', 'SSS', 'İletişim / Konum'] },
      { key: 'features', q: 'Özel bir özellik var mı?', multi: true, opts: ['Çok dilli (EN / AR / TR)', 'Sektöre özel illüstrasyonlar', 'Filtrelenebilir menü', 'RTL Arapça düzen', 'Henüz emin değilim'] },
      { key: 'content', q: 'İçerik ve görseller ne durumda?', multi: false, opts: ['Paylaşılmaya hazır', 'Kısmen hazır', 'Özel görsel ve düzen gerekli', 'Sıfırdan başlıyoruz'] },
      { key: 'pace', q: 'Tercih edilen tempo?', multi: false, opts: ['Kapsam netleşince', '1–2 ay içinde', 'Esnek / planlı', 'Halen araştırıyoruz'] }
    ]
  }
};

export function initPlanner() {
  const shell = document.getElementById('planner-shell');
  if (!shell) return;
  const lang = (document.documentElement.lang || 'en').slice(0, 2);
  const c = COPY[lang] || COPY.en;
  let idx = 0;
  let done = false;
  const state = { business: null, goal: null, pages: [], features: [], content: null, pace: null };

  const render = () => {
    if (done) {
      shell.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
          <h3 style="margin:0;">${c.title}</h3>
          <button type="button" class="btn btn-ghost" id="pl-reset">${c.reset}</button>
        </div>
        <div class="brief-box">
          ${c.steps.map((s, i) => {
            const v = state[s.key];
            const txt = Array.isArray(v) ? (v.length ? v.join(', ') : '—') : (v || '—');
            return `<div class="brief-row"><div><strong>${s.q}</strong></div><div>${txt} <button type="button" class="btn btn-ghost" data-edit="${i}" style="padding:2px 8px;font-size:0.78rem;">${c.back}</button></div></div>`;
          }).join('')}
        </div>
        <p style="font-size:0.86rem;color:var(--ink-muted);margin:0 0 18px;">${c.note}</p>
        <div class="planner-nav">
          <button type="button" class="btn btn-primary" id="pl-copy">${c.copy}</button>
          <span id="pl-msg" role="status" style="font-size:0.86rem;font-weight:600;color:var(--indigo);"></span>
        </div>`;
      return;
    }

    const s = c.steps[idx];
    const pct = ((idx + 1) / c.steps.length) * 100;
    const val = state[s.key];
    shell.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:0.86rem;font-weight:700;color:var(--indigo);">${c.stepOf} ${idx + 1} / ${c.steps.length}</span>
        <button type="button" class="btn btn-ghost" id="pl-reset">${c.reset}</button>
      </div>
      <div class="planner-progress"><div class="planner-progress-fill" style="width:${pct}%;"></div></div>
      <h3 style="font-size:clamp(1.25rem,2vw,1.6rem);margin:0;">${s.q}</h3>
      <div class="planner-opts">
        ${s.opts.map((o) => {
          const sel = s.multi ? val.includes(o) : val === o;
          return `<button type="button" class="planner-opt${sel ? ' selected' : ''}" data-opt="${o.replace(/"/g, '&quot;')}" aria-pressed="${sel}"><span>${o}</span><span>${sel ? '✓' : ''}</span></button>`;
        }).join('')}
      </div>
      <div class="planner-nav">
        <button type="button" class="btn btn-secondary" id="pl-back"${idx === 0 ? ' disabled' : ''}>${c.back}</button>
        <button type="button" class="btn btn-primary" id="pl-next">${idx === c.steps.length - 1 ? c.finish : c.next}</button>
      </div>`;
  };

  shell.addEventListener('click', (e) => {
    const opt = e.target.closest('.planner-opt');
    if (opt) {
      const s = c.steps[idx];
      const v = opt.dataset.opt;
      if (s.multi) {
        const arr = state[s.key];
        const pos = arr.indexOf(v);
        if (pos >= 0) arr.splice(pos, 1);
        else arr.push(v);
      } else {
        state[s.key] = v;
      }
      render();
      return;
    }
    if (e.target.closest('#pl-back') && idx > 0) { idx -= 1; render(); return; }
    if (e.target.closest('#pl-next')) {
      if (idx < c.steps.length - 1) idx += 1;
      else done = true;
      render();
      return;
    }
    const ed = e.target.closest('[data-edit]');
    if (ed) { done = false; idx = Number(ed.dataset.edit) || 0; render(); return; }
    if (e.target.closest('#pl-reset')) {
      idx = 0; done = false;
      Object.assign(state, { business: null, goal: null, pages: [], features: [], content: null, pace: null });
      render();
      return;
    }
    if (e.target.closest('#pl-copy')) {
      const text = [c.title, ...c.steps.map((s) => `${s.q}: ${Array.isArray(state[s.key]) ? state[s.key].join(', ') : (state[s.key] || '—')}`), c.note].join('\n');
      const show = () => { const m = document.getElementById('pl-msg'); if (m) m.textContent = c.copied; };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(show).catch(() => { show(); });
      } else { show(); }
    }
  });

  render();
}
