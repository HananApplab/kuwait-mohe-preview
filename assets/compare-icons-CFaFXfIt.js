import{c as e,i as t,n,o as r,r as i,t as a}from"./Icon-BSTKA41T.js";var o=e(r(),1),s=t(),c=`// Builds src/components/iconsBold.ts from the Solar icon set (Bold style, CC BY 4.0, by 480 Design), so only the
// icons the site uses ship. Run \`node tools/gen-bold-icons.mjs\` after editing MAP. Keys are the site's icon names.
import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const set = JSON.parse(readFileSync(require.resolve('@iconify-json/solar/icons.json'), 'utf8'))
// A 'ph:' value takes the glyph from Phosphor (MIT) where Solar has none (13 Dec 2026: a headset with a mic)
const ph = JSON.parse(readFileSync(require.resolve('@iconify-json/ph/icons.json'), 'utf8'))
const MAP = {
  'grid-view': 'widget-bold',
  // 13 Dec 2026: Scholarship services page
  'share-08': 'share-bold',
  'user-remove-01': 'user-minus-rounded-bold',
  // 13 Dec 2026 (Hanan: "a generic headphone with mic icon… wherever there's contact us")
  'customer-support': 'ph:headset-fill',
  'calendar-03': 'calendar-bold',
  'file-validation': 'document-text-bold',
  'universal-access': 'accessibility-bold',
  'mortarboard-01': 'square-academic-cap-bold',
  'smart-phone-01': 'smartphone-bold',
  'megaphone-01': 'megaphone-bold',
  'wallet-01': 'wallet-bold',
  'certificate-01': 'diploma-bold',
  // 13 Dec 2026: icon tiles on the service details page
  'clock-01': 'clock-circle-bold',
  'file-01': 'document-text-bold',
  'sparkles': 'stars-bold',
  // 13 Dec 2026, later (Hanan: "use fill icon across the site pls… maintain consistency"): every other registry name
  'arrow-down-01': 'alt-arrow-down-bold',
  'arrow-left-01': 'alt-arrow-left-bold',
  'arrow-right-01': 'alt-arrow-right-bold',
  'arrow-up-01': 'alt-arrow-up-bold',
  'arrow-right-02': 'arrow-right-bold',
  'arrow-up-right-01': 'arrow-right-up-bold',
  'bubble-chat': 'chat-round-dots-bold',
  'checkmark-badge-01': 'verified-check-bold',
  pin: 'map-point-bold',
  'compass-01': 'compass-bold',
  'pencil-edit-02': 'pen-new-square-bold',
  'book-open-01': 'book-2-bold',
  'call-02': 'phone-bold',
  'download-01': 'download-minimalistic-bold',
  'download-04': 'download-bold',
  'mail-01': 'letter-bold',
  computer: 'monitor-bold',
  teaching: 'ph:chalkboard-teacher-fill',
  'computer-settings': 'monitor-cog-bold',
  'tick-02': 'check-bold',
  'cancel-01': 'close-bold',
  'login-01': 'login-2-bold',
  'globe-02': 'globe-bold',
  'menu-01': 'hamburger-menu-bold',
  'search-01': 'rounded-magnifer-bold',
  'play-circle': 'play-circle-bold',
  'list-view': 'list-bold',
  sent: 'ph:paper-plane-tilt-fill',
  'file-search': 'file-search-bold',
  'file-edit': 'file-pen-bold',
  'justice-scale-01': 'justice-scale-bold',
  'pdf-01': 'ph:file-pdf-fill',
  'information-circle': 'info-circle-bold',
  'home-01': 'home-bold',
  'sorting-05': 'sort-vertical-bold',
  'briefcase-01': 'case-round-bold',
  pause: 'pause-bold',
  play: 'play-bold',
  'filter-horizontal': 'tuning-2-bold',
  // the spinner (also the static 'pending' mark on the stage cards): Phosphor's filled spinner, still turns
  'loading-03': 'ph:spinner-gap-fill',
  // 13 Dec 2026, later: one tag icon per section
  university: 'ph:bank-fill',
  laptop: 'laptop-bold',
  route: 'routing-2-bold',
  analytics: 'chart-2-bold',
  news: 'ph:newspaper-fill',
  // 14 Dec 2026 (Hanan, on the Nawwar panel: "check if we are using the icon pack discussed in this session"): its icons
  'mic-01': 'microphone-bold',
  'arrow-up-02': 'arrow-up-bold',
  'thumbs-up': 'like-bold',
  'thumbs-down': 'dislike-bold',
  'minus-sign': 'ph:minus-bold',
  'volume-high': 'volume-loud-bold',
  'volume-mute-02': 'volume-cross-bold',
  stop: 'stop-bold',
  'link-square-02': 'link-round-bold',
  'security-check': 'shield-check-bold',
  keyboard: 'keyboard-bold',
  'video-01': 'user-speak-rounded-bold',
  // 15 Dec 2026 (Hanan: "use the previous icon but gold", then "fill icon!"): no Solar or Phosphor glyph draws this
  // shape, so it is Hugeicons' own HierarchyCircle01 with its three nodes filled and its connector kept as a line
  'hierarchy-circle-01': 'huge-filled:HierarchyCircle01Icon',
}
// 'huge-filled:<Hugeicons export>': the stroke icon with its closed shapes (paths ending in Z) filled and the open
// paths stroked at 2, for a name that has no filled glyph anywhere else
const hugeFilled = async (exp) => {
  const mod = await import('@hugeicons/core-free-icons')
  const parts = mod[exp]
  if (!parts) throw new Error(\`No Hugeicons \${exp}\`)
  return parts
    .map(([tag, a]) =>
      /Z\\s*$/.test(a.d)
        ? \`<\${tag} fill="currentColor" d="\${a.d}"/>\`
        : \`<\${tag} fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="\${a.d}"/>\`,
    )
    .join('')
}
const out = {}
for (const [name, ref] of Object.entries(MAP)) {
  if (ref.startsWith('huge-filled:')) {
    out[name] = { body: await hugeFilled(ref.slice(12)), size: 24 }
    continue
  }
  const [src, key] = ref.startsWith('ph:') ? [ph, ref.slice(3)] : [set, ref]
  const icon = src.icons[key]
  if (!icon) throw new Error(\`No icon \${ref}\`)
  out[name] = { body: icon.body, size: icon.width ?? src.width ?? 24 }
}
writeFileSync(
  new URL('../src/components/iconsBold.ts', import.meta.url),
  \`// Generated by tools/gen-bold-icons.mjs from Solar (Bold), CC BY 4.0, 480 Design, Phosphor (Fill), MIT, and Hugeicons free (filled here), MIT. Do not edit by hand.\\nexport const BOLD_ICONS: Record<string, { body: string; size: number }> = \${JSON.stringify(out, null, 2)}\\n\`,
)
console.log(Object.keys(out).length, 'bold icons')
`,l=i(),u={};for(let e of c.matchAll(/^\s+'?([a-z0-9-]+)'?: '([a-z0-9:-]+)',/gm))u[e[1]]=e[2];var d=e=>{let t=u[e];return t?t.startsWith(`ph:`)?`Phosphor · ${t.slice(3).replace(/-fill$/,``)}`:`Solar · ${t.replace(/-bold$/,``)}`:`No filled version`},f=[{id:`header`,title:`Header and navigation`,items:[{name:`menu-01`,label:`Menu`,where:`Phone header`},{name:`cancel-01`,label:`Close`,where:`Phone menu, search clear`},{name:`arrow-down-01`,label:`Chevron down`,where:`Menu bar dropdowns, Sign In, selects`},{name:`search-01`,label:`Search`,where:`Header, E-Services search`},{name:`globe-02`,label:`Language`,where:`Service links (the top bar keeps the line icon)`},{name:`universal-access`,label:`Accessibility`,where:`Help links (the top bar keeps the line icon)`},{name:`login-01`,label:`Sign in`,where:`Sign In menu, Journey`},{name:`mortarboard-01`,label:`Student`,where:`Sign In menu, Journey, tabs`},{name:`briefcase-01`,label:`Employee`,where:`Sign In menu, E-Services tabs`},{name:`calendar-03`,label:`Calendar`,where:`Menu, payments, Set Appointment`},{name:`home-01`,label:`Home`,where:`Breadcrumb`}]},{id:`tags`,title:`Section tags`,items:[{name:`university`,label:`Ministry`,where:`Hero tag, Ministry of Higher Education`},{name:`laptop`,label:`E-Services`,where:`Ministry E-Services tag`},{name:`route`,label:`Journey`,where:`Student Journey tag`},{name:`analytics`,label:`Ecosystem`,where:`Ecosystem tag (figures)`},{name:`news`,label:`Media`,where:`Media Center tag`}]},{id:`buttons`,title:`Buttons and links`,items:[{name:`arrow-up-right-01`,label:`Arrow up-right`,where:`Primary button disc, card arrows, external links`},{name:`arrow-right-02`,label:`Arrow right`,where:`Primary button on hover, hero`},{name:`arrow-right-01`,label:`Chevron right`,where:`Links, carousel, pagination`},{name:`arrow-left-01`,label:`Chevron left`,where:`Carousel, pagination`},{name:`arrow-up-01`,label:`Chevron up`,where:`Back to top`},{name:`download-01`,label:`Download`,where:`Document cards`}]},{id:`home`,title:`Home page`,items:[{name:`pause`,label:`Pause`,where:`Hero slideshow`},{name:`play`,label:`Play`,where:`Hero slideshow`},{name:`megaphone-01`,label:`Announcement`,where:`Student Journey`},{name:`compass-01`,label:`Explore`,where:`Student Journey`},{name:`pencil-edit-02`,label:`Apply`,where:`Student Journey`},{name:`file-validation`,label:`Documents`,where:`Student Journey, service page`},{name:`book-open-01`,label:`Study`,where:`Student Journey`},{name:`pin`,label:`Location`,where:`Student Journey`},{name:`certificate-01`,label:`Certificate`,where:`Services cards`},{name:`wallet-01`,label:`Wallet`,where:`Services cards`},{name:`file-01`,label:`File`,where:`Services cards, service page`},{name:`checkmark-badge-01`,label:`Approved`,where:`Services cards, application states`},{name:`clock-01`,label:`Time`,where:`Services cards, E-Services, service page`},{name:`tick-02`,label:`Tick`,where:`Services cards, selects, steps`},{name:`smart-phone-01`,label:`Phone app`,where:`App section`},{name:`bubble-chat`,label:`Chat`,where:`Assistant launcher (when the avatar is off)`},{name:`sparkles`,label:`AI`,where:`Ask Nawwar`}]},{id:`services`,title:`E-Services page`,items:[{name:`grid-view`,label:`Grid view`,where:`View switch, section chips`},{name:`list-view`,label:`List view`,where:`View switch`},{name:`filter-horizontal`,label:`Filter`,where:`Toolbar`},{name:`sorting-05`,label:`Sort`,where:`Toolbar`},{name:`customer-support`,label:`Support`,where:`Help card, Contact Us`},{name:`call-02`,label:`Call`,where:`Help contacts`},{name:`mail-01`,label:`Email`,where:`Help contacts`},{name:`computer`,label:`Computer`,where:`Employee groups`},{name:`teaching`,label:`Teaching`,where:`Employee groups`},{name:`computer-settings`,label:`Systems`,where:`Employee groups`}]},{id:`service`,title:`Service page`,items:[{name:`sent`,label:`Submitted`,where:`Application states`},{name:`file-search`,label:`Under review`,where:`Application states`},{name:`file-edit`,label:`Changes asked`,where:`Application states`},{name:`justice-scale-01`,label:`Committee`,where:`Application states`},{name:`pdf-01`,label:`PDF`,where:`Document cards`},{name:`information-circle`,label:`Info`,where:`Notes`},{name:`play-circle`,label:`Video`,where:`Watch video tutorial`},{name:`loading-03`,label:`Loading`,where:`Buttons, pending stage`}]}],p=f.reduce((e,t)=>e+t.items.length,0);function m({item:e,flagged:t,onFlag:r,size:i}){return(0,l.jsxs)(`li`,{className:`flex flex-col rounded-2xl bg-white p-4 ring-1 transition-shadow ${t?`ring-2 ring-gold`:`ring-line`}`,id:`icon-${e.name}`,children:[(0,l.jsxs)(`div`,{className:`flex items-start justify-between gap-3`,children:[(0,l.jsxs)(`div`,{className:`min-w-0`,children:[(0,l.jsx)(`p`,{className:`text-[15px] font-semibold text-kuwait-blue-deep`,children:e.label}),(0,l.jsx)(`p`,{className:`mt-0.5 text-[12px] text-ink-muted`,children:e.name})]}),(0,l.jsx)(`button`,{type:`button`,onClick:r,"aria-pressed":t,className:`shrink-0 rounded-full px-2.5 py-1 text-[12px] font-semibold ring-1 transition-colors ${t?`bg-gold text-white ring-gold`:`text-ink-secondary ring-line hover:bg-kuwait-blue-5`}`,children:t?`Flagged`:`Flag`})]}),(0,l.jsxs)(`div`,{className:`mt-4 grid grid-cols-2 gap-2`,children:[(0,l.jsxs)(`figure`,{className:`flex flex-col items-center gap-2 rounded-xl bg-surface-subtle py-4`,children:[(0,l.jsx)(`span`,{className:`text-ink-secondary`,children:(0,l.jsx)(a,{name:e.name,size:i,bold:!1})}),(0,l.jsx)(`figcaption`,{className:`text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted`,children:`Before · line`})]}),(0,l.jsxs)(`figure`,{className:`flex flex-col items-center gap-2 rounded-xl bg-kuwait-blue-5 py-4`,children:[(0,l.jsx)(`span`,{className:`text-kuwait-blue`,children:(0,l.jsx)(a,{name:e.name,size:i})}),(0,l.jsx)(`figcaption`,{className:`text-[11px] font-semibold uppercase tracking-[0.06em] text-kuwait-blue`,children:n(e.name)?`Now · filled`:`Now · line, kept`})]})]}),(0,l.jsxs)(`div`,{className:`mt-2 flex items-center gap-2`,children:[(0,l.jsx)(`span`,{className:`grid size-10 place-items-center rounded-[10px] bg-kuwait-blue text-white`,title:`On Kuwait Blue`,children:(0,l.jsx)(a,{name:e.name,size:20})}),(0,l.jsx)(`span`,{className:`grid size-10 place-items-center rounded-[10px] bg-night text-white ring-1 ring-white/10`,title:`On the dark header`,children:(0,l.jsx)(a,{name:e.name,size:20})}),(0,l.jsx)(`span`,{className:`grid size-10 place-items-center rounded-[10px] bg-white text-gold ring-1 ring-line`,title:`Gold`,children:(0,l.jsx)(a,{name:e.name,size:20})}),(0,l.jsxs)(`span`,{className:`flex items-center gap-1.5 text-[13px] font-semibold text-kuwait-blue`,title:`Small, beside text`,children:[(0,l.jsx)(a,{name:e.name,size:14}),` Label`]})]}),(0,l.jsxs)(`dl`,{className:`mt-4 space-y-1 border-t border-line pt-3 text-[12px] leading-5`,children:[(0,l.jsxs)(`div`,{className:`flex gap-2`,children:[(0,l.jsx)(`dt`,{className:`w-14 shrink-0 text-ink-muted`,children:`Used in`}),(0,l.jsx)(`dd`,{className:`text-ink-secondary`,children:e.where})]}),(0,l.jsxs)(`div`,{className:`flex gap-2`,children:[(0,l.jsx)(`dt`,{className:`w-14 shrink-0 text-ink-muted`,children:`Filled`}),(0,l.jsx)(`dd`,{className:`text-ink-secondary`,children:n(e.name)?d(e.name):`Kept as line, as you asked`})]})]})]})}function h(){let[e,t]=(0,o.useState)([]),[n,r]=(0,o.useState)(28),[i,a]=(0,o.useState)(!1),s=(0,o.useMemo)(()=>{let t=f.flatMap(e=>e.items);return e.map(e=>`${t.find(t=>t.name===e)?.label} (${e})`).join(`, `)},[e]),c=e=>t(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e]);return(0,l.jsxs)(`main`,{className:`min-h-screen bg-section-tint pb-32`,children:[(0,l.jsx)(`header`,{className:`sticky top-0 z-20 border-b border-line bg-white/90 backdrop-blur`,children:(0,l.jsxs)(`div`,{className:`mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-6 gap-y-2 px-6 py-4`,children:[(0,l.jsx)(`p`,{className:`text-[15px] font-semibold text-kuwait-blue-deep`,children:`Compare · Icons, line to filled`}),(0,l.jsx)(`nav`,{className:`flex flex-wrap gap-2 text-sm`,children:f.map(e=>(0,l.jsx)(`a`,{href:`#${e.id}`,className:`rounded-full px-3 py-1.5 text-ink-secondary ring-1 ring-line transition-colors hover:bg-kuwait-blue-5 hover:text-kuwait-blue`,children:e.title},e.id))}),(0,l.jsx)(`div`,{className:`ml-auto flex items-center gap-1 text-[13px]`,role:`group`,"aria-label":`Preview size`,children:[20,28,40].map(e=>(0,l.jsxs)(`button`,{type:`button`,onClick:()=>r(e),"aria-pressed":n===e,className:`rounded-full px-2.5 py-1 ring-1 ${n===e?`bg-kuwait-blue text-white ring-kuwait-blue`:`text-ink-secondary ring-line`}`,children:[e,`px`]},e))})]})}),(0,l.jsxs)(`div`,{className:`mx-auto max-w-[1280px] px-6 pt-10`,children:[(0,l.jsxs)(`h1`,{className:`text-[28px] font-semibold tracking-[-0.02em] text-kuwait-blue-deep`,children:[`All `,p,` icons on the site`]}),(0,l.jsx)(`p`,{className:`mt-1 max-w-[72ch] text-[15px] text-ink-secondary`,children:`Left: the line icon each spot had. Right: the filled icon it has now, from Solar Bold, with Phosphor Fill where Solar has no match. Below each pair: the filled icon on Kuwait Blue, on the dark header, in gold and small beside text. Flag any you want changed; the list collects at the bottom to copy back.`}),f.map(t=>(0,l.jsxs)(`section`,{id:t.id,className:`mt-12 scroll-mt-24`,children:[(0,l.jsxs)(`h2`,{className:`text-lg font-semibold text-kuwait-blue-deep`,children:[t.title,` `,(0,l.jsxs)(`span`,{className:`font-normal text-ink-muted`,children:[`· `,t.items.length]})]}),(0,l.jsx)(`ul`,{className:`mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`,children:t.items.map(t=>(0,l.jsx)(m,{item:t,size:n,flagged:e.includes(t.name),onFlag:()=>c(t.name)},t.name))})]},t.id))]}),(0,l.jsx)(`div`,{className:`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 backdrop-blur`,children:(0,l.jsxs)(`div`,{className:`mx-auto flex max-w-[1280px] flex-wrap items-center gap-3 px-6 py-3 text-[14px]`,children:[(0,l.jsxs)(`span`,{className:`font-semibold text-kuwait-blue-deep`,children:[`Flagged · `,e.length]}),(0,l.jsx)(`span`,{className:`min-w-0 flex-1 truncate text-ink-secondary`,children:e.length?s:`None yet, all filled icons look right.`}),(0,l.jsx)(`button`,{type:`button`,disabled:!e.length,onClick:()=>{navigator.clipboard?.writeText(`Change these icons: ${s}`),a(!0),setTimeout(()=>a(!1),1600)},className:`rounded-full bg-kuwait-blue px-4 py-2 font-semibold text-white transition-opacity disabled:opacity-40`,children:i?`Copied`:`Copy list`})]})})]})}(0,s.createRoot)(document.getElementById(`root`)).render((0,l.jsx)(o.StrictMode,{children:(0,l.jsx)(h,{})}));