/**
 * Badatelský průvodce a archivní rozcestník pro obec Dlouhomilov
 */
const guideData = {
  jurisdiction: {
    village: "Dlouhomilov (něm. Lomigsdorf)",
    associatedVillage: "Benkov (něm. Benke)",
    politicalDistrict: "Zábřeh (Hohenstadt) / Šumperk (Mährisch Schönberg)",
    judicialDistrict: "Zábřeh",
    parish: "Dlouhomilov (kostel Všech svatých)",
    stateArchiveDistrict: "Státní okresní archiv Šumperk (SOkA Šumperk)",
    provincialArchive: "Zemský archiv v Opavě – pobočka Olomouc (ZAO – pob. Olomouc)",
    heritageZone: "Vesnická památková zóna Dlouhomilov (ÚSKP 2350)",
    coatOfArms: {
      decision: "Rozhodnutí předsedy PSP ČR č. 37 ze dne 8. června 2004 (REKOS ID 4261)",
      blazon: "Ve stříbrno-červeně polceném štítě dva zkřížené vztyčené rýče mezi dvěma pětilistými jabloňovými květy se zlatými středy, vše opačných barev, přeložené doleva obráceným zlatým krojidlem.",
      symbolism: "Zkřížené rýče a radličné krojidlo vycházejí z historické obecní pečeti a symbolizují poctivou zemědělskou práci generací místních sedláků a chalupníků. Pětilisté jabloňové květy odkazují na proslulé ovocnářství v chráněném údolí podhůří Jeseníků, stříbrno-červené polcení štítu pak vyjadřuje spojení obou historických obcí – Dlouhomilova (s osadou Medelské) a Benkova.",
      rekosUrl: "https://rekos.psp.cz/detail-symbolu/id/4261",
      svgPath: "assets/icons/dlouhomilov_erb.svg",
      pngPath: "assets/icons/dlouhomilov_erb.png",
      fullImagePath: "assets/icons/dlouhomilov_znak_rekos.jpg"
    }
  },
  archives: [
    {
      name: "ZAO – pob. Olomouc, f. Sbírka matrik SMK (1617–1949)",
      url: "https://digi.archives.cz",
      vademecumUrl: "https://vademecum.archives.cz",
      badge: "Farní matriky N/O/Z (1617–1949)",
      description: "Hlavní pramen pro matriční výzkum obce Dlouhomilov a přifařených vsí [[ref:ref_zao_matriky|Matriky Dlouhomilov Zá II|doc]]: ZAO – pob. Olomouc, fond Sbírka matrik Severomoravského kraje (f. Sbírka matrik SMK) – Římskokatolické farní úřady Dlouhomilov (od r. 1786 pro Dlouhomilov s Medelským a obě Olešné), Rohle (1720–1786; Benkov zde zůstal až do r. 1932!) a Dubicko (1617–1722) [[ref:ref_zao_matriky_dubicko_rohle_1650_1785|Matriky Dubicko & Rohle|doc]].",
      signatures: "Dlouhomilov: sign. Zá II 1 až Zá II 10 (inv. č. 8359–8364, 11248, 14834, let 1786–1949; živá matrika Zá II 9 N 1914–1949 dosud na OÚ Brníčko). Starší farnosti: Dubicko (Zá IV 1 z let 1617–1694; Zá IV 2, inv. č. 8377 s oddílem N 1695–1722 na str. 948–1095), Zábřeh (Zá I 1, inv. č. 8332, 1649–1692), Brníčko / Lesnice (Zá VI 5, 6, 19, inv. č. 8395, 8396, 8399, 12328, od 1653/1676) a Rohle (Zá VIII 1, 6, 10, 14, 15, již 1720–1786; Benkov až do r. 1932).",
      steps: [
        "Otevřete digi.archives.cz a zvolte sekci 'Matriky' (nebo vademecum.archives.cz).",
        "Od roku 1786 zadejte Původce 'Dlouhomilov' ('Zá II') pro Dlouhomilov, Medelské a obě Olešné; pro Benkov (1720–1932) i pro starší roky 1720–1786 hledejte v Rohli ('Zá VIII') a do roku 1722 v Dubicku ('Zá IV 1–2').",
        "Vždy začínejte abecedními indexy (Index N, Index O, Index Z — v Rohli např. Zá VIII 14 a 15) a sňatky hledejte primárně ve farnosti nevěsty (např. Brníčko Zá VI 5).",
        "Podrobné signatury, permalinky a přepisy let 1650–1787 viz <a href=\"docs/matriky_dubicko_a_rohle_1650_1785.md\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline font-bold text-amber-900\">matriky_dubicko_a_rohle_1650_1785.md ↗</a>."
      ]
    },
    {
      name: "SOkA Šumperk, f. OÚ Zábřeh & f. OÚ Šumperk I (Sčítání, Kroniky & ONV)",
      url: "https://vademecum.archives.cz",
      badge: "Sčítání lidu, Kroniky & ONV",
      description: "Základní pramen pro rekonstrukci osídlení jednotlivých domů (čp.) v letech 1857–1921 a moderních dějin 20. století: pro Dlouhomilov s osadou Medelské fond Okresní úřad Zábřeh (f. OÚ Zábřeh; pom. 411, NAD 1000) [[ref:ref_zao_scitani_dlouhomilov|Sčítání Dlouhomilov|doc]] a Archiv obce Dlouhomilov; pro tehdy samostatný Benkov (Benke) fond Okresní úřad Šumperk – I (f. OÚ Šumperk I; pom. 409, NAD 999) [[ref:ref_zao_scitani_benkov|Sčítání Benkov|doc]]. Dále zde leží Pamětní kniha farnosti dlouhoveské (1899 [1356]–1986) [[ref:ref_zao_arcibiskupstvi_farni_kronika|Farní kronika|doc]], obecní kronika (od r. 1924) a fondy ONV Zábřeh i ONV Šumperk (k. 679, 682, K 35 pro církevní poměry 1948–1968).",
      signatures: "f. OÚ Zábřeh (Dlouhomilov & Medelské; pom. 411, NAD 1000): karton 253 (inv. č. 1299, 1857), 300 (inv. č. 1392, 1869), 330 (inv. č. 1476, 1880 – 292 sn., kompletně přepsán celý Dlouhomilov i osada Medelské: 96 domů [92 obydlených + 4 neobydlené/zbořené: čp. 3, 19, 29, 81], 699 přít. / 735 zaps. = 100 % shoda s ČSÚ), 356 (inv. č. 1560, 1890 – 292 sn., 100 domů vč. širšího sčítacího okrsku Medelského s odlehlými samoty, 807 zaps. / 772 přít. os.), kartony 396–397 (inv. č. 1664, 1900 – 106 domů vč. širšího okrsku Medelského, 866 zaps. / 847 přít. os.), 436 (inv. č. 1765, 1910 – 902 zaps. / 886 přít. os.), fascikl 3 (inv. č. 1863, 1921 – 820 os.). f. OÚ Šumperk I (Benkov; pom. 409, NAD 999): kart. 158 (1857), 205 (1869), 247 (1880), 281 (inv. č. 934, 1890 – 124 sn., všech 44 domů, 273 přít. / 288 zaps. os.), 326 (inv. č. 1010, 1900 – 43 domů, 274 zaps. os.), karton 365 (inv. č. 1086, 1910 – 45 domů, 275 os.), fascikl 2 (inv. č. 1163, 1921 – všech 219/219 sn., 45 sběrných archů domovních + 211 os.). Farní kronika 1899–1986; ONV Šumperk (k. 679, 682, K 35) & ONV Zábřeh (k. 302–307).",
      steps: [
        "Na portálu digi.archives.cz vyhledejte 'Okresní úřad Zábřeh' (pro Dlouhomilov/Medelské; v pomůckách též pod NAD 1000) nebo 'Okresní úřad Šumperk – I' (pro Benkov; v pomůckách pod NAD 999).",
        "Zvolte příslušný sčítací rok (1857, 1869, 1880, 1890, 1900, 1910, 1921) – archy jsou řazeny vzestupně podle čísel popisných (Dlouhomilov čp. 1–118, Medelské čp. 1–5, Benkov čp. 1–45).",
        "Pro prezenční studium 20. století (farní kronika, Sokol, retribuce TNK Zábřeh, kolektivizace a církevní tajemníci) viz průvodce v <a href=\"docs/kvalifikacni_prace_a_literatura.md\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline font-bold text-amber-900\">kvalifikacni_prace_a_literatura.md ↗</a>.",
        "Každý sčítací dům obsahuje jmenný seznam obyvatel, data a místa narození, obcovací řeč, vyznání, zaměstnavatele i soupis hospodářského zvířectva."
      ]
    },
    {
      name: "Moravský zemský archiv v Brně (ARON) / ZAO – Zemské desky, Lánové rejstříky & Gruntovnice",
      url: "https://www.mza.cz/aron/apu/d4a61780-da2e-4276-89f2-5d47d83230ba",
      badge: "Zemské desky, Lánové rejstříky & Gruntovnice",
      description: "Prvopočátky držby před rokem 1850. Digitální fondy MZA Brno (ARON): fond A 3 Stavovské rukopisy (NKP Moravské zemské desky 1348–1642 a Knihy půhonné), f. D 1 Lánové rejstříky (1656–1677), f. D 2 Rektifikační akta (1749/1756) a f. D 3 Dominikální fase (1750) spolu se čtyřmi digitalizovanými gruntovními knihami Dlouhomilova (inv. č. 164, 207, 225, 275) v ZAO – pob. Olomouc, f. Vs Zábřeh (Velkostatek Zábřeh).",
      signatures: "MZA Brno (ARON): f. A 3 Stavovské rukopisy – ZDO Kniha XVII (1506–1515, sn. 10/32 & 22/32), Kniha XXX–XXXII (1588–1603); f. D 1 Lánové rejstříky, sign. 141 (1677, fol. 76r–79v); f. D 2 Rektifikační akta, sign. 141 Část 1 (1749) & Část 2 (17. 8. 1756); f. D 3 Dominikální fase, sign. 172/1 (1750). Edice: Libri citationum I, IV/2, VI, VII (CMS online) & Matějek MZD II–III. ZAO – pob. Olomouc, f. Vs Zábřeh (pom. č. 370, NAD 1549): Urbář 1585 (sign. URB00015585); Gruntovní knihy Dlouhomilov & Medelské inv. č. 164, sign. 428 ((1596)1635–1767), inv. č. 207, sign. 20000 (1768–1881), inv. č. 225, sign. 20118 (chalupy 1768–1880), inv. č. 275, sign. 20001 (1827–1881); Benkov 1617–1879.",
      steps: [
        "Pro středověké a předbělohorské držitele panství (Tunklové → Trčkové → Boskovicové → Žerotínové) a spory poddaných použijte v MZA ARON fond A 3 (Zemské desky olomoucké XVII, XXX–XXXII) a edice půhonných knih na sources.cms.flu.cas.cz.",
        "Pro předbělohorský horizont využijte Urbář zábřežského panství z roku 1585 (pořízený za Jana z Boskovic na Třebové a Zábřehu: 22 usedlíků v Dlouhomilově, 8 v Medelském, 10 v Benkově).",
        "Pro pobělohorské držitele a tereziánskou daňovou reformu slouží v MZA Brno (ARON) fondy D 1 sign. 141 (1656–1657 a 13. 10. 1677), D 2 sign. 141 (1749 a 17. 8. 1756) a D 3 sign. 172/1 (1750), pro dějiny jednotlivých statků a chalup 1623–1881 čtyři gruntovnice ZAO (inv. č. 164, 207, 225, 275).",
        "Podrobné přepisy, listiny družiny Benedy z Dubicka (CDM II–IV, XV; MZA E 7 sign. G 191), regesta a rejstříky domů: <a href=\"docs/puvod_dluhomila_a_zdo_1356_1447.md\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline font-bold text-amber-900\">puvod_dluhomila_a_zdo_1356_1447.md ↗</a> (1226–1447), <a href=\"docs/zemske_desky_a_puhony_1466_1622.md\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline font-bold text-amber-900\">zemske_desky_a_puhony_1466_1622.md ↗</a> (1463–1623), <a href=\"docs/lanove_rejstriky_a_rektifikace_1657_1756.md\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline font-bold text-amber-900\">lanove_rejstriky_a_rektifikace_1657_1756.md ↗</a> (1657–1756) a <a href=\"docs/gruntovni_knihy_dlouhomilov_1596_1881.md\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline font-bold text-amber-900\">gruntovni_knihy_dlouhomilov_1596_1881.md ↗</a> (1596–1881)."
      ]
    },
    {
      name: "ÚAZK ČÚZK & CENIA – Stabilní katastr (1834) & Letecké snímky (1937–2026)",
      url: "https://ags.cuzk.gov.cz/archiv/",
      badge: "Stabilní katastr & Letecké snímky (LMS)",
      description: "Nejkomplexnější mapové a letecké prameny pro krajinnou a stavební proměnu obce: Císařské povinné otisky stabilního katastru z roku 1834 (1 : 2 880) [[ref:ref_cuzk_stabilni_katastr|Stabilní katastr 1834|doc]], Archiv leteckých měřických snímků ČÚZK (LMS 1937–2026) [[ref:ref_lms_cuzk_archiv|LMS ČÚZK|doc]], živé Archivní ortofoto ČR (WMS-ORTOARCHIV 2000–2022) a Historická ortofotomapa z 50. let (1953–1954, CENIA / VGHMÚř Dobruška / MO ČR, CC-BY 4.0) [[ref:ref_cenia_orto_1953|CENIA 1953|doc]].",
      signatures: "Katastr 1834: k.ú. Dlouhomilov (626643), sign. MOR102618340. LMS ČÚZK (1937–2026): 22 roč. Dlouhomilov (117 sn., od WMSA08.1937.ZABR52.08020), 21 roč. Medelské, 23 roč. Benkov (vč. 1969 & 1978 RGB); klad SM5 ZABR31–ZABR53. Živé WMS: ČÚZK WMS-ORTOARCHIV (2000–2022) & CENIA ortofotomapa_historicka (vrstva orto, CC-BY 4.0).",
      steps: [
        "Pro stabilní katastr (1834) i letecké měřické snímky (1937–2026) otevřete <a href=\"https://ags.cuzk.gov.cz/archiv/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline font-bold text-amber-900\">ags.cuzk.gov.cz/archiv/ ↗</a> a vyhledejte k.ú. Dlouhomilov (sign. MOR102618340) nebo vrstvu LMS.",
        "Přímý prohlížeč historické ortofotomapy z let 1953–1954 poskytuje služba <a href=\"https://gis.cenia.cz/mapcache/ortofotomapa_historicka/wms?SERVICE=WMS&amp;REQUEST=GetCapabilities\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline font-bold text-amber-900\">CENIA WMS (CC-BY 4.0) ↗</a> a vrstvy 2000–2022 služba <a href=\"https://geoportal.cuzk.gov.cz/geoserver/wms_ortofoto_archiv/wms?SERVICE=WMS&amp;REQUEST=GetCapabilities\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline font-bold text-amber-900\">ČÚZK WMS-ORTOARCHIV ↗</a>.",
        "Zkontrolujte parcelní číslo stavení (červené = stavební st., černé = pozemkové p. č.) a porovnejte starou zástavbu s leteckými snímky let 1937, 1953, 2003 a 2022 v naší interaktivní mapě.",
        "Nezdigitalizované ročníky LMS (1981, 1983, 1984, 1985, 1987 [Benkov], 1989) lze u ČÚZK vyžádat na e-mailu zu-obchod@cuzk.gov.cz."
      ]
    },
    {
      name: "NPÚ – Památkový katalog & ÚSKP ČR",
      url: "https://www.pamatkovykatalog.cz/soupis-pamatek?obec=Dlouhomilov",
      badge: "Kulturní památky (VPZ ÚSKP 2350)",
      description: "Ústřední seznam kulturních památek České republiky a digitální archiv původních evidenčních listů nemovitých památek (MIS IISPP).",
      signatures: "Vesnická památková zóna Dlouhomilov (rejstř. č. ÚSKP 2350, prohlášena 1995). Kostel Všech svatých čp. 1 (r. č. 26886/8-865), usedlost čp. 5 (27339/8-866), dědičná rychta čp. 7 (51795/9-103), usedlost čp. 8 (35007/8-867), usedlost čp. 24 (22688/8-868), usedlost čp. 29 (19977/8-869), usedlost čp. 43 (33784/8-870), kaplička v Benkově (28584/8-871).",
      steps: [
        "V Památkovém katalogu NPÚ otevřete obec Dlouhomilov.",
        "Prohlédněte si architektonický popis, památkovou hodnotu a stavební historii.",
        "Pro původní evidenční listy památkářů otevřete odkaz do systému IISPP (dokument ID 1139925 pro čp. 29)."
      ]
    },
    {
      name: "Wikipedie & Wikidata & Commons",
      url: "https://cs.wikipedia.org/wiki/Seznam_kulturn%C3%ADch_pam%C3%A1tek_v_Dlouhomilov%C4%9B",
      badge: "Encyklopedie & Otevřená data",
      description: "Strukturovaný seznam památek Dlouhomilova s propojením na Wikidata položky a fotogalerii na Wikimedia Commons.",
      signatures: "Wikidata Q-identifikátory památek obce, souřadnice památných objektů a historická i moderní fotodokumentace na Wikimedia Commons.",
      steps: [
        "Otevřete článek 'Seznam kulturních památek v Dlouhomilově'.",
        "Využijte Wikidata propojení na mezinárodní rodopisné a geografické databáze.",
        "Prohlédněte si volně dostupné historické i moderní fotografie lidové architektury."
      ]
    }
  ],
  dictionary: [
    { term: "Bauer / Rusticus", cz: "Sedlák, rolník, láník (držitel celého gruntu)" },
    { term: "Gärtner / Chalupner", cz: "Zahradník, chalupník (menší hospodář s malým polem)" },
    { term: "Häusler / Domkař", cz: "Domkař (vlastník domku bez orné půdy)" },
    { term: "Inmann / Podruh", cz: "Podruh (nájemník v cizím stavení, často nádeník či řemeslník)" },
    { term: "Auszügler / Ausgedinger", cz: "Výměnkář (bývalý hospodář na odpočinku na výminku)" },
    { term: "Knecht / Magd", cz: "Čeledín / Děvečka" },
    { term: "Wirtshaus / Schenke", cz: "Hostinec, hospoda, nálevna" },
    { term: "Schmiede", cz: "Kovárna" },
    { term: "Mühle", cz: "Mlýn" },
    { term: "Weber", cz: "Tkadlec (časté vedlejší řemeslo na Zábřežsku)" },
    { term: "Schuhmacher / Schuster", cz: "Švec, obuvník" },
    { term: "Schneider", cz: "Krejčí" },
    { term: "Vladyka / Zeman (Nobilis minor / Curia allodialis)", cz: "Plně urozený nižší šlechtic se svobodným deskovým dvorem (alodem) a prestižním dvoučlenným jménem – vrstva předpokládaného zakladatele Dlúhomila [hyp] a vladyků z Dlouhomilova (1356–1397) [[ref:ref_mzd_1356_1447|ZDO I|ed]] [[ref:ref_hosak_sramek_1970_1980|Hosák–Šrámek|lit]]" },
    { term: "Druho (druhones)", cz: "Staročeský osobně svobodný ozbrojený družiník a klient velmože na prahu nižší šlechty (statuta 1229/1237; r. 1263 doložen Kunrátek, druho pana Benedy z Dubicka) [[ref:ref_mzd_1356_1447|CDM III, s. 353|ed]] – hypotetická líheň drobných panošů, manů a dědičných rychtářů [hyp]" },
    { term: "Sluhoň (sluhones / zluhones)", cz: "Neurozený vrchnostenský služebník (lovec, psář, lesní hlídač) usazený na služebním lánu osvobozeném od desátku bez svobodného dvora (listiny biskupa Bruna 1263–1272) [[ref:ref_mzd_1356_1447|CDM III|ed]] – pravděpodobný původ názvu sousedního Sluhoňova [hyp]" }
  ],
  houseNumberingContinuity: {
    title: "Kontinuita číslování domů a přehled matrik po domech (1770–1949)",
    subtitle: "Srovnání Stabilního katastru (1834), sčítacích operátů (1857–1921) a farních matrik (1786–1949)",
    overview: "Analýza archivních pramenů prokázala mimořádnou stabilitu číslování domů v Dlouhomilově. Základní selské grunty a chalupy v historickém jádru obce (čp. 1 až čp. 80) si podržely svá tereziánská/josefínská čísla popisná beze změny od konce 18. století až do poloviny 20. století. Nová čísla popisná (od čp. 81 výše) vznikala postupným přiřazováním na konec číselné řady při dělení gruntů, výstavbě výměnků a domkařské zástavbě.",
    numberingSeries: [
      {
        locality: "Dlouhomilov (Lomigsdorf)",
        range: "čp. 1 – 141 (+ odlehlá čp.)",
        cadastralNote: "Hlavní katastrální území Dlouhomilov (kód 626643). Do roku 1869 stabilně 80 domů, do roku 1921 nárůst na 118 domů, v matrikách do r. 1949 zachyceno 154 čísel (493 matričních zápisů v letech 1889–1949)."
      },
      {
        locality: "Medelské (Dreihofen / Tři Dvory)",
        range: "Medelské čp. 1 – 10",
        cadastralNote: "Osada na jižním okraji k. ú. Dlouhomilov měla vlastní samostatnou číselnou řadu čp. 1–10 (stavební parcely st. 1–11). V katastru z roku 1834 zapsáno 8 domů (čp. 1 rodina Schafarz / Šafář), v roce 1921 celkem 10 domů."
      },
      {
        locality: "Benkov (Benke)",
        range: "Benkov čp. 1 – 49",
        cadastralNote: "Samostatné katastrální území a samostatná obec v okrese Šumperk (SOkA Šumperk, f. OÚ Šumperk I) až do sloučení r. 1960; církevně příslušel k farnosti Rohle až do r. 1932 (poté pod Dlouhomilovem). Kompletně zpracováno v portálu za roky 1910 (45 domů, 275 os.) a 1921 (211 os. + všech 45 sběrných archů domovních z 219/219 snímků); v matrikách Zá II (1889–1949) dále podchyceno 109 zápisů ve 40 domech."
      }
    ],
    evolution: [
      { period: "1834", source: "Stabilní katastr (parcelní protokol)", count: "80 domů (+ 8 v Medelském)", note: "Původní gruntovní a chalupnická síť čp. 1–80" },
      { period: "1857 & 1869", source: "Sčítání lidu (karton 253, 300)", count: "80 domů", note: "Beze změny rozsahu číslování (čp. 1–80)" },
      { period: "1890", source: "Sčítání lidu (karton 356)", count: "100 domů (807 zaps. / 772 přít. os.)", note: "Kompletní přepis Dlouhomilova (79 obydlených + 1 neobydlený) a širšího sčítacího obvodu Medelského vč. přidružených usedlostí a samot (20 sčítaných domů / 165 zaps. / 149 přít. os.)" },
      { period: "1900", source: "Sčítání lidu (kartony 396–397)", count: "106 domů (866 zaps. / 847 přít. os.)", note: "100% revize dle sběrného archu (Sammelbogen): 85 domů Dlouhomilov + 21 domů širšího sčítacího okrsku Medelské (jádro osady tvořilo 5–10 čp.); mimo to 43 domů / 274 zaps. os. v Benkově" },
      { period: "1910", source: "Sčítání lidu (karton 436)", count: "115 domů", note: "Rozšíření zástavby na okrajích obce (čp. 107–115, vč. čp. 110)" },
      { period: "1921", source: "Sčítání lidu (fascikl 3)", count: "118 domů (+ 10 v Medelském)", note: "Prvorepublikový stav (čp. 1–118)" },
      { period: "1889–1949", source: "Matriky N/O/Z (sign. Zá II 7, Zá II 10)", count: "154 evidovaných čp.", note: "Souvislá řada po čp. 141 + nová meziválečná výstavba" }
    ],
    keyHouses: [
      { houseId: "cp3", label: "čp. 3 (Domkářské stavení u Dvořáků)", parcel1834: "st. 5", parcel1910: "st. 5", continuity: "Nepřetržitá (1834–1921+)", families: "rodina Dvořákova (vdova Kateřina *1845, syn Jan *1892)", parishRecords: "Sčítání 1921 (4 obyvatelé)" },
      { houseId: "cp4", label: "čp. 4 (Dům u Košů a Vénosů)", parcel1834: "st. 6", parcel1910: "st. 6", continuity: "Nepřetržitá (1834–1921+)", families: "Antonín Koš (*1873) • Františka Vénosová (*1853) • Josef Vénos (*1871)", parishRecords: "Sčítání 1921 (3 byty, 8 obyvatel)" },
      { houseId: "cp5", label: "čp. 5 (Usedlost u Lukasů – památka ČR)", parcel1834: "st. 7", parcel1910: "st. 7", continuity: "Nepřetržitá (1834–1949)", families: "Merta / Pavlík → Karel (*1860) a Filomena (*1864) Lukasovi", parishRecords: "7 zápisů (1889–1949) + Sčítání 1921" },
      { houseId: "cp6", label: "čp. 6 (Selská usedlost u Jílků)", parcel1834: "st. 9", parcel1910: "st. 9", continuity: "Nepřetržitá (1834–1921+)", families: "Marie Jílková (*1849) • rodina Jana Šindlera (*1855)", parishRecords: "Sčítání 1921 (2 byty, 8 obyvatel)" },
      { houseId: "cp7", label: "čp. 7 (Dědičná rychta – památka ČR)", parcel1834: "st. 10", parcel1910: "st. 10", continuity: "Nepřetržitá (1623–1949)", families: "Jan Berka († před 1623) → Blaháček → Jílek → Závodní → Merta (od 1706) → Koryčán → Hvížď", parishRecords: "8 zápisů (1889–1949) + 100 zápisů sčítání" },
      { houseId: "cp8", label: "čp. 8 (Venkovská usedlost u Braných)", parcel1834: "st. 11", parcel1910: "st. 11", continuity: "Nepřetržitá (1834–1921+)", families: "Isidor Braný (*1860) s chotí Sidonií (*1862) • Petr Dvořák (*1886) • Isidor Krestin (*1887)", parishRecords: "Sčítání 1921 (3 byty, 14 záznamů)" },
      { houseId: "cp10", label: "čp. 10 (Láník u Jílků a Šafářů)", parcel1834: "st. 14", parcel1910: "st. 14", continuity: "Nepřetržitá (1815–1949)", families: "Gilek (Jílek) → Šafář (z Medelského čp. 1)", parishRecords: "6 zápisů (1889–1949) + 71 zápisů sčítání" },
      { houseId: "cp22", label: "čp. 22 (Grunt u Dvořáků / dříve Bokšanů)", parcel1834: "st. 30", parcel1910: "st. 30", continuity: "Nepřetržitá (1623–1949)", families: "Bokšan (před 1623–1741) → Petr Dvořák (1741) → Pavel st. (1755) → Pavel ml. (*1763, od 1788) → Petr (*1793) → Josef (*1816) → Josef (*1857) → Karel (*1880)", parishRecords: "7 zápisů (1889–1949) + 71 zápisů sčítání" },
      { houseId: "cp24", label: "čp. 24 (Selská usedlost s bránou)", parcel1834: "st. 32", parcel1910: "st. 32", continuity: "Nepřetržitá (1757–1949)", families: "Vlček (před 1757–1842) → František Kouřil (1842) → Karel Dvořák (*1850 & *1888)", parishRecords: "10 zápisů (1889–1949) + sčítání 1890–1921" },
      { houseId: "cp29", label: "čp. 29 (Statek u Dvořáků – památka ČR)", parcel1834: "st. 63 (a st. 62 stodola)", parcel1910: "st. 63 / st. 62", continuity: "Nepřetržitá (1654/1679–1949)", families: "Pavel & Hanß Dvořák (1654/1677) → Pavel (1679) → Šauštal → Jan (1777) → Johann (*1795) → Karel (*1839) → Alois (*1830) → Josef (*1879)", parishRecords: "12 zápisů (1889–1949) + 86 zápisů sčítání" },
      { houseId: "cp46", label: "čp. 46 (Chalupa u Dvořáků, dříve Göllnerových)", parcel1834: "st. 60", parcel1910: "st. 60", continuity: "Nepřetržitá (1817–1949)", families: "Göllner (1817) → Karel Dvořák (1841–1863) → Alois Dvořák (*1840) → Jan (*1873) • Berka", parishRecords: "9 zápisů (1889–1949) + 19 zápisů sčítání" },
      { houseId: "cp110", label: "čp. 110 (Kovárna a domek u Berkových)", parcel1834: "— (vznik před 1910)", parcel1910: "st. 120", continuity: "Od přelomu 19./20. stol.", families: "František Berka (*1866, kovář) → Jan Berka (*1894)", parishRecords: "1 zápis (úmrtí 1945) + 16 zápisů sčítání" },
      { houseId: "medelske_cp1", label: "Medelské čp. 1 (Statek u Šafářů a Minářů)", parcel1834: "st. 1 (Medelské)", parcel1910: "st. 1 (Medelské)", continuity: "Nepřetržitá (1815–1921+)", families: "Schafarz (Šafář) → Jan Minář st. (*1847) & Jan Minář ml. (*1876)", parishRecords: "Sčítání 1921 (2 byty, 13 obyvatel)" },
      { houseId: "medelske_cp2", label: "Medelské čp. 2 (Domkářské stavení u Nejedlých a Minářů)", parcel1834: "st. 2 (Medelské)", parcel1910: "st. 2 (Medelské)", continuity: "Nepřetržitá (1834–1948+)", families: "Alois Nejedlý (*1869) • Adolf Minář (*1892) s chotí Ludmilou (*1895)", parishRecords: "Sčítání 1921 (2 byty, 6 obyvatel)" }
    ]
  }
};
