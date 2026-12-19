'use strict';

const Components = {
    Stars(rating) {
        let html = '<div class="flex items-center gap-0.5" aria-label="Ocena ' + rating + ' na 5">';
        for (let i = 1; i <= 5; i++) {
            if (i <= rating) {
                html += '<svg class="w-4 h-4 text-coral fill-coral" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>';
            } else {
                html += '<svg class="w-4 h-4 text-muted/40 fill-muted/20" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>';
            }
        }
        html += '</div>';
        return html;
    },

    ReviewCard(rev) {
        return `
      <article class="card-surface rounded-2xl p-6 flex flex-col justify-between gap-4 ${rev.wide ? 'md:col-span-2' : ''}">
        <div class="space-y-3.5">
          <div class="flex items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-coral/15 border border-coral/35 flex items-center justify-center font-mono font-bold text-xs text-coral shrink-0">
                ${rev.initials}
              </div>
              <div>
                <div class="flex items-center gap-2 flex-wrap">
                  <h3 class="font-display font-bold text-base text-ink">${rev.name}</h3>
                  <span class="px-2 py-0.5 rounded-md glass-inset text-[10px] font-mono text-muted">Zweryfikowana opinia</span>
                </div>
                <p class="text-xs font-mono text-muted mt-0.5"><span>${rev.date}</span> • <span>${rev.subjectTag}</span></p>
              </div>
            </div>
            <div class="shrink-0">
              ${Components.Stars(rev.rating)}
            </div>
          </div>

          <p class="text-sm text-ink/90 leading-relaxed italic">
            <span>„</span><span>${rev.text}</span><span>”</span>
          </p>
        </div>
      </article>
    `;
    },

    ReviewsSection() {
        const totalCount = DataStore.studentReviews.length;
        return `
      <div class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span class="text-xs font-mono uppercase tracking-wider text-coral">Opinie podopiecznych (${totalCount})</span>
            <h2 class="font-display font-bold text-2xl sm:text-3xl text-ink mt-1">Co mówią uczniowie o wspólnych zajęciach?</h2>
          </div>
          <div class="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl card-surface text-xs font-mono">
            <span class="text-coral font-bold">4.83 / 5.0</span>
            <span class="text-muted">• ${totalCount} zweryfikowanych opinii</span>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          ${DataStore.studentReviews.map((rev) => Components.ReviewCard(rev)).join('')}
        </div>
      </div>
    `;
    },

    ProblemSetCard(set, idx) {
        return `
      <article data-category="${set.category}" class="problem-card stagger-item card-surface rounded-2xl p-6 flex flex-col justify-between gap-6 ${set.featured ? 'border-coral/40' : ''}" style="animation-delay: ${110 + idx * 50}ms;">
        <div class="space-y-3">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <span class="px-2.5 py-1 rounded-lg glass-inset font-mono text-xs text-coral">
              ${set.categoryLabel}
            </span>
            <span class="text-xs font-mono text-muted"><span>${set.pages}</span> • ${set.tasksCount} <span>zadań</span></span>
          </div>

          <h2 class="font-display font-bold text-xl text-ink">${set.title}</h2>
          <p class="text-sm text-muted leading-relaxed">${set.subtitle}</p>

          <div class="flex flex-wrap items-center gap-2 pt-0.5">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg glass-inset text-xs font-mono text-ink/85">
              <span class="w-1.5 h-1.5 rounded-full bg-coral"></span>
              <span>${set.level}</span>
            </span>
            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg glass-inset text-[11px] font-mono text-muted">
              📄 ${set.fileName}
            </span>
            ${set.externalUrl ? `
              <a href="${set.externalUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg glass-inset hover:border-coral/50 text-[11px] font-mono text-coral transition-colors">
                <span>${set.externalLabel || 'Arkusze CKE'} ↗</span>
              </a>
            ` : ''}
          </div>
        </div>

        <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-2 border-t border-white/[0.07]">
          <button type="button" data-preview-latex="${set.id}" class="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl glass-inset hover:border-coral/50 text-xs sm:text-sm font-mono text-ink transition-all cursor-pointer">
            <span>Podgląd zadania LaTeX</span>
          </button>
          <button type="button" data-download-pdf="${set.id}" class="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-coral hover:bg-coralHover text-obsidian font-semibold text-xs sm:text-sm transition-all cursor-pointer">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            <span>Pobierz PDF</span>
          </button>
        </div>
      </article>
    `;
    },

    ExternalResourceCard(res) {
        return `
      <a href="${res.url}" target="_blank" rel="noopener noreferrer" class="card-surface card-interactive rounded-2xl p-5 flex flex-col justify-between gap-4 group">
        <div class="space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <span class="px-2.5 py-1 rounded-lg glass-inset font-mono text-[11px] text-coral">${res.badge}</span>
            <span class="text-xs font-mono text-muted group-hover:text-coral transition-colors">↗</span>
          </div>
          <h3 class="font-display font-bold text-base sm:text-lg text-ink group-hover:text-coral transition-colors">${res.title}</h3>
          <p class="text-xs sm:text-sm text-muted leading-relaxed">${res.description}</p>
        </div>
        <span class="text-xs font-mono text-coral">${res.cta} ↗</span>
      </a>
    `;
    },

    FormulaTopicCard(topic) {
        return `
      <article class="card-surface rounded-2xl p-6 flex flex-col justify-between gap-4">
        <div class="space-y-4">
          <div class="flex items-center justify-between gap-2">
            <h3 class="font-display font-bold text-xl text-ink">${topic.title}</h3>
            <span class="px-2.5 py-1 rounded-lg glass-inset font-mono text-[11px] text-coral shrink-0">${topic.tag}</span>
          </div>
          <p class="text-sm text-muted leading-relaxed">${topic.description}</p>
          <div class="space-y-2.5 pt-1">
            ${topic.formulas.map((f) => `
              <div class="p-3.5 rounded-xl glass-inset space-y-1 overflow-x-auto">
                <div class="text-[11px] font-mono text-muted">${f.label}</div>
                <div class="text-sm">$$${f.tex}$$</div>
              </div>
            `).join('')}
          </div>
        </div>
        ${topic.resourceUrl ? `
          <div class="pt-3 border-t border-white/[0.07]">
            <a href="${topic.resourceUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-xs font-mono text-coral hover:text-coralHover transition-colors">
              <span>${topic.resourceLabel || 'Przejdź do arkuszy (arkusze.pl)'}</span>
              <span>↗</span>
            </a>
          </div>
        ` : ''}
      </article>
    `;
    },

    GalleryCard(photo) {
        return `
      <figure data-lightbox-photo="${photo.id}" class="group card-surface card-interactive rounded-2xl overflow-hidden flex flex-col justify-between cursor-pointer">
        <div class="relative aspect-[4/3] bg-[#101012] overflow-hidden">
          <img
            src="${photo.src}"
            alt="${photo.title}"
            onerror="this.onerror=null;this.src='https://placehold.co/600x450/151516/FF7A59?text=${encodeURIComponent(photo.tag)}';"
            class="w-full h-full object-cover ${photo.objectPos} photo-card-img"
          />
          <div class="absolute top-3 left-3">
            <span class="px-2.5 py-1 rounded-lg bg-[#0C0C0D]/80 backdrop-blur-md border border-white/10 font-mono text-[10px] text-coral">
              <span>${photo.tag}</span>
            </span>
          </div>
        </div>
        <figcaption class="p-4 space-y-1.5 flex-1 flex flex-col justify-between">
          <div>
            <h3 class="font-display font-bold text-sm sm:text-base text-ink group-hover:text-coral transition-colors">
              ${photo.title}
            </h3>
            <p class="text-xs text-muted leading-relaxed mt-1">
              ${photo.description}
            </p>
          </div>
          <span class="inline-block pt-2 text-[11px] font-mono text-coral">Zobacz pełny kadr ↗</span>
        </figcaption>
      </figure>
    `;
    },

    ShortcutCard({ route, label, title, description, footer, spanClass = '', highlight = false }) {
        return `
      <a href="#${route}" data-route="${route}" class="card-surface card-interactive rounded-2xl p-6 flex flex-col justify-between gap-5 group ${spanClass} ${highlight ? 'border-coral/35' : ''}">
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <span class="px-2.5 py-1 rounded-lg ${highlight ? 'bg-coral/15 border border-coral/35' : 'glass-inset'} font-mono text-xs text-coral">${label}</span>
            <span class="${highlight ? 'text-coral' : 'text-muted group-hover:text-coral'} group-hover:translate-x-1 transition-all">→</span>
          </div>
          <h3 class="font-display font-bold text-xl text-ink">${title}</h3>
          <p class="text-sm text-muted leading-relaxed">${description}</p>
        </div>
        <span class="text-xs font-mono text-coral">${footer}</span>
      </a>
    `;
    }
};