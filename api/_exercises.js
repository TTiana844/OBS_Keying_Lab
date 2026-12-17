// api/_exercises.js — zadania a referenčné údaje cvičení OBS Lab. Žijú LEN na serveri (prehliadač ich pre hodnotenie nepotrebuje).
// Vygenerované z index.html; pri zmene zadania alebo selfchecku uprav tento súbor AJ pole EX v index.html (musia sedieť).
export const EXERCISES = {
 "1": {
  "id": 1,
  "title": "Dokonalé Chroma Key kľúčovanie a trojbodové svietenie",
  "goal": "Vytvor scénu s moderátorom pred zeleným plátnom — čisté vyrezanie postavy bez zeleného spillu a zubatých okrajov, so statickým pozadím štúdia.",
  "goalTeam": "Vytvorte scénu s moderátorom pred zeleným plátnom. Cieľom je čisté vyrezanie postavy bez „zelených duchov“ (spill) a bez zubatých okrajov, s dosadením statického pozadia štúdia.",
  "team": true,
  "defMode": "team",
  "roles": [
   "Osvetľovač",
   "Kameraman & Technik",
   "OBS Operátor",
   "Moderátor"
  ],
  "plan": [
   {
    "r": "Osvetľovač",
    "t": "rovnomerne osvetlí plátno a nastaví svetlá Key, Fill a Backlight"
   },
   {
    "r": "Kameraman & Technik",
    "t": "nastaví kameru na manuál (focus, clona, ISO, uzávierka ≥ 1/100 s) a pripojí ju cez capture kartu"
   },
   {
    "r": "OBS Operátor",
    "t": "pridá zdroj kamery a vyladí filter Chroma Key (Similarity, Smoothness, Spill Reduction)"
   },
   {
    "r": "Moderátor",
    "t": "stojí 1,5–2 m od plátna a pri pohybe overuje čistotu okrajov"
   }
  ],
  "checklist": [
   "Moderátor umiestnený min. 1,5–2 m od zeleného plátna",
   "Plátno rovnomerne osvetlené bez záhybov a tieňov",
   "Trojbodové svietenie subjektu (Key, Fill, Backlight) nastavené",
   "Kamera na manuálnom nastavení (focus, clona, ISO, uzávierka ≥1/100 s)",
   "Chroma Key filter nastavený (Similarity, Smoothness, Spill Reduction) bez zelených okrajov"
  ],
  "ref": "Moderátor aspoň 1,5–2 m od plátna; plátno rovnomerne osvetlené bez záhybov a tieňov (kontrola zebrou alebo histogramom); Key light asi 45° od osi, Fill z opačnej strany s nižšou intenzitou, Backlight zozadu-zhora; kamera na manuáli (focus, clona, ISO, uzávierka aspoň 1/100 s); v OBS zdroj Zariadenie na zachytávanie videa → Filtre → Efektové filtre → Chroma Key, doladiť farbu kľúča, Similarity, Smoothness a Spill Reduction."
 },
 "2": {
  "id": 2,
  "title": "Viackamerový živý strih s prechodmi (Multi-cam)",
  "goal": "Nasnímaj diskusiu dvoch ľudí viacerými kamerami a vytvor živý strih v OBS s klávesovými skratkami a plynulým prechodom.",
  "goalTeam": "Nasnímajte diskusiu dvoch ľudí pomocou dvoch až troch kamier. Vytvorte dynamický živý strih v OBS pomocou klávesových skratiek vrátane stinger prechodu.",
  "team": true,
  "defMode": "team",
  "roles": [
   "Kameraman 1 — Celok",
   "Kameraman 2 — Detail",
   "OBS Strihač",
   "Režisér / Zvukár"
  ],
  "plan": [
   {
    "r": "Kameraman 1 — Celok",
    "t": "nasníma celok oboch diskutujúcich"
   },
   {
    "r": "Kameraman 2 — Detail",
    "t": "nasníma detail cez rameno (over-the-shoulder)"
   },
   {
    "r": "OBS Strihač",
    "t": "vytvorí scény CAM 1 a CAM 2, nastaví klávesové skratky a prechod a strihá naživo"
   },
   {
    "r": "Režisér / Zvukár",
    "t": "zjednotí kamery (farba, clona, expozícia), dáva pokyny a stráži zvuk"
   }
  ],
  "checklist": [
   "Kamery zmatchované (rovnaká teplota farieb, clona, expozičný čas)",
   "Kamera 1 sníma celok, Kamera 2 sníma detail (over-the-shoulder)",
   "Vytvorené scény „CAM 1 – CELOK“ a „CAM 2 – DETAIL“ v OBS",
   "Klávesové skratky (Hotkeys) nastavené pre prepínanie scén",
   "Prechod nastavený na Fade (300 ms) alebo funkčný Stinger prechod"
  ],
  "ref": "Kamery zmatchované (teplota farieb, clona, expozičný čas); Kamera 1 = celok, Kamera 2 = detail cez rameno; scény „CAM 1 — CELOK“ a „CAM 2 — DETAIL“ so zdrojmi cez capture kartu; klávesové skratky v Nastavenia → Klávesové skratky (napr. Numpad 1 a 2); prechod Prelínanie (Fade) 300 ms alebo funkčný Stinger; živý strih dlhý asi 3 minúty."
 },
 "3": {
  "id": 3,
  "title": "Pokročilý audio manažment, smerovanie a DSP filtre",
  "goal": "Nastav čistý zvuk pre dvoch hovoriacich s rôznymi mikrofónmi — bez hluku ventilátora PC a bez clippingu.",
  "goalTeam": "Nastavte čistý zvuk pre dvoch moderátorov s rôznymi typmi mikrofónov. Eliminujte hluk z ventilátorov PC a zabezpečte, aby audio neklipovalo.",
  "team": true,
  "defMode": "team",
  "roles": [
   "Zvukový majster",
   "OBS Audio Inžinier",
   "Asistent / Rečník"
  ],
  "plan": [
   {
    "r": "Zvukový majster",
    "t": "nastaví Gain na mixpulte bez clippingu a zapojí mikrofóny"
   },
   {
    "r": "OBS Audio Inžinier",
    "t": "pridá zachytávanie zvukového vstupu a nastaví reťazec filtrov"
   },
   {
    "r": "Asistent / Rečník",
    "t": "hovorí pri skúškach a overuje, že zvuk neklipuje a šum je potlačený"
   }
  ],
  "checklist": [
   "Gain na mixpulte nastavený tak, že najhlasnejšia reč nedosahuje clip (červená)",
   "Audio Input Capture pridaný v OBS, kanály správne nastavené (Mono ak treba)",
   "Filtre v správnom poradí: Noise Suppression → Noise Gate → Compressor → Limiter",
   "Noise Gate threshold nastavený tesne nad hladinu šumu, pod hladinu reči",
   "Limiter nastavený na Threshold -2.0 dB, zvuk nikde neklipuje"
  ],
  "ref": "Analógový Gain na mixpulte v pásme 0 až +3 dB bez červenej kontrolky Clip; zdroj Zachytávanie zvukového vstupu (USB rozhranie), Mono ak je zvuk rozdelený na L/R; filtre v poradí Noise Suppression (RNNoise) → Noise Gate → Compressor (pomer 3:1 alebo 4:1) → Limiter (prah −2,0 dB); prah Noise Gate tesne nad hladinou šumu a pod hladinou reči."
 },
 "4": {
  "id": 4,
  "title": "Obraz v obraze (PiP), zachytávanie obrazoviek a scéna pre webináre",
  "goal": "Vytvor layout pre edukatívny tutoriál — zachytená obrazovka ako hlavný obsah, kamera v zaoblenom okienku a branding školy.",
  "goalTeam": "Vytvorte profesionálny layout pre edukatívny tutoriál — zachytenie plochy PC dominuje, v rohu je vyrezaný moderátor v zaoblenom okienku (PiP) s grafickým brandom školy.",
  "team": true,
  "defMode": "team",
  "roles": [
   "Grafický dizajnér",
   "OBS Technik",
   "Lektor"
  ],
  "plan": [
   {
    "r": "Grafický dizajnér",
    "t": "pripraví čiernobielu masku, rámček (PNG s alfa kanálom) a logo"
   },
   {
    "r": "OBS Technik",
    "t": "zostaví scénu, zdroje a poradie vrstiev"
   },
   {
    "r": "Lektor",
    "t": "prezentuje na zachytenej obrazovke a overuje čitateľnosť a polohu kamery"
   }
  ],
  "checklist": [
   "Zdroj Zachytenie obrazovky pridaný pre monitor s výukou softvéru",
   "Kamera lektora pridaná, zmenšená a umiestnená do rohu",
   "Kruhová/tvarovaná maska aplikovaná cez Image Mask/Blend filter",
   "Grafický rámček a logo školy pridané ako Image zdroje",
   "Hierarchia vrstiev správna (logo, rámček, kamera, obrazovka odspodu)"
  ],
  "ref": "Scéna „Webinár“ so zdrojom Zachytenie obrazovky; kamera lektora zmenšená do rohu; čiernobiela maska (biely kruh na čiernom) cez filter Image Mask/Blend; rámček (PNG s alfa kanálom) a logo školy ako Image zdroje; poradie vrstiev zhora: Logo → Rámček → Kamera (s maskou) → Zachytenie obrazovky."
 },
 "5": {
  "id": 5,
  "title": "Pokročilé virtuálne štúdio (Virtual Set) a digitálny pohyb kamery",
  "goal": "Zaraď moderátora zo zeleného plátna do virtuálneho štúdia a simuluj pohyb kamery (zoom, švenk) cez Move Transition.",
  "goalTeam": "Integrujte moderátora zo zeleného plátna do 2D/3D pozadia fiktívneho spravodajského štúdia. Simulujte pohyb kamery (švenk, zoom) softvérovo pomocou Move Transition.",
  "team": true,
  "defMode": "team",
  "roles": [
   "Kameraman",
   "OBS VFX Operátor",
   "Režisér"
  ],
  "plan": [
   {
    "r": "Kameraman",
    "t": "zaistí čistý záber na zelenom plátne podľa cvičenia 1"
   },
   {
    "r": "OBS VFX Operátor",
    "t": "vytvorí scény STUDIO_CELOK a STUDIO_DETAIL, nastaví Move Transition a kontaktný tieň"
   },
   {
    "r": "Režisér",
    "t": "určí kompozíciu podľa pravidla tretín a schváli plynulosť pohybu"
   }
  ],
  "checklist": [
   "Dokonalé kľúčovanie moderátora na zelenom plátne (nadväzuje na cvičenie 1)",
   "Scéna „STUDIO_CELOK“ vytvorená s pozadím virtuálneho štúdia",
   "Scéna „STUDIO_DETAIL“ vytvorená so zväčšeným pozadím aj moderátorom",
   "Prechod medzi scénami nastavený (Move Transition alebo Fade 1200 ms)",
   "Kontaktný tieň pod moderátorom pridaný pre realistickú integráciu"
  ],
  "ref": "Dokonalé kľúčovanie z cvičenia 1; scéna STUDIO_CELOK s virtuálnym pozadím; duplikovaná scéna STUDIO_DETAIL so zväčšeným pozadím aj moderátorom a kompozíciou podľa pravidla tretín; prechod Move Transition alebo Fade 1200 ms; kontaktný tieň = polopriehľadný čierny ovál (PNG) pod nohami moderátora."
 },
 "6": {
  "id": 6,
  "title": "Integrácia interaktívnej grafiky, titulkov (Lower Thirds) a Stinger prechodov",
  "goal": "Vytvor živé vysielanie s menovkami (Lower Thirds) a vlastným Stinger prechodom so zvukovým efektom.",
  "goalTeam": "Vytvorte živé vysielanie s dynamicky sa meniacimi menovkami rečníkov (Lower Thirds) a vlastným Stinger prechodom so zvukovým efektom.",
  "team": true,
  "defMode": "team",
  "roles": [
   "Motion Designer",
   "OBS Technik",
   "Operátor titulkov"
  ],
  "plan": [
   {
    "r": "Motion Designer",
    "t": "pripraví WebM titulky a Stinger video s alfa kanálom"
   },
   {
    "r": "OBS Technik",
    "t": "nastaví Media Source a Stinger prechod vrátane bodu strihu"
   },
   {
    "r": "Operátor titulkov",
    "t": "spúšťa titulky a prechody naživo podľa scenára"
   }
  ],
  "checklist": [
   "WebM titulok (Lower Third) pridaný ako Media Source s alfa kanálom",
   "Zaškrtnuté „Znovu spustiť prehrávanie, keď sa zdroj stane aktívnym“",
   "Stinger prechod nakonfigurovaný s WebM videom",
   "Presný Bod strihu nastavený v milisekundách (obrazovka úplne zakrytá)",
   "Zvuk Stingeru nastavený na Monitorovanie a výstup"
  ],
  "ref": "Médiá (Media Source) s WebM titulkom s alfa kanálom a zaškrtnutým „Znovu spustiť prehrávanie, keď sa zdroj stane aktívnym“; prechod typu Stinger s WebM videom; Typ bodu strihu = Časový kód (milisekundy) nastavený na moment úplného zakrytia obrazovky; Smerovanie zvuku Stingeru = Monitorovanie a výstup."
 },
 "7": {
  "id": 7,
  "title": "Súbežný lokálny záznam a live stream (Mastering Output Settings)",
  "goal": "Nastav súčasný live stream a lokálne nahrávanie vo vysokej kvalite s oddelenými audio stopami.",
  "goalTeam": "Nastavte súčasné živé vysielanie (úsporný formát) a lokálne nahrávanie vo vysokej kvalite s oddelenými audio stopami pre postprodukciu.",
  "team": true,
  "defMode": "team",
  "roles": [
   "Systémový inžinier",
   "Audio Smerovač",
   "QA / Kontrola kvality"
  ],
  "plan": [
   {
    "r": "Systémový inžinier",
    "t": "nastaví Rozšírený režim výstupu, enkodéry a bitrate pre stream a záznam"
   },
   {
    "r": "Audio Smerovač",
    "t": "priradí zdroje k audio stopám podľa plánovanej matice"
   },
   {
    "r": "QA / Kontrola kvality",
    "t": "spustí záťažový test a sleduje Dropped frames v Štatistikách"
   }
  ],
  "checklist": [
   "Režim výstupu zmenený na „Rozšírené“ (Advanced)",
   "Streaming: hardvérový enkodér, CBR, 6000 kbps, len Audio stopa 1",
   "Recording: formát MKV, kvalitný enkodér (NVENC HEVC/AV1), CQP 18",
   "Matica zvuku nastavená podľa tabuľky (Mic 1/Mic 2/Hudba na správne stopy)",
   "Záťažový test bez „Dropped frames“ v paneli Štatistiky"
  ],
  "ref": "Režim výstupu Rozšírené; Streaming: hardvérový enkodér, CBR, 6000 kbps, len Audio stopa 1; Recording: formát MKV, kvalitný enkodér (napr. NVENC HEVC/AV1), CQP 18, audio stopy 1–3 podľa počtu zdrojov; zdroje priradené k stopám podľa matice (Mic 1, Mic 2, Hudba); záťažový test bez Dropped frames v paneli Štatistiky."
 },
 "8": {
  "id": 8,
  "title": "Sieťový prenos videa cez NDI (Network Device Interface)",
  "goal": "Prepoj dve pracoviská cez lokálnu sieť LAN pomocou NDI — bez HDMI/SDI káblov.",
  "goalTeam": "Prepojte dve nezávislé režijné pracoviská cez lokálnu sieť LAN bez HDMI/SDI káblov pomocou NDI protokolu.",
  "team": true,
  "defMode": "team",
  "roles": [
   "Sieťový technik",
   "Operátor PC 1 — Zdroj",
   "Operátor PC 2 — Réžia"
  ],
  "plan": [
   {
    "r": "Sieťový technik",
    "t": "nastaví statické IP, overí ping a zapojenie cez Gigabit switch"
   },
   {
    "r": "Operátor PC 1 — Zdroj",
    "t": "zapne NDI Output a pomenuje zdroj"
   },
   {
    "r": "Operátor PC 2 — Réžia",
    "t": "pridá NDI Source, vyberie zdroj a otestuje Latency Mode"
   }
  ],
  "checklist": [
   "Obe PC majú statické IP adresy v rovnakej podsieti, ping funguje",
   "NDI Output zapnutý na PC 1 (Main Output, pomenovaný zdroj)",
   "NDI Source pridaný a spárovaný na PC 2",
   "Latency Mode otestovaný (Low/Normal) podľa stability siete",
   "Zapojenie výhradne cez LAN (Cat5e/Cat6), Wi-Fi nepoužité"
  ],
  "ref": "Obe PC so statickou IP v rovnakej podsieti a funkčným pingom; PC 1: Nástroje → NDI Output Settings, zapnutý Main Output s názvom; PC 2: zdroj NDI Source s vybraným názvom v Source name; Latency Mode Low (Experimental), pri stratách paketov Normal (Safe); zapojenie výhradne káblom LAN cez Gigabit switch, nie Wi-Fi."
 },
 "9": {
  "id": 9,
  "title": "OBS ako virtuálna kamera a prepojenie s telekonferenciami (Zoom/Teams)",
  "goal": "Nastav OBS ako virtuálnu kameru a zvuk pre videohovor v Teams alebo Zoom — s introm, outrom a správne zmixovaným zvukom.",
  "goalTeam": "Nastavte OBS ako kompletnú externú réžiu pre videohovor v MS Teams alebo Zoom — s profesionálnym brandingom, odpočítavaním a správne zmixovaným zvukom.",
  "team": true,
  "defMode": "team",
  "roles": [
   "OBS Réžisér",
   "Audio Smerovač",
   "Vzdialený testovač"
  ],
  "plan": [
   {
    "r": "OBS Réžisér",
    "t": "vytvorí scény Intro, Live a Outro a spustí virtuálnu kameru"
   },
   {
    "r": "Audio Smerovač",
    "t": "nastaví monitorovanie na virtuálny audio kábel a mikrofón v Zoome/Teams"
   },
   {
    "r": "Vzdialený testovač",
    "t": "pripojí sa do hovoru a potvrdí obraz aj zvuk"
   }
  ],
  "checklist": [
   "Scény Intro/Live/Outro pripravené v OBS",
   "Virtuálna kamera spustená (Start Virtual Camera)",
   "OBS Virtual Camera vybraná ako kamera v Zoome/Teams",
   "Zariadenie na monitorovanie zvuku nastavené na Virtual Audio Cable",
   "Mikrofón v Zoome nastavený na CABLE Output, High Fidelity Music Mode zapnutý"
  ],
  "ref": "Scény Intro (video slučka, text, hudba), Live (kamera, mikrofón, prezentácia), Outro; Spustiť virtuálnu kameru; v Zoome/Teams kamera OBS Virtual Camera; Nastavenia → Zvuk → Rozšírené → Zariadenie na monitorovanie = CABLE Input; zdroje Mikrofón a Hudba na Monitorovanie a výstup; v Zoome mikrofón CABLE Output a zapnutý High Fidelity Music Mode."
 },
 "10": {
  "id": 10,
  "title": "Integrácia vzdialených hostí cez VDO.ninja (WebRTC)",
  "goal": "Zrealizuj talk-show s hosťom pripojeným na diaľku cez VDO.ninja — bez ozveny v zvuku (Mix-Minus).",
  "goalTeam": "Zrealizujte živé talk-show vysielanie, kde sa externý hosť pripojí na diaľku cez VDO.ninja (WebRTC) bez ozveny (echa) v zvuku.",
  "team": true,
  "defMode": "team",
  "roles": [
   "OBS Producent",
   "Hosť",
   "Zvukový inžinier"
  ],
  "plan": [
   {
    "r": "OBS Producent",
    "t": "vytvorí miestnosť na VDO.ninja, pridá Browser Source a zostaví split-screen"
   },
   {
    "r": "Hosť",
    "t": "pripojí sa cez smartfón a povolí kameru a mikrofón"
   },
   {
    "r": "Zvukový inžinier",
    "t": "nastaví smerovanie audia a Mix-Minus, aby hosť nepočul sám seba"
   }
  ],
  "checklist": [
   "Miestnosť vygenerovaná na vdo.ninja, odkaz pre hosťa poslaný",
   "Hosť pripojený cez smartfón, kamera aj mikrofón povolené",
   "Browser Source s URL hosťa pridaný v OBS (1920×1080)",
   "Audio hosťa smerované na Stopu 1 (Master stream)",
   "Mix-Minus nastavené — hosť nepočuje sám seba, echo neprítomné",
   "Split-screen kompozícia (moderátor + hosť) vytvorená orezaním"
  ],
  "ref": "Miestnosť vytvorená na vdo.ninja (Create a Room) a odkaz poslaný hosťovi (Invite Guests); hosť na smartfóne povolí kameru a mikrofón; v OBS zdroj Prehliadač s URL hosťa (1920×1080) a zaškrtnutým „Ovládať zvuk cez OBS“; audio hosťa na Stope 1; Mix-Minus — hosť nepočuje sám seba (bez ozveny); split-screen vytvorený orezaním (Alt + ťahanie za okraj)."
 }
};
export const TEAM_CK = "Úlohy v tíme rozdelené podľa rolí a v komentári je uvedené, kto čo urobil";
