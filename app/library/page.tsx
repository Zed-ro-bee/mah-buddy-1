const css = `
.resources-page{min-height:100dvh;background:var(--mb-ink,#141916);color:var(--mb-cloud,#F0F4F0);padding:0 18px 125px;font-family:Inter,system-ui,sans-serif}
.resources-header{height:66px;max-width:940px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(220,240,228,.09)}
.brand-back{display:flex;align-items:center;gap:10px;text-decoration:none;color:inherit}.brand-back>span:last-child{display:flex;flex-direction:column;gap:3px}.brand-back strong{font-size:15px;letter-spacing:-.04em}.brand-back small{font-size:8px;letter-spacing:.16em;color:var(--mb-muted,#A0ACA3);font-weight:800}.brand-mark{width:36px;height:36px;display:grid;place-items:center;border:1px solid var(--mb-border,rgba(155,232,244,.14));background:var(--mb-surface,#1D2922);border-radius:12px;color:var(--mb-cyan,#9BE8F4)}
.upload-top,.text-action{display:inline-flex;align-items:center;justify-content:center;gap:7px;border:1px solid var(--mb-border,rgba(155,232,244,.14));border-radius:12px;background:var(--mb-surface,#1D2922);color:var(--mb-cyan,#9BE8F4);font-size:11px;font-weight:750;padding:10px 12px;text-decoration:none;white-space:nowrap}.hidden-input{display:none}
.resources-hero{position:relative;overflow:hidden;max-width:940px;min-height:230px;margin:26px auto 20px;border:1px solid rgba(155,232,244,.14);border-radius:25px;background:radial-gradient(ellipse at 78% 28%,rgba(77,133,101,.24),transparent 36%),linear-gradient(125deg,#1B2921 0%,#18231D 57%,#21392C 100%);display:flex;align-items:center;padding:clamp(22px,5vw,38px);gap:15px}
.hero-copy{position:relative;z-index:2;max-width:570px}.eyebrow,.section-kicker{display:block;font-size:9px;letter-spacing:.15em;font-weight:850;color:var(--mb-cyan,#9BE8F4)}.eyebrow{display:flex;align-items:center;gap:8px}.eyebrow i{width:6px;height:6px;border-radius:50%;background:var(--mb-cyan,#9BE8F4);box-shadow:0 0 12px var(--mb-cyan,#9BE8F4)}.hero-copy h1{font-size:clamp(32px,6vw,49px);line-height:.98;letter-spacing:-.06em;margin:16px 0 12px;font-weight:780}.hero-copy h1 em{font-style:normal;color:var(--mb-cyan,#9BE8F4)}.hero-copy p{max-width:390px;font-size:12px;line-height:1.75;color:var(--mb-muted,#A0ACA3);margin:0}
.hero-art{position:absolute;right:5%;top:0;bottom:0;width:32%;min-width:170px;display:grid;place-items:center;color:var(--mb-cyan,#9BE8F4);opacity:.88}.art-orbit{position:absolute;border:1px solid rgba(155,232,244,.28);border-radius:50%;transform:rotate(-28deg)}.orbit-one{width:190px;height:100px}.orbit-two{width:135px;height:190px;transform:rotate(36deg);border-color:rgba(155,232,244,.14)}.art-book{width:85px;height:85px;border:1px solid rgba(155,232,244,.34);border-radius:27px;display:grid;place-items:center;background:linear-gradient(145deg,rgba(155,232,244,.16),rgba(25,43,33,.88));box-shadow:0 16px 50px rgba(0,0,0,.2);transform:rotate(-8deg)}.art-star{position:absolute;font-size:24px;color:#d4f7ff}.star-one{top:26%;right:19%}.star-two{bottom:22%;left:13%}.art-chip{position:absolute;bottom:20%;right:7%;font-size:7px;font-weight:850;letter-spacing:.13em;border:1px solid rgba(155,232,244,.24);background:rgba(12,24,18,.65);border-radius:20px;padding:7px 9px}
.search-row{max-width:940px;margin:0 auto 34px;display:flex;gap:10px}.search-box{height:48px;display:flex;align-items:center;gap:11px;flex:1;min-width:0;border:1px solid rgba(155,232,244,.17);background:var(--mb-surface,#1D2922);border-radius:14px;padding:0 14px;color:var(--mb-cyan,#9BE8F4)}.search-box input{width:100%;min-width:0;background:transparent;border:0;outline:0;color:var(--mb-cloud,#F0F4F0);font-size:12px}.search-box input::placeholder{color:var(--mb-subtle,#849188)}.search-box button,.filter-button{border:0;background:transparent;color:var(--mb-muted,#A0ACA3);display:grid;place-items:center}.filter-button{width:48px;flex:0 0 48px;border:1px solid rgba(155,232,244,.17);border-radius:14px;background:var(--mb-surface,#1D2922);color:var(--mb-cyan,#9BE8F4)}
.subject-section,.personal-section,.open-learning,.recent-section{max-width:940px;margin:0 auto 36px}.section-heading{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:15px}.section-heading h2,.tools-copy h2{font-size:clamp(21px,4vw,26px);letter-spacing:-.045em;margin:7px 0 0;font-weight:760}.section-note{font-size:10px;color:var(--mb-muted,#A0ACA3);padding-bottom:3px}.subject-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.subject-card{min-width:0;overflow:hidden;border:1px solid rgba(220,240,228,.09);border-radius:17px;background:linear-gradient(130deg,rgba(35,54,43,.88),rgba(25,36,29,.92));transition:border-color .18s ease,transform .18s ease}.subject-card:hover{border-color:rgba(155,232,244,.27);transform:translateY(-1px)}.subject-main{width:100%;min-width:0;display:flex;align-items:center;gap:11px;text-align:left;border:0;background:transparent;padding:14px 12px;color:inherit}.subject-icon{width:42px;height:42px;flex:0 0 42px;display:grid;place-items:center;border-radius:13px;background:rgba(155,232,244,.10);color:var(--mb-cyan,#9BE8F4)}.subject-card.violet .subject-icon{background:rgba(183,164,255,.12);color:#c4b7ff}.subject-card.amber .subject-icon{background:rgba(255,205,130,.12);color:#ffd18d}.subject-card.blue .subject-icon{background:rgba(116,196,255,.12);color:#8ad5ff}.subject-copy{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1}.subject-copy strong{font-size:12px;font-weight:750}.subject-copy small{font-size:10px;line-height:1.45;color:var(--mb-muted,#A0ACA3)}.subject-arrow{color:var(--mb-subtle,#849188);display:grid;place-items:center}.subject-actions{display:grid;grid-template-columns:1fr;gap:6px;border-top:1px solid rgba(220,240,228,.08);padding:9px 12px 12px}.subject-actions button{display:flex;justify-content:space-between;align-items:center;border:1px solid rgba(155,232,244,.12);border-radius:9px;padding:9px 10px;background:rgba(9,19,14,.2);color:var(--mb-cloud,#F0F4F0);font-size:10px;text-align:left}
.tools-strip{max-width:940px;margin:0 auto 38px;padding:20px;border:1px solid rgba(155,232,244,.14);border-radius:21px;background:linear-gradient(115deg,#1B2B22,#19241D)}.tools-copy h2{font-size:22px}.tools-copy p{font-size:11px;line-height:1.6;color:var(--mb-muted,#A0ACA3);margin:8px 0 16px}.tool-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.tool-card{position:relative;display:flex;flex-direction:column;gap:7px;padding:13px;border:1px solid rgba(155,232,244,.12);border-radius:14px;background:rgba(8,18,12,.2);color:inherit;text-decoration:none;min-width:0}.tool-card>span{width:32px;height:32px;border-radius:10px;background:rgba(155,232,244,.1);color:var(--mb-cyan,#9BE8F4);display:grid;place-items:center}.tool-card b{font-size:12px}.tool-card small{font-size:10px;color:var(--mb-muted,#A0ACA3)}.tool-card>svg{position:absolute;right:12px;top:19px;color:var(--mb-subtle,#849188)}
.library-tabs{display:flex;gap:6px;overflow-x:auto;padding-bottom:12px}.library-tabs button{display:flex;align-items:center;gap:7px;flex:0 0 auto;border:1px solid rgba(220,240,228,.1);border-radius:30px;padding:9px 13px;background:transparent;color:var(--mb-muted,#A0ACA3);font-size:10px;font-weight:750}.library-tabs button.active{background:var(--mb-cyan,#9BE8F4);border-color:var(--mb-cyan,#9BE8F4);color:#10201A}.library-tabs button span{font-size:9px;opacity:.8}.library-list,.saved-panel{border:1px solid rgba(220,240,228,.1);border-radius:18px;background:rgba(25,36,29,.78);overflow:hidden}.note-row{display:flex;align-items:flex-start;gap:12px;padding:15px;border-bottom:1px solid rgba(220,240,228,.07)}.note-row:last-child{border-bottom:0}.file-icon{width:38px;height:38px;flex:0 0 38px;display:grid;place-items:center;border-radius:12px;background:rgba(155,232,244,.09);color:var(--mb-cyan,#9BE8F4)}.note-content{min-width:0;flex:1}.note-content>strong{font-size:12px;display:block;overflow-wrap:anywhere}.note-content>small{display:block;font-size:9px;color:var(--mb-subtle,#849188);margin-top:5px}.note-content p{font-size:10px;line-height:1.6;color:var(--mb-muted,#A0ACA3);margin:8px 0}.note-actions{display:flex;gap:14px;flex-wrap:wrap}.note-actions button{display:inline-flex;align-items:center;gap:5px;border:0;padding:0;background:transparent;color:var(--mb-cyan,#9BE8F4);font-size:10px;font-weight:700}.note-actions .muted-action{color:var(--mb-subtle,#849188)}.saved-intro{display:flex;align-items:center;gap:11px;padding:15px;border-bottom:1px solid rgba(220,240,228,.07)}.saved-icon{width:36px;height:36px;border-radius:11px;display:grid;place-items:center;background:rgba(155,232,244,.1);color:var(--mb-cyan,#9BE8F4)}.saved-intro>div{display:flex;flex-direction:column;gap:4px;flex:1}.saved-intro strong{font-size:12px}.saved-intro small{font-size:10px;color:var(--mb-muted,#A0ACA3)}.saved-intro>b{font-size:11px;color:var(--mb-cyan,#9BE8F4)}
.empty-state{display:flex;flex-direction:column;align-items:center;text-align:center;padding:27px 20px}.empty-state>span{width:46px;height:46px;display:grid;place-items:center;border-radius:15px;background:rgba(155,232,244,.08);color:var(--mb-cyan,#9BE8F4);margin-bottom:11px}.empty-state strong{font-size:12px}.empty-state p{max-width:310px;font-size:10px;line-height:1.65;color:var(--mb-muted,#A0ACA3);margin:7px 0 13px}.empty-state button{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--mb-border,rgba(155,232,244,.14));border-radius:10px;padding:9px 12px;background:var(--mb-surface,#1D2922);color:var(--mb-cyan,#9BE8F4);font-size:10px;font-weight:750}.privacy-note{display:flex;align-items:center;gap:7px;font-size:9px;line-height:1.6;color:var(--mb-subtle,#849188);margin:12px 2px 0}.privacy-note svg{color:var(--mb-cyan,#9BE8F4);flex-shrink:0}
.learning-grid{display:grid;grid-template-columns:1fr;gap:9px}.learning-card{display:flex;align-items:center;gap:12px;padding:13px;border:1px solid rgba(220,240,228,.1);border-radius:15px;background:var(--mb-surface,#1D2922);text-decoration:none;color:inherit}.learning-mark{width:38px;height:38px;flex:0 0 38px;display:grid;place-items:center;border-radius:12px;background:rgba(155,232,244,.1);color:var(--mb-cyan,#9BE8F4);font-weight:850;font-size:16px}.learning-meta{min-width:0;flex:1}.learning-meta small{font-size:8px;letter-spacing:.08em;text-transform:uppercase;color:var(--mb-cyan,#9BE8F4)}.learning-meta strong{display:block;font-size:12px;margin-top:4px}.learning-meta p{font-size:10px;color:var(--mb-muted,#A0ACA3);line-height:1.5;margin:4px 0 0}.learning-card>svg{color:var(--mb-subtle,#849188);flex-shrink:0}.source-note{font-size:9px;line-height:1.5;color:var(--mb-subtle,#849188);margin:10px 2px 0}
.recent-list{border:1px solid rgba(220,240,228,.1);border-radius:16px;background:rgba(25,36,29,.78);overflow:hidden}.recent-row{display:flex;align-items:center;gap:10px;padding:13px;border-bottom:1px solid rgba(220,240,228,.07);color:inherit;text-decoration:none}.recent-row:last-child{border-bottom:0}.recent-icon{width:34px;height:34px;display:grid;place-items:center;border-radius:11px;background:rgba(155,232,244,.08);color:var(--mb-cyan,#9BE8F4)}.recent-row>span:nth-child(2){display:flex;flex-direction:column;gap:5px;min-width:0;flex:1}.recent-row strong{font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.recent-row small{font-size:9px;color:var(--mb-subtle,#849188)}.recent-row>svg{color:var(--mb-subtle,#849188)}.toast{position:fixed;z-index:1100;bottom:100px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:8px;max-width:calc(100% - 28px);padding:12px 15px;border:1px solid var(--mb-border,rgba(155,232,244,.14));border-radius:14px;background:#1d2922;color:var(--mb-cloud,#F0F4F0);box-shadow:0 12px 35px rgba(0,0,0,.3);font-size:11px}.toast svg{color:var(--mb-cyan,#9BE8F4)}
@media(min-width:700px){.resources-page{padding-left:28px;padding-right:28px}.resources-hero{min-height:250px}.subject-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.subject-main{padding:16px}.subject-actions{grid-template-columns:1fr}.tools-strip{display:grid;grid-template-columns:1fr 1.2fr;align-items:center;gap:20px;padding:25px}.tools-copy p{margin-bottom:0}.tool-actions{gap:12px}.learning-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.learning-card{align-items:flex-start}.learning-card>svg{margin-left:auto}.note-row{padding:18px}}
@media(max-width:420px){.resources-page{padding-left:13px;padding-right:13px}.resources-hero{padding:22px 18px;min-height:235px}.hero-copy{max-width:100%}.hero-copy h1{font-size:34px}.hero-copy p{max-width:235px;font-size:11px}.hero-art{right:-42px;opacity:.42}.section-note{display:none}.subject-grid{gap:8px}.subject-main{gap:8px;padding:11px 9px}.subject-icon{width:34px;height:34px;flex-basis:34px;border-radius:11px}.subject-copy strong{font-size:11px}.subject-copy small{font-size:9px}.tools-strip{padding:16px}.tool-actions{gap:7px}.tool-card{padding:10px}.tool-card b{font-size:11px}.section-heading h2{font-size:22px}.upload-top{padding:9px}.upload-top span{display:none}}
@media(prefers-reduced-motion:reduce){.subject-card{transition:none}}

/* Desktop resource workspace refinement */
@media(min-width:1100px){
.resources-page{padding-left:clamp(32px,5vw,76px);padding-right:clamp(32px,5vw,76px);padding-bottom:80px}
.resources-header,.resources-hero,.search-row,.subject-section,.personal-section,.open-learning,.recent-section,.tools-strip{max-width:1180px}
.resources-header{height:76px}
.resources-hero{min-height:310px;margin-top:34px;margin-bottom:26px;border-radius:30px;padding:48px 54px}
.hero-copy{max-width:650px}
.hero-copy h1{font-size:clamp(48px,4.4vw,64px);margin-top:19px}
.hero-copy p{font-size:14px;max-width:470px}
.hero-art{right:7%;width:35%;transform:scale(1.18)}
.search-row{margin-bottom:46px}
.search-box{height:56px;border-radius:16px;padding:0 18px}
.search-box input{font-size:14px}
.filter-button{width:56px;flex-basis:56px;border-radius:16px}
.subject-section,.personal-section,.open-learning,.recent-section{margin-bottom:48px}
.section-heading{margin-bottom:20px}
.section-heading h2,.tools-copy h2{font-size:30px}
.section-kicker{font-size:10px}
.subject-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.subject-main{padding:20px;gap:14px}
.subject-icon{width:48px;height:48px;flex-basis:48px;border-radius:15px}
.subject-copy strong{font-size:14px}
.subject-copy small{font-size:11px}
.subject-actions{padding:12px 16px 16px}
.subject-actions button{font-size:11px;padding:11px 12px}
.tools-strip{padding:32px 36px;border-radius:25px;grid-template-columns:1fr 1fr;gap:36px;margin-bottom:48px}
.tools-copy h2{font-size:29px}
.tools-copy p{font-size:13px;max-width:400px}
.tool-actions{gap:14px}
.tool-card{padding:20px;border-radius:17px;gap:10px}
.tool-card>span{width:40px;height:40px;border-radius:12px}
.tool-card b{font-size:14px}
.tool-card small{font-size:11px}
.library-tabs{gap:9px;padding-bottom:16px}
.library-tabs button{font-size:12px;padding:11px 17px}
.library-list,.saved-panel,.recent-list{border-radius:21px}
.note-row{padding:22px 24px;gap:16px}
.file-icon{width:44px;height:44px;flex-basis:44px;border-radius:14px}
.note-content>strong{font-size:14px}
.note-content>small{font-size:10px}
.note-content p{font-size:12px;max-width:800px}
.note-actions button{font-size:11px}
.saved-intro{padding:20px 24px}
.saved-intro strong{font-size:14px}
.saved-intro small{font-size:11px}
.learning-grid{gap:14px}
.learning-card{padding:20px;border-radius:18px;gap:14px;min-height:128px}
.learning-mark{width:44px;height:44px;flex-basis:44px}
.learning-meta strong{font-size:14px}
.learning-meta p{font-size:11px}
.source-note,.privacy-note{font-size:10px}
.recent-row{padding:17px 20px}
.recent-row strong{font-size:13px}
.recent-row small{font-size:10px}
}
@media(min-width:1450px){
.resources-page{padding-left:7vw;padding-right:7vw}
.resources-header,.resources-hero,.search-row,.subject-section,.personal-section,.open-learning,.recent-section,.tools-strip{max-width:1280px}
.subject-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
}


/* Neat Resources page polish: calm hierarchy, restrained hero, balanced desktop cards */
.resources-page{background:var(--mb-ink,#141916);padding-bottom:110px}
.resources-header{max-width:1120px;height:72px}
.brand-mark{border-radius:11px}
.resources-hero{max-width:1120px;min-height:220px;margin:28px auto 24px;padding:34px 38px;border-radius:24px;background:linear-gradient(112deg,#1c2a22 0%,#1a251e 72%,#203329 100%);border-color:rgba(155,232,244,.12)}
.hero-copy h1{font-size:clamp(34px,4.1vw,48px);line-height:1.04;letter-spacing:-.055em;margin:13px 0 10px}
.hero-copy p{max-width:440px;font-size:12px;line-height:1.7}
.hero-art{opacity:.45;right:4%;transform:scale(.88)}
.art-book{box-shadow:none;background:rgba(155,232,244,.06)}
.search-row,.subject-section,.personal-section,.open-learning,.recent-section,.tools-strip{max-width:1120px}
.search-row{margin-bottom:38px}
.search-box,.filter-button{background:#1a241e;border-color:rgba(220,240,228,.11)}
.section-heading{margin-bottom:17px}
.section-heading h2{font-size:25px;letter-spacing:-.04em}
.section-kicker{font-size:9px;letter-spacing:.13em}
.subject-grid{gap:12px}
.subject-card{background:#1a241e;border-color:rgba(220,240,228,.08);border-radius:16px}
.subject-card:hover{transform:none;background:#1d2a22;border-color:rgba(155,232,244,.25)}
.subject-main{padding:16px}
.subject-icon{width:40px;height:40px;flex-basis:40px;border-radius:12px}
.subject-copy strong{font-size:13px}
.subject-copy small{font-size:10px}
.subject-arrow{width:28px;height:28px;border-radius:9px;background:rgba(220,240,228,.04)}
.tools-strip{background:#1a251e;border-color:rgba(220,240,228,.09);padding:24px 28px;border-radius:20px}
.tools-copy h2{font-size:25px}
.tools-copy p{font-size:11px}
.tool-card{background:rgba(10,20,14,.24);border-color:rgba(220,240,228,.1);border-radius:14px}
.tool-card>span{border-radius:10px}
.personal-section,.open-learning,.recent-section{margin-bottom:40px}
.library-tabs button{background:rgba(220,240,228,.025);border-color:rgba(220,240,228,.09)}
.library-tabs button.active{background:var(--mb-cyan,#9BE8F4);border-color:var(--mb-cyan,#9BE8F4)}
.library-list,.saved-panel,.recent-list{background:#1a241e;border-color:rgba(220,240,228,.09);border-radius:17px}
.note-row{padding:17px 19px}
.note-content p{max-width:760px}
.learning-card{background:#1a241e;border-color:rgba(220,240,228,.09);border-radius:15px}
.learning-card:hover,.recent-row:hover{border-color:rgba(155,232,244,.22);background:#1d2a22}
.recent-list{overflow:hidden}
.text-action,.upload-top{border-radius:11px;background:#1a241e}
.empty-state{padding:32px 20px}
@media(min-width:700px){
 .resources-hero{min-height:250px;padding:38px 42px}
 .hero-copy h1{font-size:clamp(42px,4.2vw,54px)}
 .subject-main{padding:18px}
 .tools-strip{padding:28px 32px}
 .learning-card{min-height:120px}
}
@media(min-width:1100px){
 .resources-header{height:78px}
 .resources-hero{min-height:270px;margin-top:32px;margin-bottom:26px;padding:42px 48px}
 .hero-copy h1{font-size:56px}
 .hero-copy p{font-size:13px}
 .hero-art{transform:scale(.95)}
 .search-row{margin-bottom:42px}
 .section-heading h2{font-size:28px}
 .subject-grid{gap:14px}
 .subject-main{padding:20px}
 .subject-icon{width:46px;height:46px;flex-basis:46px}
 .tools-strip{padding:30px 34px}
 .note-row{padding:20px 23px}
 .learning-card{padding:18px}
}
@media(max-width:560px){
 .resources-hero{min-height:218px;padding:24px 20px}
 .hero-copy h1{font-size:34px}
 .hero-copy p{max-width:245px}
 .hero-art{right:-48px;opacity:.22;transform:scale(.7)}
 .subject-grid{grid-template-columns:1fr}
 .subject-main{padding:13px}
 .tools-strip{padding:17px}
 .tools-copy h2{font-size:22px}
 .section-heading h2{font-size:22px}
}

`;
const css = \`
.resources-page{min-height:100dvh;background:var(--mb-ink,#141916);color:var(--mb-cloud,#F0F4F0);padding:0 20px 110px;font-family:Inter,system-ui,sans-serif}
.resources-header{height:66px;max-width:920px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(220,240,228,.08)}
.brand-back{display:flex;align-items:center;gap:10px;text-decoration:none;color:inherit}.brand-back>span:last-child{display:flex;flex-direction:column;gap:3px}.brand-back strong{font-size:15px;letter-spacing:-.04em}.brand-back small{font-size:8px;letter-spacing:.14em;color:var(--mb-muted,#A0ACA3);font-weight:750}.brand-mark{width:34px;height:34px;display:grid;place-items:center;border:1px solid rgba(155,232,244,.14);background:#1c2821;border-radius:11px;color:var(--mb-cyan,#9BE8F4)}
.upload-top,.upload-primary,.text-action{display:inline-flex;align-items:center;justify-content:center;gap:7px;border:1px solid rgba(155,232,244,.16);border-radius:11px;background:#1c2821;color:var(--mb-cloud,#F0F4F0);font-size:11px;font-weight:700;padding:10px 13px;text-decoration:none;white-space:nowrap}.upload-primary{background:var(--mb-cyan,#9BE8F4);color:#10201a;border-color:transparent}.hidden-input{display:none}
.resources-intro{max-width:920px;margin:42px auto 26px;display:flex;align-items:flex-end;justify-content:space-between;gap:20px}.intro-heading h1{font-size:clamp(34px,5vw,48px);letter-spacing:-.06em;line-height:1;margin:12px 0 9px;font-weight:760}.intro-heading p{font-size:12px;color:var(--mb-muted,#A0ACA3);line-height:1.6;margin:0}.section-kicker{display:block;font-size:9px;letter-spacing:.14em;font-weight:800;color:var(--mb-cyan,#9BE8F4)}
.search-row{max-width:920px;margin:0 auto 36px;display:flex;gap:9px}.search-box{height:46px;display:flex;align-items:center;gap:10px;flex:1;min-width:0;border:1px solid rgba(220,240,228,.1);background:#1a241e;border-radius:12px;padding:0 13px;color:var(--mb-muted,#A0ACA3)}.search-box input{width:100%;min-width:0;background:transparent;border:0;outline:0;color:var(--mb-cloud,#F0F4F0);font-size:12px}.search-box input::placeholder{color:#7f8c83}.search-box button,.filter-button{border:0;background:transparent;color:var(--mb-muted,#A0ACA3);display:grid;place-items:center}.filter-button{width:46px;flex:0 0 46px;border:1px solid rgba(220,240,228,.1);border-radius:12px;background:#1a241e;color:var(--mb-cyan,#9BE8F4)}
.subject-section,.personal-section,.open-learning,.recent-section,.study-tools{max-width:920px;margin:0 auto 38px}.section-heading{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:15px}.section-heading h2{font-size:24px;letter-spacing:-.045em;margin:7px 0 0;font-weight:740}.section-note{font-size:10px;color:var(--mb-muted,#A0ACA3);padding-bottom:3px}
.subject-list{border-top:1px solid rgba(220,240,228,.1)}.subject-row{border-bottom:1px solid rgba(220,240,228,.1)}.subject-main{width:100%;display:flex;align-items:center;gap:13px;text-align:left;border:0;background:transparent;padding:15px 5px;color:inherit}.subject-main:hover{background:rgba(220,240,228,.025)}.subject-number{width:22px;color:#6f7e73;font-size:9px;font-variant-numeric:tabular-nums}.subject-icon{width:38px;height:38px;flex:0 0 38px;display:grid;place-items:center;border-radius:11px;background:rgba(155,232,244,.08);color:var(--mb-cyan,#9BE8F4)}.subject-row.violet .subject-icon{color:#c4b7ff;background:rgba(183,164,255,.1)}.subject-row.amber .subject-icon{color:#ffd18d;background:rgba(255,205,130,.1)}.subject-row.blue .subject-icon{color:#8ad5ff;background:rgba(116,196,255,.1)}.subject-copy{display:flex;flex-direction:column;gap:4px;min-width:0;flex:1}.subject-copy strong{font-size:13px;font-weight:700}.subject-copy small{font-size:10px;color:var(--mb-muted,#A0ACA3)}.subject-arrow{color:#7f8c83;display:grid;place-items:center}.subject-actions{display:flex;gap:8px;flex-wrap:wrap;padding:0 5px 13px 40px}.subject-actions button{display:inline-flex;align-items:center;gap:8px;border:1px solid rgba(155,232,244,.13);border-radius:9px;padding:9px 11px;background:#1a241e;color:var(--mb-cloud,#F0F4F0);font-size:10px}
.study-tools{padding-top:4px}.tool-links{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.tool-links>a{display:flex;align-items:center;gap:11px;min-width:0;padding:14px;border:1px solid rgba(220,240,228,.1);border-radius:14px;background:#1a241e;color:inherit;text-decoration:none}.tool-symbol{width:35px;height:35px;display:grid;place-items:center;border-radius:10px;background:rgba(155,232,244,.08);color:var(--mb-cyan,#9BE8F4);flex-shrink:0}.tool-links>a>span:nth-child(2){display:flex;flex-direction:column;gap:4px;flex:1;min-width:0}.tool-links strong{font-size:12px}.tool-links small{font-size:10px;color:var(--mb-muted,#A0ACA3)}.tool-links>a>svg{color:#7f8c83}
.library-tabs{display:flex;gap:6px;overflow-x:auto;padding-bottom:12px}.library-tabs button{display:flex;align-items:center;gap:7px;flex:0 0 auto;border:1px solid rgba(220,240,228,.1);border-radius:9px;padding:9px 12px;background:transparent;color:var(--mb-muted,#A0ACA3);font-size:10px;font-weight:700}.library-tabs button.active{background:rgba(155,232,244,.12);border-color:rgba(155,232,244,.35);color:var(--mb-cyan,#9BE8F4)}.library-tabs button span{font-size:9px;opacity:.8}.library-list{border-top:1px solid rgba(220,240,228,.1);border-bottom:1px solid rgba(220,240,228,.1)}.note-row{display:flex;align-items:flex-start;gap:12px;padding:15px 5px;border-bottom:1px solid rgba(220,240,228,.07)}.note-row:last-child{border-bottom:0}.file-icon{width:34px;height:34px;flex:0 0 34px;display:grid;place-items:center;border-radius:10px;background:rgba(155,232,244,.07);color:var(--mb-cyan,#9BE8F4)}.note-content{min-width:0;flex:1}.note-content>strong{font-size:12px;display:block;overflow-wrap:anywhere}.note-content>small{display:block;font-size:9px;color:#849188;margin-top:5px}.note-content p{font-size:10px;line-height:1.6;color:var(--mb-muted,#A0ACA3);margin:8px 0}.note-actions{display:flex;gap:14px;flex-wrap:wrap}.note-actions button{display:inline-flex;align-items:center;gap:5px;border:0;padding:0;background:transparent;color:var(--mb-cyan,#9BE8F4);font-size:10px;font-weight:700}.note-actions .muted-action{color:#849188}.saved-intro{display:flex;align-items:center;gap:10px;padding:14px 5px;border-bottom:1px solid rgba(220,240,228,.08)}.saved-intro>div{display:flex;flex-direction:column;gap:4px;flex:1}.saved-intro strong{font-size:12px}.saved-intro small{font-size:10px;color:var(--mb-muted,#A0ACA3)}.saved-intro>b{font-size:11px;color:var(--mb-cyan,#9BE8F4)}
.empty-state{display:flex;flex-direction:column;align-items:center;text-align:center;padding:28px 20px}.empty-state>span{width:42px;height:42px;display:grid;place-items:center;border-radius:13px;background:rgba(155,232,244,.08);color:var(--mb-cyan,#9BE8F4);margin-bottom:10px}.empty-state strong{font-size:12px}.empty-state p{max-width:310px;font-size:10px;line-height:1.65;color:var(--mb-muted,#A0ACA3);margin:7px 0 12px}.empty-state button{display:inline-flex;align-items:center;gap:6px;border:1px solid rgba(155,232,244,.15);border-radius:9px;padding:9px 12px;background:#1a241e;color:var(--mb-cyan,#9BE8F4);font-size:10px;font-weight:700}.privacy-note{display:flex;align-items:center;gap:7px;font-size:9px;line-height:1.6;color:#849188;margin:12px 2px 0}.privacy-note svg{color:var(--mb-cyan,#9BE8F4);flex-shrink:0}
.learning-list{border-top:1px solid rgba(220,240,228,.1)}.learning-card{display:flex;align-items:center;gap:12px;padding:13px 5px;border-bottom:1px solid rgba(220,240,228,.1);text-decoration:none;color:inherit}.learning-mark{width:34px;height:34px;flex:0 0 34px;display:grid;place-items:center;border-radius:10px;background:rgba(155,232,244,.08);color:var(--mb-cyan,#9BE8F4);font-weight:800;font-size:15px}.learning-meta{min-width:0;flex:1}.learning-meta strong{display:block;font-size:12px}.learning-meta small{display:block;font-size:10px;line-height:1.5;color:var(--mb-muted,#A0ACA3);margin-top:4px}.learning-card>svg{color:#849188;flex-shrink:0}.source-note{font-size:9px;line-height:1.5;color:#849188;margin:9px 2px 0}
.recent-list{border-top:1px solid rgba(220,240,228,.1)}.recent-row{display:flex;align-items:center;gap:10px;padding:13px 5px;border-bottom:1px solid rgba(220,240,228,.1);color:inherit;text-decoration:none}.recent-row>span{display:flex;flex-direction:column;gap:5px;min-width:0;flex:1}.recent-row strong{font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.recent-row small{font-size:9px;color:#849188}.recent-row>svg{color:#849188}.toast{position:fixed;z-index:1100;bottom:100px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:8px;max-width:calc(100% - 28px);padding:12px 15px;border:1px solid rgba(155,232,244,.15);border-radius:12px;background:#1d2922;color:var(--mb-cloud,#F0F4F0);box-shadow:0 12px 35px rgba(0,0,0,.3);font-size:11px}.toast svg{color:var(--mb-cyan,#9BE8F4)}
@media(min-width:760px){.resources-page{padding-left:32px;padding-right:32px}.resources-intro,.search-row,.subject-section,.personal-section,.open-learning,.recent-section,.study-tools{max-width:920px}.resources-intro{margin-top:54px}.intro-heading h1{font-size:52px}.intro-heading p{font-size:13px}.search-row{margin-bottom:46px}.section-heading h2{font-size:27px}.subject-main{padding:17px 8px}.subject-icon{width:42px;height:42px;flex-basis:42px}.subject-copy strong{font-size:14px}.subject-copy small{font-size:11px}.tool-links>a{padding:17px}.tool-links strong{font-size:13px}.note-row{padding:18px 8px}.note-content>strong{font-size:13px}.note-content p{font-size:11px}.learning-card{padding:15px 8px}.learning-meta strong{font-size:13px}}
@media(max-width:520px){.resources-page{padding-left:15px;padding-right:15px}.resources-intro{align-items:flex-start;margin-top:30px}.intro-heading h1{font-size:36px}.intro-heading p{max-width:230px;font-size:11px}.upload-primary{padding:9px 10px;font-size:10px}.section-heading h2{font-size:22px}.section-note{display:none}.tool-links{grid-template-columns:1fr}.tool-links>a{padding:12px}.subject-main{gap:9px;padding:13px 2px}.subject-number{width:18px}.subject-icon{width:34px;height:34px;flex-basis:34px}.subject-copy strong{font-size:12px}.subject-copy small{font-size:9px}.subject-actions{padding-left:27px}.subject-actions button{padding:8px 9px}.text-action{padding:9px 10px}.section-heading{align-items:center}}
@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}
\`;
