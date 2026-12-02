# Projecte: web-abellot
Web d'Abellot (ABELLOT.net) amb selector de llengua. Landing d'una sola pàgina, sense build ni framework: només HTML, CSS i JS vanilla servits com són.

## Stack
- HTML5, CSS3, JavaScript vanilla (ES5, sense build)
- Tailwind via CDN (`<script src="https://cdn.tailwindcss.com">`) per al layout
- `css/styles.css` propi per als efectes i components visuals
- Tipografies: DM Sans (text) i Space Grotesk (display), via Google Fonts
- Sense imatges de build: tot es distribueix tal qual

## Estructura de fitxers
- `index.html` — única pàgina: header + hero (`#inici`) + footer (`#contacte`)
- `css/styles.css` — estil propi i totes les animacions
- `js/main.js` — script únic, una IIFE amb 'use strict'
- `images/abella-01.png` … `abella-09.png` i `abellot-10.png` … `abellot-12.png` — il·lustracions per al slideshow del hero; fons netejat a transparent (es conserven els blancs interiors amb contorn fosc; `abellot-11/12` conserven l'ombra fosca)
- `images/abellot.jpg` — imatge antiga (497x412), ja no s'usa

## Estat actual
- **Header**: barra fixa transparent sense fons ni vora (`pointer-events: none` al contenidor i `auto` al `nav`), integrada sobre el fons del hero amb només els botons d'idioma CAT/ESP/ENG alineats a la dreta
- **Hero** (`#inici`, línia 39): fons decoratiu fix (dos `blob` amb gradient radial i `grid-bg`) + columna de text (tagline, h1 de 3 línies, descripció, CTA de WhatsApp) + columna dreta amb el slideshow de l'abella (`.bee-slideshow`, 8 il·lustracions en crossfade)
- **Footer** (`#contacte`): fons negre mate profund i difuminat (`#171719` → `#09090a` amb radial suau i ombra superior difusa), logotip ABELLOT.net, contactes (telèfon, email, WhatsApp) i © any dinàmic en tons blancs
- **Selector de llengua**: `ca` / `es` / `en` amb diccionari `translations` a `js/main.js` i atributs `data-i18n` al HTML (inclou `lang` del `<html>`)
- **Tipografia**: h1 amb `leading-[0.95]`, `whitespace-nowrap` i una línia amb text contornat (`.text-outline`)
- **Paleta**: fons `#F5CE54` (groc abella càlid, `--bg`), text ink `#2A1107`, footer negre mate difuminat (`#171719`–`#09090a`) amb textos en tons blancs, orange `#FF7F24` (accent), orange-deep `#7C2D12` (accent del h1 sobre el fons clar), yellow `#FFC93C` (highlight), honey `#F2C94C` (groc mel)

## Efectes i animacions
- Cap element del fons fa bucle: sense `grain`, sense `blob-morph` ni `blob-pulse`; els `blob-1`/`blob-2` són fixes amb gradient radial i `grid-bg` és una quadrícula estàtica
- `grid-bg` — quadrícula amb mascara radial i highlight que segueix el ratolí (`--mx` / `--my` des de JS)
- `reveal` — entrada suau en scroll amb `IntersectionObserver` (fallback: els marca tots com a visibles)
- `.bee-slideshow` / `.bee-slide` — crossfade automàtic entre les il·lustracions de l'abella: canvi cada 3,5 s amb fade de 1,2 s, contenidor d'aspecte fix 6/5 i sense moviment propi (s'ha eliminat `bee-float`)
- `parallax` als blobs segons `data-speed`
- `btn-primary` — esborrat diagonal en hover
- Bloques: desktop `#main-content` és `100vh` sense scroll; a ≤768px passa a `auto` i permet fer scroll

## Responsive
- Mobile (≤768px): columna, text centrat, footer apilat, header i botons més grans
- Tablet (≤1024px): slideshow de l'abella (màx. 380px) i header ajustats; a mobile (≤768px) màx. 300px
- `prefers-reduced-motion`: desactiva el `reveal`, el `transition` i el cicle de l'abella i el `scroll-behavior` (es mostra només la primera il·lustració)

## Últims canvis
- Fons fosc (`bg-darkorange` #2A1107): la descripció del hero encara era `text-ink/70` (el mateix color que el fons) i no es veia; passa a `text-cream/80`. La tagline del hero passa de `text-orange` a `text-ink` perquè sobre la píndola `bg-cream/60` l'orange quedava il·legible
- Mòbil (≤768px): es desactiva el `whitespace-nowrap` del h1 i es redueix la tagline (mida i tracking) perquè no desbordin el viewport i retallin la descripció per la dreta
- Resolts els marcadors de merge de Git que hi havia commitejats a `js/main.js` (el fitxer no era JavaScript vàlid i el selector d'idioma no funcionava); es manté `footer_desc` i es descarta la clau `marquee`, que ja no existeix al HTML
- Marquesina eliminada del tot (HTML, CSS, JS i traduccions)
- Nou efecte `blob-pulse` als blobs del fons: saturació i brillantor pujan i baixen cíclicament (**després eliminat**: els blobs ara són fixes)
- Eliminat el bucle d'animació dels blobs del hero (`blob-morph-1/2` i `blob-pulse`, juntament amb els seus `@keyframes`): els blobs queden estàtics amb el seu gradient radial de colors, sense cap efecte cíclic
- Eliminada del tot la capa de grain (element `.grain`, regla CSS i `@keyframes grain-shift`) i el `animate-pulse` de la tagline: ja no queda cap animació cíclica al fons, tot el fons és fix
- Fons canviat de `#2A1107` (gairebé negre) a taronja claret `#F79A5A` (`--bg`, a `html` i `body`, i `theme-color` al meta). Perquè el text segueixi llegint-se bé: text del hero passa de `cream` a `ink` (`#2A1107`, 8,2:1), descripció `text-ink/80` (5,6:1), contorn del h1 (`--cream` → `--ink`), accent "Ràpides." a `--orange-deep` `#7C2D12` (4,3:1) en lloc de `--orange`, header de fosc a crema translúcid amb hovers en clau fosca, graella `grid-bg` i highlight del punter en clau fosca (abans cream), i ombra al `btn-primary` perquè se separi del nou fons
- Eliminada la declaració duplicada de `reduceMotion` a `js/main.js`
- La imatge única de l'abella (`abellot.jpg`) es reemplaça per un slideshow de 6 il·lustracions (`abella-01` … `abella-06`) amb crossfade automàtic cada 3,5 s; eliminada l'animació `bee-float`
- Fons blanc dels 6 PNGs netejat a transparent (flood fill des de les vores amb tolerància + suavitzat d'alpha); verificat amb Edge headless (contenidor estable, cicle correcte i halo residual <30 px)
- Element de la imatge reescrit: contenidor `.bee-slideshow` d'aspecte fix 6/5 (sense salt de layout entre imatges) i sense les classes duplicades `lg:w-72 lg:w-96`
- `abella-07/08/09` afegides al repo i el slideshow reordenat (arrenca amb `abella-07`); `abellot-10/11/12` afegides al final (10 → 11 → 12)
- `abellot-11/12` venien en JPG amb fons gris i ombra; passats a PNG amb el fons clar fet transparent i l'ombra fosca conservada
- `abella-13.png` tenia fons blanc opac; netejat a transparent amb flood fill des de les vores (tolerància 28) + suavitzat d'alpha i verificat amb Edge headless (cantonades transparents, blancs interiors conservats)
- Slideshow ampliat: desktop 560px (abans efectiu 384px per `lg:w-96`), tablet 460px i mòbil 360px; afegida una base/ombra el·líptica sota la il·lustració (`.bee-slideshow::after`); l'amplada de desktop es limita segons l'alçada del viewport (`min(560px, calc((100vh - 300px) * 1.2))`) per no retallar el hero
- El slideshow ara arrenca amb `active` a la primera imatge (abans no es veia cap il·lustració fins al primer canvi, i amb `prefers-reduced-motion` no se'n veia cap)
- Escriptoris estrets (769–1023px): `#inici` passa a `overflow-y: auto` amb `align-items: flex-start` i marge automàtic perquè el hero no quedi escapsat
- Fons canviat de taronja (`#F79A5A`) a tons groguencs tipus abella: `--bg` i `theme-color` a `#F5CE54`, `--honey` / `honey` a `#F2C94C`, `.blob-1` i `.blob-2` a gradients grocs i daurats de mel, `drop-shadow` de `.bee-slide` a ambre suau i ombra del `.btn-primary:hover` a to fosc `#2A1107` per mantenir separació sobre el fons groc
- Barra superior d'idioma integrada com a extensió del hero: eliminat el fons crema translúcid, el `backdrop-filter` i el `border-bottom` de `header`, tret el `pt-12` de `#main-content` perquè el fons i els blobs/graella de `#inici` s'estenguin fins a dalt de tot, i ajustat el padding superior del contingut del hero (`pt-20 lg:pt-16`) per mantenir separació sota els botons
- Footer (`#contacte`) canviat del fons marró (`bg-ink`) a un fons negre mate profund i difuminat (`linear-gradient` `#171719` → `#09090a`, `radial-gradient` suau i `box-shadow` superior difuminada) i tots els textos, números i enllaços (inclòs `.net` i `©`) passats a tons blancs (`text-white`, `text-white/90`, `text-white/75`, `text-white/70`, `text-white/60`, `hover:text-white`)

## Problemes detectats
- Contradicció: aquest document diu "CSS pur, sense frameworks" però `index.html` carrega Tailwind CDN (línia 12); el CSS propi només complementa el layout
- El selector d'idioma no persisteix: no hi ha `localStorage`, sempre torna a català en recarregar
- ~~El JS aplica `transform` inline als `.parallax` (blobs), cosa que competeix amb el `transform` de les keyframes `blob-morph`~~ (resolt: s'han eliminat les keyframes dels blobs)
- En viewports d'alçada curta, el hero encara es pot retallar: a 769–1023px d'amplada ja no (la secció fa scroll), però a partir de 1024px d'amplada i amb poca alçada la columna de text pot excedir el `100vh` i `#main-content` (`overflow: hidden`) la retalla

## Decisions/Regles
- Fer servir CSS pur, sense frameworks (pendent de resoldre: Tailwind CDN present)
- Codi en anglès, comentaris i text de la web en català
- Respondre sempre en català (.cursorrules)
- Mai commitejar marcadors de merge de Git (`<<<<<<<`, `=======`, `>>>>>>>`) al repositori
- No escriure fitxers amb PowerShell `Set-Content`/`Out-File`: corrompen l'encoding UTF-8 (perden accents i caràcters com `→ ✆ ❯`); usar l'editor o una línia de comandos amb UTF-8
- Abans de donar per bo un canvi d'animació, verificar-ho amb Edge/Chrome headless (`--dump-dom` mesurant `getBoundingClientRect`) i no només llegint el codi