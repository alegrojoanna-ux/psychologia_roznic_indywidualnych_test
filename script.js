// ============================================================
// DANE: NAZWY BLOKÓW
// ============================================================
const BLOCK_NAMES = {
  1: "Genetyka zachowania",
  2: "Pojęcie i geneza RO",
  3: "Temperament – podstawy i Pawłow",
  4: "RTT i FCZ-KT(R)",
  5: "Inteligencja",
  6: "IE i inteligencje wielorakie",
  7: "Style poznawcze",
  8: "Psychologia twórczości"
};

const BLOOM = { 1:"Pamiętaj", 2:"Rozumiej", 3:"Stosuj", 4:"Analizuj" };
const SRC = { cwiczenia:"Ćwiczenia", wyklad:"Wykład" };

// ============================================================
// PYTANIA
// Każde pytanie ma 4 odpowiedzi — każda z nich uczy prawdziwej treści.
// fb = feedback inline (krótki, 1-2 zdania)
// lesson = mini-lekcja (głębszy kontekst, 3-5 zdań)
// ============================================================
const QUESTIONS = [

// ─────────────────────────────────────────────────────────────
// BLOK 1 — GENETYKA ZACHOWANIA
// ─────────────────────────────────────────────────────────────

{ id:101, block:1, source:"cwiczenia", level:1, topic:"Galton i początki",
  question:"Kim był Francis Galton i co zawdzięcza mu psychologia różnic indywidualnych?",
  answers:[
    { text:"Twórcą metody korelacji i regresji do średniej; pionierem pomiaru dziedziczności cech psychicznych (Nature or Nurture?)", correct:true,
      fb:"✅ Galton (kuzyn Darwina) w 'Hereditary Genius' (1869) jako pierwszy systematycznie badał dziedziczność zdolności. Wprowadził korelację, regresję, psychometrię, eugenikę i genetykę zachowania." },
    { text:"Odkrywcą struktury podwójnej helisy DNA i kodu genetycznego, co umożliwiło badanie genów zachowania", correct:false,
      fb:"❌ To Watson i Crick (1953). Galton działał w XIX w., na długo przed odkryciem DNA. Jego metody były statystyczne, nie molekularne." },
    { text:"Twórcą teorii ewolucji przez dobór naturalny, którą później zastosowano do zachowania", correct:false,
      fb:"❌ To Charles Darwin — kuzyn Galtona. Galton zaadaptował idee ewolucji do badania dziedziczności cech psychicznych, ale sam ich nie sformułował." },
    { text:"Autorem teorii warunkowania klasycznego, wyjaśniającego jak środowisko kształtuje zachowanie", correct:false,
      fb:"❌ To Iwan Pawłow (~1900). Galton zajmował się dziedzicznością i pomiarem, Pawłow — uczeniem się przez skojarzenia u zwierząt." }
  ],
  hint:"Kuzyn Darwina; Nature or Nurture?; korelacja i regresja.",
  lesson:"Galton (1822–1911) zapoczątkował trzy dziedziny: genetykę zachowania, psychometrię i eugenikę. W 'Hereditary Genius' (1869) po raz pierwszy postawił pytanie Nature or Nurture? i wykazał, że wybitne zdolności skupiają się w rodzinach. Stworzył pojęcia korelacji i regresji do średniej — narzędzia używane w psychologii po dziś dzień. Był też kuzynem Darwina, co wpłynęło na jego myślenie o dziedziczności." },

{ id:102, block:1, source:"cwiczenia", level:1, topic:"Cel genetyki zachowania",
  question:"Jaki jest zasadniczy cel badań behawioralnogenetycznych według Strelau (2021)?",
  answers:[
    { text:"Ustalenie wkładu czynników genetycznych w ogólną wariancję fenotypową cech lub zachowań, przy jednoczesnej kontroli wpływów środowiskowych", correct:true,
      fb:"✅ Genetyka zachowania jest nauką o wariancji populacyjnej: pyta, ile z różnic między ludźmi wynika z genów, a ile ze środowiska. Środowisko rozumie szeroko — jako wszystko, co nie jest genotypem." },
    { text:"Identyfikacja pojedynczych genów odpowiedzialnych za konkretne cechy osobowości i temperamentu", correct:false,
      fb:"❌ To cel genetyki molekularnej (np. poszukiwanie QTL). Genetyka zachowania zajmuje się wariancją fenotypową na poziomie populacji, nie pojedynczymi genami." },
    { text:"Badanie zmian w ekspresji genów wywoływanych przez stresujące doświadczenia życiowe (epigeneza)", correct:false,
      fb:"❌ To epigeneza — regulacja ekspresji genów przez środowisko. Genetyka zachowania bada WKŁAD genów w wariancję cech, a epigeneza to osobna gałąź biologii." },
    { text:"Porównanie genomów różnych gatunków w celu ustalenia ewolucji zachowań społecznych", correct:false,
      fb:"❌ To genetyka porównawcza i etologia ewolucyjna. Genetyka zachowania skupia się na zmienności WEWNĄTRZGATUNKOWEJ u ludzi (i niektórych zwierząt laboratoryjnych)." }
  ],
  hint:"Wariancja fenotypowa; geny kontra środowisko; populacja.",
  lesson:"Genetyka zachowania stoi na granicy genetyki ilościowej i psychologii. Jej pytanie brzmi: dlaczego ludzie różnią się od siebie? Odpowiedź szuka w proporcjach wariancji genetycznej i środowiskowej. Środowisko definiowane jest maksymalnie szeroko — wszystko od łona matki po kulturę, jeśli nie jest genotypem. Nie mówi o tym, co jest z góry zdeterminowane u jednostki, lecz o tym, co wyjaśnia różnice między jednostkami w populacji." },

{ id:103, block:1, source:"cwiczenia", level:2, topic:"Fenotyp, genotyp, pojęcia",
  question:"Które twierdzenie NAJLEPIEJ opisuje relację między fenotypem, genotypem i środowiskiem?",
  answers:[
    { text:"Fenotyp = wynik interakcji genotypu ze środowiskiem; ten sam genotyp może dać różne fenotypy w różnych środowiskach", correct:true,
      fb:"✅ Fenotyp to obserwowalny zestaw cech organizmu (nie tylko morfologia, ale też zachowanie, fizjologia). Formuła P = G × E (lub P = G + E) oddaje tę zależność." },
    { text:"Genotyp jest bezpośrednio obserwowalny i stanowi sumę wszystkich cech fizycznych jednostki", correct:false,
      fb:"❌ To definicja fenotypu, nie genotypu. Genotyp to zestaw informacji genetycznej (DNA) — jest latentny, nieobserwowalny bez badań molekularnych." },
    { text:"Środowisko determinuje fenotyp niezależnie od genotypu; geny jedynie ustalają gatunkowe minimum biologiczne", correct:false,
      fb:"❌ To sytuacjonizm biologiczny — stanowisko odrzucone przez współczesną genetykę. Badania bliźniąt MZ wychowywanych osobno pokazują znaczący wkład genotypu." },
    { text:"Plejotropizm oznacza, że jeden gen koduje wyłącznie jedną cechę fenotypową z absolutną precyzją", correct:false,
      fb:"❌ To odwrotność plejotropizmu. Plejotropizm to zjawisko, gdy jeden gen wpływa na WIELE cech fenotypowych — np. geny wpływające jednocześnie na wzrost i wagę." }
  ],
  hint:"Plejotropizm; formuła P = G + E; obserwowalność.",
  lesson:"Fenotyp obejmuje wszystkie obserwowalne cechy organizmu — od morfologii po zachowanie i fizjologię. Genotyp to 'przepis' w DNA. Ta sama receptura może dać różne rezultaty w zależności od 'kuchni' — środowiska. Plejotropizm (jeden gen → wiele cech) tłumaczy, dlaczego korelują ze sobą cechy takie jak wzrost i waga. Epigeneza pokazuje, że ekspresja genów zmienia się przez całe życie pod wpływem doświadczeń." },

{ id:104, block:1, source:"cwiczenia", level:1, topic:"Metody genetyki zachowania — zwierzęta",
  question:"Które metody są WŁAŚCIWE dla badań z użyciem zwierząt w genetyce zachowania?",
  answers:[
    { text:"Chów wsobny (parzenie rodzeństwa w kolejnych pokoleniach) i hodowla selektywna (parzenie osobników ekstremalnych pod względem badanej cechy)", correct:true,
      fb:"✅ Chów wsobny prowadzi do homozygotyczności — szczepy różnią się tylko genotypem. Hodowla selektywna (Tryon 1927–40: szczury maze-bright/maze-dull) pokazuje, ile wariancji jest genetyczna." },
    { text:"Studia adopcyjne i porównanie bliźniąt MZ wychowywanych razem lub osobno", correct:false,
      fb:"❌ Studia adopcyjne i metoda bliźniąt to metody stosowane u LUDZI. Adopcja zwierząt laboratoryjnych nie dostarcza takich samych informacji genetycznych." },
    { text:"Kwestionariusze temperamentu i wywiady biograficzne na temat historii rodzinnej", correct:false,
      fb:"❌ Kwestionariusze wymagają rozumienia języka i samoopisu — to metody wyłącznie dla ludzi. U zwierząt stosuje się bezpośrednie obserwacje zachowania." },
    { text:"Studia rodzinne: porównanie krewnych I, II i III stopnia w zakresie podobieństwa cech", correct:false,
      fb:"❌ Studia rodzinne to metoda ludzka, badająca osoby, które dzielą zarówno geny, jak i środowisko. U zwierząt laboratoryjnych kontroluje się oba czynniki eksperymentalnie." }
  ],
  hint:"Tryon; szczury w labiryncie; homozygotyczność.",
  lesson:"Badania na zwierzętach umożliwiają pełną kontrolę eksperymentalną, niemożliwą u ludzi. Chów wsobny (inbreeding) — parzenie bliskiego rodzeństwa przez wiele pokoleń — daje szczepy niemal homozygotyczne, różniące się tylko genotypem. Hodowla selektywna Tryona (1927–1940) na szczurach maze-bright i maze-dull w 7 pokoleniach wyraźnie oddzieliła dwie populacje pod względem uczenia się labiryntu — klasyczny dowód na genetyczne podłoże zdolności poznawczych." },

{ id:105, block:1, source:"cwiczenia", level:2, topic:"Metody u ludzi — bliźnięta",
  question:"Co pozwala oddzielić wpływ genów od środowiska w metodzie bliźniąt MZ i DZ?",
  answers:[
    { text:"MZ mają 100% wspólnych genów, DZ — ok. 50%; jeśli MZ są bardziej podobni niż DZ, nadwyżkę podobieństwa przypisuje się czynnikom genetycznym", correct:true,
      fb:"✅ Logika: środowisko dla MZ i DZ wychowywanych razem jest podobne, więc większe podobieństwo MZ = efekt genów. MZ wychowywane osobno dalej pozwalają oddzielić geny od wspólnego środowiska." },
    { text:"Bliźnięta DZ mają identyczny genotyp, więc różnice między nimi wskazują na wpływ środowiska", correct:false,
      fb:"❌ DZ (dwuzygotyczne) to bliźnięta z dwóch oddzielnych komórek jajowych — dzielą średnio 50% genów, tak jak zwykłe rodzeństwo. Identyczny genotyp mają tylko MZ (jednojajowe)." },
    { text:"Metoda zakłada, że środowisko bliźniąt MZ i DZ jest zawsze identyczne, eliminując jego wpływ statystycznie", correct:false,
      fb:"❌ To zarzut wobec tej metody (Strelau, 2021). Środowisko społeczne MZ jest z reguły bardziej jednorodne — otoczenie traktuje je podobniej — co może zawyżać szacunki odziedziczalności." },
    { text:"DZ wychowywane osobno pozwalają oddzielić wpływ genotypu od środowiska rodzinnego", correct:false,
      fb:"❌ DZ wychowywane osobno są rzadko badani. To MZ wychowywane osobno stanowią 'naturalny eksperyment' — 100% wspólny genotyp, ale różne środowiska, co pozwala oszacować wpływ genów." }
  ],
  hint:"MZ=100% genów; DZ=50%; środowisko podobne dla obu.",
  lesson:"Metoda bliźniąt opiera się na logice: skoro MZ i DZ wychowywani razem mają podobne środowisko, to nadwyżka podobieństwa MZ nad DZ wskazuje na wkład genów. Porównanie MZ wychowywanych razem z MZ osobno pozwala z kolei ocenić wpływ wspólnego środowiska. Ograniczenia: środowisko MZ bywa bardziej jednorodne (traktowani podobnie przez otoczenie); warunki prenatalne różnią się nawet dla bliźniąt tego samego jaja." },

{ id:106, block:1, source:"cwiczenia", level:1, topic:"Składniki wariancji — addytywny",
  question:"Czym jest addytywny czynnik genetyczny w modelu wariancji fenotypowej?",
  answers:[
    { text:"Tą częścią programu genetycznego, która powoduje podobieństwo potomstwa do rodziców i jest przekazywana z pokolenia na pokolenie", correct:true,
      fb:"✅ Addytywność oznacza, że efekty alleli sumują się. Przy losowym doborze dziecko dziedziczy 50% genów od każdego rodzica — to ta część wariancji, którą 'widać' w podobieństwie rodzin." },
    { text:"Tą częścią genotypu, która sprawia, że potomek jest wyjątkowy i niepodobny do żadnego z rodziców", correct:false,
      fb:"❌ To nieaddytywny czynnik genetyczny (dominacja + epistaza). Nieaddytywność wynika z interakcji alleli i jest wyjątkowa dla każdej jednostki — poza bliźniętami MZ." },
    { text:"Wpływem środowiska wspólnego: status społeczny, atmosfera rodzinna, tradycje przekazywane rodzicom", correct:false,
      fb:"❌ To środowisko wspólne — to, co upodabnia członków rodziny nie przez geny, lecz przez wspólne doświadczenia (np. SES, klimat rodzinny, otoczenie fizyczne)." },
    { text:"Interakcją alleli w tym samym locus chromosomu, prowadzącą do dominacji jednego allelu nad drugim", correct:false,
      fb:"❌ To dominacja — składnik nieaddytywnego czynnika genetycznego. Dominacja zmniejsza podobieństwo fenotypowe między spokrewnionymi osobami (poza MZ)." }
  ],
  hint:"Podobieństwo do rodziców; 50% genów od każdego rodzica.",
  lesson:"Wariancja fenotypowa (VP) = VA (addytywna) + VD (dominacja) + VI (epistaza) + VC (środowisko wspólne) + VE (środowisko specyficzne). Addytywny czynnik (VA) odpowiada za to, że dzieci są podobne do rodziców — to właśnie tę część szacuje odziedziczalność wąska (h²). Nieaddytywny (VD+VI) sprawia, że każda jednostka jest wyjątkowa — i ta część nie jest bezpośrednio dziedziczona." },

{ id:107, block:1, source:"cwiczenia", level:2, topic:"Środowisko wspólne vs specyficzne",
  question:"Jak różni się środowisko WSPÓLNE od SPECYFICZNEGO w modelu wariancji fenotypowej?",
  answers:[
    { text:"Wspólne upodabnia rodzeństwo do siebie (SES, atmosfera w domu); specyficzne różnicuje je (grupy rówieśnicze, choroby, kolejność urodzeń)", correct:true,
      fb:"✅ Wspólne to wszystko, co dzieci w rodzinie doświadczają RAZEM. Specyficzne to to, co każde dziecko przeżywa ODRĘBNIE. Paradoks: środowisko specyficzne silniej wpływa na osobowość niż wspólne." },
    { text:"Środowisko wspólne obejmuje geny przekazywane przez oboje rodziców, specyficzne — mutacje de novo", correct:false,
      fb:"❌ Geny to nie środowisko w modelu behawioralnogenetycznym. Środowisko to ALL, co nie jest genotypem — zarówno wspólne, jak i specyficzne dotyczy doświadczeń, nie DNA." },
    { text:"Środowisko specyficzne to klimat, gęstość zaludnienia i ustrój polityczny; wspólne to relacje z rodzeństwem", correct:false,
      fb:"❌ Odwrotnie. Klimat i gęstość zaludnienia to przykłady środowiska WSPÓLNEGO (zewnątrzrodzinnego). Relacje z rodzeństwem (jeśli odrębne dla każdego dziecka) to specyficzne." },
    { text:"Oba rodzaje środowiska są ze sobą tożsame — różnią się jedynie wartością statystyczną wariancji", correct:false,
      fb:"❌ Są jakościowo odmienne: wspólne działa jednakowo na wszystkich członków rodziny (upodabnia), specyficzne — różnie (różnicuje). Ich proporcje zmieniają się też z wiekiem." }
  ],
  hint:"Wspólne = upodabnia; specyficzne = różnicuje; SES vs rówieśnicy.",
  lesson:"Zaskakujące odkrycie genetyki zachowania: dla osobowości i temperamentu środowisko WSPÓLNE wyjaśnia zaledwie ~5% wariancji, a środowisko SPECYFICZNE aż ~40%. Dzieci z tej samej rodziny, mimo identycznych rodziców i domu, rozwijają się różnie — bo każde ma inne przyjaźnie, inne przeżycia, inną pozycję w rodzeństwie. Wraz z wiekiem wpływ środowiska wspólnego maleje na rzecz specyficznego i czynnika genetycznego." },

{ id:108, block:1, source:"cwiczenia", level:2, topic:"Odziedziczalność h²",
  question:"Co dokładnie oznacza wskaźnik odziedziczalności h² i czego NIE oznacza?",
  answers:[
    { text:"h² = część wariancji fenotypowej przypisana wariancji genotypu w danej populacji; NIE oznacza, że cecha jest niezmienna ani zdeterminowana u jednostki", correct:true,
      fb:"✅ Odziedziczalność odnosi się wyłącznie do populacji, nie do jednostki. Wysoka h² nie wyklucza plastyczności — np. wzrost ma h²≈0.9, a mimo to poprawiła go poprawa diety." },
    { text:"h² = stopień, w jakim dana jednostka odziedziczyła cechę po swoich rodzicach w procesie transmisji genów", correct:false,
      fb:"❌ To determinacja genetyczna (Ned Block, 1995) — pojęcie dotyczące jednostki i jej przodków. Odziedziczalność dotyczy wyłącznie wariancji w populacji, nie transmisji u konkretnej osoby." },
    { text:"h² = stabilność cechy w czasie — im wyższa, tym bardziej cecha pozostaje stała przez całe życie", correct:false,
      fb:"❌ To stabilność rozwojowa, nie odziedziczalność. Poziom h² zmienia się nawet w trakcie ontogenezy tej samej osoby (np. IQ: h²≈40% u dzieci, ~60% u dorosłych)." },
    { text:"h² = korelacja między rodzicami i dziećmi — mierzy bezpośrednie genetyczne podobieństwo rodzic–potomek", correct:false,
      fb:"❌ Korelacja rodzic–dziecko jest jednym ze sposobów SZACOWANIA h², ale nie jest z nią tożsama. Na korelację wpływają też środowisko wspólne, selektywny dobór partnerów i addytywność." }
  ],
  hint:"Populacja, nie jednostka; Block (1995): odziedziczalność ≠ determinacja.",
  lesson:"Ned Block (1995) ostro rozróżnił determinację genetyczną (odnosi się do jednostki: co po kim dziedziczymy) od odziedziczalności (odnosi się do populacji: ile z różnic między ludźmi wyjaśniają geny). Wysoka h² danej cechy nie znaczy, że cecha jest 'z góry ustalona' ani że środowisko nie ma wpływu. Przykład: IQ ma h²≈0.5–0.7 u dorosłych, a mimo to odpowiednia edukacja podnosi wyniki. h² opisuje ISTNIEJĄCE warunki populacji, nie biologiczny pułap możliwości." },

{ id:109, block:1, source:"cwiczenia", level:2, topic:"Inteligencja — wkład czynników",
  question:"Jakie są średnie udziały czynników genetycznych i środowiskowych w wariancji inteligencji (metaanaliza Plomin i in., 2001)?",
  answers:[
    { text:"Genetyka ~50%, środowisko wspólne ~25%, środowisko specyficzne ~15%, błąd pomiaru ~10%", correct:true,
      fb:"✅ Dla inteligencji środowisko wspólne (dom, SES) ma relatywnie większy udział niż dla osobowości. Jednak wraz z wiekiem udział genetyki rośnie (dzieci: 40%, dorośli: 60%)." },
    { text:"Genetyka ~35%, środowisko wspólne ~5%, środowisko specyficzne ~40%, błąd ~20%", correct:false,
      fb:"❌ To proporcje dla OSOBOWOŚCI i TEMPERAMENTU, nie inteligencji. Dla cech osobowości środowisko wspólne jest zaskakująco małe, a specyficzne — dominujące." },
    { text:"Genetyka ~80%, środowisko ~5%, błąd ~15% — geny niemal w pełni determinują inteligencję", correct:false,
      fb:"❌ h²=0.8 to szacunki dla dorosłych w konkretnych badaniach (np. bliźnięta Swedish). Metaanaliza Plomina daje ~50% dla całej populacji od dzieciństwa do starości." },
    { text:"Środowisko wspólne ~60%, genetyka ~30%, specyficzne ~10% — dom i edukacja są kluczowe", correct:false,
      fb:"❌ Odwrócone proporcje. Środowisko wspólne odpowiada za mniej niż genetyka. To środowisko SPECYFICZNE (indywidualne doświadczenia) jest ważniejszym czynnikiem środowiskowym." }
  ],
  hint:"Plomin 2001; dzieci 40% vs dorośli 60% genetyka; wspólne > dla IQ niż osobowości.",
  lesson:"Plomin i wsp. (2001) pokazali, że proporcje wkładu genów różnią się dla różnych cech. Inteligencja: genetyka ~50%, wspólne ~25%, specyficzne ~15%. Osobowość/temperament: genetyka ~35%, wspólne ~5%, specyficzne ~40%. Odkrycie: dla osobowości środowisko wspólne (SES, wychowanie) jest zaskakująco nieistotne. Co więcej — dla IQ wkład genetyki ROŚNIE z wiekiem (efekt kuli śnieżnej: dorośli o wyższym IQ aktywnie szukają stymulujących środowisk)." },

{ id:110, block:1, source:"cwiczenia", level:3, topic:"Efekt kuli śnieżnej",
  question:"Na czym polega 'efekt kuli śnieżnej' (snowball effect) Plomina w kontekście inteligencji i środowiska?",
  answers:[
    { text:"Dorośli o genetycznej skłonności do wyższego IQ aktywnie wybierają stymulujące środowiska, co z wiekiem amplifikuje różnice genetyczne w inteligencji", correct:true,
      fb:"✅ Z wiekiem dzieci uniezależniają się od środowiska narzuconego przez rodziców. Osoba z genetycznym potencjałem IQ wybiera wymagające lektury, środowiska, kariery — geny 'kumulują' efekt." },
    { text:"Wczesne stymulujące środowisko trwale zwiększa IQ, efekt narasta z wiekiem jak kula śniegu", correct:false,
      fb:"❌ Choć wczesna stymulacja jest ważna, Plomin opisuje odwrotny kierunek: to genotyp 'poszukuje' środowiska, nie środowisko 'buduje' genotyp. Wpływ środowiska wspólnego maleje z wiekiem." },
    { text:"Korelacja IQ bliźniąt MZ wzrasta z wiekiem ze względu na narastające genetyczne podobieństwo mózgów", correct:false,
      fb:"❌ Mózgi MZ nie stają się bardziej podobne genetycznie z wiekiem — genotyp jest stały. Wzrost podobieństwa wynika z korelacji aktywnej genotyp–środowisko, nie ze zmian w DNA." },
    { text:"Środowisko wzbogacone we wczesnym dzieciństwie kompensuje deficyty genetyczne na całe życie", correct:false,
      fb:"❌ To hipoteza kompensacyjna (Head Start programs). Badania pokazują, że efekty wzbogaconego środowiska we wczesnym dzieciństwie słabną z czasem — przeciwieństwo kuli śnieżnej." }
  ],
  hint:"Ridley: 'Wybiera środowisko odpowiadające wrodzonym skłonnościom'; korelacja aktywna.",
  lesson:"Efekt kuli śnieżnej (Plomin, Ridley) wyjaśnia, dlaczego wkład genów w IQ ROŚNIE z wiekiem — z ~40% u dzieci do ~60% u dorosłych. Małe dzieci mają środowisko narzucone przez rodziców. Dorośli sami wybierają lektury, przyjaciół, kariery i środowiska — i wybierają to, co odpowiada ich genetycznym predyspozycjom. Jak ujął to Ridley: 'Wybiera środowisko odpowiadające wrodzonym skłonnościom, zamiast dopasowywać skłonności do środowiska'. To korelacja aktywna genotyp–środowisko w działaniu." },

{ id:111, block:1, source:"cwiczenia", level:2, topic:"Korelacja genotyp–środowisko",
  question:"Jakie są trzy rodzaje korelacji genotyp–środowisko i jak działają?",
  answers:[
    { text:"Pasywna (rodzice przekazują i geny, i środowisko), reaktywna/wywoławcza (otoczenie reaguje na genotyp dziecka) i aktywna (osoba aktywnie szuka środowiska zgodnego z genotypem)", correct:true,
      fb:"✅ Pasywna: rodzice po muzykalności przekazują dziecku geny i bogaty muzycznie dom. Reaktywna: nauczyciel daje zdolnemu dziecku więcej zadań. Aktywna: nastolatek sam zapisuje się do orkiestry." },
    { text:"Addytywna (geny i środowisko sumują się), dominacyjna (silniejszy czynnik dominuje) i epistatyczna (oba się wzajemnie neutralizują)", correct:false,
      fb:"❌ To terminologia z genetyki molekularnej dotycząca INTERAKCJI alleli (dominacja, epistaza), nie korelacji genotyp–środowisko. To inne poziomy analizy." },
    { text:"Genetyczna (cechy wrodzone), środowiskowa (cechy nabyte) i epigenetyczna (ekspresja genów pod wpływem środowiska)", correct:false,
      fb:"❌ To ogólna klasyfikacja źródeł różnic, nie typy korelacji G–E. Epigeneza to osobne zjawisko: środowisko zmienia EKSPRESJĘ genów, nie ich sekwencję." },
    { text:"Pozytywna (geny wzmacniają środowisko), negatywna (geny osłabiają środowisko) i neutralna (brak zależności)", correct:false,
      fb:"❌ Choć korelacje G–E mogą być statystycznie dodatnie lub ujemne, w genetyce zachowania wyróżnia się typy ze względu na mechanizm (pasywna/reaktywna/aktywna), nie znak korelacji." }
  ],
  hint:"Pasywna=rodzice; reaktywna=otoczenie; aktywna=poszukiwanie niszy.",
  lesson:"Korelacje genotyp–środowisko to ważniejszy mechanizm niż sama interakcja. Pasywna korelacja dominuje we wczesnym dzieciństwie — dziecko nie wybiera domu, a rodzice przekazują zarówno DNA, jak i środowisko. Reaktywna/wywoławcza pojawia się, gdy otoczenie inaczej traktuje dzieci z różnym genotypem (np. nauczyciel poświęca więcej czasu zdolnemu uczniowi). Aktywna narasta z wiekiem i leży u podstaw efektu kuli śnieżnej — dorosły konstruuje swoje środowisko zgodnie z własnym genotypem." },

{ id:112, block:1, source:"cwiczenia", level:2, topic:"Interakcja genotyp×środowisko",
  question:"Na czym polega interakcja genotyp×środowisko i jak różni się od korelacji genotyp–środowisko?",
  answers:[
    { text:"Interakcja: ten sam genotyp reaguje RÓŻNIE na różne środowiska (efekt genotypu zależy od środowiska); korelacja: genotypy i środowiska NIE są rozdzielone losowo w populacji", correct:true,
      fb:"✅ Interakcja = różna wrażliwość genotypów na środowisko. Np. wysoko reaktywna osoba cierpi bardziej w trudnym środowisku, ale też zyskuje więcej w sprzyjającym (orchid hypothesis)." },
    { text:"Interakcja genotyp×środowisko to to samo co korelacja — oba pojęcia opisują wzajemne oddziaływanie genów i środowiska", correct:false,
      fb:"❌ To częste nieporozumienie. Interakcja: efekt genów ZALEŻY od środowiska (analiza wariancji: G×E). Korelacja: geny i środowisko nie są niezależnie rozłożone w populacji." },
    { text:"Interakcja oznacza, że geny całkowicie tłumią wpływ środowiska, tworząc predeterminowany fenotyp", correct:false,
      fb:"❌ To determinizm genetyczny — pogląd obalony. Interakcja G×E oznacza czułość genotypu na warunki środowiskowe, nie dominację genów nad środowiskiem." },
    { text:"Interakcja to po prostu dodawanie wariancji genetycznej i środowiskowej w formule P = G + E", correct:false,
      fb:"❌ P = G + E to model addytywny, który zakłada brak interakcji. Interakcja G×E to dodatkowy składnik, który pojawia się, gdy efekty genów i środowiska nie są niezależne." }
  ],
  hint:"Orchid hypothesis; wrażliwość różnicowa; G×E ≠ korelacja G–E.",
  lesson:"Interakcja G×E (znana też jako różnicowa wrażliwość lub 'orchid hypothesis' Belsky'ego) oznacza, że genotypy różnią się podatnością na środowisko. Osoby 'wrażliwe genetycznie' (np. wysoko reaktywne) reagują silniej zarówno na złe, jak i dobre środowiska. Korelacja G–E to inne zjawisko: w populacji geny i środowiska nie są rozdzielone losowo — zdolne dzieci częściej trafiają do stymulujących domów. Oba zjawiska razem utrudniają szacowanie 'czystego' wkładu genów." },

{ id:113, block:1, source:"cwiczenia", level:3, topic:"Pojęcie odziedziczalności w praktyce",
  question:"Psycholog mówi: 'IQ jest w 60% genetyczne, więc edukacja nie może go znacząco zmienić'. Co jest błędem w tym rozumowaniu?",
  answers:[
    { text:"Odziedziczalność dotyczy wariancji w populacji, nie jednostki ani możliwości zmiany pod wpływem interwencji — wysoka h² nie wyklucza plastyczności cechy", correct:true,
      fb:"✅ Wzrost ma h²≈0.9, a mimo to był modyfikowany przez poprawę diety. Odziedziczalność mierzy, ile z ISTNIEJĄCYCH różnic wynika z genów w OBECNYCH warunkach, nie co jest możliwe." },
    { text:"Błędem jest przyjęcie, że h²=0.6, bo faktycznie h² wynosi 1.0 — inteligencja jest w 100% genetyczna", correct:false,
      fb:"❌ h² nigdy nie wynosi 1.0 dla złożonych cech psychologicznych. Szacunki dla IQ u dorosłych wynoszą 0.5–0.7. Środowisko zawsze wyjaśnia część wariancji." },
    { text:"Błędem jest pomylenie h² z korelacją — h²=0.6 oznacza korelację r=0.6 między rodzicem a dzieckiem", correct:false,
      fb:"❌ Korelacja rodzic–dziecko to jeden ze sposobów szacowania h², ale nie są tożsame. h² jest obliczana ze wzoru h²=VA/VP i nie odpowiada wprost korelacji r." },
    { text:"Nie ma błędu — h²=0.6 oznacza, że 60% IQ każdej osoby pochodzi z genów, więc interwencje mogą zmienić tylko 40%", correct:false,
      fb:"❌ Odziedziczalność odnosi się do WARIANCJI W POPULACJI, nie do procentu IQ konkretnej osoby. Twierdzenie 'moje IQ w 60% pochodzi z genów' jest błędną interpretacją h²." }
  ],
  hint:"Wzrost ma h²=0.9, a dieta go zmieniła; wariancja ≠ determinacja.",
  lesson:"Najczęstszy błąd w interpretacji h²: traktowanie go jako procentu, który 'pochodzi z genów' u konkretnej osoby. h²=0.6 dla IQ oznacza: w populacji, w obecnych warunkach, 60% wariancji IQ (różnic między ludźmi) wiąże się z różnicami genetycznymi. Wzrost ma h²≈0.9, ale przez XX wiek populacje w Europie Zachodniej urosły o kilkanaście centymetrów dzięki lepszemu odżywianiu — bez żadnej zmiany genotypów. Odziedziczalność nie jest pułapem, lecz opisem obecnej sytuacji." },

{ id:114, block:1, source:"cwiczenia", level:1, topic:"Genetyka molekularna i QTL",
  question:"Czym są loci cech ilościowych (QTL) i jakie mają znaczenie w psychologii różnic indywidualnych?",
  answers:[
    { text:"Miejsca w chromosomach (loci), gdzie allele różnych genów wpływają na ilościowe zróżnicowanie złożonych cech psychologicznych; każdy QTL wyjaśnia mały procent wariancji", correct:true,
      fb:"✅ Złożone cechy jak IQ czy ekstrawersja są poligeniczne — zależy od setek QTL. Przykład: gen IGF2R (chromosom 6) korelował z wysokim IQ w badaniach Plomina, ale efekt był niewielki (~2%)." },
    { text:"Typy chromosomów, które determinują płeć — XX i XY — i które różnicują wiele cech psychologicznych między kobietami a mężczyznami", correct:false,
      fb:"❌ Chromosomy płci (X, Y) to nie QTL. QTL to konkretne miejsca w chromosomach autosomalnych, gdzie warianty genetyczne (SNP, allele) wiążą się z ilościową cechą." },
    { text:"Techniki sekwencjonowania DNA stosowane do identyfikacji mutacji powodujących choroby psychiczne (np. schizofrenia)", correct:false,
      fb:"❌ Sekwencjonowanie to metoda, QTL to wynik analiz. QTL identyfikuje się przez porównanie genomów osób różniących się pod względem cechy ilościowej, np. IQ." },
    { text:"Geny regulatorowe, które kontrolują ekspresję innych genów poprzez mechanizm epigenetyczny (metylacja DNA)", correct:false,
      fb:"❌ To epigenomy/epiQTL. QTL dotyczą sekwencji DNA i ich wpływu na cechy ilościowe. Epigenetyka bada zmiany ekspresji bez zmian sekwencji DNA." }
  ],
  hint:"Poligeniczne; IGF2R chromosom 6; każdy QTL = mały efekt.",
  lesson:"Genetyka molekularna szuka konkretnych miejsc w DNA (QTL), które korelują z cechami ilościowymi (IQ, neurotyzm, ekstrastawersja). Przełomowe badanie Plomina (1998): gen IGF2R na chromosomie 6 korelował z wysokim IQ (~160) — ale efekt wyjaśniał tylko ~2% wariancji. To ilustruje zasadę 'wielu małych efektów': dla złożonych cech psychologicznych żaden pojedynczy gen nie ma decydującego wpływu. Aktualne badania GWAS (genome-wide association studies) identyfikują setki do tysięcy wariantów — każdy o bardzo małym efekcie." },

// ─────────────────────────────────────────────────────────────
// BLOK 2 — POJĘCIE I GENEZA RÓŻNIC INDYWIDUALNYCH
// ─────────────────────────────────────────────────────────────

{ id:201, block:2, source:"cwiczenia", level:1, topic:"Twórca PRI i data",
  question:"Kto jest twórcą Psychologii Różnic Indywidualnych jako odrębnej dyscypliny i kiedy ją wyodrębnił?",
  answers:[
    { text:"William Stern — monografia 'O psychologii różnic indywidualnych' (1910) to umowna data powstania dyscypliny", correct:true,
      fb:"✅ Stern (1871–1938) jako pierwszy potraktował różnice indywidualne jako samodzielny przedmiot badań naukowych. Wprowadził też pojęcie ilorazu inteligencji (IQ)." },
    { text:"Francis Galton — badania nad dziedziczeniem zdolności (1869) dały podwaliny pod całą dyscyplinę", correct:false,
      fb:"❌ Galton jest ojcem GENETYKI ZACHOWANIA i psychometrii, nie PRI jako dyscypliny. Stern działał 40 lat później i sformułował metodologię badania różnic u ludzi." },
    { text:"Gordon Allport — teoria cech (1937) i pojęcie dyspozycji osobistych stworzyły podstawy naukowego opisu różnic", correct:false,
      fb:"❌ Allport (1937) wniósł fundamentalny wkład w teorię cech, ale PRI jako dyscyplina istniała już od 1910 (Stern). Allport rozwijał teorię w jej obrębie." },
    { text:"Alfred Binet — stworzenie pierwszego testu inteligencji (1905) zapoczątkowało systematyczne badanie różnic indywidualnych", correct:false,
      fb:"❌ Binet (1905) stworzył pierwszy praktyczny test IQ do selekcji szkolnej, ale to Stern sformułował PRI jako dyscyplinę akademicką i nadał jej metodologiczne ramy." }
  ],
  hint:"1910; William Stern; 'O psychologii różnic indywidualnych'.",
  lesson:"Psychologia Różnic Indywidualnych jako odrębna dyscyplina liczy ponad 100 lat. William Stern (1910) nadał jej tożsamość metodologiczną, stawiając pytanie: jak naukowo badać to, co czyni każdą osobę unikalną, zachowując jednocześnie rygor pomiaru? Stern to też twórca pojęcia IQ (Intelligenzquotient). Paradoksalnie, Galton i Binet przygotowali grunt, ale to Stern 'sklecił' dyscyplinę." },

{ id:202, block:2, source:"cwiczenia", level:1, topic:"Definicja różnic indywidualnych",
  question:"Jak definiuje się różnice indywidualne (interindywidualne) według Strelau (2021)?",
  answers:[
    { text:"Zjawisko polegające na tym, że jednostki tej samej populacji różnią się między sobą pod względem porównywalnych charakterystyk fizycznych i psychicznych, układające się w rozkład normalny", correct:true,
      fb:"✅ Kluczowe: muszą być PORÓWNYWALNE charakterystyki, ta SAMA populacja, i cecha musi przysługiwać WSZYSTKIM. Większość różnic układa się zgodnie z krzywą Gaussa." },
    { text:"Zmiany zachodzące w obrębie tej samej jednostki w różnych momentach życia — np. wzrost ekstrastawersji w adolescencji", correct:false,
      fb:"❌ To różnice INTRAindywidualne (wewnątrzosobnicze), nie interindywidualne. PRI zajmuje się głównie różnicami MIĘDZY osobami, choć interesuje ją też stabilność cech przez czas." },
    { text:"Wrodzone odmienności biologiczne między jednostkami wynikające z mutacji genetycznych i środowiska prenatalnego", correct:false,
      fb:"❌ Różnice indywidualne to zjawisko szersze — obejmuje zarówno czynniki biologiczne, jak i środowiskowe, i nie ogranicza się do wrodzonych odmienności." },
    { text:"Specyficzne reakcje na sytuacje stresowe, które różnią się u poszczególnych osób w zależności od historii uczenia się", correct:false,
      fb:"❌ To opis różnic sytuacyjnych w uczeniu się (perspektywa behawiorystyczna). PRI interesuje się WZGLĘDNIE STAŁYMI właściwościami — cechami, nie jednorazowymi reakcjami." }
  ],
  hint:"Interindywidualne = między osobami; rozkład normalny; ta sama populacja.",
  lesson:"Różnice indywidualne są POWSZECHNE — nie istnieje żadna cecha fizyczna ani psychologiczna, co do której wszyscy byliby tacy sami (Strelau, 2021). PRI interesuje się jednak tylko względnie STAŁYMI zjawiskami psychicznymi — cechami, nie stanami — i takimi, które przysługują wszystkim w populacji. Rozkład normalny to ważna implikacja: skrajności są rzadkie, większość koncentruje się wokół średniej, co ma konsekwencje dla pomiaru i klasyfikacji." },

{ id:203, block:2, source:"cwiczenia", level:2, topic:"Nomotetyczne vs idiograficzne",
  question:"Jak psychologia różnic indywidualnych pozycjonuje się między naukami nomotetycznymi a idiograficznymi?",
  answers:[
    { text:"PRI stoi 'pośrodku', bliżej nomotetycznej — formułuje prawa dotyczące PODGRUP populacji wyróżnionych przez charakterystyki indywidualne (np. wysoko reaktywni)", correct:true,
      fb:"✅ Allport (bliźniacy!): Allan = nomotetyczny (efekt Stroopa dla wszystkich), Gordon = idiograficzny (Stroop nie istnieje), psycholog różnicowy = wielkość efektu różna dla ekstrawertyków/introwertyków." },
    { text:"PRI jest czysto nomotetyczna — szuka praw ogólnych obowiązujących wszystkich ludzi, jak psychologia poznawcza", correct:false,
      fb:"❌ Czysto nomotetyczna psychologia (np. poznawcza) abstrahuje od różnic indywidualnych. PRI jest zainteresowana właśnie zróżnicowaniem, ale nadal formułuje 'prawa' dla podgrup." },
    { text:"PRI jest czysto idiograficzna — każdą osobę traktuje jako unikalną i nieporównywalną z innymi", correct:false,
      fb:"❌ Czysto idiograficzna jest np. psychologia humanistyczna i terapia indywidualna. PRI porównuje osoby i grupuje je, więc musi mieć charakter przynajmniej częściowo nomotetyczny." },
    { text:"PRI sytuuje się poza tym podziałem — jest nauką wyłącznie pomiarową, nie teoriotwórczą", correct:false,
      fb:"❌ PRI formułuje teorie (np. RTT Strelau, teoria g Spearmana). Podział nomotetyczne/idiograficzne to metodologiczny, nie ontologiczny — PRI ma jasne miejsce: środek bliżej nomot." }
  ],
  hint:"Allport bliźniacy; efekt Stroopa mniejszy u ekstrawertyków; prawa dla podgrup.",
  lesson:"Allport (w żartobliwym przykładzie w podręczniku): Allan Allport (psycholog poznawczy) mówi, że efekt Stroopa działa u wszystkich. Gordon Allport (idiograficzny) mówi, że efekt Stroopa nie istnieje, bo każdy jest unikalny. Psycholog różnicowy mówi: efekt Stroopa działa, ale jego wielkość różni się systematycznie między grupami (np. ekstrawertycy wykazują mniejszą interferencję). To 'nauka środka' — formułuje prawa dla wyróżnionych podgrup, nie dla wszystkich ani tylko dla jednostek." },

{ id:204, block:2, source:"cwiczenia", level:1, topic:"Cecha — definicja",
  question:"Czym jest 'cecha' w psychologii różnic indywidualnych według definicji Strelau (2004)?",
  answers:[
    { text:"Względnie stała, charakterystyczna dla danej jednostki, zgeneralizowana tendencja do określonych zachowań, przejawiająca się w różnych spójnych z nią sytuacjach", correct:true,
      fb:"✅ Klucze: (1) względna stałość w czasie, (2) spójność między sytuacjami, (3) charakter latentny (ukryty — przejawia się tylko w zachowaniu), (4) zmienna pośrednicząca między bodźcem a reakcją." },
    { text:"Chwilowa dyspozycja do zachowań emocjonalnych, wywołana przez specyficzne bodźce zewnętrzne", correct:false,
      fb:"❌ To definicja STANU (np. lęk jako stan, STAI Spielbergera). Stan jest krótkotrwały, zewnętrznie wymuszony, zmienny. Cecha to długotrwała, wewnętrznie emitująca dyspozycja." },
    { text:"Genetycznie zdeterminowana właściwość biologiczna, niemodyfikowalna przez środowisko i niezmienna przez całe życie", correct:false,
      fb:"❌ To determinizm genetyczny, sprzeczny ze współczesną psychologią. Cecha ma wkład genetyczny, ale jest też efektem środowiska i podlega pewnym zmianom (np. cechy temperamentu w ontogenezie)." },
    { text:"Specyficzny wzorzec zachowania charakterystyczny dla danego typu kulturowego, nieporównywalny między kulturami", correct:false,
      fb:"❌ To relatywizm kulturowy — pogląd sprzeczny z cross-kulturowymi badaniami cech (np. Wielka Piątka OCEAN zidentyfikowana w ponad 50 kulturach). Cechy mają znaczną universalność." }
  ],
  hint:"Latentna; spójność sytuacyjna; zmienna pośrednicząca S→R.",
  lesson:"Definicja Strelau (2004) łączy cztery aspekty cechy: stałość w czasie (nie myli jej ze stanem), spójność między sytuacjami (nie myli z jednorazowym zachowaniem), latentność (cecha istnieje nawet gdy się nie przejawia — jak uśpiony wulkan) i wymiarowość (każdy ma jakieś nasilenie cechy, nie tylko 'posiada lub nie'). Cecha działa jak zmienna pośrednicząca: wyjaśnia, dlaczego ta sama sytuacja wywołuje różne reakcje u różnych osób." },

{ id:205, block:2, source:"cwiczenia", level:2, topic:"Krytyka cechy — Mischel i Epstein",
  question:"Jak Mischel skrytykował pojęcie cechy i jak Epstein odpowiedział na tę krytykę?",
  answers:[
    { text:"Mischel (1968): spójność r~0.2–0.3 ('współczynnik osobowości'); Epstein (1979): agregacja wielu pomiarów podnosi r do 0.73 — jednorazowy pomiar nie wydobywa cechy", correct:true,
      fb:"✅ Badania Hartshorne'a i May'a (1928) nad uczciwością dzieci: pojedyncze r≈0.23. Po agregacji danych r wzrósł do 0.73. Wniosek: cecha istnieje, ale wymaga wielokrotnego pomiaru do ujawnienia." },
    { text:"Mischel udowodnił, że cechy nie istnieją realnie, a Epstein potwierdził to późniejszymi badaniami neurobiologicznymi", correct:false,
      fb:"❌ Mischel kwestionował cechy, Epstein je OBRONIŁ. Epstein pokazał, że problem leżał w metodzie (jednorazowy pomiar jest mało rzetelny), nie w nieistnieniu cech." },
    { text:"Mischel pokazał, że r=0.8 dla cech osobowości jest typowe, a Epstein podważył tę wartość, wskazując na błędy pomiaru", correct:false,
      fb:"❌ Odwrotnie. Mischel wskazał na NISKIE korelacje (r≈0.2–0.3) jako argument przeciw cechom. Wysoka r=0.8 to raczej wynik agregacji danych lub pomiaru kwestionariuszowego." },
    { text:"Mischel i Epstein zgodnie stwierdzili, że zachowanie determinuje wyłącznie sytuacja, a nie cechy osobowości", correct:false,
      fb:"❌ Mischel był sytuacjonistą, Epstein — obrońcą cech. Epstein zidentyfikował błąd metodologiczny w badaniach Hartshorne'a: jednorazowy pomiar jest niereprezentatywny dla cechy jako tendencji." }
  ],
  hint:"r=0.23 bez agregacji → r=0.73 z agregacją; Hartshorne i May; 'współczynnik osobowości'.",
  lesson:"Krytyka Mischela (1968) była rewolucyjna: jeśli korelacje między zachowaniem w różnych sytuacjach wynoszą tylko r≈0.2–0.3, to może cechy osobowości nie istnieją naprawdę? Odpowiedź Epsteina (1979): problem leży w metodzie, nie w braku cech. Jednorazowy pomiar jest mało rzetelny. Gdy agregujemy wiele obserwacji (uśredniamy wiele sytuacji, wiele dni), r rośnie do 0.73 — bo cecha to tendencja statystyczna, widoczna w agregacji. Wniosek: cechy istnieją, ale wymagają wielokrotnego pomiaru." },

{ id:206, block:2, source:"cwiczenia", level:2, topic:"Cecha vs stan",
  question:"Na jakiej podstawie odróżnia się CECHĘ od STANU psychologicznego?",
  answers:[
    { text:"Cecha — stała, długotrwała, wewnętrznie generowana, opisuje tendencję; stan — chwilowy, krótkotrwały, zewnętrznie wywołany, opisuje aktualną dyspozycję", correct:true,
      fb:"✅ Przykład: lęk jako cecha (trait anxiety) — stała tendencja do odczuwania lęku; lęk jako stan (state anxiety) — aktualny poziom lęku przed egzaminem. STAI Spielbergera mierzy OBA." },
    { text:"Cecha jest dziedziczona genetycznie, stan — nabywany wyłącznie przez uczenie się; różnią się źródłem, nie trwałością", correct:false,
      fb:"❌ Zarówno cechy, jak i stany mają wkład genetyczny i środowiskowy. Kluczowa różnica to trwałość i sposób generowania (wewnętrzna tendencja vs zewnętrzny bodziec), nie samo źródło." },
    { text:"Stany są mierzone kwestionariuszami, cechy — testami behawioralnymi w warunkach laboratoryjnych", correct:false,
      fb:"❌ Zarówno cechy, jak i stany mierzy się kwestionariuszami (np. STAI) i obserwacją. Allen i Potkay (1981): to czy narzędzie mierzy cechę czy stan, zależy od INSTRUKCJI, nie od formy testu." },
    { text:"Rozróżnienie jest absolutne i zawsze jednoznaczne — każde zjawisko psychologiczne to albo cecha, albo stan, nigdy pośrednie", correct:false,
      fb:"❌ Allen i Potkay (1981) pokazali, że rozróżnienie jest dość arbitralne: ta sama etykieta (np. 'lęk') może opisywać i cechę, i stan; wielokrotny pomiar stanu pozwala mierzyć cechę." }
  ],
  hint:"STAI Spielbergera; instrukcja decyduje o cesze/stanie; Friedhandler 1986.",
  lesson:"Klasyczne rozróżnienie cecha–stan (Spielberger, 1972) stało się fundamentem narzędzi diagnostycznych (STAI dla lęku). Ale Allen i Potkay (1981) pokazali, że jest bardziej arbitralne niż myślimy: to INSTRUKCJA kwestionariusza (jak się zwykle czujesz vs jak się czujesz TERAZ) decyduje, co mierzymy. Wielokrotny pomiar stanów umożliwia pomiar cechy. To metodologicznie ważne: stan można 'zagregować' do cechy, jeśli mierzymy go wystarczająco często." },

{ id:207, block:2, source:"cwiczenia", level:1, topic:"Typ — definicja i rodzaje",
  question:"Czym jest 'typ' jako kategoria opisu różnic indywidualnych i jak różni się od 'cechy'?",
  answers:[
    { text:"Typ: nadrzędna kategoria klasyfikacyjna — jednostka PRZYNALEŻY do typu; cecha: właściwość jednostki — cecha PRZYNALEŻY do jednostki; typy mają płynne granice i konfigurację cech", correct:true,
      fb:"✅ Stern (1921): typ = dominująca dyspozycja dla grupy z płynnymi granicami. Jung: wzorzec ogólny. Typ jest nadrzędny wobec cechy i oznacza specyficzną KONFIGURACJĘ cech, nie jedną cechę." },
    { text:"Typ to to samo co cecha, tylko na poziomie biologicznym — oba opisują właściwości indywidualne", correct:false,
      fb:"❌ Typ to nadrzędna kategoria opisująca GRUPY osób (np. melancholik, sangwinik). Cecha dotyczy indywidualnej dyspozycji. Typ zawiera konfigurację wielu cech wspólnych dla danej grupy." },
    { text:"Typ jest zawsze wyróżniany jakościowo i ostro oddziela osoby — przynależność do typu jest zero-jedynkowa", correct:false,
      fb:"❌ To typologia szufladkowa (np. Hipokrates-Galen). Ale większość typologii (Eysenck, RTT) jest WYMIAROWA — granice między typami są płynne, a osoby rozkładają się na continuum." },
    { text:"Typ oznacza jednorazowy wzorzec reagowania, typowy dla konkretnej sytuacji, a nie stałą właściwość osoby", correct:false,
      fb:"❌ Typ dotyczy względnie STAŁYCH właściwości — jest zdefiniowany przez konfigurację cech, nie przez jednorazowe zachowanie. To kategoria opisu różnic indywidualnych, analogiczna do cechy, ale na wyższym poziomie ogólności." }
  ],
  hint:"Stern 1921; Jung 1960; jednostka należy do typu, cecha należy do jednostki.",
  lesson:"Psychologia różnic indywidualnych operuje na kilku poziomach opisu: cecha (jednostkowa tendencja), typ (konfiguracja cech charakteryzująca grupę), wymiar (kontinuum od min do max), styl (preferencja sposobu działania). Krytyka typów: tendencja do szufladkowania ludzi, ignorowanie ciągłości rozkładu. Dlatego współczesne teorie (Eysenck, Strelau, Big Five) preferują podejście WYMIAROWE — każda osoba ma miejsce na kontinuum, a typ jest tylko skrótem dla skrajnych wartości." },

{ id:208, block:2, source:"cwiczenia", level:2, topic:"Personologia, sytuacjonizm, interakcjonizm",
  question:"Jakie są trzy stanowiska w debacie 'osoba vs sytuacja' i który z nich jest dziś dominujący?",
  answers:[
    { text:"Personologia (cechy determinują zachowanie), sytuacjonizm (sytuacja determinuje), interakcjonizm (cechy × sytuacja) — dominuje interakcjonizm z rozróżnieniem sytuacji silnych i słabych", correct:true,
      fb:"✅ Sytuacja SILNA niweluje różnice indywidualne (wszyscy uciekają z płonącego budynku). Sytuacja SŁABA pozwala cechom się ujawnić (swobodna rozmowa towarzyska). Interakcjonizm: oba mają znaczenie." },
    { text:"Empiryzm (środowisko decyduje o wszystkim), natywizm (geny decydują) i eklektyzm (mieszanie podejść) — dominuje eklektyzm", correct:false,
      fb:"❌ Empiryzm/natywizm to starsza debata Nature vs Nurture. Osoba vs sytuacja to osobna debata dotycząca wyjaśniania konkretnych zachowań przez cechy lub kontekst sytuacyjny." },
    { text:"Freudyzm (nieświadome siły), behawioryzm (środowisko) i humanizm (wolna wola) — trzy paradygmaty psychologii XX wieku", correct:false,
      fb:"❌ To główne szkoły psychologii ogólnej. Debata 'osoba vs sytuacja' jest węższa — toczy się w ramach psychologii osobowości i różnic indywidualnych, nie między paradygmatami." },
    { text:"Konstytucjonalizm (biologia ciała decyduje), psychodynamika (motywacje) i kognitywizm (schematy) — trzy tradycje wyjaśniania osobowości", correct:false,
      fb:"❌ To różne teorie osobowości, a nie stanowiska w debacie osoba vs sytuacja. Interakcjonizm jest odpowiedzią na konkretne pytanie: czy to cechy czy sytuacje tłumaczą wariancję zachowania?" }
  ],
  hint:"Sytuacja silna = wszyscy tak samo; słaba = ekspresja cech; Mischel=sytuacjonista.",
  lesson:"Debata osoba vs sytuacja (Mischel, 1968) wstrząsnęła psychologią osobowości. Mischel-sytuacjonista: badania Milgrama i Zimbardo pokazują, że nawet 'porządni' ludzie zachowują się okrutnie pod presją sytuacji. Obrona cech: cechy ujawniają się w 'słabych' sytuacjach, gdzie nie ma jednej poprawnej odpowiedzi. Interakcjonizm jest dziś standardem: zachowanie = f(osoba × sytuacja) — szukamy, które cechy, w których sytuacjach, dla których osób mają znaczenie." },

{ id:209, block:2, source:"cwiczenia", level:1, topic:"Kanon PRI",
  question:"Które obszary tworzą tradycyjny 'kanon' psychologii różnic indywidualnych?",
  answers:[
    { text:"Temperament, inteligencja i zdolności umysłowe, twórczość, osobowość, style poznawcze", correct:true,
      fb:"✅ Kanon obejmuje te obszary, dla których wypracowano metody pomiaru różnic indywidualnych i wykazano stabilność w czasie. Twórczość dopiero 'wchodzi do kanonu', style poznawcze już 'wychodzą z mody'." },
    { text:"Charakter, wola, inteligencja emocjonalna, motywacja, wartości i postawy społeczne", correct:false,
      fb:"❌ Charakter i wola to starsze pojęcia (psychologia fakultatywna). IE, motywacja i postawy są studiowane w PRI, ale nie tworzą jej tradycyjnego kanonu — są bardziej 'nowymi wejściami'." },
    { text:"Psychopatologia, neuropsychologia, psychofarmakologia i genetyka kliniczna", correct:false,
      fb:"❌ To dziedziny kliniczne i biologiczne. PRI bada NORMALNE różnice wewnątrz populacji zdrowej, nie zaburzenia czy podstawy neurobiologiczne (choć je uwzględnia)." },
    { text:"Płeć, wiek, kultura i status socjoekonomiczny jako podstawowe zmienne różnicujące zachowanie", correct:false,
      fb:"❌ Płeć, wiek i kultura to zmienne grupowe (między-grupowe), nie indywidualne w sensie PRI. PRI koncentruje się na różnicach WEWNĄTRZ grup (nie między mężczyznami a kobietami, ale między konkretnymi osobami)." }
  ],
  hint:"Temperament+inteligencja+zdolności+twórczość+osobowość+style.",
  lesson:"Kanon PRI ukształtował się przez XX wiek przez akumulację rzetelnych narzędzi pomiarowych i teorii. Temperament i inteligencja są najdłużej badanymi obszarami. Style poznawcze były popularne w latach 70.–80. (zależność/niezależność od pola, refleksywność–impulsywność), a dziś straciły na znaczeniu badawczym. Twórczość jest najnowszym kandydatem do kanonu. Osobowość (Wielka Piątka) to dziś najsilniej empirycznie podparta dziedzina." },

{ id:210, block:2, source:"cwiczenia", level:2, topic:"Wielka Piątka — czynniki i skale NEO-PI-R",
  question:"Wymień pięć czynników Wielkiej Piątki i podaj po jednej przykładowej subskali każdego z czynników NEO-PI-R.",
  answers:[
    { text:"N (Neurotyczność) — np. lęk; E (Ekstrawersja) — np. asertywność; O (Otwartość) — np. wyobraźnia; A (Ugodowość) — np. altruizm; C (Sumienność) — np. kompetencja", correct:true,
      fb:"✅ NEO-PI-R (Costa & McCrae): każdy z 5 czynników ma 6 subfacet. N: lęk, wrogość, depresja, impulsywność, nadwrażliwość, podatność na stres. E: ciepło, towarzyskość, asertywność, aktywność, poszukiwanie doznań, pozytywne emocje. O: wyobraźnia, estetyka, uczucia, działania, idee, wartości." },
    { text:"Siła, Szybkość, Ruchliwość, Odporność, Aktywność — pięć czynników Pawłowa zaadaptowanych przez McCrae i Costę do modelu NEO", correct:false,
      fb:"❌ To właściwości układu nerwowego Pawłowa (RTT Strelaua). Wielka Piątka (OCEAN) to: Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism — czynniki wyodrębnione analizą czynnikową z przymiotników języka naturalnego (Allport, Cattell, Norman, Goldberg)." },
    { text:"Ekstrawersja, Neurotyczność, Psychotyzm, Sumienność, Ugodowość — model PEN rozszerzony o dwa nowe czynniki przez McCrae i Costę", correct:false,
      fb:"❌ Model PEN (Psychotyzm–Ekstrawersja–Neurotyczność) to Eysenck, nie Wielka Piątka. McCrae i Costa nie 'rozszerzyli PEN' — wyprowadzili Wielką Piątkę niezależną drogą (analiza czynnikowa kwestionariuszy przymiotnikowych). Psychotyzm ≠ Otwartość ani Ugodowość." },
    { text:"Dominacja, Submisja, Afiliacja, Nurturance, Wrogość — pięć wymiarów interpersonalnych z Circumplex modelu Leary'ego tożsamych z Wielką Piątką", correct:false,
      fb:"❌ Circumplex Leary'ego (2 osie: dominacja–submisja × afiliacja–wrogość) to model interpersonalny, różny od Wielkiej Piątki. Oba są wielowymiarowymi modelami osobowości, ale wyprowadzonymi z innych założeń i przy użyciu innych metod." }
  ],
  hint:"OCEAN: O=Otwartość, C=Sumienność, E=Ekstrawersja, A=Ugodowość, N=Neurotyczność.",
  lesson:"Wielka Piątka (Big Five, OCEAN): pięcioczynnikowy model osobowości wyłoniony z analizy leksykalnej i czynnikowej (Allport & Odbert 1936 → Cattell → Norman → Goldberg → Costa & McCrae). NEO-PI-R (Costa & McCrae, 1992): 240 itemów, 5 czynników × 6 facetów = 30 subfacet. N (Neurotyczność): lęk, wrogość, depresja, impulsywność, nadwrażliwość, podatność na stres. E (Ekstrawersja): ciepło, towarzyskość, asertywność, aktywność, poszukiwanie doznań, pozytywne emocje. O (Otwartość): wyobraźnia, estetyka, uczucia, działania, idee, wartości. A (Ugodowość): zaufanie, szczerość, altruizm, ustępliwość, skromność, empatia. C (Sumienność): kompetencja, porządek, obowiązkowość, dążenie do osiągnięć, samodyscyplina, rozwaga." },

{ id:211, block:2, source:"cwiczenia", level:2, topic:"Analiza leksykalna — hipoteza sedymentacji",
  question:"Na czym polega hipoteza sedymentacji (lexical hypothesis) i jakie ma znaczenie dla modeli osobowości?",
  answers:[
    { text:"Hipoteza sedymentacji (Allport & Odbert 1936, Cattell): najważniejsze różnice indywidualne zostały 'osadzone' w języku naturalnym jako przymiotniki — analiza tych przymiotników pozwala wykryć podstawowe wymiary osobowości", correct:true,
      fb:"✅ Logika: jeśli jakaś różnica między ludźmi jest ważna społecznie, kultura wytworzy dla niej słowo. Allport i Odbert znaleźli ~18 000 przymiotników opisujących osobowość w słowniku angielskim. Cattell zredukował je do 171 grup, a potem do 16 czynników (16PF)." },
    { text:"Hipoteza sedymentacji to założenie, że osobowość jest zdeterminowana biologicznie — 'osadza się' w strukturach mózgu podczas krytycznych okresów rozwojowych (analogia do osadów geologicznych)", correct:false,
      fb:"❌ To błędna interpretacja metafory. Sedymentacja w tym kontekście = osadzanie ważnych różnic w języku naturalnym, nie w strukturach mózgu. Hipoteza jest leksykalna (językoznawczo-psychologiczna), nie biologiczna." },
    { text:"Hipoteza sedymentacji to twierdzenie, że cechy osobowości są stabilne w czasie jak osady geologiczne — nie zmieniają się po 30. roku życia (McCrae i Costa 1999)", correct:false,
      fb:"❌ Stabilność cech po 30. roku życia to osobne twierdzenie McCrae i Costy (często cytowane), niezwiązane z hipotezą sedymentacji. Hipoteza sedymentacji dotyczy metodologii wyodrębniania cech z języka naturalnego, nie stabilności cech w ciągu życia." },
    { text:"Hipoteza sedymentacji zakłada, że osobowość jest wynikiem 'osadzania' doświadczeń w pamięci proceduralnej — mierzy się ją nie przez kwestionariusze, lecz przez zadania behawioralne", correct:false,
      fb:"❌ Hipoteza sedymentacji to koncepcja metodologiczna dotycząca źródeł wiedzy o osobowości (język naturalny), nie teoria o mechanizmach kształtowania osobowości. Nie ma związku z pamięcią proceduralną ani zadaniami behawioralnymi." }
  ],
  hint:"Sedymentacja=ważne różnice 'osiadły' w przymiotnikach języka → analiza leksykalna → Wielka Piątka.",
  lesson:"Hipoteza sedymentacji (lexical hypothesis, Allport & Odbert 1936): najważniejsze dla danej kultury różnice między ludźmi zostały skodyfikowane w języku naturalnym jako przymiotniki opisujące osobę. Logika: jeśli różnica jest adaptacyjnie ważna, ewolucja kultury języka wytworzy dla niej słowo. Allport & Odbert (1936): ~18 000 angielskich przymiotników opisujących osobowość. Cattell (1943): redukcja do 171 klastrów semantycznych, potem 16 czynników (16PF). Norman (1963): 5 czynników. Goldberg (1981): Big Five Language. Costa & McCrae: NEO-PI-R jako psychometryczna operacjonalizacja. Ograniczenia hipotezy: kulturowe i językowe biasy (co jest ważne w jednej kulturze, może nie być w innej); tautologia (język odzwierciedla kulturowe konstrukty, nie 'prawdziwą' strukturę osobowości)." },

{ id:212, block:2, source:"cwiczenia", level:2, topic:"Stabilność osobowości — zmiany przez całe życie",
  question:"Jak stabilność cech osobowości zmienia się przez całe życie według danych podłużnych?",
  answers:[
    { text:"Cechy stabilizują się wzrastająco do ok. 30. roku życia; po 30. są względnie stabilne (McCrae & Costa 1999). Jednocześnie: w ciągu życia rośnie średnie N, spada E i O (efekty wiekowe); indywidualne różnice (rangi) są stabilne nawet jeśli poziomy się zmieniają", correct:true,
      fb:"✅ Kluczowe rozróżnienie: stabilność rang (osoby o wysokim N pozostają relatywnie wyżej od innych) vs zmiany poziomów (wszyscy trochę maleją w N po 30.). Badania meta-analityczne (Roberts & DelVecchio 2000): r stabilności rośnie od 0,4 w dzieciństwie do 0,7 w dorosłości." },
    { text:"Osobowość jest w pełni plastyczna przez całe życie — zmiany terapeutyczne, edukacyjne i traumatyczne mogą całkowicie przekształcić profile OCEAN w każdym wieku", correct:false,
      fb:"❌ Pełna plastyczność nie jest poparta danymi. Roberts & DelVecchio (2000): stabilność cech rośnie z wiekiem i jest umiarkowanie wysoka po 30. Zmiany są możliwe (terapia, zdarzenia życiowe), ale efekty są umiarkowane. 'Całkowite przekształcenie' to skrajność niezgodna z metaanalizami." },
    { text:"Cechy osobowości są w pełni stabilne od urodzenia — wrodzone predyspozycje nie ulegają żadnej modyfikacji przez doświadczenia (McCrae i Costa 1997)", correct:false,
      fb:"❌ McCrae i Costa (1997) twierdzili o silnym uwarunkowaniu biologicznym i stabilności po 30. r.ż., ale nie twierdzili, że cechy są niezmienne od urodzenia. Genetyka wyjaśnia ~40–60% wariancji cech Big Five, nie 100%. Doświadczenia mają mniejszy, ale realny wpływ." },
    { text:"Neurotyczność rośnie przez całe życie; ekstrawersja i sumienność stale maleją — tendencje te są odwrotne do 'dojrzałości osobowości'", correct:false,
      fb:"❌ Badania podłużne wskazują na 'efekt dojrzałości': w dorosłości N maleje, A i C rosną (Roberts et al. 2006 — meta-analiza 92 badań). E i O wykazują umiarkowany spadek. 'N rośnie przez całe życie' jest niezgodne z ustaleniami." }
  ],
  hint:"Stabilność rang rośnie do ~0,7 po 30. r.ż.; N spada, A i C rosną w dorosłości ('efekt dojrzałości').",
  lesson:"Stabilność osobowości przez całe życie. Roberts & DelVecchio (2000) — meta-analiza 152 badań: korelacja test-retest rośnie z wiekiem: dzieciństwo ~0,41, adolescencja ~0,47, 20s ~0,55, 30s–40s ~0,64, 50s–60s ~0,74. Stabilność rang ≠ brak zmian poziomów. Efekt dojrzałości (Roberts et al., 2006 — 92 badania): N maleje, A i C rosną, E (asertywność) rośnie, E (towarzyskość) spada, O (otwartość) spada. Interpretacja: 'dojrzewanie osobowości' jako adaptacyjne przesunięcie ku sumienności, ugodowości i stabilności emocjonalnej. Czynniki zmiany: podjęcie ról (praca, rodzicielstwo), terapia, traumy. Efekty są umiarkowane. Genetyczne uwarunkowanie Big Five: ~40–60% (badania bliźniąt)." },

{ id:213, block:2, source:"cwiczenia", level:3, topic:"Spór personologia–sytuacjonizm — Mischel 1968",
  question:"Czego dotyczyła krytyka Mischela (1968) i jak ją rozwiązał interakcjonizm?",
  answers:[
    { text:"Mischel (1968): korelacje między cechami a zachowaniem rzadko przekraczają r=0,3 ('osobowościowy współczynnik korelacji') — cechy są słabymi predyktorami zachowania w konkretnych sytuacjach. Interakcjonizm (Bowers, Endler): zachowanie = f(osoba × sytuacja) — oba czynniki i ich interakcja wyjaśniają zachowanie", correct:true,
      fb:"✅ Mischel atakował predykcyjną trafność cech — r≤0,3 to R²≤0,09, czyli cecha wyjaśnia maks. 9% wariancji zachowania. Epstein (1979): agregacja wielu obserwacji zachowania podnosi korelacje do r≈0,8 (prawo agregacji). Interakcjonizm: nie 'osoba vs sytuacja', lecz 'osoba × sytuacja'." },
    { text:"Mischel (1968) atakował wyłącznie model psychoanalityczny — krytyka dotyczyła nierzetelności metod projekcyjnych (TAT, Rorschach), nie cech jako takich", correct:false,
      fb:"❌ Mischel krytykował podejście oparte na cechach w ogóle, nie tylko psychoanalizę. Jego 'Personality and Assessment' (1968) to atak na trafność predykcyjną zarówno cech psychodynamicznych, jak i taksonomicznych (Big Five, 16PF) w przewidywaniu zachowania sytuacyjnego." },
    { text:"Interakcjonizm Mischela–Shody (1995) dowodzi, że cechy nie istnieją — zachowanie jest w pełni wyznaczane przez sytuację; 'if-then' to wzorce warunkowe, nie cechy", correct:false,
      fb:"❌ CAPS (Cognitive Affective Processing System, Mischel & Shoda 1995) to nie odrzucenie cech, ale ich rekonceptualizacja. 'Sygnatury if-then' (jeśli sytuacja X, to zachowanie Y) opisują cechy jako stabilne wzorce reaktywności, nie zaprzeczają ich istnieniu. To integracja, nie eliminacja cech." },
    { text:"Mischel (1968) twierdził, że sytuacja wyjaśnia 100% wariancji zachowania; interakcjonizm przyznał sytuacji 50%, a osobie 50% — równy podział", correct:false,
      fb:"❌ Mischel nie twierdził o 100% — wskazał jedynie, że korelacje cech z zachowaniem są niskie (r≤0,3). Badania interakcjonistyczne (Magnusson, Endler) szacują: osoba ~15%, sytuacja ~10%, interakcja osoba×sytuacja ~20–25%, błąd ~50%. Nie ma 'równego podziału 50:50'." }
  ],
  hint:"Mischel: r≤0,3 (9% wariancji). Epstein: agregacja → r≈0,8. Interakcjonizm: zachowanie=f(P×S).",
  lesson:"Spór personologia–sytuacjonizm (1968–1980). Mischel (1968, 'Personality and Assessment'): korelacje cech z zachowaniem rzadko przekraczają r=0,30 → cechy mają ograniczoną wartość predykcyjną. 'Osobowościowy współczynnik' r=0,30 stał się symbolem kryzysu. Odpowiedzi: (1) Epstein (1979, 1983): prawo agregacji — pojedyncze obserwacje są niedokładne; średnia z wielu zachowań daje r≈0,8 z cechą. (2) Kenrick & Funder (1988): r=0,30 to nie jest słaby efekt — porównaj z medycyną (aspiryna i serce: r≈0,03). (3) Interakcjonizm (Bowers 1973, Endler & Magnusson 1976): zachowanie = f(P + S + P×S). (4) CAPS (Mischel & Shoda 1995): cechy = stabilne sygnatury reaktywności 'jeśli-to' zamiast cross-sytuacyjnych stałych." },

{ id:214, block:2, source:"cwiczenia", level:2, topic:"Typy osobowości — Blok Q i podejście typologiczne",
  question:"Na czym polega podejście typologiczne w opisie osobowości i jaka jest jego relacja do podejścia wymiarowego?",
  answers:[
    { text:"Typ = kategoria jakościowa (należysz lub nie należysz) z profilem cech. Wymiar = kontinuum (każdy ma jakiś poziom cechy). W typologii klasycznej: 4 typy humoralne Hipokratesa. Współcześnie: typ jako skupisko profili OCEAN (np. 'odporny', 'nadkontrolowany', 'niedokontrolowany')", correct:true,
      fb:"✅ Caspi i Moffitt (1993), Asendorpf i in. (2001): analiza skupień profili OCEAN wyróżnia 3–4 typy powielane w różnych kulturach: (1) Resilients (odporni): wysoka A, C, E, O; niska N. (2) Overcontrollers (nadkontrolujący): wysoka N; niska E. (3) Undercontrollers (niedokontrolujący): wysoka E; niska A, C. Typy mają wartość predykcyjną dla zdrowia i kariery." },
    { text:"Podejście typologiczne jest przestarzałe i nie jest stosowane we współczesnej psychologii różnic indywidualnych — zastąpione w pełni przez analizę czynnikową i modele wymiarowe", correct:false,
      fb:"❌ Podejście typologiczne przeżywa renesans w XXI w. Badania skupień profili OCEAN (Asendorpf, Caspi, Robins) potwierdzają istnienie replikowalnych typów osobowości. MBTI (4 typy Junga) jest krytykowany naukowo, ale nowe typologie oparte na Big Five mają solidne podstawy." },
    { text:"Typy osobowości są identyczne z typami temperamentu Hipokratesa i różnią się od nich tylko nazwą — psychologia nie zrobiła postępu w tej dziedzinie od starożytności", correct:false,
      fb:"❌ To niesprawiedliwa generalizacja. Typy Hipokratesa (sangwinik, choleryk, flegmatyk, melancholik) miały podłoże humoralne (soki ciała). Współczesne typy osobowości (Asendorpf, Robins) opierają się na empirycznej analizie skupień profili psychometrycznych — zupełnie innym fundamencie metodologicznym." },
    { text:"Typ osobowości to po prostu wysoki wynik na jednej ze skal OCEAN — np. ekstrawertyk = wysoka E. Różni się od wymiaru tylko progiem odcięcia", correct:false,
      fb:"❌ Typ to PROFIL wielu cech jednocześnie, nie wysoki wynik na jednej skali. Ekstrawertyk może mieć różne poziomy N, A, C, O — sam wynik E nie definiuje typu. Typy wyłaniane przez analizę skupień opisują całe wzorce korelacji między cechami." }
  ],
  hint:"Typ=profil OCEAN (klaster); 3 repliko­walne typy: Resilient, Overcontroller, Undercontroller.",
  lesson:"Podejście typologiczne vs wymiarowe. Wymiarowe: każdy ma każdą cechę w jakimś stopniu — skale ciągłe. Typologiczne: naturalne skupienia profili — kategorie jakościowe. Współczesne podejście: analiza skupień profili OCEAN wyróżnia 3–4 replikowalne typy (Asendorpf & van Aken 1999; Robins et al. 1996; replikacje w 62 krajach): (1) Resilients (odporni): N↓, E↑, O↑, A↑, C↑ — najlepsza adaptacja, zdrowie, sukces. (2) Overcontrollers (nadkontrolujący): N↑, E↓ — neurotyczność + introwersja; ruminacje, lęk. (3) Undercontrollers (niedokontrolujący): N↑, E↑, A↓, C↓ — impulsywność, zewnątrzsterowność; ryzyko zachowań antyspołecznych. Typy mają wartość predykcyjną ponad wymiary (Asendorpf et al. 2001): prognozują zdrowie, kariery, relacje." },

{ id:215, block:2, source:"cwiczenia", level:2, topic:"Pomiar osobowości — metody",
  question:"Jakie główne metody służą do pomiaru osobowości i jakie są ich zalety i wady?",
  answers:[
    { text:"(1) Kwestionariusze samoopisu (NEO-PI-R, MMPI): tanie, szybkie, bogata baza norm; słabość: efekty społeczne pożądalności, brak wglądu. (2) Testy projekcyjne (Rorschach, TAT): bogactwo materiału, omijają defensywność; słabość: niska rzetelność, problematyczna trafność. (3) Samooceny obserwatorów (peer-report): wyższe korelacje z kryterium niż samoopis w niektórych obszarach", correct:true,
      fb:"✅ McCrae & Costa: peer-report (oceny znajomych) korelują z kryterium często lepiej niż samoocena — szczególnie dla E i A. Testy projekcyjne: Rorschach Comprehensive System (Exner) ma rzetelność zadowalającą dla kilku wskaźników, ale większość wskaźników jest problematyczna (Wood et al. 2001)." },
    { text:"Jedyną rzetelną metodą pomiaru osobowości są testy wykonania (np. czas reakcji, eye-tracking) — kwestionariusze są zbyt subiektywne, by mierzyć obiektywne cechy osobowości", correct:false,
      fb:"❌ Kwestionariusze samoopisu mają dobrą rzetelność i trafność konstruktową (np. NEO-PI-R: α>0,85 dla głównych skal). Metody obiektywne (testy wykonania, EEG) korelują z kwestionariuszami, ale nie zastępują ich w praktyce diagnostycznej. Subiektywność ≠ brak rzetelności." },
    { text:"Testy projekcyjne (Rorschach, TAT) są najbardziej trafnymi metodami pomiaru osobowości — dostęp do nieświadomości umożliwia wykrycie cech niewidocznych w kwestionariuszach", correct:false,
      fb:"❌ Rzetelność i trafność diagnostyczna testów projekcyjnych jest przedmiotem poważnych kontrowersji (Lilienfeld et al. 2000, Wood et al. 2001). Rorschach i TAT mają pewne wskaźniki o dobrej rzetelności, ale większość nie spełnia standardów psychometrycznych obowiązujących kwestionariusze." },
    { text:"Obserwacja behawioralna jest jedyną metodą mierzącą rzeczywiste zachowanie — kwestionariusze mierzą intencje, nie zachowanie, więc mają zerową trafność predykcyjną", correct:false,
      fb:"❌ Kwestionariusze mają trafność predykcyjną dla ważnych kryteriów: zdrowie (N→depresja), praca (C→efektywność), relacje (A→satysfakcja z małżeństwa). Roberts et al. (2007) meta-analiza: Big Five przewiduje edukację, zdrowie, zachowania przestępcze na poziomie r≈0,2–0,3. Trafność predykcyjna ≠ zero." }
  ],
  hint:"Metody: samoopis (tanie, normy), projekcyjne (brak defensywności, niska rzetelność), peer-report (wyższe korelacje z kryterium).",
  lesson:"Metody pomiaru osobowości. (1) Kwestionariusze samoopisu: NEO-PI-R (Costa & McCrae), MMPI-2, BFI. Zalety: standaryzacja, normy, taniość. Wady: pożądalność społeczna, brak wglądu w cechy nieświadome. (2) Oceny obserwatorów (peer-report): oceny przez znajomych/rodzinę. Zalety: korelują wyżej z kryterium niż samoocena dla E i A (McCrae 1994). Wady: halo-effect, wiedza tylko o zachowaniach widocznych. (3) Testy projekcyjne: Rorschach (RCS/R-PAS), TAT. Zalety: omijają defensywność, bogactwo materiału. Wady: niska rzetelność większości wskaźników, problematyczna trafność (Wood et al. 2001). (4) Metody obiektywne: EEG, testy behawioralne. Zalety: unikają artefaktów samoopisu. Wady: drogie, wąski zakres. (5) Analiza życiorysu (L-data): ocena danych biograficznych — używana w IPAR MacKinnona." },

// ─────────────────────────────────────────────────────────────
// BLOK 3 — TEMPERAMENT: DEFINICJE I KONCEPCJA PAWŁOWA
// ─────────────────────────────────────────────────────────────

{ id:301, block:3, source:"cwiczenia", level:1, topic:"Definicje temperamentu — przegląd",
  question:"Co jest WSPÓLNE dla większości definicji temperamentu, niezależnie od szkoły teoretycznej?",
  answers:[
    { text:"Biologiczne podłoże, obecność we wczesnym dzieciństwie, względna stałość i powiązanie z formalnymi (a nie treściowymi) charakterystykami zachowania", correct:true,
      fb:"✅ Allport, Strelau, Buss&Plomin, Thomas&Chess, Eysenck — wszyscy podkreślają biologiczność i wczesne pojawienie się. Temperament odpowiada na pytanie 'JAK', nie 'CO' ani 'DLACZEGO'." },
    { text:"Temperament jako synomim osobowości — oba pojęcia opisują te same zjawiska, różniąc się tylko tradycją terminologiczną", correct:false,
      fb:"❌ Temperament to składnik lub podstawa osobowości, ale nie synonim. Osobowość obejmuje też nabyte przez doświadczenie struktury (postawy, wartości, tożsamość). Strelau: temperament = formalne cechy; osobowość = szerszy konstrukt." },
    { text:"Temperament jako zestaw zdolności poznawczych nabytych przez uczenie się w pierwszych latach życia", correct:false,
      fb:"❌ To opis zdolności (inteligencja, uczenie się), nie temperamentu. Temperament dotyczy ENERGETYCZNYCH i CZASOWYCH właściwości zachowania — ile energii, jak szybko, jak trwale." },
    { text:"Temperament jako przejaw nieświadomych konfliktów motywacyjnych między popędami biologicznymi a normami społecznymi", correct:false,
      fb:"❌ To opis mechanizmów psychodynamicznych (Freud). Temperament jest biologicznie zdeterminowany i obserwowalny bezpośrednio w zachowaniu — nie zakłada nieświadomych konfliktów." }
  ],
  hint:"'JAK?' nie 'CO?' ani 'DLACZEGO?'; biologiczne; wczesne dzieciństwo.",
  lesson:"Temperament to odpowiedź na pytanie 'jak zachowuje się ta osoba?' (Thomas&Chess). Zdolności odpowiadają 'jak dobrze?', motywacja — 'dlaczego?', osobowość (treść) — 'co robi?'. Niezależnie od szkoły: temperament jest biologicznie zakorzeniony, widoczny już we wczesnym dzieciństwie, ma odpowiedniki u zwierząt i odnosi się do formalnych aspektów zachowania (tempo, energia, reaktywność). To wyróżnia go od postaw, wartości i tożsamości." },

{ id:302, block:3, source:"cwiczenia", level:2, topic:"Definicja Strelau — wczesna i późna",
  question:"Co nowego wniosła 'późna' definicja temperamentu Strelau (2001) w porównaniu z 'wczesną' (1985)?",
  answers:[
    { text:"Temperament jako CZĘŚĆ OSOBOWOŚCI (nie odrębny byt), silniejszy akcent na interakcję genotypu ze środowiskiem i neurobiochemiczne mechanizmy zamiast czysto fizjologicznych", correct:true,
      fb:"✅ Wczesna (1985): 'cechy organizmu, biologicznie zdeterminowane, formalne cechy zachowania'. Późna (2001): 'podstawowe cechy OSOBOWOŚCI, pierwotnie zdeterminowane przez wrodzone mechanizmy neurobiochemiczne, podlegające zmianom przez dojrzewanie i G×E'." },
    { text:"Wczesna koncentrowała się na aspektach emocjonalnych, późna rozszerzyła ją o aspekty poznawcze i motywacyjne temperamentu", correct:false,
      fb:"❌ Strelau konsekwentnie podkreśla FORMALNE (energetyczne i czasowe) aspekty, nie treściowe jak emocje czy motywacja. Późna wersja zmienia status temperamentu (część osobowości), nie jego zakres." },
    { text:"Późna definicja całkowicie zrezygnowała z pojęcia optymalnego poziomu aktywacji jako mechanizmu regulacyjnego", correct:false,
      fb:"❌ OPA (optymalny poziom aktywacji, Hebb 1955) pozostaje kluczowym mechanizmem w RTT — zarówno we wczesnej, jak i późnej wersji. Aktywność reguluje zapotrzebowanie na stymulację." },
    { text:"Późna definicja skróciła zakres cech temperamentu do wyłącznie reaktywności i aktywności, eliminując cechy czasowe", correct:false,
      fb:"❌ Odwrotnie. FCZ-KT (rewizja 1997) dodała cechy czasowe (żwawość, perseweratywność) i w 2016 rytmiczność. Późna wersja ROZSZERZYŁA zakres cech temperamentu." }
  ],
  hint:"Temperament jako część osobowości (Strelau&Zawadzki 1995); neurobiochemiczne mechanizmy.",
  lesson:"Ewolucja definicji Strelau odzwierciedla ogólny trend: od dualistycznego traktowania temperamentu i osobowości jako oddzielnych bytów do ujęcia temperamentu jako biologicznego substratu osobowości. Wczesna (1985): separatystyczna — temperament ≠ osobowość. Późna (2001): integracyjna — temperament jest immanentną częścią osobowości, ale wciąż różni się od jej nabytych składników. Zmiana ta zbliżyła Strelau do Eysencka i Graya." },

{ id:303, block:3, source:"cwiczenia", level:1, topic:"Temperament a osobowość — trzy opcje",
  question:"Jakie są trzy możliwe relacje między temperamentem a osobowością w literaturze psychologicznej?",
  answers:[
    { text:"(1) Temperament odrębny od osobowości; (2) temperament jako składnik osobowości; (3) temperament tożsamy z osobowością", correct:true,
      fb:"✅ Odrębny: 'wczesny' Strelau (1985), Thomas&Chess, Pawłow. Składnik: Allport, Guilford, 'późny' Strelau (1992+), Eliasz. Tożsamy: Eysenck, Gray, Zuckerman." },
    { text:"(1) Temperament biologiczny vs osobowość kulturowa; (2) temperament wrodzony vs osobowość nabyta; (3) temperament stały vs osobowość zmienna", correct:false,
      fb:"❌ To opisy osi biologiczne/kulturowe i wrodzone/nabyte. Trzy RELACJE między pojęciami (odrębny/składnik/tożsamy) to klasyfikacja z Klonowicz i Eliasz (2003), standardowa w literaturze PRI." },
    { text:"(1) Temperament wyższy hierarchicznie niż osobowość; (2) osobowość wyższy niż temperament; (3) oba na tym samym poziomie", correct:false,
      fb:"❌ To pytanie o hierarchię, nie o relację pojęciową. W ujęciu Allporta temperament jest składnikiem (=niżej) osobowości. W ujęciu Eysencka są tożsame. Raczej relacja zawierania, nie hierarchii." },
    { text:"(1) Temperament jako przyczyna osobowości; (2) osobowość jako przyczyna temperamentu; (3) wzajemne oddziaływanie", correct:false,
      fb:"❌ To pytanie o przyczynowość, nie o relację pojęciową/definicyjną. Strelau uznaje, że temperament wpływa na kształtowanie się osobowości (ale nie vice versa), nie że są tożsame lub oddzielne." }
  ],
  hint:"Strelau 1985 odrębny → Strelau 1992 składnik; Eysenck = tożsamy.",
  lesson:"Klonowicz i Eliasz (2003) wyróżnili trzy logiczne opcje relacji temperament–osobowość. Opcja 'odrębny' (wczesny Strelau): temperament to przede wszystkim biologia formalna, osobowość to nabyte treści — dwa różne systemy. Opcja 'składnik' (późny Strelau, Allport): temperament to biologiczny fundament osobowości, stanowiący jej nierozerwalną część. Opcja 'tożsamy' (Eysenck, Gray): wymiary temperamentu (E, N, P u Eysencka; BIS/BAS u Graya) wyczerpują pojęcie osobowości." },

{ id:304, block:3, source:"cwiczenia", level:1, topic:"Pawłow — właściwości CUN",
  question:"Jakie trzy właściwości układu nerwowego wyróżnił Pawłow jako podstawę typologii temperamentu?",
  answers:[
    { text:"Siła układu nerwowego (wytrzymałość na silne bodźce), równowaga procesów pobudzenia i hamowania oraz ruchliwość (szybkość przechodzenia między nimi)", correct:true,
      fb:"✅ Siła: ile UN wytrzyma bez zahamowania ochronnego. Równowaga: czy pobudzenie dominuje nad hamowaniem (i vice versa). Ruchliwość (RUN): jak szybko UN zmienia kierunek procesu." },
    { text:"Reaktywność (intensywność reakcji), aktywność (ilość podejmowanych działań) i żwawość (tempo zachowania)", correct:false,
      fb:"❌ To 3 spośród 6 cech z FCZ-KT Strelau (rewizja RTT). Pawłow nie używał tych pojęć — opisywał fizjologię CUN (kortykalna siła, równowaga, ruchliwość), nie ich behawioralne przejawy." },
    { text:"Ekstrawersja (otwartość na bodźce), neurotyzm (labilność emocjonalna) i psychotyzm (kontrola impulsów)", correct:false,
      fb:"❌ To PEN — trzy superczynniki Eysencka. Eysenck nawiązywał do Pawłowa, ale stworzył własny model. Pawłow opisywał fizjologię kory mózgowej, Eysenck — czynniki wyodrębnione psychometrycznie." },
    { text:"Wrażliwość sensoryczna (próg reakcji), odporność emocjonalna i trwałość śladów pamięciowych", correct:false,
      fb:"❌ To aspekty reaktywności w oryginalnej RTT Strelau. Pawłow koncentrował się na właściwościach KORY MÓZGOWEJ (siła, równowaga, ruchliwość), nie na fenotypowych przejawach takich jak wrażliwość czy pamięć." }
  ],
  hint:"Siła+równowaga+ruchliwość; kora mózgowa; CUN.",
  lesson:"Pawłow wyróżnił właściwości CUN na podstawie obserwacji psów warunkowanych. Siła układu nerwowego: zdolność komórek nerwowych do pracy bez zahamowania ochronnego przy silnej lub długotrwałej stymulacji. Równowaga: stosunek siły pobudzenia do siły hamowania — gdy pobudzenie dominuje, pojawia się typ choleryczny. Ruchliwość (RUN): szybkość przełączania procesów — nieruchliwy = flegmatyk. Kombinacja tych trzech właściwości daje cztery typy odpowiadające typologii Hipokratesa–Galena." },

{ id:305, block:3, source:"cwiczenia", level:1, topic:"Cztery typy temperamentu Pawłowa",
  question:"Jak właściwości CUN Pawłowa odpowiadają czterem typom temperamentu Hipokratesa–Galena?",
  answers:[
    { text:"Sangwinik=silny/zrównoważony/ruchliwy; Flegmatyk=silny/zrównoważony/nieruchliwy; Choleryk=silny/niezrównoważony (pobudzenie); Melancholik=słaby", correct:true,
      fb:"✅ Melancholik to jedyny typ ze SŁABYM układem nerwowym. Choleryk i sangwinik mają silny UN, ale choleryk jest niezrównoważony (dominuje pobudzenie). Flegmatyk: silny, spokojny, powolny." },
    { text:"Sangwinik=słaby/ruchliwy; Flegmatyk=słaby/nieruchliwy; Choleryk=silny/niezrównoważony; Melancholik=silny/zrównoważony", correct:false,
      fb:"❌ Sangwinik i Flegmatyk mają SILNY układ nerwowy (nie słaby). Melancholik = słaby UN. Sangwinik: silny+zrównoważony+ruchliwy; Flegmatyk: silny+zrównoważony+nieruchliwy." },
    { text:"Sangwinik=silny/niezrównoważony; Flegmatyk=silny/zrównoważony/nieruchliwy; Choleryk=słaby; Melancholik=silny/ruchliwy", correct:false,
      fb:"❌ Sangwinik jest ZRÓWNOWAŻONY (nie niezrównoważony). Choleryk ma silny UN (nie słaby). Melancholik to jedyny typ słaby. Niezrównoważenie = dominacja pobudzenia nad hamowaniem = choleryk." },
    { text:"Wszystkie cztery typy mają silny układ nerwowy; różnią się tylko ruchliwością i rodzajem dominującego procesu", correct:false,
      fb:"❌ Melancholik ma SŁABY układ nerwowy — to jego definiująca właściwość. Właśnie dlatego melancholik jest wrażliwy i podatny na przeciążenie stymulacyjne." }
  ],
  hint:"Melancholik=jedyny słaby; Choleryk=silny+niezrównoważony; Sangwinik=ruchliwy.",
  lesson:"Pawłow (lata 20.–30. XX w.) zidentyfikował typy CUN eksperymentalnie u psów i zmapował je na typologię Hipokratesa (ok. 400 p.n.e.). Sangwinik: silny, zrównoważony, ruchliwy — adaptacyjny i elastyczny. Flegmatyk: silny, zrównoważony, nieruchliwy — spokojny, powolny, wytrwały. Choleryk: silny, niezrównoważony z dominacją pobudzenia — impulsywny, wybuchowy. Melancholik: słaby — wrażliwy, lękliwy, podatny na przeciążenie. Ta typologia przetrwała w zmodyfikowanej formie w RTT Strelau." },

{ id:306, block:3, source:"cwiczenia", level:2, topic:"Strelau krytykuje Pawłowa — 4 punkty",
  question:"Na czym polega krytyka koncepcji Pawłowa przez Strelau, która stała się punktem wyjścia do stworzenia RTT?",
  answers:[
    { text:"(1) Kora mózgowa→+inne mechanizmy fizjologiczne; (2) fizjologiczna→psychologiczna koncepcja; (3) genotyp→fenotyp (zmienność); (4) typ UN = temperament→szersze pojęcie zdolności i motywacji", correct:true,
      fb:"✅ Strelau zachował to, co cenne (biologiczne podstawy, energia, czas zachowania), odrzucając redukcjonizm Pawłowa. RTT jest psychologiczna, nie fizjologiczna — bada ZACHOWANIE, nie nerwy." },
    { text:"Pawłow ignorował różnice indywidualne, skupiając się na prawidłowościach ogólnych; Strelau chciał zbudować idiograficzną teorię temperamentu", correct:false,
      fb:"❌ Pawłow badał typy układu nerwowego, co JEST badaniem różnic indywidualnych. Strelau nie tworzył teorii idiograficznej — RTT jest nomotetyczna (wymiary, na których każda osoba ma miejsce)." },
    { text:"Pawłow nie uwzględniał temperatury, odżywiania i klimatu jako wyznaczników temperamentu; Strelau rozszerzył biologię o środowisko fizyczne", correct:false,
      fb:"❌ To nie są główne zarzuty Strelau. Chodzi o poziom opisu (kora vs cały organizm), cel teorii (fizjologia vs psychologia) i pojęcie zmienności (genotyp vs fenotyp)." },
    { text:"Pawłow mylił temperament z osobowością, a Strelau całkowicie je rozdzielił, twierdząc że temperament nie jest częścią osobowości", correct:false,
      fb:"❌ To odwrócony kierunek. 'Późny' Strelau (1992+) WŁĄCZYŁ temperament do osobowości. Pawłow traktował typ UN jako biologiczny genotyp, nie jako część osobowości w psychologicznym sensie." }
  ],
  hint:"4 krytyki: kora→cały organizm; fizjologia→psychologia; genotyp→fenotyp; UN=temperament→za wąsko.",
  lesson:"Strelau budował RTT 'na ramionach Pawłowa' — zachował biologiczne podłoże i wagę właściwości energetycznych, ale zmienił poziom analizy. Kluczowa zmiana: Pawłow mówił o 'korze mózgowej', Strelau rozszerzył to na cały organizm (układ siatkowaty, AUN, układ endokrynny). Cel Strelau: psychologiczna teoria temperamentu — badamy ZACHOWANIE i jego formalne właściwości, nie aktywność neuronalną bezpośrednio. Strelau też uznał, że temperament jest wypadkową G+E (fenotyp), nie czystym genotypem." },

{ id:307, block:3, source:"cwiczenia", level:2, topic:"RTT — pierwotna struktura — EPZ",
  question:"Czym jest energetyczny poziom zachowania (EPZ) w pierwotnej wersji RTT i jakie dwie cechy go tworzą?",
  answers:[
    { text:"EPZ = cechy wyznaczane przez mechanizmy fizjologiczne odpowiedzialne za poziom energii organizmu; tworzy go reaktywność (intensywność reakcji) i aktywność (ilość i zakres działań)", correct:true,
      fb:"✅ EPZ opisuje 'ile energii' generuje i zużywa organizm. Reaktywność wyznacza zwyczajowy poziom pobudzenia i progi reakcji. Aktywność reguluje zapotrzebowanie na stymulację przez własne działania." },
    { text:"EPZ to system regulacji emocjonalnej obejmujący lęk przed bodźcami i dążenie do nagrody — analogiczny do BIS/BAS Graya", correct:false,
      fb:"❌ BIS (Behavioral Inhibition System) i BAS (Behavioral Activation System) to model Graya opisujący systemy motywacyjno-emocjonalne. EPZ Strelau skupia się na poziomie energetycznym, nie na emocjach." },
    { text:"EPZ obejmuje żwawość i perseweratywność — cechy charakteryzujące tempo i trwałość reakcji w czasie", correct:false,
      fb:"❌ To CZASOWY poziom zachowania (CPZ), nie energetyczny. EPZ = reaktywność + aktywność (ile energii). CPZ = żwawość + perseweratywność (+ rytmiczność w FCZ-KT(R)) = jak szybko i jak trwale." },
    { text:"EPZ = czynnik g Spearmana przeniesiony na teren temperamentu; wyznacza ogólną sprawność procesów nerwowych", correct:false,
      fb:"❌ Czynnik g to zdolność intelektualna (inteligencja ogólna). EPZ dotyczy poziomu energetycznego zachowania — reaktywności i aktywności. Inteligencja i temperament to odrębne dziedziny w PRI." }
  ],
  hint:"EPZ=energia; reaktywność=progi reakcji; aktywność=podejmowanie działań stymulacyjnych.",
  lesson:"RTT wyróżnia dwa poziomy opisu temperamentu: energetyczny (EPZ) i czasowy (CPZ). EPZ skupia się na 'ile energii': reaktywność określa stały poziom pobudzenia i progi wrażliwości/odporności; aktywność reguluje, ile stymulacji zewnętrznej jednostka sobie zapewnia. Oba są ze sobą powiązane przez OPA (optymalny poziom aktywacji, Hebb 1955): osoby o różnej reaktywności potrzebują różnej ilości stymulacji, by osiągnąć swój OPA, i używają aktywności do jego regulacji." },

{ id:308, block:3, source:"cwiczenia", level:2, topic:"Reaktywność — WR vs NR",
  question:"Czym różnią się osoby WYSOKO reaktywne (WR) od NISKO reaktywnych (NR) i jakie są ich strategie regulacji stymulacji?",
  answers:[
    { text:"WR: duża wrażliwość, mała odporność, niskie zapotrzebowanie na stymulację → styl wspomagający (czynności pomocnicze). NR: mała wrażliwość, duża odporność, wysokie zapotrzebowanie → styl prostolinijny (czynności uboczne)", correct:true,
      fb:"✅ WR mają 'przestymulowany' UN — szybko się przeciążają, potrzebują przerw i ochrony. NR mają 'niedostymulowany' UN — szukają dodatkowych bodźców i działają bezpośrednio." },
    { text:"WR są ekstrawertykami poszukującymi towarzystwa; NR to introwertycy unikający stymulacji społecznej", correct:false,
      fb:"❌ Choć WR/NR koreluje z intro/ekstrastawersją Eysencka, nie są tożsame. Reaktywność to cecha Strelau oparta na OPA i wytrzymałości UN — nie jest bezpośrednim odpowiednikiem intro/ekstrawersji." },
    { text:"WR dominują makiawelistycznie i nie ulegają presji grupowej; NR konformują ze względu na niski próg lęku", correct:false,
      fb:"❌ Odwrotnie. Badania Strelau: osoby NISKO reaktywne mają tendencję makiawelistyczną i rzadziej ulegają naciskom grupowym (niższy koszt psychofizyczny stresu społecznego)." },
    { text:"WR i NR różnią się wyłącznie szybkością reakcji: WR reagują szybciej, NR wolniej", correct:false,
      fb:"❌ Szybkość reakcji to bardziej żwawość (cecha CPZ). Reaktywność dotyczy INTENSYWNOŚCI reakcji i poziomu pobudzenia, nie tylko szybkości. WR może być żwawa lub powolna — to oddzielne cechy." }
  ],
  hint:"OPA Hebb 1955; WR=niska odporność; NR=makiawelizm, prostolinijny styl.",
  lesson:"Koncepcja OPA (Hebb, 1955) jest kluczem do rozumienia WR i NR. Wszyscy dążymy do optymalnego poziomu aktywacji — ani za mało, ani za dużo stymulacji. WR mają niski OPA i szybko się przeciążają: wolą spokojne środowiska, styl 'wspomagający' (dużo czynności pomocniczych przedłużających i rozkładających wysiłek). NR mają wysoki OPA i szukają stymulacji: styl 'prostolinijny' (idą prosto do celu, potrzebują czynności ubocznych, by nie znudzić się)." },

{ id:309, block:3, source:"cwiczenia", level:3, topic:"Makiawelizm a reaktywność",
  question:"Jaką zależność między reaktywnością a makiawelizmem wykazały badania Strelau?",
  answers:[
    { text:"Osoby NISKO reaktywne przejawiają silniejszą tendencję makiawelistyczną — niższy koszt psychofizyczny manipulacji czyni ją efektywniejszą strategią", correct:true,
      fb:"✅ NR są mniej podatne na stres społeczny, mają wyższą odporność emocjonalną → manipulacja kosztuje je mniej. WR ulegają naciskowi grupowemu, bo sytuacja napięcia jest dla nich zbyt kosztowna." },
    { text:"Osoby wysoko reaktywne przejawiają silny makiawelizm, bo wyostrzone zmysły dają im przewagę w wykrywaniu słabości innych", correct:false,
      fb:"❌ Odwrotnie. Wysoka reaktywność wiąże się z wrażliwością emocjonalną i tendencją do ulegania naciskom. Makiawelizm wymaga 'zimnej krwi' — spokoju pod presją — czego WR mają mniej." },
    { text:"Makiawelizm nie koreluje z reaktywnością; związany jest wyłącznie z poziomem empatii i teorią umysłu", correct:false,
      fb:"❌ Badania Strelau (1985) wykazały systematyczny związek. Empatia i teoria umysłu to czynniki poznawcze makiawelizmu, ale temperamentalna reaktywność wyznacza jego KOSZTOWOŚĆ — ile 'płaci' za manipulację." },
    { text:"Choleryk (silny/niezrównoważony) jest najbardziej makiawelistyczny, a melancholik (słaby) — najmniej", correct:false,
      fb:"❌ Mapowanie typów Pawłowa na makiawelizm jest uproszczeniem. RTT mierzy reaktywność na wymiarze ciągłym — badania dotyczyły grupy skrajnie NR vs skrajnie WR, nie 'czystych typów'." }
  ],
  hint:"NR=niższy koszt manipulacji; WR=częstsze uleganie; konformizm.",
  lesson:"Badania Strelau (1985) nad makiawelizmem i reaktywnością to przykład 'funkcjonalnego znaczenia temperamentu' — cechy temperamentalne mają realne konsekwencje społeczne. NR rzadziej ulegają naciskom grupowym, bo sytuacja napięcia kosztuje ich mniej psychofizycznie. WR częściej konformują, bo napięcie jest dla nich wysokie — manipulacja jest 'za droga'. To nie kwestia wartości moralnych, lecz kosztu strategii behawioralnych uwarunkowanego reaktywnością." },

{ id:310, block:3, source:"cwiczenia", level:2, topic:"Definicje temperamentu — cechy konstytuujące",
  question:"Jakie cztery cechy konstytuujące wyróżnia Strelau jako kryteria klasyfikacji pojęcia temperamentu?",
  answers:[
    { text:"(1) Wczesne przejawianie się (niemowlęctwo/wczesne dzieciństwo), (2) biologiczne uwarunkowanie (genetyczne i neurobiologiczne), (3) względna stabilność w czasie, (4) dotyczy formalnych (energetyczno-czasowych) charakterystyk zachowania, nie jego treści", correct:true,
      fb:"✅ Te cztery kryteria pozwalają odróżnić temperament od osobowości. Osobowość: późniejsza, mocniej środowiskowo kształtowana, obejmuje treść (wartości, cele). Temperament: wczesny, biologiczny, stały, formalny. Strelau (1985, 2001): definicja ta jest wspólna dla większości teorii temperamentu." },
    { text:"(1) Mierzalność testami obiektywnego wykonania, (2) korelacja z poziomem IQ, (3) zmienność sytuacyjna, (4) zależność od płci i wieku", correct:false,
      fb:"❌ To nie kryteria temperamentu według Strelau. Temperament NIE musi korelować z IQ, NIE jest zmienny sytuacyjnie (wręcz przeciwnie: jest stabilny), a mierzalność testami wykonania nie jest jego definiującą cechą (mierzony kwestionariuszami: FCZ-KT, EAS)." },
    { text:"(1) Wyłączna dziedziczność (100% genetyczna), (2) brak związku ze środowiskiem, (3) niezmienność przez całe życie, (4) tożsamość z właściwościami układu nerwowego Pawłowa", correct:false,
      fb:"❌ Biologiczne uwarunkowanie ≠ 100% dziedziczność. Temperament ma ~40–60% udział genetyczny; środowisko (prenatalne, wczesnodziecięce) ma realny wpływ. Temperament jest względnie stabilny, nie bezwzględnie niemienny. I nie jest tożsamy z WUN Pawłowa — to szersza koncepcja." },
    { text:"(1) Subiektywne doświadczanie emocji, (2) zdolność do samoregulacji, (3) orientacja na cel, (4) reaktywność emocjonalna w sytuacjach trudnych", correct:false,
      fb:"❌ To opis cech emocjonalnych i wolicjonalnych — nie kryteria konstytuujące pojęcie temperamentu u Strelau. Reaktywność emocjonalna jest cechą temperamentu w RTT, ale nie jest kryterium definiującym pojęcie temperamentu w ogóle." }
  ],
  hint:"4 kryteria: wczesny, biologiczny, stabilny, formalny (energia+czas, nie treść).",
  lesson:"Strelau (1985, 2001) — cztery kryteria konstytuujące pojęcie temperamentu (meta-analiza definicji): (1) Wczesne przejawianie się: temperament widoczny już w niemowlęctwie i wczesnym dzieciństwie (badania Thomasa i Chess — NYLS). (2) Biologiczne uwarunkowanie: genetyczne (odziedziczalność ~40–60%) i neurobiologiczne (CUN, układ limbiczny, hormony). (3) Względna stabilność: cechy temperamentalne są trwalsze niż wiele cech osobowości; zmieniają się powoli pod wpływem biologicznego dojrzewania i doświadczeń. (4) Formalny charakter: temperament opisuje SPOSÓB zachowania (jak intensywnie, jak szybko, jak długo), nie jego TREŚĆ (co robię, po co, jakie wartości). To odróżnia go od osobowości i charakteru." },

{ id:311, block:3, source:"cwiczenia", level:2, topic:"Teoria Thomasa i Chess — NYLS i 9 cech",
  question:"Jakie 9 cech temperamentu wyróżnili Thomas i Chess w badaniu NYLS (New York Longitudinal Study)?",
  answers:[
    { text:"Aktywność ruchowa, regularność rytmów biologicznych, podejście/wycofanie, adaptacja, próg wrażliwości sensorycznej, intensywność reakcji, jakość nastroju, rozpraszalność, wytrwałość i czas skupienia uwagi", correct:true,
      fb:"✅ NYLS (1956–1988): badanie podłużne od niemowlęctwa. Thomas i Chess: temperament = styl zachowania (jak, nie co). 9 cech pozwala wyodrębnić 3 typy: łatwy (~40%), trudny (~10%), wolno rozgrzewający (~15%). 35% = mieszany." },
    { text:"Reaktywność, aktywność, wytrzymałość, żwawość, rytmiczność, perseweratywność, wrażliwość sensoryczna, emocjonalność i towarzyskość", correct:false,
      fb:"❌ To mieszanka skal: pierwsza połowa pochodzi z FCZ-KT(R) Strelaua, nie z NYLS. Thomas i Chess sformułowali własne 9 cech niezależnie od RTT. Rytmiczność jest wspólna, ale pozostałe cechy są różne konceptualnie." },
    { text:"Neurotyczność, ekstrawersja, otwartość, sumienność i ugodowość (Wielka Piątka) — Thomas i Chess byli prekursorami modelu OCEAN opisując te 5 wymiarów w niemowlętach", correct:false,
      fb:"❌ Thomas i Chess sformułowali 9 cech niezależnie od Big Five i nie redukują się do OCEAN. Choć korelacje istnieją (np. regularność ~ sumienność; jakość nastroju ~ neurotyczność), to nie są tożsame modele. NYLS poprzedza Big Five i koncentruje się na niemowlętach i dzieciach." },
    { text:"Siła, ruchliwość i równowaga procesów nerwowych (Pawłow) — Thomas i Chess operacjonalizowali WUN Pawłowa dla dzieci jako 3 superwymiary", correct:false,
      fb:"❌ Thomas i Chess rozwinęli własną, niezależną od Pawłowa koncepcję. Byli pod wpływem tradycji klinicznej i psychiatrii dziecięcej (Chess była psychiatrą), nie szkoły Pawłowa. 9 cech NYLS to empiryczna klasyfikacja behawioralna, nie operacjonalizacja WUN." }
  ],
  hint:"9 cech NYLS: aktywność, regularność, podejście/wycofanie, adaptacja, próg sensoryczny, intensywność, nastrój, rozpraszalność, wytrwałość.",
  lesson:"NYLS (New York Longitudinal Study, Thomas & Chess, 1956–1988): pierwsze systematyczne podłużne badanie temperamentu dzieci. 9 wymiarów ocenianych przez rodziców: (1) Aktywność ruchowa — poziom aktywności fizycznej. (2) Regularność rytmów — przewidywalność snu, posiłków, wydalania. (3) Podejście vs wycofanie — pierwsza reakcja na nowe bodźce (uśmiech vs płacz). (4) Adaptacja — jak szybko przystosowuje się do zmian. (5) Intensywność reakcji — energia ekspresji emocjonalnej. (6) Próg wrażliwości — ile stymulacji wywołuje reakcję. (7) Jakość nastroju — proporcja pozytywnych vs negatywnych nastrojów. (8) Rozpraszalność — podatność na zakłócenia uwagi. (9) Wytrwałość i czas skupienia — jak długo kontynuuje zadanie mimo przeszkód. Trzy typy: Łatwy (rytmiczny, pozytywny, adaptacyjny), Trudny (nieregularny, negatywny, intensywny), Wolno rozgrzewający (wycofany, powolna adaptacja)." },

{ id:312, block:3, source:"cwiczenia", level:3, topic:"Koncepcja EAS — Buss i Plomin",
  question:"Jakie trzy cechy wyróżnia model EAS Bussa i Plomina (1984) i dlaczego ich liczba zmalała z 4 do 3?",
  answers:[
    { text:"EAS (1984): Emocjonalność (E), Aktywność (A), Towarzyskość (S — sociability). Pierwotnie był też Impulsywność (I), ale Buss i Plomin usunęli ją, bo nie spełniała kryterium odziedziczalności — badania bliźniąt nie potwierdziły silnego komponentu genetycznego impulsywności we wczesnym dzieciństwie", correct:true,
      fb:"✅ Buss i Plomin (1975): EASI — 4 cechy. W 1984 zredukowali do EAS, usuwając I (impulsywność). Kryterium: cecha temperamentalna musi być wcześnie przejawiająca się, dziedziczna i związana z ewolucyjnym przystosowaniem. Impulsywność nie spełniała warunku dziedziczalności we wczesnym dzieciństwie." },
    { text:"EAS zawiera: Ekstrawersję, Asertywność, Stabilność emocjonalną — to uproszczona wersja Wielkiej Piątki opracowana specjalnie dla niemowląt przez Bussa i Plomina", correct:false,
      fb:"❌ EAS to skrót od: Emotionality (Emocjonalność), Activity (Aktywność), Sociability (Towarzyskość). Nie są to 'uproszczone czynniki Big Five' — choć korelują z OCEAN (E~S, N~E). Model EAS opiera się na genetycznych kryteriach temperamentu, nie na analizie leksykalnej." },
    { text:"EAS to skrót od: Empatia, Agresja, Socjalizacja — trzy cechy wyodrębnione z analizy czynnikowej MMPI dla populacji dzieci poniżej 3 roku życia", correct:false,
      fb:"❌ MMPI jest przeznaczony dla dorosłych, nie niemowląt. EAS = Emotionality, Activity, Sociability. Model nie opiera się na MMPI ani na empatii czy agresji jako kluczowych konstruktach." },
    { text:"EAS zmalało z 4 do 3 cech, bo Buss i Plomin połączyli Emocjonalność z Impulsywnością — odkryli, że to ten sam czynnik mierzący reaktywność emocjonalną", correct:false,
      fb:"❌ Nie połączono — usunięto impulsywność z powodu braku dowodów na jej dziedziczalność we wczesnym dzieciństwie. Emocjonalność i impulsywność pozostają odrębnymi konstruktami. EASI (1975) → EAS (1984) przez eliminację I, nie fuzję." }
  ],
  hint:"EAS: Emocjonalność, Aktywność, Towarzyskość. Pierwotnie EASI; I (impulsywność) usunięta — niska dziedziczalność u niemowląt.",
  lesson:"Model EAS temperamentu (Buss & Plomin): pierwotnie EASI (1975): Emotionality, Activity, Sociability, Impulsivity. W 1984 zredukowany do EAS po usunięciu impulsywności, która nie spełniała kryteriów temperamentu w badaniach bliźniąt. Kryterium temperamentu wg Bussa i Plomina: (1) odziedziczalność (h²>0), (2) stabilność przez całe życie, (3) ewolucyjna wartość adaptacyjna. Trzy cechy EAS: Emocjonalność (E) — intensywność negatywnych emocji (strach, gniew, dystres); dyferencjuje się z pierwotnego ogólnego dystresu. Aktywność (A) — tempo i intensywność motoryczna. Towarzyskość (S) — potrzeba obecności innych, preferowanie towarzystwa. Pomiar: EAS Temperament Survey (Buss & Plomin, 1984) — kwestionariusz dla rodziców. Korelaty: E ~ N (neurotyczność), S ~ E (ekstrawersja), A ~ aktywność w FCZ-KT." },

{ id:313, block:3, source:"cwiczenia", level:2, topic:"Funkcja regulacyjna temperamentu",
  question:"Na czym polega 'funkcja regulacyjna temperamentu' w ujęciu Strelau (RTT)?",
  answers:[
    { text:"Temperament (poprzez reaktywność) reguluje stosunek do stymulacji — WR unikają nadmiernej stymulacji, NR jej poszukują. Każdy tworzy indywidualną 'niszę stymulacyjną', by utrzymać optymalny poziom pobudzenia. To pośrednio kształtuje środowisko i doświadczenia życiowe", correct:true,
      fb:"✅ Koncepcja 'niszy stymulacyjnej': WR wybierają spokojne zawody, ciche miejsca, mało towarzyszy. NR — zawody wysokiego ryzyka, aktywne spędzanie czasu. Wybory środowiskowe są pochodną temperamentu → temperament kształtuje doświadczenia → wpływa na osobowość. To mechanizm 'transakcji temperament–środowisko'." },
    { text:"Funkcja regulacyjna temperamentu polega wyłącznie na regulacji emocji — temperament określa zdolność do tłumienia negatywnych emocji i wzmacniania pozytywnych", correct:false,
      fb:"❌ Regulacja emocji to jeden aspekt, ale nie jedyny. RTT mówi o regulacji stymulacji — zarządzaniu jej poziomem przez zachowanie (poszukiwanie/unikanie), wybór środowisk, strategii aktywności. Regulacja emocji jest konsekwencją regulacji stymulacji, nie samą funkcją regulacyjną." },
    { text:"Temperament reguluje wyłącznie zachowanie motoryczne — szybkość i intensywność ruchów ciała. Procesy poznawcze i emocjonalne są poza zasięgiem regulacji temperamentalnej", correct:false,
      fb:"❌ RTT zakłada, że reaktywność wpływa na poziom pobudzenia, który moduluje procesy poznawcze (percepcja, uwaga) i emocjonalne (próg emocji, intensywność). Redukcja do motoryki jest niezgodna z RTT. Strelau: temperament reguluje poziom stymulacji, a nie tylko ruch." },
    { text:"Funkcja regulacyjna temperamentu jest identyczna z regulacją wolicjonalną (wolą) — osoba świadomie kontroluje swoje cechy temperamentalne przez wysiłek i trening", correct:false,
      fb:"❌ Regulacja temperamentalna jest AUTOMATYCZNA — nie wymaga świadomego wysiłku. Wybór cichego środowiska przez WR to naturalny wynik reaktywności, nie świadoma decyzja wolicjonalna. Regulacja wolicjonalna (np. kontrola impulsów) to mechanizm samoregulacji powiązany z osobowością, nie samym temperamentem." }
  ],
  hint:"WR→unikają nadstymulacji, NR→szukają stymulacji. Nisza stymulacyjna = środowisko dobrane do reaktywności.",
  lesson:"Funkcja regulacyjna temperamentu (Strelau, RTT): cechy temperamentalne pełnią rolę regulatora stosunku organizmu do stymulacji środowiskowej. Mechanizm: reaktywność wyznacza indywidualny optymalny poziom pobudzenia. WR (wysoka reaktywność): niski próg stymulacji — małe bodźce powodują wysokie pobudzenie → wybierają środowiska o niskiej stymulacji (ciche, przewidywalne, mało towarzyskie) = nisza stymulacyjna WR. NR (niska reaktywność): wysoki próg stymulacji → potrzebują dużej stymulacji by osiągnąć optimum → poszukują ryzyka, nowości, silnych bodźców = nisza stymulacyjna NR. Konsekwencje: poprzez wybór środowisk, temperament kształtuje doświadczenia życiowe i pośrednio osobowość (transakcja temperament–środowisko). Badania: WR wybierają zawody z niskim ryzykiem (bibliotekarz, naukowiec), NR — zawody o wysokim ryzyku (strażak, sportowiec ekstremalny)." },

{ id:314, block:3, source:"cwiczenia", level:2, topic:"Temperament a stres — model dopasowania",
  question:"Jak reaktywność temperamentalna wpływa na radzenie sobie ze stresem według RTT?",
  answers:[
    { text:"WR (wysoko reaktywni) są bardziej narażeni na przeciążenie w sytuacjach wysokiej stymulacji (np. hałaśliwa praca) i wykazują więcej objawów psychosomatycznych. NR lepiej funkcjonują w sytuacjach wysokiej stymulacji, ale mogą się nudzić i szukać ryzyka w sytuacjach monotonnych", correct:true,
      fb:"✅ Kluczowe: dopasowanie temperamentu do wymagań środowiska. WR + hałaśliwe, zmienne środowisko = wysoki koszt biologiczny → stres chroniczny. NR + monotonne, mało stymulujące środowisko = nuda, poszukiwanie ryzyka. Optymalne funkcjonowanie wymaga 'dopasowania' wymagań do reaktywności." },
    { text:"WR są bardziej odporni na stres, bo wyostrzone zmysły pozwalają im lepiej wykryć zagrożenia i szybciej zareagować. NR są mniej uważni, więc stres ich zaskakuje", correct:false,
      fb:"❌ Wyostrzona percepcja (WR) zwiększa wrażliwość NA stres, nie odporność. WR wcześniej wykrywają zagrożenia, ale też silniej na nie reagują — wyższe pobudzenie = wyższy koszt. NR nie są 'zaskakiwani' — mają wyższy próg, więc mniejsze bodźce ich nie alarmują (i nie przeciążają)." },
    { text:"Reaktywność nie ma związku ze stresem — stres zależy wyłącznie od appraisal (oceny poznawczej Lazarusa), a temperament na nią nie wpływa", correct:false,
      fb:"❌ Reaktywność wpływa na appraisal: WR oceniają sytuacje jako bardziej zagrażające (niższy próg percepcji zagrożenia). Lazarus i Strelau nie są wykluczające — ocena poznawcza jest modulowana przez temperament. RTT uwzględnia biologiczną podatność na stres jako interakcję reaktywności i wymagań środowiska." },
    { text:"Wszystkie osoby wysoko reaktywne chorują na zaburzenia lękowe, a wszystkie nisko reaktywne — na zaburzenia eksternalizacyjne (ADHD, zachowania antyspołeczne). Temperament determinuje psychopatologię", correct:false,
      fb:"❌ Reaktywność to czynnik ryzyka, nie determinizm. WR mają WYŻSZE (nie 100%) ryzyko zaburzeń internalizacyjnych. NR mają wyższe ryzyko eksternalizacyjnych (ADHD, uzależnienia) — ale tylko w połączeniu z innymi czynnikami (środowisko, strategie radzenia sobie). Temperament nie determinuje psychopatologii." }
  ],
  hint:"WR + wysoka stymulacja = przeciążenie; NR + niska stymulacja = nuda/ryzyko. Kluczowe: dopasowanie (P-E fit).",
  lesson:"Temperament a stres (RTT, Strelau 2001): reaktywność wyznacza podatność na przeciążenie stymulacyjne. WR: niski próg pobudzenia → środowisko o wysokiej stymulacji wywołuje przeciążenie → objawy psychosomatyczne, wypalenie zawodowe, zaburzenia internalizacyjne (lęk, depresja). NR: wysoki próg → środowisko monotonne = nuda, poszukiwanie ryzyka → skłonność do zachowań eksternalizacyjnych w warunkach niedoboru stymulacji. Model dopasowania (person-environment fit): nie sam poziom reaktywności, lecz jego dopasowanie do wymagań środowiska decyduje o stresie. Optymalne funkcjonowanie WR: spokojne, przewidywalne środowisko z możliwością regulowania tempa. Optymalne dla NR: środowisko z odpowiednią ilością nowości i wyzwań. Badania: Strelau i in. (2004) — reaktywność moderuje związek stresorów z burnout." },

{ id:315, block:3, source:"cwiczenia", level:2, topic:"Koncepcja Greya — BIS/BAS",
  question:"Jak Jeffrey Grey (1981) opisał biologiczne systemy regulacji zachowania i jak mają się do reaktywności Strelaua?",
  answers:[
    { text:"Grey: BIS (Behavioral Inhibition System) — hamuje zachowanie w odpowiedzi na sygnały kary i nowości, odpowiada za lęk; BAS (Behavioral Activation/Approach System) — aktywuje zachowanie w odpowiedzi na sygnały nagrody, odpowiada za impulsywność. BIS ~ wysoka reaktywność (WR); BAS ~ niska reaktywność (NR) z wysoką aktywnością", correct:true,
      fb:"✅ Grey: BIS = anatomicznie: hipokamp, kora przegrody, ciało migdałowate → lęk, wrażliwość na kary. BAS = prążkowie, dopamina → poszukiwanie nagród. Korelacje z RTT: WR mają silny BIS (silna odpowiedź hamująca). NR z wysoką AK mają silny BAS (poszukiwanie stymulacji przez nagrody)." },
    { text:"Grey twierdził, że BIS i BAS to to samo co neurotyczność (N) i ekstrawersja (E) Eysencka — Grey jedynie zmienił nazwy na biologiczne", correct:false,
      fb:"❌ Grey zredefiniował wymiary Eysencka biologicznie, ale relacja nie jest prosta. Lękowość (BIS) to kombinacja wysokiego N i niskiej E u Eysencka. Impulsywność (BAS) ~ wysoka E i wysoki P. Grey rozróżniał lęk (BIS) od strachu (FFFS — fight-flight-freeze) — czego model Eysencka nie czynił." },
    { text:"BIS i BAS to systemy wyłącznie korowe — BIS to kora przedczołowa lewa (hamowanie), BAS to kora przedczołowa prawa (aktywacja). Podkorowe struktury nie mają roli w regulacji BIS/BAS", correct:false,
      fb:"❌ BIS i BAS mają wyraźne podkorowe podłoże: BIS — hipokamp, ciało migdałowate, kora przegrody (struktury limbiczne). BAS — prążkowie brzuszne, jądro półleżące, szlak dopaminowy mezokortykolimbiczny. Kora przedczołowa moduluje oba systemy, ale ich centrum jest podkorowe." },
    { text:"Model Grey'a jest tożsamy z RTT Strelaua — obaj autorzy niezależnie opisali te same dwa wymiary temperamentu i empirycznie potwierdzili ich tożsamość", correct:false,
      fb:"❌ BIS/BAS Grey'a i reaktywność/aktywność RTT Strelaua to pokrewne, ale odrębne konstrukty. RTT skupia się na reaktywności (WR/NR) i aktywności jako mechanizmach regulacji stymulacji. Grey skupia się na wrażliwości na kary (BIS) i nagrody (BAS) jako biologicznych systemach motywacyjnych. Korelują, ale nie są tożsame." }
  ],
  hint:"BIS=hamowanie przy karze/nowości (lęk, WR); BAS=aktywacja przy nagrodzie (impulsywność, NR+wysoka AK).",
  lesson:"Teoria BIS/BAS (Jeffrey Grey, 1981, 1987): dwa biologicznie zakorzenione systemy regulacji zachowania. BIS (Behavioral Inhibition System): aktywowany przez sygnały kary, braku nagrody i nowości → hamuje trwające zachowanie, wzmaga czujność i uwagę → fenomenologicznie: lęk. Podłoże: hipokamp, kora przegrody, ciało migdałowate. BAS (Behavioral Activation/Approach System): aktywowany przez sygnały warunkowane nagrodą → inicjuje i podtrzymuje zachowanie zbliżeniowe → fenomenologicznie: impulsywność, entuzjazm. Podłoże: prążkowie, szlak dopaminergiczny mezokortykolimbiczny. Revised BIS/BAS (Grey & McNaughton 2000): dodatkowo FFFS (Fight-Flight-Freeze System) dla bezwarunkowych zagrożeń. Pomiar: kwestionariusz BIS/BAS Carvera & White'a (1994). Relacja do Strelau: silny BIS ~ wysoka reaktywność (WR); silny BAS ~ niska reaktywność (NR) + wysoka aktywność (AK)." },

// ─────────────────────────────────────────────────────────────
// BLOK 4 — RTT I FCZ-KT(R)
// ─────────────────────────────────────────────────────────────

{ id:401, block:4, source:"cwiczenia", level:1, topic:"FCZ-KT — struktura kwestionariusza",
  question:"Ile cech mierzy FCZ-KT(R) i które z nich zostały dodane w kolejnych rewizjach?",
  answers:[
    { text:"FCZ-KT (1997): 6 cech (RE, WS, WT, AK, ŻW, PE); FCZ-KT(R) (2016): 7 cech — dodano Rytmiczność (RT)", correct:true,
      fb:"✅ Pierwotna wersja kwestionariusza (1997) zawierała 6 cech. Rewizja z 2016 roku rozbudowała go o Rytmiczność — regularność cykli dobowych, co zmieniło format odpowiedzi z TAK/NIE na skalę 1–4." },
    { text:"FCZ-KT mierzy 4 cechy odpowiadające typom Hipokratesa: sangwiniczność, flegmatyczność, choleryczność i melancholijność", correct:false,
      fb:"❌ FCZ-KT nie mierzy 'typów' bezpośrednio — mierzy 6 (lub 7) wymiarów energetycznych i czasowych. Przynależność do profilu sangwinicznego, cholerycznego itp. wynika z konfiguracji wyników, nie z bezpośrednich skal." },
    { text:"FCZ-KT mierzy 3 właściwości CUN Pawłowa (siłę, równowagę, ruchliwość) w wersji psychologicznej", correct:false,
      fb:"❌ FCZ-KT to operacjonalizacja RTT Strelau, nie Pawłowa. Choć RTT wyrosła z krytyki Pawłowa, FCZ-KT mierzy m.in. RE, WS, WT, AK, ŻW, PE — własne konstrukty Strelau, nie bezpośrednie odpowiedniki CUN." },
    { text:"FCZ-KT mierzy 5 cech analogicznych do Wielkiej Piątki (OCEAN): neurotyzmowi odpowiada RE, ekstrawersji AK itd.", correct:false,
      fb:"❌ FCZ-KT i OCEAN to oddzielne modele. Choć istnieją korelacje (np. RE koreluje z neurotyzmem), FCZ-KT mierzy cechy temperamentalne Strelau — energetyczne i czasowe — nie 5-czynnikową strukturę osobowości." }
  ],
  hint:"1997=6 cech; 2016=+Rytmiczność; format odpowiedzi zmieniony.",
  lesson:"FCZ-KT (Formalna Charakterystyka Zachowania — Kwestionariusz Temperamentu) mierzy cechy EPZ i CPZ zgodnie z RTT. Wersja 1997: RE, WS, WT, AK (EPZ) + ŻW, PE (CPZ) — 6 cech, format TAK/NIE. Rewizja FCZ-KT(R) z 2016 dodała Rytmiczność (RT) — tendencję do regularnych cykli dobowych — i zmieniła format na skalę 1–4 (nigdy/rzadko/często/zawsze). Rytmiczność jest 7. wymiarem CPZ." },

{ id:402, block:4, source:"cwiczenia", level:1, topic:"RE — reaktywność emocjonalna",
  question:"Jak definiuje się Reaktywność Emocjonalną (RE) w FCZ-KT(R) i jakie są jej dwa składniki?",
  answers:[
    { text:"Tendencja do intensywnego reagowania na bodźce emotogenne, wyrażająca się w DUŻEJ wrażliwości emocjonalnej i MAŁEJ odporności emocjonalnej; odnosi się głównie do emocji negatywnych", correct:true,
      fb:"✅ RE to wymiar EPZ. Dwa oblicza RE: wrażliwość emocjonalna (łatwość wzbudzenia emocji) i odporność (brak zdolności do 'tłumienia' emocji). Wysoka RE = niska tolerancja stresu, szybkie reagowanie na frustrację." },
    { text:"Zdolność do reagowania na bodźce zmysłowe o niskiej wartości stymulacyjnej — wyczucie delikatnych zapachów, smaków, dźwięków", correct:false,
      fb:"❌ To definicja Wrażliwości Sensorycznej (WS), nie RE. WS odnosi się do zmysłów (wzrok, słuch, smak, dotyk). RE odnosi się do reaktywności na bodźce EMOCJONALNE (frustracja, krytyka, stres społeczny)." },
    { text:"Zdolność do adekwatnego reagowania w sytuacjach wymagających długotrwałej, silnie stymulującej aktywności", correct:false,
      fb:"❌ To definicja Wytrzymałości (WT). WT mierzy, ile stymulacji organizm 'wytrzyma' zanim nastąpi dezorganizacja reakcji. RE mierzy natomiast intensywność odpowiedzi na bodźce emocjonalne." },
    { text:"Tendencja do kontynuowania zachowania po zaprzestaniu działania bodźca, który je wywołał", correct:false,
      fb:"❌ To Perseweratywność (PE). PE opisuje 'zawieszanie' się na poprzednim zachowaniu mimo zmiany sytuacji. RE to intensywność początkowej reakcji emocjonalnej, nie jej przedłużanie po zniknięciu bodźca." }
  ],
  hint:"Wrażliwość + odporność emocjonalna; emocje negatywne; EPZ.",
  lesson:"RE (Reaktywność Emocjonalna) jest jedną z kluczowych cech EPZ w RTT. Wysoka RE: szybkie 'zapalanie się' emocjonalne, długotrwałość reakcji emocjonalnych, podatność na stres. Przykładowe pozycje FCZ-KT: 'Wyprowadza mnie z równowagi trzaskanie drzwiami' (pyt. 12), 'Tracę pewność siebie, jeśli ktoś mnie krytykuje' (pyt. 35). Warto rozróżnić: WS = czułość zmysłowa, RE = reaktywność emocjonalna — obie są cechami EPZ, ale odnoszą się do różnych bodźców." },

{ id:403, block:4, source:"cwiczenia", level:1, topic:"WS — wrażliwość sensoryczna",
  question:"Czym jest Wrażliwość Sensoryczna (WS) w RTT i które itemy FCZ-KT ją reprezentują?",
  answers:[
    { text:"Zdolność do reagowania na bodźce zmysłowe o NISKIEJ wartości stymulacyjnej; mierzona przez pytania o wykrywanie słabych sygnałów (delikatny zapach, migotanie gwiazd, zmiana smaku wody)", correct:true,
      fb:"✅ WS to 'próg detekcji sensorycznej' — jak słaby bodziec wystarczy, by go wykryć. Wysoka WS: 'Czuję nawet delikatny zapach kwiatów' (pyt.7), 'Dostrzegam migotanie gwiazd' (pyt.38)." },
    { text:"Podatność na silne bodźce emocjonalne i trudność z powrotem do równowagi po stresującym zdarzeniu", correct:false,
      fb:"❌ To opis Reaktywności Emocjonalnej (RE), nie WS. RE odnosi się do reaktywności na EMOCJE. WS odnosi się do wrażliwości zmysłowej (słuch, wzrok, smak, węch) — nie do emocji." },
    { text:"Tendencja do poszukiwania silnej stymulacji i angażowania się w czynności o wysokiej wartości stymulacyjnej", correct:false,
      fb:"❌ To Aktywność (AK). AK opisuje tendencję do AKTYWNEGO szukania stymulacji. WS to pasywna zdolność wykrywania słabych bodźców — bez intencjonalnego szukania." },
    { text:"Szybkość reagowania i utrzymywanie wysokiego tempa wykonywania czynności przy zmianie warunków", correct:false,
      fb:"❌ To Żwawość (ŻW). ŻW dotyczy tempa i elastyczności zachowania w czasie. WS dotyczy progu detekcji sensorycznej — jak subtelny bodziec wystarczy do wykrycia." }
  ],
  hint:"Próg detekcji; słabe bodźce; pyt.7 zapach kwiatów; pyt.38 gwiazdy.",
  lesson:"WS (Wrażliwość Sensoryczna) to cechy EPZ mierząca próg sensoryczny. Im wyższa WS, tym słabszy bodziec wystarcza do jego wykrycia. Paradoksalnie, pozycje odwrócone FCZ-KT brzmią: 'Czuję tylko silny powiew wiatru' (pyt.30), 'Czuję smaki jedynie ostrych przypraw' (pyt.40) — odpowiedź TAK wskazuje na NISKĄ WS. Wysoka WS koreluje z wrażliwością estetyczną i może być zasobem (dostrzeganie niuansów) lub źródłem przeciążenia w hałaśliwym środowisku." },

{ id:404, block:4, source:"cwiczenia", level:1, topic:"WT — wytrzymałość",
  question:"Czym jest Wytrzymałość (WT) w RTT i jakie dwa aspekty ona obejmuje?",
  answers:[
    { text:"Zdolność do adekwatnego reagowania (1) w sytuacjach wymagających długotrwałej aktywności oraz (2) w warunkach silnej stymulacji zewnętrznej", correct:true,
      fb:"✅ WT obejmuje dwa wymiary: wytrzymałość czasową (jak długo można pracować bez dezorganizacji) i wytrzymałość na intensywność (działanie przy hałasie, bólu, gorącu). Przykład: 'Zachowuję świeżość, nawet po długiej podróży' (pyt.9)." },
    { text:"Zdolność do szybkiego odtworzenia spokoju emocjonalnego po przeżyciu silnej emocji negatywnej", correct:false,
      fb:"❌ To odporność emocjonalna — składnik RE (nie WT). WT w RTT odnosi się do wytrzymałości na fizyczną i stymulacyjną intensywność działania, nie wyłącznie do odporności emocjonalnej." },
    { text:"Zdolność do wykrywania bodźców o niskiej wartości stymulacyjnej dzięki wysokiej czułości zmysłowej", correct:false,
      fb:"❌ To Wrażliwość Sensoryczna (WS). WT i WS to przeciwstawne w pewnym sensie konstrukty: WS = czułość na słabe bodźce; WT = odporność na silną/długą stymulację. Obydwie są jednak częścią EPZ." },
    { text:"Tendencja do regularnego wykonywania czynności zgodnie z biologicznym rytmem dobowym", correct:false,
      fb:"❌ To Rytmiczność (RT) — cecha CPZ dodana w 2016. RT mierzy regularność cykli dobowych (posiłki, sen, aktywność). WT mierzy, ile stymulacji organizm może 'przyjąć' bez dezorganizacji działania." }
  ],
  hint:"Długotrwałość + intensywność stymulacji; pyt.9 świeżość po podróży; EPZ.",
  lesson:"WT (Wytrzymałość) to miara 'pojemności stymulacyjnej' organizmu. Wysoka WT: 'Jestem w stanie kontynuować pracę, pomimo zmęczenia' (pyt.16), 'Mogę intensywnie pracować w czasie upałów' (pyt.26). Niska WT: 'Jeśli źle się czuję, to denerwują mnie głośne rozmowy' (pyt.34). WT jest ważna przy wyborze zawodu — osoby z wysoką WT lepiej radzą sobie w zawodach wymagających długotrwałej intensywnej pracy (chirurg, żołnierz, ratownik)." },

{ id:405, block:4, source:"cwiczenia", level:1, topic:"AK — aktywność",
  question:"Jak definiuje się Aktywność (AK) w RTT i jaką FUNKCJĘ regulacyjną pełni?",
  answers:[
    { text:"Tendencja do podejmowania zachowań o dużej wartości stymulacyjnej; funkcja: REGULACJA STYMULACJI — AK kompensuje niezaspokojone zapotrzebowanie na stymulację (u NR) lub jest ograniczana przy przeciążeniu (u WR)", correct:true,
      fb:"✅ AK to cecha EPZ bezpośrednio powiązana z OPA (Hebb). Nisko reaktywni mają wysoki OPA → szukają stymulacji → wysoka AK. Wysoko reaktywni mają niski OPA → unikają nadmiaru → niska AK. AK jest 'regulatorem' stymulacji." },
    { text:"Zdolność do szybkiego wykonywania czynności i elastycznego przełączania między zadaniami", correct:false,
      fb:"❌ To Żwawość (ŻW). ŻW dotyczy tempa i elastyczności zachowania w czasie. AK dotyczy ILOŚCI i WARTOŚCI stymulacyjnej podejmowanych działań, nie ich szybkości." },
    { text:"Miernikiem AK jest reaktywność elektrodermalna (GSR) na bodźce zewnętrzne w warunkach laboratoryjnych", correct:false,
      fb:"❌ GSR to fizjologiczny wskaźnik ogólnej reaktywności, stosowany jako miara pobudzenia autonomicznego. AK mierzy się kwestionariuszowo (FCZ-KT) przez ocenę tendencji do poszukiwania stymulacji w życiu codziennym." },
    { text:"AK to synonim ekstrawersji Eysencka — oba pojęcia opisują skłonność do poszukiwania towarzystwa i silnych wrażeń", correct:false,
      fb:"❌ AK i ekstrawersja korelują, ale to odrębne konstrukty. AK Strelau = tendencja do stymulacji z dowolnego źródła (sport, praca, ryzyko). Ekstrawersja Eysencka = głównie stymulacja społeczna + impulsywność." }
  ],
  hint:"OPA Hebb; NR wysoka AK; WR niska AK; regulacja stymulacji.",
  lesson:"AK (Aktywność) jest 'mostem' między biologicznym zapotrzebowaniem na stymulację a zachowaniem. Mechanizm: każdy ma swój OPA (Hebb, 1955). Gdy stymulacja jest poniżej OPA → niedostateczna aktywacja → AK wzrasta (szukamy bodźców). Gdy powyżej → przeciążenie → AK maleje (unikamy). NR mają wysoki OPA → typowo wysoka AK (często ryzykują, uprawiają sport, szukają przygód). WR mają niski OPA → typowo niska AK (preferują spokojne zajęcia)." },

{ id:406, block:4, source:"cwiczenia", level:1, topic:"ŻW — żwawość",
  question:"Jak definiuje się Żwawość (ŻW) w RTT i do którego poziomu zachowania należy?",
  answers:[
    { text:"Tendencja do szybkiego reagowania, utrzymywania dużego tempa czynności i łatwej ZMIANY zachowania w odpowiedzi na zmianę warunków zewnętrznych; należy do CPZ", correct:true,
      fb:"✅ ŻW = szybkość + elastyczność. Przykłady: 'Zwykle pracuję szybko, nawet jeśli mam dużo czasu' (pyt.8), 'Umiem szybko zorganizować się, gdy muszę kogoś zastąpić' (pyt.29). Niska ŻW = powolność, bezwładność, trudność ze zmianą." },
    { text:"Tendencja do kontynuowania i powtarzania zachowania po zaprzestaniu działania bodźca, który je wywołał", correct:false,
      fb:"❌ To Perseweratywność (PE) — przeciwbiegunowa wobec ŻW cecha CPZ. PE = 'zawieszanie się' na poprzednim stanie. ŻW = elastyczne przełączanie na nowy stan. Obie należą do CPZ, ale opisują przeciwne tendencje." },
    { text:"Zdolność do działania w warunkach silnej stymulacji bez dezorganizacji zachowania", correct:false,
      fb:"❌ To Wytrzymałość (WT) — cecha EPZ. WT opisuje odporność na intensywność stymulacji. ŻW opisuje tempo i elastyczność działania w czasie — to INNY wymiar, należący do CPZ, nie EPZ." },
    { text:"Regularność cyklu dobowego — stałe pory snu, posiłków i aktywności niezależnie od dnia tygodnia", correct:false,
      fb:"❌ To Rytmiczność (RT) — cecha CPZ dodana w 2016. ŻW mierzy tempo reagowania i elastyczność behawioralną. RT mierzy regularność biologicznych rytmów. Obie są cechami CPZ, ale zupełnie odmiennych aspektów." }
  ],
  hint:"CPZ; szybkość + elastyczność; pyt.8 szybka praca; antypoda PE.",
  lesson:"FCZ-KT wyróżnia dwa poziomy zachowania: EPZ (ile energii) i CPZ (jak w czasie). Żwawość należy do CPZ i opisuje DYNAMIKĘ zachowania: tempo reagowania i łatwość przestawienia się na nową czynność. Wysoka ŻW: adaptatywna w środowiskach wymagających szybkich decyzji. Niska ŻW: korzystna w pracach wymagających spokoju, cierpliwości i dokładności. Paradoksalnie, pyt.33 'Zwykle wolno chodzę po schodach' przy odpowiedzi TAK wskazuje na NISKĄ ŻW." },

{ id:407, block:4, source:"cwiczenia", level:1, topic:"PE — perseweratywność",
  question:"Jak definiuje się Perseweratywność (PE) w RTT i jakie pozycje FCZ-KT ją mierzą?",
  answers:[
    { text:"Tendencja do kontynuowania i powtarzania zachowania PO zaprzestaniu działania bodźca, który je wywołał; przykłady: nucenie tej samej melodii, powracanie myślami do konfliktu sprzed nocy", correct:true,
      fb:"✅ PE to 'inercja' psychiczna. Pozycje: 'Zdarza mi się nucić przez cały dzień tę samą melodię' (pyt.17), 'Jeśli wieczorem pokłócę się, to rano budzę się z myślą o tym' (pyt.22). Wysoka PE = trudność z 'wyłączeniem się'." },
    { text:"Zdolność do wytrwałego dążenia do celu pomimo przeszkód i trudności — wytrwałość i odporność na frustrację", correct:false,
      fb:"❌ To wytrwałość/persistence (cecha motywacyjna, nie temperamentalna w RTT). PE to automatyczne, niezamierzone powtarzanie zachowania po zniknięciu bodźca. To zjawisko bardziej 'mimowolne' niż wolicjonalne." },
    { text:"Szybkie 'wyłączanie się' z poprzedniej czynności i płynne przełączanie się na następną", correct:false,
      fb:"❌ To opis NISKIEJ PE (lub wysokiej ŻW). Wysoka PE = trudność z wyłączaniem się. 'Bez trudu potrafię pogodzić się ze stratą' (pyt.42) odpowiedź TAK oznacza NISKĄ PE — brak perseweracji na utracie." },
    { text:"Tendencja do regularnego wykonywania tych samych czynności o stałych porach dnia", correct:false,
      fb:"❌ To Rytmiczność (RT). RT = regularność cykli dobowych (sen, posiłki). PE = niezamierzone powtarzanie zachowań po zniknięciu ich bodźca. Rytmiczność jest intencjonalna i regularna; perseweracja — automatyczna i niekiedy irytująca." }
  ],
  hint:"Po zakończeniu bodźca; pyt.17 melodia; pyt.22 kłótnia; mimowolne.",
  lesson:"PE (Perseweratywność) mierzy, jak długo zachowanie 'echem' powtarza się po zniknięciu jego przyczyny. Powiązanie z Pawłowem: PE odpowiada hamowaniu ruchliwości CUN — wysoka PE to niska ruchliwość (trudność z przełączaniem procesów P→H). FCZ-KT mierzy PE pytaniami o 'powidoki' behawioralne i emocjonalne. Przykłady 'adaptacyjne' perseweracji: muzyk ćwiczący pasaż w głowie. Dezadaptacyjne: wielogodzinne rozmyślanie o kłótni sprzed tygodnia." },

{ id:408, block:4, source:"cwiczenia", level:1, topic:"RT — rytmiczność",
  question:"Czym jest Rytmiczność (RT) jako cecha CPZ dodana w rewizji FCZ-KT(R) (2016) i jak jest mierzona?",
  answers:[
    { text:"Tendencja do RYTMICZNEGO wykonywania czynności związanych z cyklem snu/czuwania, spożywaniem posiłków i stylem życia; mierzona pytaniami o regularność dobową (skala 1–4)", correct:true,
      fb:"✅ RT dodano w 2016. Przykłady: 'Codziennie o tej samej porze spożywam posiłki', 'Budzę się o tej samej godzinie każdego dnia'. Format zmieniony z TAK/NIE na 4-stopniową skalę częstotliwości." },
    { text:"Zdolność do utrzymywania stałego, szybkiego tempa pracy przez długi czas bez spadku wydajności", correct:false,
      fb:"❌ To połączenie WT (odporność na długotrwałą pracę) i ŻW (tempo). RT dotyczy rytmiczności BIOLOGICZNEJ — regularności cykli dobowych, nie tempa intelektualnego ani fizycznego." },
    { text:"Tendencja do rytmicznego wykonywania ruchów podczas aktywności fizycznej — koordynacja i harmonia ruchowa", correct:false,
      fb:"❌ Rytmiczność ruchowa to cecha motoryczna, nie temperamentalna. RT w RTT dotyczy rytmów DOBOWYCH (circadian): kiedy chodzimy spać, kiedy jemy, kiedy jesteśmy aktywni." },
    { text:"Regularność sekwencji emocjonalnych — tendencja do naprzemiennych stanów podwyższonego i obniżonego nastroju w cyklu tygodniowym", correct:false,
      fb:"❌ To opis cyklotymii (zaburzenie nastroju). RT w RTT nie odnosi się do nastroju, lecz do regularności czynności organizacyjnych i biologicznych: sen, posiłki, rytm dnia." }
  ],
  hint:"2016; cykl dobowy; sen/posiłki; format 1–4.",
  lesson:"Rytmiczność (RT) jako 7. wymiar FCZ-KT(R) zamknęła lukę w modelu CPZ — poprzednie wersje opisywały tempo i elastyczność (ŻW) oraz inercję (PE), ale pomijały REGULARNOŚĆ zachowania. RT koreluje z cechami flegmatycznego profilu temperamentu (wysoka rytmiczność). Zmiana formatu odpowiedzi na skalę 1–4 odzwierciedla ciągłość wymiaru, w przeciwieństwie do binarnego TAK/NIE." },

{ id:409, block:4, source:"cwiczenia", level:2, topic:"EPZ vs CPZ — rozróżnienie",
  question:"Które cechy FCZ-KT(R) należą do Energetycznego Poziomu Zachowania (EPZ), a które do Czasowego (CPZ)?",
  answers:[
    { text:"EPZ: RE, WS, WT, AK (ile energii w zachowaniu); CPZ: ŻW, PE, RT (jak zachowanie przebiega w czasie)", correct:true,
      fb:"✅ EPZ = wymiar energetyczny — intensywność, odporność, wrażliwość, aktywność. CPZ = wymiar czasowy — szybkość (ŻW), inercja (PE), regularność (RT). To dwa niezależne poziomy opisu temperamentu." },
    { text:"EPZ: ŻW, PE (tempo i trwałość); CPZ: RE, WS, WT, AK (energetyczny wydatek zachowania)", correct:false,
      fb:"❌ Odwrotnie. ŻW i PE to cechy CZASOWE (CPZ). RE, WS, WT, AK to cechy ENERGETYCZNE (EPZ). Prosta reguła: CPZ opisuje 'kiedy i jak długo', EPZ — 'z jaką intensywnością'." },
    { text:"Wszystkie 7 cech FCZ-KT(R) należy do EPZ; CPZ to osobny konstrukt nieoperacjonalizowany przez kwestionariusz", correct:false,
      fb:"❌ FCZ-KT(R) mierzy obie skale. CPZ pierwotnie obejmował wiele cech (ruchliwość, szybkość, tempo, trwałość, rytmiczność). Po analizach czynnikowych wyodrębniono 3: ŻW, PE i (od 2016) RT." },
    { text:"RE i AK należą do CPZ, bo opisują tempo reagowania emocjonalnego i aktywację; WS i WT — do EPZ jako miary czułości sensorycznej", correct:false,
      fb:"❌ RE i AK należą do EPZ (nie CPZ). Wszystkie cztery — RE, WS, WT, AK — to wymiary energetyczne. CPZ = ŻW, PE, RT. Błędne przypisanie cechy do poziomu to typowy błąd na egzaminie." }
  ],
  hint:"EPZ=RE+WS+WT+AK; CPZ=ŻW+PE+RT; energia vs czas.",
  lesson:"RTT opisuje temperament na dwóch osiach. EPZ (Energetyczny Poziom Zachowania): cechy wyznaczane przez mechanizmy fizjologiczne regulujące poziom energii — reaktywność emocjonalna (RE), wrażliwość sensoryczna (WS), wytrzymałość (WT), aktywność (AK). CPZ (Czasowy Poziom Zachowania): cechy opisujące przebieg zachowania w czasie — żwawość (ŻW), perseweratywność (PE), rytmiczność (RT). Razem tworzą pełen opis temperamentu w RTT." },

{ id:410, block:4, source:"cwiczenia", level:2, topic:"OPA — optymalny poziom aktywacji",
  question:"Na czym polega mechanizm Optymalnego Poziomu Aktywacji (OPA) Hebba i jak wyjaśnia różnice między WR a NR?",
  answers:[
    { text:"Każdy człowiek dąży do swojego indywidualnego OPA; WR osiągają OPA przy niskiej stymulacji (łatwo się 'przeładowują'), NR potrzebują jej więcej ('niedosycenie stymulacyjne')", correct:true,
      fb:"✅ OPA (Hebb, 1955) to kluczowy mechanizm RTT. Gdy stymulacja < OPA → szukamy bodźców (AK wzrasta). Gdy > OPA → uciekamy od stymulacji, spadek efektywności. WR mają niski OPA, NR — wysoki." },
    { text:"OPA to stała, jednakowa dla wszystkich ludzi ilość pobudzenia potrzebna do optymalnej wydajności — wynosi ok. 50% maksymalnego pobudzenia", correct:false,
      fb:"❌ OPA jest indywidualny — to podstawowe założenie RTT i Hebb (1955). Gdyby był jednakowy, nie byłoby indywidualnych różnic w zapotrzebowaniu na stymulację. Właśnie różnice w OPA wyjaśniają preferencje środowiskowe." },
    { text:"OPA to optymalny poziom aktywacji autonomicznego układu nerwowego, mierzony GSR w badaniach nad reakcją orientacyjną", correct:false,
      fb:"❌ GSR mierzy aktywację AUN jako wskaźnik pobudzenia, ale OPA jest pojęciem psychologicznym (Hebb), nie czysto fizjologicznym. OPA wyznacza SUBIEKTYWNE zapotrzebowanie na stymulację, nie obiektywny próg fizjologiczny." },
    { text:"OPA odpowiada dokładnie ekstrawersji u Eysencka: ekstrawertycy mają wysoki OPA, introwertycy — niski", correct:false,
      fb:"❌ To interpretacja Eysencka (arousal theory), nie Strelau/Hebb. Eysenck tłumaczy intro/ekstrawersję kortykalnym pobudzeniem, Strelau — reaktywnością i OPA. Korelują, ale nie są identyczne — u Strelau kluczowym wymiarem jest RE." }
  ],
  hint:"Hebb 1955; indywidualny OPA; WR=niski OPA; NR=wysoki OPA; AK jako regulator.",
  lesson:"Optymalny Poziom Aktywacji (OPA, Hebb 1955) to punkt, przy którym pobudzenie zapewnia optymalną wydajność i samopoczucie. Poniżej OPA: nuda, szukanie stymulacji. Powyżej OPA: stres, dezorganizacja, unikanie. Każda osoba ma swój własny OPA — i to różnice w OPA tłumaczą różnice w preferencjach środowiskowych, stylach pracy i zachowaniach ryzykownych. W RTT: WR = niska odporność → niski OPA → niska AK. NR = wysoka odporność → wysoki OPA → wysoka AK. To fundament całej RTT." },

{ id:411, block:4, source:"cwiczenia", level:2, topic:"Cztery typy temperamentu w RTT — profile",
  question:"Który profil FCZ-KT(R) odpowiada typowi SANGWINICZNEMU według RTT?",
  answers:[
    { text:"Niska RE, wysoka AK, wysoka WT, wysoka WS, wysoka ŻW, niska PE, niska RT — struktura ZHARMONIZOWANA z dużymi możliwościami przetwarzania stymulacji", correct:true,
      fb:"✅ Sangwinik = 'high capacity, balanced'. Duże możliwości przetwarzania stymulacji (WT+AK) + niskie koszty emocjonalne (niska RE). Zharmonizowany: cechy EPZ i CPZ 'grają do jednej bramki' — wysoka AK i wysoka ŻW." },
    { text:"Wysoka RE, niska AK, niska WT, niska WS, niska ŻW, wysoka PE, wysoka RT — struktura zharmonizowana z małymi możliwościami przetwarzania", correct:false,
      fb:"❌ To profil MELANCHOLICZNY. Wszystkie cechy ustawione na 'defensywnie'. Sangwinik jest jego przeciwieństwem: wszystkie cechy ustawione na 'otwartość na stymulację'." },
    { text:"Niska RE, niska AK, wysoka WT, niska/średnia WS, niska ŻW, niska PE, wysoka RT — struktura niezharmonizowana, duże możliwości przetwarzania", correct:false,
      fb:"❌ To profil FLEGMATYCZNY. Flegmatyk jest 'wytrzymały i stabilny', ale mało aktywny i powolny. Różni się od sangwinika niską AK i niską ŻW — sangwinik jest aktywny i żwawy." },
    { text:"Wysoka RE, wysoka AK, niska WT, wysoka WS, wysoka ŻW, wysoka PE, niska RT — struktura niezharmonizowana, małe możliwości przetwarzania", correct:false,
      fb:"❌ To profil CHOLERYCZNY. Choleryk jest aktywny i żwawy jak sangwinik, ale nietrwały (niska WT) i silnie reaktywny emocjonalnie (wysoka RE). Niezharmonizowany = cechy EPZ i CPZ 'ciągną w różne strony'." }
  ],
  hint:"Sangwinik=zharmonizowany+duże możliwości; niska RE; wysoka AK, WT, ŻW.",
  lesson:"RTT wyróżnia cztery profile na podstawie konfiguracji cech FCZ-KT(R). Kluczowe pojęcia: (1) 'Możliwości przetwarzania stymulacji' — wyznaczane przez WT, AK, WS. (2) 'Zharmonizowanie' — czy cechy EPZ i CPZ są spójne. Sangwinik: zharmonizowany, duże możliwości. Melancholik: zharmonizowany, małe możliwości. Flegmatyk: niezharmonizowany, duże możliwości. Choleryk: niezharmonizowany, małe możliwości." },

{ id:412, block:4, source:"cwiczenia", level:2, topic:"Cztery typy RTT — porównanie choleryka i sangwinika",
  question:"Co jest CECHĄ WYRÓŻNIAJĄCĄ profil CHOLERYCZNY od SANGWINICZNEGO w RTT?",
  answers:[
    { text:"Choleryk ma wysoką RE i niską WT (małe możliwości przetwarzania, niezharmonizowany); sangwinik — niską RE i wysoką WT (duże możliwości, zharmonizowany). Aktywność i Żwawość są u obu wysokie.", correct:true,
      fb:"✅ To kluczowa różnica. Zarówno sangwinik jak i choleryk szukają stymulacji (wysoka AK) i działają szybko (wysoka ŻW). Ale choleryk 'przepala się' — niska WT + wysoka RE = łatwe przeciążenie, wybuchy emocjonalne." },
    { text:"Choleryk ma niską AK i niską ŻW (spokojny, powolny); sangwinik — wysoką AK i ŻW (aktywny, szybki)", correct:false,
      fb:"❌ To opis flegmatyka (niska AK, niska ŻW), nie choleryka. Choleryk, jak sangwinik, cechuje się wysoką AK i ŻW — obaj są aktywni i szybcy. Różnią się wytrzymałością i reaktywnością emocjonalną." },
    { text:"Choleryk ma wysoką RT (regularne nawyki); sangwinik — niską RT (nieregularny styl życia)", correct:false,
      fb:"❌ Rytmiczność nie jest kluczowym wyróżnikiem między chólerykiem a sangwinikiem. Oba typy mają niską RT. Wysoką RT mają typy z 'wyhamowanymi' profilami — flegmatyk i melancholik." },
    { text:"Choleryk i sangwinik są identyczne pod względem cech FCZ-KT(R) — różnią się tylko historią ewolucyjną w typologii humoralnej", correct:false,
      fb:"❌ Choleryk i sangwinik mają wyraźnie różne profile RTT. Choleryk: wysoka RE + niska WT. Sangwinik: niska RE + wysoka WT. To przeciwstawne cechy energetyczne, które decydują o zupełnie różnych wzorcach reagowania na stres." }
  ],
  hint:"Obaj wysoka AK+ŻW; choleryk wysoka RE+niska WT; sangwinik odwrotnie.",
  lesson:"W RTT typy nie są 'szufladkami', lecz konfiguracjami na wymiarach ciągłych. Sangwinik i choleryk wyglądają podobnie od zewnątrz (aktywni, szybcy), ale różnią się kosztami: choleryk szybko się przeciąża emocjonalnie (wysoka RE) i traci wydajność pod presją (niska WT). Melancholik i flegmatyk oba mają niskie AK lub niskie ŻW, ale flegmatyk jest stabilny emocjonalnie (niska RE) i wytrzymały. Dobroć dopasowania zakłada, że żaden typ nie jest 'gorszy' — każdy pasuje do innych warunków." },

{ id:413, block:4, source:"cwiczenia", level:2, topic:"Dobroć dopasowania",
  question:"Na czym polega zasada 'dobroci dopasowania' (goodness of fit) w kontekście RTT?",
  answers:[
    { text:"Nie ma 'złych' temperamentów — każdy może funkcjonować efektywnie, jeśli warunki środowiska są ZGODNE z jego temperamentalnym wyposażeniem. W badaniach nie stwierdzono różnic w efektywności pracy między typami", correct:true,
      fb:"✅ Badania Strelau: brak różnic w efektywności i jakości pracy między typami temperamentu — pod warunkiem odpowiedniego dopasowania. WR w spokojnym środowisku = tak samo efektywna jak NR w stymulującym." },
    { text:"Dobry temperament to taki, który pasuje do oczekiwań kulturowych — sangwinik jest 'dobry' w kulturach zachodnich, melancholik — w wschodnich", correct:false,
      fb:"❌ Dobroć dopasowania nie jest relatywistyczna kulturowo. Badania nad RTT w Polsce, Niemczech i Rosji pokazują, że żaden profil temperamentu nie jest per se adaptacyjny lub dezadaptacyjny w danej kulturze." },
    { text:"Dobroć dopasowania oznacza, że należy 'korygować' temperament dziecka przez odpowiednie wychowanie, aby dopasować go do norm społecznych", correct:false,
      fb:"❌ To podejście korektywne, sprzeczne z RTT. Strelau proponuje dostosowanie ŚRODOWISKA do temperamentu, nie odwrotnie. Próby 'korekty' temperamentu mogą prowadzić do TCR." },
    { text:"Dobroć dopasowania jest możliwa tylko u sangwiników i flegmatyków — typy choleryczny i melancholiczny z definicji nie pasują do żadnego środowiska", correct:false,
      fb:"❌ To błędna hierarchia typów. Choleryk dobrze funkcjonuje w krótkich, intensywnych projektach. Melancholik — w spokojnych, wymagających precyzji i wrażliwości pracach. Żaden typ nie jest 'skazany na porażkę'." }
  ],
  hint:"Żaden temperament nie jest zły; efektywność bez różnic; dostosowanie środowiska.",
  lesson:"Zasada dobroci dopasowania (Thomas & Chess, 1977; rozwinięta przez Strelau) mówi, że adaptacja jednostki zależy od DOPASOWANIA między jej temperamentem a wymaganiami środowiska. Badania z RTT: przy porównywalnych warunkach efektywność pracy nie różni się między profilami temperamentu. Implikacje: wybór zawodu i stanowiska powinien uwzględniać temperament. WR = zawody spokojne, NR = zawody wymagające stymulacji. Zły 'fit' prowadzi do TCR." },

{ id:414, block:4, source:"cwiczenia", level:2, topic:"TCR — Temperamentalny Czynnik Ryzyka",
  question:"Co to jest Temperamentalny Czynnik Ryzyka (TCR) i które cechy FCZ-KT(R) najczęściej go tworzą?",
  answers:[
    { text:"Cecha lub konfiguracja cech temperamentu, która sama lub w interakcji z silną/ciągłą stymulacją zwiększa ryzyko zaburzeń lub patologii — najczęściej wysoka RE i wysoka AK (Strelau, 2006)", correct:true,
      fb:"✅ Definicja Strelau (2006). TCR: wysoka RE × silne środowisko stymulacyjne → choroby psychosomatyczne. Wysoka AK + podejmowanie ekstremalnych czynności → wypalenie zawodowe." },
    { text:"TCR to każda cecha temperamentalna, która nie pasuje do oczekiwań społecznych — np. niska aktywność jako 'lenistwo'", correct:false,
      fb:"❌ TCR to pojęcie kliniczne i naukowe, nie normatywno-społeczne. Cecha staje się TCR tylko gdy zwiększa ryzyko konkretnej patologii, nie gdy jest 'społecznie nieakceptowana'." },
    { text:"TCR opisuje dziedziczność zaburzeń — temperament dziedziczony po rodzicu z zaburzeniem = automatyczny czynnik ryzyka dla potomstwa", correct:false,
      fb:"❌ TCR nie jest prostą dziedzicznością zaburzeń. To interakcja: temperament × środowisko → ryzyko. Wysoka RE sama w sobie nie jest patologią — staje się TCR dopiero przy silnej/ciągłej stymulacji środowiskowej." },
    { text:"TCR jest synonimem neurotyzmu Eysencka — wysoki neurotyzm = wysoki TCR dla wszystkich zaburzeń emocjonalnych", correct:false,
      fb:"❌ RE koreluje z neurotyzmem, ale TCR to szersze pojęcie operujące w modelu RTT. TCR może dotyczyć też wysokiej AK jako czynnika ryzyka wypalenia zawodowego — co nie odpowiada prostemu neurotyzmowi." }
  ],
  hint:"Strelau 2006; RE+silne środowisko; AK+ekstremalna aktywność; choroby psychosomatyczne.",
  lesson:"TCR (Temperamentalny Czynnik Ryzyka) łączy RTT z psychopatologią i medycyną. Mechanizm: cecha RTT × środowisko → patologia. Główny TCR w RTT: wysoka RE + silna stymulacja = choroby psychosomatyczne (nadciśnienie). Wysoka AK + nieograniczona możliwość angażowania się = wypalenie zawodowe. Badania Dudka (PTSD w wojsku): żołnierze z wysoką RE mieli wyższe wskaźniki PTSD po traumatycznych misjach. Implikacja: profilaktyka powinna uwzględniać temperament przy selekcji zawodowej i zarządzaniu stresem." },

{ id:415, block:4, source:"cwiczenia", level:2, topic:"Czynności Tomaszewskiego — struktura",
  question:"Jak Tomaszewski podzielił czynności ze względu na ich funkcję, i które przeważają u WR, a które u NR?",
  answers:[
    { text:"Zasadnicze (bezpośrednio do celu), pomocnicze (obniżają stymulację; przeważają u WR → styl WSPOMAGAJĄCY) i uboczne (niezwiązane z zadaniem; przeważają u NR → styl PROSTOLINIJNY)", correct:true,
      fb:"✅ Czynności pomocnicze WR: przygotowanie stanowiska, sprawdzanie, porządkowanie. To nie 'lenistwo', lecz regulacja stymulacji. Czynności uboczne NR: pogawędka przy pracy, napicie się wody — dobierają sobie stymulację z zewnątrz." },
    { text:"Czynności zasadnicze to tylko te, które są kreatywne; pomocnicze — rutynowe; uboczne — destruktywne dla procesu pracy", correct:false,
      fb:"❌ Tomaszewski nie wartościuje czynności. 'Zasadnicze' = bezpośrednio związane z celem produktywnym. 'Pomocnicze' = pośrednio (wspomagają przebieg). 'Uboczne' = niezwiązane z zadaniem — mogą być neutralne lub pozytywne (relaks)." },
    { text:"WR przeważają czynności uboczne (szukanie dodatkowej stymulacji), NR — pomocnicze (ochrona przed przeciążeniem)", correct:false,
      fb:"❌ Odwrotnie. WR = pomocnicze (obniżają stymulację, chronią UN). NR = uboczne (dodają stymulację do 'nudnej' pracy). Czynności uboczne NR: palenie, pogawędki, słuchanie muzyki przy pracy." },
    { text:"Wszystkie trzy typy czynności mają taką samą wartość stymulacyjną i nie różnicują WR od NR w badaniach Strelau", correct:false,
      fb:"❌ Różnicują wyraźnie. Czynności pomocnicze ZMNIEJSZAJĄ wartość stymulacyjną działania (WR ich potrzebują). Czynności uboczne ZWIĘKSZAJĄ ją lub dostarczają odrębnej stymulacji (NR ich szukają)." }
  ],
  hint:"Zasadnicze=cel; pomocnicze=obniżają stymulację=WR; uboczne=NR.",
  lesson:"Koncepcja Tomaszewskiego w zastosowaniu do RTT: WR chronią swój 'delikatny' UN przed przeciążeniem, dodając czynności pomocnicze (przygotowanie, przerwy, sprawdzanie). To WSPOMAGAJĄCY styl działania — praca trwa dłużej, ale efektywność i jakość są TAKIE SAME jak u NR. NR mają 'pustki stymulacyjne' i wypełniają je czynnościami ubocznymi — to PROSTOLINIJNY styl (idą prosto do celu, ale po drodze szukają dodatkowych bodźców). Wniosek: dłuższy czas pracy WR ≠ gorsza praca." },

{ id:416, block:4, source:"cwiczenia", level:3, topic:"Czynności ciągłe vs przerywane i jednorodne vs różnorodne",
  question:"Jak RTT wyjaśnia preferencje WR i NR względem czynności CIĄGŁYCH vs PRZERYWANYCH i JEDNORODNYCH vs RÓŻNORODNYCH?",
  answers:[
    { text:"WR preferują przerywane (przerwy redukują przeciążenie) i różnorodne (monotonia też przeciąża). NR preferują ciągłe (znoszą je) i jednorodne — lecz paradoks: nowość = stymulacja, więc NR mogą preferować różnorodne dla dopełnienia OPA", correct:true,
      fb:"✅ Czynności przerywane 'resetują' UN — korzystne dla WR. Paradoks jednorodności: monotonia jest mało stymulująca, ale przewidywalna — WR mogą wybierać jednorodne (spokój), NR różnorodne (stymulacja przez nowość)." },
    { text:"WR zawsze preferują czynności jednorodne (przewidywalne), NR zawsze — różnorodne (poszukiwanie nowości), niezależnie od kontekstu", correct:false,
      fb:"❌ To uproszczenie. Nowość jest źródłem stymulacji — WR mogą jej unikać. Ale monotonia też jest przeciążająca inaczej (kumulacja nudy). Badania RTT: preferencje zależą od kontekstu, nie są absolutne." },
    { text:"NR preferują czynności przerywane (więcej czasu na regenerację), WR — ciągłe (nie potrzebują przerw)", correct:false,
      fb:"❌ Odwrotnie. WR mają niską wytrzymałość → potrzebują przerw (przerywane). NR mają wysoką wytrzymałość → mogą pracować ciągle bez spadku efektywności. Przerwy to 'odciążenie UN'." },
    { text:"FCZ-KT(R) nie różnicuje preferencji co do struktury czynności — to zależy wyłącznie od osobowości Wielkiej Piątki", correct:false,
      fb:"❌ Koncepcja czynności Tomaszewskiego jest integralną częścią RTT. Preferencje dotyczące struktury czynności wynikają z reaktywności i wytrzymałości — cech temperamentowych, nie osobowości." }
  ],
  hint:"Ciągłe=przeciążają WR; przerywane=odciążają; nowość=stymulacja paradoks.",
  lesson:"Strukturalny podział czynności w RTT ma dwa wymiary: ciągłe/przerywane i jednorodne/różnorodne. Ciągłe czynności prowadzą do kumulacji pobudzenia → przeciążają WR. Przerywane = 'reset' UN → korzystne dla WR. Paradoks jednorodności: monotonia jest mało stymulująca (dobrze dla WR?), ale nudna. Różnorodność dostarcza stymulacji (dobrze dla NR), ale może też przeciążać WR nową informacją. Wynik badań: WR preferują przerywane i różnorodne (by unikać kumulacji). NR — ciągłe i jednorodne (znoszą to)." },

{ id:417, block:4, source:"cwiczenia", level:3, topic:"Funkcjonalne znaczenie temperamentu — wybór zawodu",
  question:"Jak RTT wyjaśnia związek temperamentu z WYBOREM ZAWODU (na podstawie badań Strelau)?",
  answers:[
    { text:"NR preferują zawody wymagające stałego narażenia na silną stymulację (chirurg, strażak, kierowca rajdowy); WR — zawody w spokojnym środowisku (korektor, archiwista). To aktywna korelacja genotyp–środowisko", correct:true,
      fb:"✅ Wybór zawodu to aktywna korelacja G–E. NR mają wysoki OPA → szukają zawodów dostarczających stymulacji. WR mają niski OPA → wybierają spokojne zawody. To 'naturalna selekcja' przez OPA." },
    { text:"WR są lepszymi menedżerami, bo wysoka reaktywność emocjonalna daje im empatię i zdolności przywódcze", correct:false,
      fb:"❌ Badania RTT nie stwierdzają wyższości WR w zarządzaniu. Empatia koreluje z RE, ale menedżerowie z wysoką RE szybciej wypalają się w stresujących środowiskach korporacyjnych — TCR w działaniu." },
    { text:"Temperament nie wpływa na wybór zawodu — decydują wyłącznie zdolności, wartości i status socjoekonomiczny rodziców", correct:false,
      fb:"❌ Badania Strelau (1985) wykazały systematyczne różnice w profilach temperamentu między grupami zawodowymi. Sportowcy dyscyplin ekstremalnych — częściej NR. Muzycy i plastycy — częściej WR. To nie przypadek." },
    { text:"RTT sugeruje, że najlepsi pracownicy to sangwinicy — jedyny typ bez TCR", correct:false,
      fb:"❌ RTT nie hierarchizuje typów. Zasada dobroci dopasowania: każdy typ jest efektywny w odpowiednim środowisku. TCR nie jest cechą 'złego' temperamentu, lecz wynikiem niedopasowania między cechami a warunkami." }
  ],
  hint:"NR=chirurg/strażak; WR=korektor/bibliotekarz; aktywna korelacja G-E.",
  lesson:"Funkcjonalne znaczenie temperamentu (RTT) obejmuje m.in. wybór zawodu, style uczenia się, zachowania zdrowotne i relacje interpersonalne. Wybór zawodu jako mechanizm aktywnej korelacji G–E: osoby z danym profilem temperamentu 'grawitują' ku zawodowym środowiskom pasującym do ich OPA. Badania: akrobaci lotniczy mają profil bliski sangwinickiemu (niska RE, wysoka WT). Muzycy-soliści — bliski melancholikowi (wysoka RE, wysoka PE = wnikliwość i wrażliwość artystyczna)." },

{ id:418, block:4, source:"cwiczenia", level:2, topic:"Odziedziczalność cech RTT",
  question:"Jak wysokie jest h² (odziedziczalność) poszczególnych cech RTT i co to oznacza dla kształtowania temperamentu?",
  answers:[
    { text:"Cechy RTT mają umiarkowaną odziedziczalność (h²≈0.3–0.6); wyższe h² mają RE i AK (~0.5), niższe — ŻW i PE (~0.3); środowisko SPECYFICZNE wyjaśnia znaczącą część wariancji", correct:true,
      fb:"✅ Strelau i wsp. (1995) na materiale bliźniąt polskich: cechy EPZ (RE, WT, AK) mają wyższe h² (~0.5) niż CPZ (ŻW, PE ~0.3). Środowisko wspólne wyjaśnia mało wariancji cech temperamentu." },
    { text:"Temperament jest w 100% genetycznie zdeterminowany — żadna interwencja środowiskowa nie może go zmodyfikować", correct:false,
      fb:"❌ Definicja 'późnego' Strelau (2001) wprost mówi, że temperament podlega 'zmianom przez dojrzewanie i interakcję G×E'. 100% odziedziczalność sugerowałaby identyczność bliźniąt MZ — czego nie obserwujemy." },
    { text:"Odziedziczalność cech RTT wynosi praktycznie 0 — temperament jest wyłącznie efektem wychowania i kultury", correct:false,
      fb:"❌ Badania bliźniąt MZ/DZ jednoznacznie wskazują na genetyczny wkład w cechy temperamentu. Bliźnięta MZ są bardziej podobne niż DZ pod względem RE, WT, AK — co oznacza niezerowe h²." },
    { text:"Odziedziczalność RE wynosi 0.95 — praktycznie taka sama jak dla wzrostu, czyniąc ją niemodyfikowalną", correct:false,
      fb:"❌ h²=0.95 to wartość typowa dla cech fizycznych (wzrost u dorosłych). RE ma h²≈0.50 — znaczny wkład genetyczny, ale środowisko wyjaśnia połowę wariancji. Terapia i trening mogą modyfikować reaktywność emocjonalną." }
  ],
  hint:"h²≈0.3–0.6; RE+AK wyższe niż ŻW+PE; środowisko specyficzne ważne.",
  lesson:"Badania Strelau, Oniszczenko, Zawadzki i wsp. (1995) na polskich bliźniętach: RE: h²≈0.50. WT: h²≈0.45. AK: h²≈0.50. ŻW: h²≈0.35. PE: h²≈0.30. Środowisko wspólne wyjaśnia mało (<10%) — znaczny wkład ma środowisko SPECYFICZNE i błąd pomiaru. Wniosek: temperament ma biologiczne korzenie, ale nie jest 'skazaniem' — środowisko specyficzne (indywidualne doświadczenia) kształtuje ekspresję temperamentu." },

{ id:419, block:4, source:"cwiczenia", level:3, topic:"Identyfikacja itemu FCZ-KT(R) — PE",
  question:"Do której cechy FCZ-KT(R) należy pozycja: 'Jeśli wieczorem pokłócę się z kimś, to rano budzę się z myślą o tym' (pyt.22)?",
  answers:[
    { text:"Perseweratywność (PE) — kontynuowanie myślenia o konflikcie po zaprzestaniu bodźca (rozmowy) to klasyczny przykład PE", correct:true,
      fb:"✅ Konflikt (bodziec) minął — ale myśli trwają. To definicja PE: 'tendencja do kontynuowania zachowania po zaprzestaniu działania bodźca'. Wysoka PE = budzisz się z myślą o wczorajszej kłótni." },
    { text:"Reaktywność Emocjonalna (RE) — silna, negatywna emocja (kłótnia) zaburza funkcjonowanie na następny dzień", correct:false,
      fb:"❌ Choć kłótnia wywołuje emocje (to RE), item pyta o poranną KONTYNUACJĘ myśli — nie o intensywność reakcji w trakcie kłótni. Utrzymywanie się myśli po fakcie = PE, nie RE." },
    { text:"Wytrzymałość (WT) — niska WT oznacza, że jeden trudny wieczór dezorganizuje funkcjonowanie następnego dnia", correct:false,
      fb:"❌ WT mierzy adekwatne reagowanie pod silną/długą stymulacją. Item dotyczy 'myśli-widmo' po zniknięciu konfliktu — to specyfika PE (inercja psychiczna), nie WT (odporność na intensywność)." },
    { text:"Rytmiczność (RT) — kłótnia zakłóca regularność snu i dobowy rytm (budzenie się)", correct:false,
      fb:"❌ RT mierzy tendencję do REGULARNYCH cykli dobowych. Ten item pyta o treść myśli przy budzeniu, nie o godzinę budzenia ani regularność cyklu dobowego — to inny konstrukt." }
  ],
  hint:"Bodziec minął; myśl trwa; 'kontynuowanie po zaprzestaniu'.",
  lesson:"Rozpoznawanie przynależności itemów FCZ-KT(R) wymaga rozumienia DEFINICJI. Kluczowy cytat dla PE: 'tendencja do kontynuowania i powtarzania zachowania po zaprzestaniu działania bodźca, który je wywołał'. Item 22 = zachowanie (myślenie) trwa, mimo że bodziec (kłótnia) minął = PE. Trudne pary do odróżnienia: RE vs WS (emocje vs zmysły), WT vs ŻW (wytrzymałość vs szybkość), PE vs RT (inercja vs regularność)." },

{ id:420, block:4, source:"cwiczenia", level:3, topic:"Identyfikacja itemu FCZ-KT(R) — WS",
  question:"Do której cechy należy item: 'W nocy dostrzegam płynące po niebie chmury' (pyt.2 FCZ-KT)?",
  answers:[
    { text:"Wrażliwość Sensoryczna (WS) — wykrywanie słabego bodźca wzrokowego (chmury w nocy) o niskiej wartości stymulacyjnej", correct:true,
      fb:"✅ Chmury nocą = słaby bodziec wzrokowy. Wysoka WS = zdolność do reagowania na bodźce o niskiej wartości stymulacyjnej. Odpowiedź TAK = wysoka WS. Inne itemy WS: pyt.7 zapach kwiatów, pyt.38 migotanie gwiazd." },
    { text:"Żwawość (ŻW) — szybka orientacja wzrokowa i natychmiastowe reagowanie na bodźce w otoczeniu", correct:false,
      fb:"❌ ŻW mierzy tempo i elastyczność zachowania, nie ostrość sensoryczną. ŻW-item: 'Zazwyczaj zdążam złapać spadający przedmiot' (pyt.45) — chodzi o szybkość reakcji, nie o próg detekcji wzrokowej." },
    { text:"Wytrzymałość (WT) — nocna czujność świadczy o odporności na senność i zmęczenie", correct:false,
      fb:"❌ WT mierzy adekwatne reagowanie w warunkach długotrwałej stymulacji. Item dotyczy CZUŁOŚCI wzroku (czy dostrzegasz chmury), nie ODPORNOŚCI na sen czy zmęczenie." },
    { text:"Rytmiczność (RT) — obserwowanie nieba nocą wskazuje na nieregularny rytm dobowy (czuwanie nocą)", correct:false,
      fb:"❌ RT mierzy regularność biologicznych cykli. Obserwowanie chmur nocą to miernik WS (zdolność do rejestracji słabych bodźców wzrokowych), nie rytmu snu. RT-item: 'Nawet podczas urlopu budzę się o tej samej porze co zwykle'." }
  ],
  hint:"Słabe bodźce wzrokowe; niska wartość stymulacyjna; pyt.38 gwiazdy = analogia.",
  lesson:"Identyfikacja itemów FCZ-KT(R): WS identyfikujemy po 'słabości bodźca' — 'delikatny zapach', 'chmury w nocy', 'migotanie gwiazd'. ŻW — po 'szybkości reakcji' ('zdążam złapać', 'pracuję szybko'). PE — po 'kontynuowaniu po zaniku bodźca'. RT — po 'regularności cykli dobowych'. AK — po 'szukaniu stymulacji' (ryzyko, wyjścia, sport). WT — po 'działaniu mimo trudności' (zmęczenie, hałas, upał). RE — po 'intensywności reakcji emocjonalnej'." },

{ id:421, block:4, source:"cwiczenia", level:3, topic:"Profil temperamentu — analiza przypadku melancholik",
  question:"Osoba uzyskuje w FCZ-KT(R): wysoka RE, niska AK, niska WT, niska WS, niska ŻW, wysoka PE, wysoka RT. Który typ temperamentu RTT to reprezentuje?",
  answers:[
    { text:"Melancholik — struktura zharmonizowana, małe możliwości przetwarzania stymulacji: wszystkie cechy 'defensywne' (niska tolerancja, wycofanie, inercja z regularnością)", correct:true,
      fb:"✅ Profil melancholiczny: wysoka RE + niska WT = małe możliwości przetwarzania. Wysoka PE + wysoka RT = zharmonizowany (cechy CPZ też 'wyhamowane'). Niska AK = unikanie dodatkowej stymulacji." },
    { text:"Choleryk — struktura niezharmonizowana, małe możliwości przetwarzania: wysoka RE + wysoka AK tworzą wybuchowy profil", correct:false,
      fb:"❌ Choleryk MA wysoką AK i wysoką ŻW. Opisany profil ma niską AK i niską ŻW — to cechy wycofanego, nieaktywnego melancholika, nie impulsywnego, aktywnego choleryka." },
    { text:"Flegmatyk — struktura niezharmonizowana, duże możliwości przetwarzania: niska AK + wysoka WT", correct:false,
      fb:"❌ Flegmatyk ma WYSOKĄ WT i NISKĄ RE. Opisany profil ma niską WT i wysoką RE — to cechy definicyjne melancholika. Flegmatyk jest emocjonalnie stabilny i wytrzymały; melancholik — wrażliwy i podatny na przeciążenie." },
    { text:"Sangwinik — struktura zharmonizowana, duże możliwości przetwarzania: wysoka RT świadczy o regularności", correct:false,
      fb:"❌ Sangwinik ma NISKĄ RE i WYSOKĄ AK. Opisany profil ma wysoką RE i niską AK — dokładnie odwrotnie. Sangwinik jest aktywny i emocjonalnie odporny; melancholik — wrażliwy i wycofany." }
  ],
  hint:"Wysoka RE+niska WT=małe możliwości; wysoka PE+RT=zharmonizowany; melancholik.",
  lesson:"Analiza profilu FCZ-KT(R) krok po kroku: (1) Możliwości przetwarzania stymulacji: WT wysoka → duże; WT niska + wysoka RE → małe. (2) Zharmonizowanie: cechy EPZ i CPZ zgodne kierunkowo → zharmonizowany. Sangwinik: zharmonizowany + duże. Melancholik: zharmonizowany + małe. Flegmatyk: niezharmonizowany + duże. Choleryk: niezharmonizowany + małe. Profil z pytania: małe możliwości + zharmonizowany = MELANCHOLIK." },

{ id:422, block:4, source:"cwiczenia", level:3, topic:"TCR — przykład kliniczny",
  question:"Student medycyny z bardzo WYSOKĄ RE i WYSOKĄ AK podejmuje staż na chirurgii — długie dyżury, operacje, stres. Co przewiduje RTT?",
  answers:[
    { text:"Wzrost ryzyka chorób psychosomatycznych i wypalenia zawodowego — wysoka RE × silna stymulacja = TCR w sensie Strelau (2006)", correct:true,
      fb:"✅ TCR: wysoka RE + silne środowisko (chirurgia) = przeciążenie emocjonalne. Wysoka AK + intensywne zaangażowanie = ryzyko wypalenia. RTT sugeruje strategie radzenia sobie: czynności pomocnicze, przerwy, wsparcie." },
    { text:"Wysoka RE i AK to 'idealne' cechy dla lekarza — empatyczny, zaangażowany, motywowany do pomagania", correct:false,
      fb:"❌ RTT nie ocenia 'idealności'. Wysoka RE daje empatię, ale też szybkie wypalenie. Wysoka AK daje zaangażowanie, ale też ryzyko przekroczenia OPA. Dobroć dopasowania wymaga też uwzględnienia tempa i intensywności środowiska." },
    { text:"RTT nie ma zastosowania do zdrowia psychicznego — to dziedzina psychiatrii, nie psychologii temperamentu", correct:false,
      fb:"❌ TCR jest integralną częścią RTT (Strelau, 2006). Badania nad PTSD u żołnierzy (Dudek), stresem zawodowym i chorobami psychosomatycznymi są prowadzone w ramach RTT od lat 80. XX w." },
    { text:"Student poradzi sobie bez problemu, bo wysoka AK oznacza, że potrzebuje dużo stymulacji i chirurgia ją zapewnia", correct:false,
      fb:"❌ To tylko połowa obrazu. Wysoka AK rzeczywiście potrzebuje stymulacji, ale WYSOKA RE czyni ją kosztowną emocjonalnie. TCR to właśnie interakcja obu: AK 'wchodzi w stymulację', RE płaci za nią emocjonalnie." }
  ],
  hint:"Wysoka RE×stymulacja=TCR; wypalenie zawodowe; Strelau 2006.",
  lesson:"TCR to jedna z najważniejszych aplikacji RTT w kontekście klinicznym i zawodowym. Prognoza dla studenta z wysoką RE i AK na chirurgii: krótkoterminowo — efektywny i zaangażowany. Długoterminowo — ryzyko wypalenia (AK wyczerpuje zasoby) i chorób psychosomatycznych (RE+stres). Zalecenia RTT: planowanie czynności pomocniczych (strukturyzacja pracy), regularne przerwy (czynności przerywane), wsparcie społeczne, ewentualnie zmiana specjalizacji na mniej stymulującą." },

{ id:423, block:4, source:"cwiczenia", level:2, topic:"Zharmonizowane vs niezharmonizowane struktury",
  question:"Co oznacza różnica między 'strukturą ZHARMONIZOWANĄ' a 'NIEZHARMONIZOWANĄ' temperamentu w RTT?",
  answers:[
    { text:"Zharmonizowana: cechy EPZ i CPZ są spójne (np. wysoka WT + wysoka ŻW = sangwinik). Niezharmonizowana: cechy EPZ i CPZ są rozbieżne (np. wysoka WT + niska ŻW = flegmatyk — tolerancja bez giętkości)", correct:true,
      fb:"✅ Zharmonizowanie = wewnętrzna spójność profilu. Sangwinik: wszystkie cechy 'otwarte na stymulację'. Melancholik: wszystkie 'zamknięte'. Flegmatyk: wytrzymały (EPZ+), ale powolny (CPZ−) — niezharmonizowany." },
    { text:"Zharmonizowana = dobry temperament; niezharmonizowana = zaburzony lub patologiczny profil wymagający terapii", correct:false,
      fb:"❌ RTT nie wartościuje harmonizacji. Flegmatyk (niezharmonizowany) jest efektywny w wielu zawodach. 'Niezharmonizowany' opisuje konfigurację cech, nie jakość funkcjonowania." },
    { text:"Zharmonizowana = cechy o równych wartościach we wszystkich wymiarach; niezharmonizowana = duże odchylenia między cechami", correct:false,
      fb:"❌ Harmonizacja nie oznacza równych wartości. Sangwinik ma NISKĄ RE i WYSOKĄ AK — skrajne, ale spójne. Harmonizacja = kierunek spójności (EPZ i CPZ zgodne), nie równość wartości liczbowych." },
    { text:"Tylko typy sangwiniczny i melancholiczny są zharmonizowane; flegmatyczny i choleryczny — niezharmonizowane", correct:true,
      fb:"✅ Dokładnie. RTT klasyfikuje: Sangwinik i melancholik = zharmonizowane (wewnętrznie spójne, choć przeciwne). Flegmatyk i choleryk = niezharmonizowane (rozbieżność EPZ vs CPZ)." }
  ],
  hint:"Sangwinik+melancholik=zharmonizowane; flegmatyk+choleryk=niezharmonizowane.",
  lesson:"Koncepcja harmonizacji profilu pochodzi bezpośrednio z materiałów Strelau/Boguszewskiej. Zharmonizowany: zasoby EPZ i dynamika CPZ działają w tym samym kierunku. Sangwinik: wszystko 'na tak' dla stymulacji. Melancholik: wszystko 'na nie'. Niezharmonizowany: zasoby i dynamika rozbieżne. Flegmatyk: wytrzymały (dobry EPZ), ale powolny (CPZ). Choleryk: energiczny (wysoka AK, ŻW), ale szybko się wypala (niska WT, wysoka RE)." },

{ id:424, block:4, source:"wyklad", level:2, topic:"Gray — BIS i BAS",
  question:"Na czym polega teoria Graya dotycząca systemów mózgowych BIS i BAS i jak odnosi się do temperamentu?",
  answers:[
    { text:"BIS (Behavioral Inhibition System) — hamuje zachowanie przy sygnałach kary/braku nagrody/nowości; BAS (Behavioral Activation System) — aktywuje zachowanie przy sygnałach nagrody; różnice w progach BIS/BAS = różnice temperamentalne", correct:true,
      fb:"✅ Gray (1982, 2000): BIS=lęk (hamowanie), BAS=nadzieja/impulsywność (aktywacja). Wysoki BIS = wysoki lęk = bliskie RE w RTT. Wysoki BAS = poszukiwanie nagrody = bliskie AK. Oba systemy mają podłoże neuroanatomiczne." },
    { text:"BIS to układ walki/ucieczki (fight-flight), BAS to układ społecznego zaangażowania — oba opisują reakcje na zagrożenie", correct:false,
      fb:"❌ Układ walki/ucieczki to F/FLS (Fight/Flight System) w modelu Graya — TRZECI system, odrębny od BIS i BAS. BIS hamuje zachowanie przy potencjalnej karze. BAS aktywuje przy potencjalnej nagrodzie." },
    { text:"BIS i BAS to dwa style poznawcze z analizy czynnikowej — BIS = refleksywność, BAS = impulsywność w teście MFF", correct:false,
      fb:"❌ BIS/BAS to systemy neurobiologiczne Graya, nie style poznawcze. Refleksywność–impulsywność to Kagan (1966) — odrębna tradycja badań, niezwiązana bezpośrednio z modelem Graya." },
    { text:"BIS i BAS to nowe nazwy dla Pobudzenia i Hamowania Pawłowa — Gray tylko przemianował te konstrukty", correct:false,
      fb:"❌ To uproszczenie. Gray odwołał się do Pawłowa, ale BIS/BAS opisują systemy mózgowe, nie właściwości CUN. BIS ≠ hamowanie Pawłowa — BIS jest wrażliwy na karę i nowość, nie tylko na 'hamowanie' jako takie." }
  ],
  hint:"BIS=kara/nowość/hamowanie; BAS=nagroda/aktywacja; F/FLS=trzeci system.",
  lesson:"Teoria Graya (1982, 2000) jest alternatywną biologiczną teorią temperamentu. BIS (układ przegrody hipokampa): reaguje na sygnały kary, braku nagrody i nowości → hamuje zachowanie, wzrost lęku. BAS (zwoje podstawy mózgu, dopamina): reaguje na sygnały nagrody → aktywuje zachowanie, emocje pozytywne. F/FLS (ciało migdałowate): reaguje na bezwarunkowe bodźce awersyjne → walka lub ucieczka. Wymiary Eysencka przeinterpretowane przez Graya: N = BIS, E = BAS." },

{ id:425, block:4, source:"wyklad", level:2, topic:"Reaktywność — korelaty empiryczne PTSD",
  question:"Jakie wyniki przyniosły badania Dudka nad RTT i PTSD u żołnierzy i co oznaczają dla TCR?",
  answers:[
    { text:"Żołnierze z WYSOKĄ reaktywnością emocjonalną wykazywali wyższe wskaźniki PTSD po traumatycznych misjach — potwierdzając RE jako TCR w warunkach ekstremalnej stymulacji", correct:true,
      fb:"✅ Badania Bożeny Dudek (Instytut Medycyny Pracy): profil temperamentowy (wysoka RE, niska WT) predysponował do PTSD po misji. To bezpośredni dowód na kliniczne znaczenie TCR w RTT." },
    { text:"Brak różnic w PTSD między żołnierzami WR i NR — sugeruje, że trauma niweluje różnice temperamentalne", correct:false,
      fb:"❌ Badania Dudka wykazały RÓŻNICE. Trauma jest silnym bodźcem dla wszystkich, ale koszt psychofizyczny jest wyższy dla WR — ich UN 'płaci więcej' za tę samą ekspozycję na stres." },
    { text:"NR żołnierze mieli wyższe PTSD, bo niska reaktywność utrudnia przetwarzanie traumy emocjonalnej", correct:false,
      fb:"❌ Odwrotnie. NR mają wyższą odporność na stres i niższe koszty psychofizyczne ekspozycji na stymulację. Wyższa podatność na PTSD przy WYSOKIEJ RE — bo emocje są intensywne i trudne do wyłączenia (powiązanie z PE)." },
    { text:"Badania Dudka dotyczyły stylów poznawczych u żołnierzy, nie cech RTT — wyniki były niezwiązane z FCZ-KT(R)", correct:false,
      fb:"❌ Badania Dudka były prowadzone w ramach RTT i używały FCZ-KT. Były przełomowe, bo po raz pierwszy zastosowały RTT do ekstremalnych warunków stresowych i potwierdziły kliniczne znaczenie TCR." }
  ],
  hint:"Dudek; wysoka RE=wyższe PTSD; TCR w ekstremalnych warunkach.",
  lesson:"Badania Dudka nad PTSD u żołnierzy to jeden z najważniejszych dowodów empirycznych na kliniczne znaczenie TCR. Mechanizm: wysoka RE + ekstremalna stymulacja (trauma wojenna) = kumulacja kosztów emocjonalnych → PTSD. Implikacja praktyczna: profil temperamentowy powinien być uwzględniany przy kierowaniu żołnierzy na misje i projektowaniu wsparcia psychologicznego po powrocie." }

,

// ─────────────────────────────────────────────────────────────
// BLOK 5 — INTELIGENCJA
// ─────────────────────────────────────────────────────────────

{ id:501, block:5, source:"cwiczenia", level:1, topic:"Historia definicji — przegląd",
  question:"Które stanowisko w definiowaniu inteligencji reprezentuje Linda Gottfredson (1997) i jakie PIĘĆ elementów obejmuje jej definicja?",
  answers:[
    { text:"Inteligencja = bardzo ogólna zdolność umysłowa obejmująca: rozumowanie, planowanie, rozwiązywanie problemów, myślenie abstrakcyjne, szybkość uczenia się — nie ogranicza się do nauki szkolnej", correct:true,
      fb:"✅ Gottfredson (1997) dla Wall Street Journal — pod definicją podpisało się 52 z 100 badaczy. To najszerzej akceptowana definicja konsensualna w psychologii akademickiej." },
    { text:"Inteligencja = zdolność przystosowania się do nowych warunków i wykonywania nowych zadań (William Stern)", correct:false,
      fb:"❌ To definicja Sterna (twórcy IQ). Stern kładzie nacisk na adaptację do nowości — definicja funkcjonalna i ewolucyjna, ale nie specyfikuje operacji umysłowych tak jak Gottfredson." },
    { text:"Inteligencja = to, co mierzą testy inteligencji (Edward Boring, 1923)", correct:false,
      fb:"❌ To podejście operacjonalistyczne Boringa — pragmatyczne, ale tautologiczne. Nie przybliża nas do rozumienia istoty inteligencji. Boring był świadomy tej słabości, traktując swą definicję jako prowizoryczną." },
    { text:"Inteligencja = zdolność uczenia się — nabyty repertuar zgeneralizowanych technik (G. A. Ferguson)", correct:false,
      fb:"❌ To definicja Fergusona — łączy inteligencję ze zdolnością uczenia się (wspólna dla ludzi i zwierząt). Krytycy: inteligencja ludzka obejmuje więcej niż uczenie się — myślenie abstrakcyjne, planowanie, metapoznanie." }
  ],
  hint:"Gottfredson 1997; Wall Street Journal; 52/100 badaczy; 5 elementów.",
  lesson:"Definiowanie inteligencji pozostaje nierozwiązane: 1920 — 17 badaczy, 7 różnych stanowisk; 1995 — sympozjum Neissera — znowu nic konkretnego. Gottfredson (1997) zaproponowała definicję konsensualną podpisaną przez 52/100 ekspertów. Kluczowe: inteligencja to zdolność OGÓLNA — nie konkretna umiejętność szkolna. Obejmuje rozumowanie, planowanie, rozwiązywanie problemów, myślenie abstrakcyjne, szybkość uczenia się i korzystania z doświadczeń." },

{ id:502, block:5, source:"cwiczenia", level:1, topic:"Binet — definicja i trzy właściwości myślenia",
  question:"Jaką koncepcję inteligencji miał Alfred Binet i jakie TRZY właściwości myślenia inteligentnego wyróżnił?",
  answers:[
    { text:"Kluczową zdolnością intelektualną jest SĄDZENIE (zdrowy rozsądek); myślenie inteligentne jest: ukierunkowane (planowanie), przystosowane (strategia) i kontrolowane (samokrytyka)", correct:true,
      fb:"✅ Binet stworzył pierwszy praktyczny test IQ (1905). Trzy właściwości: ukierunkowanie = przestrzeganie własnych instrukcji; przystosowanie = dobór strategii; kontrola = krytykowanie własnych myśli." },
    { text:"Inteligencja = energia działania + wrażliwość zmysłowa; geniusz odznacza się wysiłkiem i ostrością zmysłów (Galton)", correct:false,
      fb:"❌ To koncepcja Galtona, nie Bineta. Galton twierdził, że inteligencja przejawia się przez wrażliwość zmysłową — stąd kipraż i stroiciel fortepianu jako wzorce. Binet odrzucił to podejście jako zbyt wąskie." },
    { text:"Inteligencja = zdolność rozwiązywania problemów (Piaget) — koncentracja na procesach, nie na trwałych właściwościach intelektualnych", correct:false,
      fb:"❌ To Piaget, nie Binet. Piaget definiował przez przejaw (zachowanie inteligentne), a nie istotę. Binet skupił się na SĄDZENIU i trzech właściwościach myślenia." },
    { text:"Inteligencja = zdolność do myślenia abstrakcyjnego (Louis Terman)", correct:false,
      fb:"❌ To Terman, który upowszechnił test Bineta w USA (Stanford-Binet). Terman definiował inteligencję przez myślenie abstrakcyjne. Binet kładł nacisk na SĄDZENIE i praktyczną orientację w problemach życiowych." }
  ],
  hint:"Sądzenie; ukierunkowanie + przystosowanie + kontrola; test 1905.",
  lesson:"Binet (1905) stworzył pierwszy test IQ dla selekcji szkolnej we Francji. Jego wizja inteligencji była praktyczna: liczy się SĄDZENIE — umiejętność oceny sytuacji i kierowania własnym myśleniem. Trzy właściwości inteligentnego myślenia: (1) Ukierunkowanie — planowanie i trzymanie się własnych instrukcji. (2) Przystosowanie — dobór strategii. (3) Kontrola — metapoznawcza samokrytyka. To protoforma dzisiejszych teorii metapoznania." },

{ id:503, block:5, source:"cwiczenia", level:1, topic:"Hebb — inteligencja A, B, C",
  question:"Jakie trzy rodzaje inteligencji wyróżnił Donald Hebb (1949) i czym się różnią?",
  answers:[
    { text:"A = potencjał genetyczny (genotyp, nieobserwowalny); B = rzeczywiście rozwinięte możliwości (fenotyp, obserwowalny w zachowaniu); C = psychometryczna (wynik testów, Vernon 1979)", correct:true,
      fb:"✅ A = górna granica możliwości; B = to, co faktycznie rozwinęło się w wyniku interakcji A ze środowiskiem; C = to, co mierzy test (fragment B). Rozróżnienie A/B nawiązuje do genotyp/fenotyp." },
    { text:"A = inteligencja werbalna; B = inteligencja przestrzenna; C = inteligencja społeczna — trzy niezależne czynniki w modelu Thorndike'a", correct:false,
      fb:"❌ To błędne połączenie. Hebb nie dzielił inteligencji na werbalna/przestrzenna/społeczna. A/B/C to poziomy abstrahowania od rzeczywistości, nie rodzaje zdolności." },
    { text:"A = inteligencja płynna (Gf); B = inteligencja skrystalizowana (Gc); C = metainteligencja — świadoma regulacja procesów poznawczych", correct:false,
      fb:"❌ Gf/Gc to podział Cattella i Horna, nie Hebba. Hebb (1949) podzielił pojęcie inteligencji według stopnia obserwowalności — od genetycznego potencjału (A) do psychometrycznego wyniku testu (C)." },
    { text:"A = inteligencja dzieci; B = inteligencja dorosłych; C = inteligencja seniorów — etapy rozwojowe wg Piageta", correct:false,
      fb:"❌ To koncepcja etapów rozwojowych Piageta. Hebb nie tworzył typologii wiekowej. Jego A/B/C to poziomy konceptualne: potencjał → rozwinięty fenotyp → pomiar testowy." }
  ],
  hint:"A=genotyp=nieobserwowalny; B=fenotyp=obserwowalny; C=wynik testu (Vernon).",
  lesson:"Hebb (1949) nawiązał do genetyki, proponując hierarchię pojęciową. Inteligencja A: genetyczny potencjał — jak genotyp, nie podlega bezpośredniej obserwacji ani pomiarowi. Inteligencja B: faktycznie rozwinięte możliwości = wynik interakcji A ze środowiskiem — obserwowalna w zachowaniu. Inteligencja C (dodał Vernon, 1979): psychometryczna — to, co mierzy test IQ, czyli fragment B w warunkach testowych. Podział ten pokazuje, że żaden test nie mierzy 'prawdziwej inteligencji' (A), lecz jedynie jej fenotypowy przejaw (C)." },

{ id:504, block:5, source:"cwiczenia", level:2, topic:"Spearman — czynnik g",
  question:"Co to jest czynnik g Spearmana, jak go rozumiał i jakie trzy operacje umysłowe identyfikował?",
  answers:[
    { text:"Czynnik g = nadrzędna zdolność intelektualna wspólna dla wszystkich zadań umysłowych; Spearman rozumiał go jako (1) zdolność do 3 operacji: nabywanie doświadczenia, edukcja relacji, edukcja korelatów ORAZ (2) energię mentalną", correct:true,
      fb:"✅ Edukcja relacji = odkrywanie zależności między elementami. Edukcja korelatów = wnioskowanie o współzależnościach (np. Analogie: pies:szczenię :: kot:?). Dwuczynnikowy model: g + czynniki s dla każdego zadania." },
    { text:"Czynnik g = zdolność myślenia abstrakcyjnego, mierzony głównie przez testy słowne i liczbowe", correct:false,
      fb:"❌ g u Spearmana to ogólna energia mentalna/zdolność do wnioskowania — nie jest ograniczona do słów i liczb. Mierzy się ją przez dowolne zadania wymagające wnioskowania (figuralne, słowne, numeryczne)." },
    { text:"Czynnik g to wynik analizy czynnikowej bez realnego substratu — statystyczna abstrakcja (stanowisko przeciwników)", correct:false,
      fb:"❌ To stanowisko KRYTYKÓW g (np. Gould). Spearman i jego zwolennicy twierdzili, że g jest realnym bytem biologicznym, a nie artefaktem analizy. Spór trwa — to aktualny problem metanaukowy." },
    { text:"Czynnik g rozbił Cattell na Gf i Gc, uznając, że Spearman mylnie połączył dwie niezależne zdolności", correct:false,
      fb:"❌ Faktycznie Cattell rozbił g na Gf i Gc, ale z pozycji ROZWINIĘCIA teorii, nie jej odrzucenia. Spearman rozumiał g jako jedną zdolność. Gustafsson (1984) wykazał, że g i Gf powinny być traktowane jako tożsame — co częściowo przywróciło oryginalną koncepcję Spearmana." }
  ],
  hint:"Dwuczynnikowy: g + s; edukcja relacji; energia mentalna; Spearman 1927.",
  lesson:"Spearman (1927) zaproponował dwuczynnikowy model inteligencji: każde zadanie wymaga czynnika g (wspólnego dla wszystkich) i czynnika s (specyficznego). Czynnik g rozumiał dualnie: (1) jako zdolność do 3 operacji — nabywanie doświadczenia (finding meaning), edukcja relacji (discovering relations), edukcja korelatów (inferring correlates). (2) jako energię mentalną — pojemność układu nerwowego do sprawnego wykonywania zadań. Metafora energii była prekursorska wobec dzisiejszych teorii pojemności uwagi." },

{ id:505, block:5, source:"cwiczenia", level:2, topic:"Cattell-Horn — Gf i Gc",
  question:"Na czym polega różnica między inteligencją płynną (Gf) a skrystalizowaną (Gc) w teorii Cattella i Horna?",
  answers:[
    { text:"Gf: zdolność do dostrzegania złożonych relacji między symbolami, niezależna od doświadczenia — spada z wiekiem. Gc: wiedza i umiejętności ważne kulturowo — rośnie z wiekiem. Oba ładują nadrzędny czynnik g (r=0.5–0.7)", correct:true,
      fb:"✅ Teoria Wkładu: Gf jest 'inwestowana' w uczenie się → powstaje Gc. Gf = potencjał, Gc = efekt. Gustafsson (1984): g i Gf powinny być tożsame — Cattell/Horn zbyt ostro je rozdzielił." },
    { text:"Gf to inteligencja werbalna (słownictwo, rozumienie tekstu); Gc to inteligencja przestrzenna (rotacja mentalna, mapy)", correct:false,
      fb:"❌ Odwrotnie. Gc obejmuje wiedzę werbalną i szkolną. Gf to zdolność do wnioskowania bez wiedzy — typowo mierzona testami figuralnymi (matryce). Gc rośnie przez całe życie, Gf spada po 30. roku życia." },
    { text:"Gf i Gc są całkowicie niezależne (r≈0) — nie istnieje żaden nadrzędny czynnik g, który by je łączył", correct:false,
      fb:"❌ Oba czynniki korelują wysoko (r=0.5–0.7) i ładują nadrzędny g. Cattell rozróżnił je dla teoretycznej jasności, ale sam przyznał ich związek. Gustafsson (1984): g = Gf." },
    { text:"Gc jest wrodzona i niezmienna; Gf kształtuje się przez całe życie przez uczenie się i doświadczenie", correct:false,
      fb:"❌ Odwrotnie. Gf jest biologiczna, wrodzonym potencjałem (spada z wiekiem neurologicznie). Gc 'krystalizuje się' przez lata — to wiedza i umiejętności skumulowane przez doświadczenie. Z wiekiem maleje Gf, ale wzrasta Gc." }
  ],
  hint:"Gf=płynna=figuralna=spada; Gc=skrystalizowana=werbalna=rośnie; Teoria Wkładu.",
  lesson:"Cattell i Horn rozbili czynnik g na dwa główne: Gf (fluid) i Gc (crystallized). Gf: zdolność do wnioskowania bez gotowej wiedzy — typowo mierzona testami figuralnymi (Matryce Ravena, CFT Cattella). Spada po ~30. roku życia wraz z efektywnością neuronalną. Gc: wiedza i umiejętności nabyte przez kulturę i edukację — rośnie przez całe życie. Teoria Wkładu: Gf jest 'inwestowana' w procesy uczenia się, budując Gc. Gustafsson (1984): konfirmacyjna analiza czynnikowa wykazała, że g i Gf powinny być traktowane jako tożsame." },

{ id:506, block:5, source:"cwiczenia", level:1, topic:"Thurstone — Pierwotne Zdolności Umysłowe",
  question:"Ile i jakie Pierwotne Zdolności Umysłowe wyróżnił Louis Thurstone (1938) i co zakładał jego model?",
  answers:[
    { text:"Siedem wzajemnie niezależnych zdolności: rozumienie słowne, płynność słowna, zdolności numeryczne, pamięć, szybkość spostrzegania, wizualizacja przestrzenna, rozumowanie indukcyjne. Model czynników równorzędnych — brak nadrzędnego g", correct:true,
      fb:"✅ Thurstone nie uznawał nadrzędnego g. Każda z 7 zdolności jest równie ważna. Paradoks: późniejsze analizy wykazały, że 7 czynników Thurstona korelują — co sugeruje istnienie czynnika nadrzędnego (g) mimo deklaracji autora." },
    { text:"Pięć zdolności: werbalna, numeryczna, przestrzenna, muzyczna i interpersonalna — model inteligencji wielorakich Gardnera", correct:false,
      fb:"❌ To Gardner (1983), nie Thurstone. Gardner postuluje 7 (później 8) inteligencji, Thurstone — 7 Pierwotnych Zdolności Umysłowych. Różnica: Thurstone to analiza czynnikowa danych empirycznych; Gardner to model teoriotwórczy bez mocnego zaplecza czynnikowego." },
    { text:"Trzy zdolności: g (ogólna), v:ed (werbalno-szkolna) i k:m (przestrzenno-manualna) — hierarchiczny model Vernona", correct:false,
      fb:"❌ To Philip Vernon (1950) — hierarchia: g na szczycie, dwa główne czynniki grupowe poniżej. Thurstone tworzył model PŁASKI (równorzędny), bez hierarchii — to jego fundamentalna różnica od Spearmana i Vernona." },
    { text:"Cztery zdolności: figuralna, symboliczna, semantyczna i behawioralna — materiały w modelu Guilforda", correct:false,
      fb:"❌ To MATERIAŁY w modelu Guilforda (1978) — jeden z trzech wymiarów jego kostki. Thurstone pracował empirycznie, wychodząc od analizy czynnikowej wyników testów, nie od modelu teoretycznego." }
  ],
  hint:"7 zdolności równorzędnych; brak g; rozumowanie indukcyjne i inne; 1938.",
  lesson:"Thurstone (1938) zaproponował model CZYNNIKÓW RÓWNORZĘDNYCH jako alternatywę dla hierarchicznego g Spearmana. Siedem Pierwotnych Zdolności Umysłowych (PMA): V (verbal comprehension), W (word fluency), N (number), S (space), M (memory), P (perceptual speed), R (reasoning). Ironicznie: gdy inni badacze analizowali czynniki Thurstona, odkryli pozytywne korelacje między nimi — sugerując istnienie nadrzędnego g. Thurstone sam to przyznał pod koniec życia." },

{ id:507, block:5, source:"cwiczenia", level:2, topic:"Guilford — model struktura intelektu",
  question:"Na czym polega model 'struktury intelektu' Guilforda (1978) i ile zdolności postuluje?",
  answers:[
    { text:"Guilford skonstruował model teoretyczny (nie empiryczny): 4 materiały × 5 procesów × 6 wytworów = 120 (później 150) zdolności; wyróżnił myślenie dywergencyjne jako kluczowe dla twórczości", correct:true,
      fb:"✅ Guilford odszedł od analizy czynnikowej — zamiast tego zaproponował model a priori. Dywergencyjne = wiele różnych rozwiązań. Konwergencyjne = jedno poprawne. Krytycy: 120 zdolności to za dużo, model ma słabe wsparcie empiryczne." },
    { text:"Guilford rozbił g na Gf i Gc, wychodząc od analizy czynnikowej wyników testów wśród studentów college'u", correct:false,
      fb:"❌ To Cattell i Horn, nie Guilford. Guilford stworzył model teoretyczny, NIE empiryczny — 'unikalność' jego podejścia to właśnie odejście od indukcji czynnikowej na rzecz dedukcji ze struktury logicznej." },
    { text:"Model Guilforda to hierarchia: g → Gv (wyobrażeniowa) + Gr (płynność) + Gs (szybkość) — trzy czynniki drugiego rzędu", correct:false,
      fb:"❌ To trzy czynniki drugiego rzędu z modelu Cattella-Horna (Gv, Gr, Gs). Guilford nie tworzył hierarchii — jego model to trójwymiarowa 'kostka' materiałów × procesów × wytworów." },
    { text:"Guilford wykazał empirycznie, że myślenie dywergencyjne jest identyczne z czynnikiem g Spearmana", correct:false,
      fb:"❌ Guilford specjalnie odróżnił myślenie dywergencyjne od g. Uważał, że testy IQ (g) mierzą tylko myślenie KONWERGENCYJNE (jedna poprawna odpowiedź) i pomijają twórcze myślenie dywergencyjne." }
  ],
  hint:"4×5×6=120; dywergencyjne vs konwergencyjne; model teoretyczny, nie czynnikowy.",
  lesson:"Guilford (1978) stworzył 'kostkę' — model 3D struktury intelektu. Wymiary: (1) MATERIAŁY: figuralny, symboliczny, semantyczny, behawioralny. (2) PROCESY: poznawanie, pamięć, wytwarzanie dywergencyjne, konwergencyjne, ocena. (3) WYTWORY: jednostki, klasy, relacje, systemy, przekształcenia, implikacje. 4×5×6=120 zdolności. Kluczowy wkład: rozróżnienie myślenia dywergencyjnego (twórczego — wiele rozwiązań) od konwergencyjnego (analitycznego — jedno rozwiązanie). Słabość: model nie jest dobrze potwierdzony empirycznie." },

{ id:508, block:5, source:"cwiczenia", level:2, topic:"Vernon — model hierarchiczny",
  question:"Jak wygląda hierarchiczny model inteligencji Philipa Vernona (1950)?",
  answers:[
    { text:"Na szczycie czynnik g, poniżej dwa główne czynniki grupowe (v:ed = werbalno-szkolny, k:m = przestrzenno-manualny), następnie mniejsze czynniki grupowe, a na dole czynniki specyficzne s", correct:true,
      fb:"✅ Model Vernon syntetyzuje Spearmana (g na szczycie) z Thurstonem (czynniki grupowe w środku). g wyjaśnia korelacje ogólne, v:ed i k:m wyjaśniają różnice dziedzinowe (nauki humanistyczne vs ścisłe)." },
    { text:"Vernon zaproponował model 7 niezależnych czynników, eliminując g na rzecz równorzędnych zdolności specjalnych", correct:false,
      fb:"❌ To Thurstone, nie Vernon. Vernon stworzył model HIERARCHICZNY zachowujący g na szczycie — to fundamentalna różnica. Vernon rozwinął Spearmana, Thurstone mu zaprzeczył." },
    { text:"Vernon rozbił g na Gf i Gc, tworząc podstawy modelu CHC (Cattell-Horn-Carroll)", correct:false,
      fb:"❌ Gf/Gc to Cattell i Horn. Vernon rozbił czynnik 'środkowy' na v:ed i k:m — zdolności grupowe, nie na wymiary ogólne jak Gf/Gc. Vernon pozostał w tradycji hierarchicznej Spearmana." },
    { text:"Vernon (1979) dodał do modelu Hebba inteligencję C (psychometryczną) jako trzeci poziom abstrahowania", correct:false,
      fb:"❌ To prawda o Vernon i Hebbie — Vernon dodał inteligencję C. Ale to nie jest opis hierarchicznego modelu zdolności (1950), lecz filozoficzna taksonomia pojęcia inteligencji. Pytanie dotyczy modelu struktury czynnikowej." }
  ],
  hint:"g → v:ed + k:m → czynniki grupowe → s; hierarchia 4-poziomowa.",
  lesson:"Vernon (1950) stworzył kompromis między Spearmanem a Thurstonem: zachował g na szczycie (Spearman), ale uznał czynniki grupowe (Thurstone). Hierarchia: g (ogólna) → v:ed (verbal-educational) i k:m (spatial-mechanical) → mniejsze czynniki grupowe → s (specyficzne). Model tłumaczy, dlaczego osoby dobre w naukach humanistycznych (wysoki v:ed) niekoniecznie radzą sobie z matematyką (k:m) — i vice versa." },

{ id:509, block:5, source:"cwiczenia", level:2, topic:"Nęcka — FTI i pojemność uwagi",
  question:"Na czym polega Formalna Teoria Inteligencji (FTI) Edwarda Nęcki i jakie dwa konstrukty są kluczowe?",
  answers:[
    { text:"FTI opisuje inteligencję przez ZASOBY UWAGI i POJEMNOŚĆ PAMIĘCI ROBOCZEJ — osoby inteligentne mają większe absolutne wartości obu. Wzrost pobudzenia → więcej uwagi, ale MNIEJ pojemności pamięci roboczej (przetarg)", correct:true,
      fb:"✅ Kluczowy paradoks Nęcki: uwaga i pamięć robocza reagują na pobudzenie ODWROTNIE. Wywołuje to 'przetarg': pobudzenie poprawia czujność, ale utrudnia przetwarzanie złożonych informacji." },
    { text:"FTI opiera się na pojęciach inteligencji A, B, C Hebba — bada biologiczny potencjał (A) jako grundlag inteligencji fenotypowej (B)", correct:false,
      fb:"❌ FTI Nęcki to odrębna teoria. A/B/C to podział Hebba dotyczący obserwowalności, nie mechanizmów. FTI skupia się na pojemności uwagi i pamięci roboczej jako mechanizmach leżących u podstaw inteligencji." },
    { text:"FTI wywodzi się z modelu BIS/BAS Graya — uwaga to BAS, pamięć robocza to BIS, inteligencja jest ich wypadkową", correct:false,
      fb:"❌ BIS/BAS to teoria temperamentu Graya (lęk i aktywacja motywacyjna). FTI wywodzi się z Formalnej Teorii Myślenia Newella i Simona — koncentruje się na pojemności zasobów poznawczych, nie na emocjonalnym ukierunkowaniu zachowania." },
    { text:"FTI postuluje, że inteligencja to wyłącznie szybkość przetwarzania informacji, mierzona latencją ERP w milisekundach", correct:false,
      fb:"❌ Szybkość przetwarzania (Jensen, 1998) to jeden z korelatów g, nie FTI Nęcki. FTI skupia się na POJEMNOŚCI (ile informacji można utrzymać/przetworzyć jednocześnie) i na przetargu uwaga–pamięć." }
  ],
  hint:"Pojemność uwagi + pamięć robocza; wzrost pobudzenia = więcej uwagi ALE mniej PM; przetarg.",
  lesson:"Nęcka (2000) stworzył FTI wychodząc z teorii Newella i Simona (liczy się SPOSÓB przetwarzania, nie treść). Dwa fundamenty: zasoby uwagi (osoby inteligentne mają większą pojemność absolutną) i pamięć robocza (większa pojemność u inteligentnych). Paradoks pobudzenia: wzrost pobudzenia → więcej zasobów uwagi (lepiej), ale mniejsza pojemność pamięci roboczej (gorzej). Ten 'przetarg' wyjaśnia, dlaczego nadmierne pobudzenie (stres, egzamin) obniża efektywność intelektualną pomimo mobilizacji uwagi." },

{ id:510, block:5, source:"cwiczenia", level:2, topic:"Nęcka — definicja operacyjna i inteligencja jako proces",
  question:"Jak definiuje inteligencję Edward Nęcka (2003) i co oznacza traktowanie inteligencji jako PROCESU?",
  answers:[
    { text:"Nęcka: inteligencja = zdolność przystosowania się dzięki (1) dostrzeganiu abstrakcyjnych relacji, (2) korzystaniu z uprzednich doświadczeń, (3) skutecznej kontroli własnych procesów poznawczych. Inteligencja jako proces = oscylowanie w optymalnym zakresie pobudzenia", correct:true,
      fb:"✅ Trzy elementy: relacje abstrakcyjne (g-like), doświadczenie (Gc-like), metapoznawcza kontrola (executive control). Inteligencja jako proces = nie stała właściwość, lecz dynamiczne dopasowanie pobudzenia do zadania." },
    { text:"Nęcka definiuje inteligencję jako zdolność rozwiązywania problemów (Piaget) z naciskiem na stadialność rozwoju — od sensomotoryki do operacji formalnych", correct:false,
      fb:"❌ To Piaget. Nęcka definiuje przez MECHANIZM (relacje, doświadczenie, kontrola) i opisuje inteligencję jako OSCYLACJĘ pobudzenia — nie jako etapy rozwojowe." },
    { text:"Nęcka traktuje inteligencję jako wynik testu IQ (podejście operacjonalistyczne Boringa): 'inteligencja jest tym, co mierzą testy'", correct:false,
      fb:"❌ Nęcka jest krytykiem operacjonalizmu. Boring (1923) zaproponował to jako prowizoryczne rozwiązanie pragmatyczne. Nęcka stara się dotrzeć do ISTOTY inteligencji — mechanizmów jej działania." },
    { text:"Nęcka definiuje inteligencję jako potencjalną możliwość (capability) obejmującą 5 zdolności ogólnych bez odniesienia do procesów poznawczych", correct:false,
      fb:"❌ Pięć zdolności ogólnych to definicja Gottfredson, nie Nęcki. Nęcka skupia się właśnie na PROCESACH poznawczych (uwaga, pamięć robocza, metapoznanie) jako mechanizmach leżących u podstaw inteligencji." }
  ],
  hint:"3 elementy Nęcki; oscylacja pobudzenia; metapoznawcza kontrola.",
  lesson:"Nęcka (2003) proponuje definicję OPERACYJNĄ: inteligencja to zdolność przystosowania przez (1) dostrzeganie abstrakcyjnych relacji (jak g Spearmana), (2) korzystanie z doświadczeń (jak Gc), (3) kontrolę metacognitive. Inteligencja jako PROCES: nie jest stałą właściwością lecz ciągłym oscylowaniem organizmu między akceptowalnymi granicami pobudzenia. To ujęcie łączy biologię (pobudzenie), procesy poznawcze (uwaga, pamięć) i metapoznanie (kontrola) — najszersze podejście w polskiej psychologii." },

{ id:511, block:5, source:"cwiczenia", level:1, topic:"Spór o czynnik g",
  question:"Jakie dwa przeciwstawne stanowiska wyróżnia się w sporze o realność czynnika g?",
  answers:[
    { text:"Przeciwnicy: g jest statystyczną abstrakcją — artefaktem arbitralnej metody Głównych Składowych. Zwolennicy: g jest realnym bytem — analiza go tylko ujawnia, nie tworzy; dowód: pozytywne korelacje we WSZYSTKICH bateriach testów", correct:true,
      fb:"✅ Kluczowy argument zwolenników (Jensen): pozytywne korelacje między wszystkich rodzajami zadań intelektualnych ujawniają się niezależnie od użytej baterii. Tego nie uzyskuje się dla czynnika 'osobowości ogólnej'." },
    { text:"Zwolennicy g twierdzą, że g jest wyłącznie biologiczne (neuralne); przeciwnicy — że jest wyłącznie kulturowe (nabyte). Debata dotyczy tylko źródła", correct:false,
      fb:"❌ To uproszczenie. Spór dotyczy przede wszystkim REALNOŚCI g (czy istnieje jako konstrukt), nie tylko jego źródła. Źródło biologiczne/kulturowe to osobna debata (Nature vs Nurture dla IQ)." },
    { text:"Zwolennicy g to tylko psychometricy; przeciwnicy — wyłącznie kognitywiści. To spór między paradygmatami, nie o treść", correct:false,
      fb:"❌ Podział nie jest tak prosty. Kognitywiści jak Jensen bronili g z pozycji biologicznych. Kognitywiści jak Sternberg krytykowali g z perspektywy teorii trójskładnikowej. Spór jest merytoryczny, nie paradygmatyczny." },
    { text:"Nie ma realnego sporu — wszyscy psychologowie współcześnie zgadzają się, że g istnieje jako biologiczny konstrukt", correct:false,
      fb:"❌ Spór trwa do dziś. Gardner neguje g na rzecz inteligencji wielorakich. Sternberg proponuje trójskładnikową teorię. Gould ('The Mismeasure of Man') kwestionował g jako ideologiczny konstrukt." }
  ],
  hint:"Statystyczna abstrakcja vs realny byt; pozytywne korelacje we wszystkich bateriach; brak 'p ogólnego'.",
  lesson:"Spór o g to jeden z najważniejszych sporów w psychologii różnic indywidualnych. Argument empiryczny zwolenników: w ŻADNYM badaniu z użyciem różnorodnych zadań intelektualnych nie stwierdzono braku pozytywnych korelacji między podtestami. Argument metodologiczny przeciwników: metoda Głównych Składowych faworyzuje rozwiązanie hierarchiczne. Dodatkowy argument zwolenników (Jensen): nie udało się wyodrębnić analogicznego czynnika 'osobowości ogólnej' — co sugeruje, że inteligencja jest bardziej jednorodna niż osobowość." },

{ id:512, block:5, source:"cwiczenia", level:2, topic:"Gardner — Inteligencje Wielorakie",
  question:"Ile i jakich inteligencji wyróżnił Howard Gardner (1983) i jaka jest GŁÓWNA krytyka jego teorii?",
  answers:[
    { text:"7 (później 8) inteligencji: językowa, matematyczno-logiczna, muzyczna, kinestetyczna, przestrzenna, intrapersonalna, interpersonalna, (przyrodnicza). Krytyka: brak empirycznego potwierdzenia — to zdolności specjalne lub talenty, nie 'inteligencje'", correct:true,
      fb:"✅ Sprzeciw zawodowych badaczy: 'inteligencje' Gardnera powinny być nazywane zdolnościami specjalnymi lub talentami. Zdolność można nazwać inteligencją tylko jeśli jej podłożem jest myślenie, rozwiązywanie problemów lub poznanie." },
    { text:"5 inteligencji: werbalna, matematyczna, przestrzenna, muzyczna, kinestetyczna — odpowiadają 5 czynnikom Thurstone'a PMA", correct:false,
      fb:"❌ Gardner postuluje 7 (nie 5) inteligencji, a 8. dodał później. Nie odpowiadają one bezpośrednio Pierwotnym Zdolnościom Umysłowym Thurstona — Gardner stworzył model teoriotwórczy, nie czynnikowy." },
    { text:"Gardner wyróżnił 120 inteligencji na podstawie modelu Guilforda, dodając wymiar biologiczno-ewolucyjny", correct:false,
      fb:"❌ 120 zdolności to Guilford. Gardner postuluje ~7-8 inteligencji i wychodzi od neuropsychologii i biologii ewolucyjnej (każda inteligencja ma swój obszar mózgu i odpowiednik zwierzęcy), nie od modelu Guilforda." },
    { text:"Krytyka Gardnera skupia się głównie na braku standaryzowanych testów, choć teoria ma silne zaplecze czynnikowe", correct:false,
      fb:"❌ Główna krytyka to brak zaplecza EMPIRYCZNEGO (czynnikowego i neurobiologicznego), nie brak testów. Gardner celowo odrzuca analizę czynnikową — i właśnie to jest punktem spornym." }
  ],
  hint:"7+1 inteligencji; brak dowodów; zdolności specjalne nie inteligencje; 1983.",
  lesson:"Gardner (1983) w 'Frames of Mind' sprzeciwił się redukcji inteligencji do g. Jego 7 inteligencji opiera się na kryteriach: lokalizacja mózgowa, przypadki savantów i prodigies, historia ewolucyjna, wrażliwość na kodowanie symboliczne. Problem: mimo popularności w edukacji, teoria Gardnera budzi silny sprzeciw badaczy inteligencji. Podstawowy zarzut: 'inteligencje' Gardnera to zdolności lub talenty, a nie konstrukty poznawcze. Brak powtarzalnych wyników czynnikowych potwierdzających ich niezależność." },

{ id:513, block:5, source:"cwiczenia", level:2, topic:"Stronniczość testów i trafność ekologiczna",
  question:"Na czym polega stronniczość testów inteligencji (test bias) i czym jest trafność ekologiczna?",
  answers:[
    { text:"Stronniczość: test skonstruowany dla jednej populacji stosowany do innej (różnice w SES, etnii, płci, wykształceniu). Trafność ekologiczna (Sternberg): na ile sytuacja testowa odzwierciedla realne problemy życia codziennego", correct:true,
      fb:"✅ Nie ma testów w 100% sprawiedliwych kulturowo (culture fair) — są jedynie takie, w których czynnik kulturowy jest zminimalizowany (np. CFT Cattella). Sternberg: testy IQ są nieekologiczne — mierzą sztuczne zadania." },
    { text:"Stronniczość = celowe faworyzowanie określonych grup przez konstruktorów testów. Trafność = stopień korelacji między IQ a sukcesem akademickim", correct:false,
      fb:"❌ Stronniczość może być niezamierzona — wynika z próby standaryzacyjnej, nie z intencji. Trafność ekologiczna nie dotyczy korelacji z akademickimi wynikami (to trafność predykcyjna), lecz realizmu sytuacji testowej." },
    { text:"Trafność ekologiczna = wysoka korelacja testu IQ z sukcesem życiowym i zawodowym (r>0.5). Stronniczość to niska rzetelność testu w próbach niereprezentacyjnych", correct:false,
      fb:"❌ Korelacja IQ z sukcesem życiowym to trafność predykcyjna (zwykle r≈0.2–0.4). Trafność ekologiczna pyta o REALIZM sytuacji testowej, nie o korelacje. Stronniczość dotyczy stosowania testu do populacji poza jego normami." },
    { text:"Zarówno stronniczość jak i trafność ekologiczna są problemami wyłącznie dla testów grupowych — testy indywidualne (np. WAIS) są z definicji wolne od tych wad", correct:false,
      fb:"❌ WAIS i inne testy indywidualne też mają normy oparte na określonej populacji. Stronniczość kulturowa dotyczy treści zadań (np. odwołania do specyficznych kontekstów kulturowych), nie formy administracji testu." }
  ],
  hint:"Stronniczość = aplikacja do złej populacji; trafność ekologiczna = realizm sytuacji; CFT=culture fair.",
  lesson:"Stronniczość testów (test bias) to poważny problem etyczny i metodologiczny. Źródła stronniczości: treść zadań zakłada specyficzną wiedzę kulturową; normy oparte na jednorodnej próbie; instrukcje i język testu. Próby rozwiązania: testy neutralne kulturowo (CFT Cattella, Matryce Ravena) minimalizują, ale nie eliminują stronniczości. Trafność ekologiczna (Sternberg): testy IQ mierzą zdolność do rozwiązywania sztucznych, izolowanych zadań — a nie to, jak ludzie radzą sobie z realnymi problemami. To dlatego IQ słabo predykuje sukces życiowy poza akademickim." },

{ id:514, block:5, source:"cwiczenia", level:2, topic:"Podejście operacjonalistyczne i Boring",
  question:"Na czym polega podejście operacjonalistyczne Boringa (1923) do inteligencji i jakie są jego zalety i wady?",
  answers:[
    { text:"Boring: 'inteligencja jest tym, co mierzą testy inteligencji'. Zaleta: operacyjna precyzja, przydatność w nauce i konstrukcji testów. Wada: tautologiczna, nie przybliża do rozumienia istoty inteligencji", correct:true,
      fb:"✅ Podejście Boringa jest pragmatyczne, ale kolistym rozumowaniem. Test mierzy to, co autor uważa za inteligentne — a źródłem testów są prywatne koncepcje konstruktorów. Neisser (1979): inteligencja to pojęcie naturalne, nie naukowe." },
    { text:"Boring zaproponował definicję biologiczną: inteligencja = szybkość przewodzenia nerwowego mierzona EEG. To podejście neuronalne, nie operacjonalistyczne", correct:false,
      fb:"❌ Szybkość przewodzenia nerwowego to podejście Galvana/Jensena (1998). Boring (1923) — 'inteligencja jest tym, co mierzą testy' — to definicja przez pomiar (operacjonalistyczna), nie przez biologię." },
    { text:"Neisser (1979) rozwinął podejście Boringa, definiując inteligencję jako zbiór naturalnych kategorii z prototypem — to poprawiona wersja operacjonalizmu", correct:false,
      fb:"❌ Neisser zaproponował ALTERNATYWĘ dla operacjonalizmu: inteligencja to pojęcie naturalne (funkcjonujące w obiegu społecznym), definiowane przez podobieństwo do prototypu. Nie 'rozwijał' Boringa — kwestionował go." },
    { text:"Zaleta podejścia Boringa to wysoka trafność ekologiczna testów IQ — odpowiada na pytanie, jak ludzie radzą sobie w rzeczywistości", correct:false,
      fb:"❌ Operacjonalizm Boringa pomija trafność ekologiczną — Sternberg krytykuje właśnie testy IQ za jej brak. Boring skupił się na operacyjnej definowalności, a nie na tym, czy testy odzwierciedlają realne funkcjonowanie." }
  ],
  hint:"Boring 1923; tautologia; prywatne koncepcje konstruktorów; Neisser jako alternatywa.",
  lesson:"Boring (1923) zaproponował definicję operacjonalistyczną w odpowiedzi na niemożność uzgodnienia teoretycznej definicji inteligencji. Logika: skoro psychologowie nie mogą się zgodzić co do istoty inteligencji, przynajmniej operacyjnie możemy powiedzieć, że mierzymy to, co mierzy dany test. Wada: tautologia — test mierzy prywatną koncepcję inteligencji jego autora. Neisser (1979) zaproponował alternatywę: inteligencja jako pojęcie naturalne z prototypem (najbardziej idealny przykład inteligentnej osoby) — nie wymaga ścisłej definicji." },

{ id:515, block:5, source:"cwiczenia", level:3, topic:"Myślenie dywergencyjne vs konwergencyjne",
  question:"Czym różni się myślenie DYWERGENCYJNE od KONWERGENCYJNEGO i dlaczego Guilford uznał to rozróżnienie za ważne?",
  answers:[
    { text:"Dywergencyjne: generowanie wielu różnych rozwiązań na podstawie posiadanej wiedzy (ważne w twórczości). Konwergencyjne: generowanie jednego poprawnego rozwiązania (mierzone w testach IQ). Guilford: testy IQ pomijają dywergencję", correct:true,
      fb:"✅ Guilford zwrócił uwagę, że testy IQ mierzą WYŁĄCZNIE myślenie konwergencyjne. To wyjaśnia, dlaczego osoby twórcze (wysokie myślenie dywergencyjne) mogą mieć przeciętne IQ — i vice versa." },
    { text:"Dywergencyjne: analiza logiczna i dedukcja (matematyka); konwergencyjne: synteza i generowanie nowych pomysłów (twórczość)", correct:false,
      fb:"❌ Odwrotnie. Konwergencyjne to analiza ku jednej odpowiedzi (matematyczne zadania z jednym rozwiązaniem). Dywergencyjne to generowanie WIELU rozwiązań (brainstorming, twórcze pisanie, wynalazczość)." },
    { text:"Oba typy myślenia są identyczne z Gf i Gc Cattella: dywergencyjne = Gf (wrodzone), konwergencyjne = Gc (nabyte)", correct:false,
      fb:"❌ To odrębne podziały. Gf/Gc dotyczy płynności vs skrystalizowania wiedzy. Myślenie dywergencyjne/konwergencyjne dotyczy liczby możliwych odpowiedzi — oba typy myślenia można wykonywać zarówno za pomocą Gf, jak i Gc." },
    { text:"Guilford wykazał, że dywergencja jest składnikiem czynnika g — osoby z wyższym g są zarówno konwergencyjne, jak i dywergencyjne", correct:false,
      fb:"❌ Guilford celowo ODDZIELIŁ dywergencję od g. Jego argument: korelacje między dywergencją a wynikami testów IQ są niskie. Twórcze jednostki nie muszą mieć wysokiego IQ — to kluczowy argument dla teorii inteligencji wielorakich i psychologii twórczości." }
  ],
  hint:"Dywergencyjne=wiele rozwiązań=twórczość; konwergencyjne=jedno=testy IQ; Guilford.",
  lesson:"Rozróżnienie Guilforda (1967) między myśleniem dywergencyjnym i konwergencyjnym miało rewolucyjne konsekwencje dla psychologii twórczości i edukacji. Myślenie konwergencyjne: mierzone przez testy IQ (jedno poprawne rozwiązanie). Myślenie dywergencyjne: mierzone przez testy twórczości (ile różnych zastosowań ma cegła? — AUT Test). Korelacja między IQ a twórczością: r≈0.2–0.4 — niska, co oznacza, że testy IQ NIE mierzą potencjału twórczego. To fundament całej psychologii twórczości (Block 8)." },

{ id:516, block:5, source:"cwiczenia", level:3, topic:"Inteligencja płynna — co mierzy",
  question:"Które z poniższych zadań NAJLEPIEJ mierzy inteligencję płynną (Gf) i dlaczego?",
  answers:[
    { text:"Matryce figuralne (np. Matryce Ravena): wykrywanie wzorca w układzie figur bez wiedzy kulturowej — mierzy Gf bo opiera się na RELACJACH, nie na treści wiedzy", correct:true,
      fb:"✅ Matryce Ravena to 'czysty' test Gf — każde zadanie to wykrycie reguły przekształcenia figur. Nie wymaga słownictwa ani wiedzy szkolnej. Dlatego jest 'culture fair' — minimalizuje bias kulturowy." },
    { text:"Test słownictwa (definicje rzadkich słów): mierzy Gf, bo wymaga abstrakcyjnego myślenia o znaczeniach", correct:false,
      fb:"❌ Test słownictwa mierzy Gc (inteligencję skrystalizowaną) — zależy od wcześniej nabytej wiedzy językowej. Gf to zdolność wnioskowania BEZ wiedzy. Testy słownikowe są kulturowo stronnicze." },
    { text:"Test pamięci: zapamiętanie listy 20 słów po jednym czytaniu — mierzy Gf jako pojemność układu nerwowego", correct:false,
      fb:"❌ Pamięć to odrębny czynnik w modelach czynnikowych (Gm/Gr u Cattella-Horna). Gf to zdolność do WNIOSKOWANIA i dostrzegania relacji, nie pojemność pamięci per se, choć pamięć robocza koreluje z Gf." },
    { text:"Test IQ Wechslera (WAIS): całościowy wynik pełni skali mierzy wyłącznie Gf, bo Gc jest mało istotna dla ogólnej inteligencji", correct:false,
      fb:"❌ WAIS mierzy ZARÓWNO Gf jak i Gc — zawiera podtesty werbalne (Gc) i wykonaniowe (Gf). Całościowy wynik (Full Scale IQ) to ważona średnia obu. Stąd WAIS jest mniej 'czysty' niż Matryce Ravena jako miara Gf." }
  ],
  hint:"Matryce figuralne; relacje bez wiedzy; culture fair; Cattell CFT podobnie.",
  lesson:"Gf mierzy się najlepiej zadaniami, które wymagają wnioskowania BEZ wiedzy dziedzinowej. Klasyczne narzędzia Gf: Matryce Ravena (1938) — figury geometryczne, reguły przekształceń. CFT Cattella — Neutralny Kulturowo Test Inteligencji. Zadania analogii z materiałem abstrakcyjnym. Testy Gf są najblizsze 'czystej' zdolności wnioskowania (= g w interpretacji Gustafssona, 1984). Dlatego właśnie Gf/Matryce korelują najwyżej z g i są używane jako 'czyste' miary inteligencji ogólnej." },

{ id:517, block:5, source:"cwiczenia", level:2, topic:"Neisser — inteligencja jako pojęcie naturalne",
  question:"Co Ulrich Neisser (1979) miał na myśli, mówiąc że inteligencja jest 'pojęciem naturalnym', a nie naukowym?",
  answers:[
    { text:"Pojęcie naturalne funkcjonuje w obiegu społecznym przed naukową definicją i jest zbudowane wokół PROTOTYPU (najlepszego egzemplarza). Nie wymaga ścisłej definicji — zaliczamy kogoś do 'inteligentnych' przez podobieństwo do prototypu", correct:true,
      fb:"✅ Rosch (1975) i teorie kategorii naturalnych: ptak → rudzik jest lepszym egzemplarzem niż struś. Analogicznie: 'inteligentna osoba' ma prototyp — i klasyfikujemy przez podobieństwo, nie przez kryteria konieczne i wystarczające." },
    { text:"Pojęcie naturalne to pojęcie zakorzenione w biologii ewolucyjnej — inteligencja jest 'naturalna', bo wyewoluowała u naczelnych", correct:false,
      fb:"❌ 'Naturalne' w sensie Neissera to pojęcie z języka potocznego (folk concept), nie biologiczne. Neisser nawiązał do psychologii kategorii (Rosch), nie do biologii ewolucyjnej." },
    { text:"Neisser twierdził, że inteligencja jest zjawiskiem naturalnym (biologicznym) i dlatego można ją mierzyć metodami neuronaukowymi bez definicji psychologicznej", correct:false,
      fb:"❌ To podejście neuronaukowe (np. szybkość przewodzenia nerwowego). Neisser (1979) miał na myśli coś zupełnie innego: pojęcia naturalne to konstrukty społeczne, a nie biologiczne — funkcjonują w kulturze, nie w laboratoriach neuronaukowych." },
    { text:"Neisser negował istnienie inteligencji jako konstruktu naukowego — twierdził, że jest ona wyłącznie wartością kulturową bez empirycznej podstawy", correct:false,
      fb:"❌ Neisser nie negował istnienia inteligencji — kwestionował KONIECZNOŚĆ precyzyjnej naukowej definicji. Pojęcia naturalne są użyteczne BEZ definicji. To pozycja pragmatyczna, nie eliminatywistyczna." }
  ],
  hint:"Rosch; pojęcie naturalne = z języka potocznego; prototyp; bez definicji koniecznej.",
  lesson:"Neisser (1979) zaproponował radykalne rozwiązanie 'sporu o definicję': po prostu nie definiujmy inteligencji naukowo! Inteligencja jest pojęciem naturalnym — jak ptak lub krzesło. Klasyfikujemy przez podobieństwo do prototypu (idealnie inteligentnej osoby), nie przez spełnienie kryteriów. Konsekwencja: 'inteligentna osoba' to ten, kto przypomina prototyp — ale prototypy różnią się między kulturami (np. w kulturach afrykańskich prototyp obejmuje mądrość społeczną, nie tylko szybkość myślenia)." },

{ id:518, block:5, source:"cwiczenia", level:3, topic:"Gf a wiek i Teoria Wkładu",
  question:"Jak zmienia się stosunek Gf do Gc w ciągu życia i czym jest Teoria Wkładu Cattella?",
  answers:[
    { text:"Gf spada po ~30. roku życia (straty neuronalne), Gc rośnie przez całe życie (akumulacja wiedzy). Teoria Wkładu: Gf jest 'inwestowana' w uczenie się → produkuje Gc. Relacja przyczynowa: Gf → Gc", correct:true,
      fb:"✅ Metafora ekonomiczna: Gf to kapitał (można nim inwestować), Gc to majątek zgromadzony (efekt inwestycji). Dlatego starsze osoby mogą być mądre (wysokie Gc) mimo obniżonej Gf." },
    { text:"Gf rośnie do starości (neuroplastyczność mózgu), a Gc spada po 65. roku życia (zapominanie kultury)", correct:false,
      fb:"❌ Odwrotnie. Gf spada po ~30. roku — to funkcja sprawności neuronalnej, która maleje. Gc rośnie przez całe życie, bo akumulacja wiedzy i doświadczeń jest kumulatywna (o ile brak demencji)." },
    { text:"Gf i Gc równolegle rosną do 25. roku, a następnie równolegle maleją — obie są przejawem jednego procesu starzenia neurologicznego", correct:false,
      fb:"❌ Ich trajektorie życiowe SĄ różne — to kluczowy argument za ich rozróżnieniem. Gdyby malały równolegle, nie byłoby powodu do ich rozdzielania. Właśnie rozbieżność trajektorii przekonała Cattella i Horna." },
    { text:"Gf jest stabilna przez całe życie; Gc spada gwałtownie po 80. roku — dlatego senioci mają wysokie Gf, a niskie Gc", correct:false,
      fb:"❌ Odwrotnie i błędnie. Gf spada systematycznie od ~30. roku. Gc jest bardziej odporna na starzenie. Głęboka demencja może obniżać Gc, ale jest to patologia, nie normatywne starzenie." }
  ],
  hint:"Gf spada od ~30; Gc rośnie; Teoria Wkładu = Gf inwestowana → Gc.",
  lesson:"Trajektorie rozwojowe Gf i Gc to jeden z największych wkładów Cattella do psychologii lifespan. Gf: odzwierciedla sprawność 'sprzętu' neuronalnego — maleje z wiekiem, accelerated przez choroby naczyniowe. Gc: odzwierciedla 'oprogramowanie' nabyte przez kulturę i edukację — rośnie do zaawansowanej starości. Teoria Wkładu (Investment Theory): Gf jest 'inwestowana' w procesy uczenia się (edukacja, doświadczenie) → tworzy Gc. Wysoka Gf we wczesności = lepszy start dla budowania Gc." },

{ id:519, block:5, source:"cwiczenia", level:2, topic:"Piaget — inteligencja jako zdolność",
  question:"Jak Piaget definiował inteligencję i dlaczego Boguszewska wskazuje na słabość tej definicji?",
  answers:[
    { text:"Piaget: inteligencja = zdolność rozwiązywania problemów. Słabość: definiuje przez PRZEJAW (zachowanie), nie przez ISTOTĘ — mówi o 'zachowaniu inteligentnym', nie o trwałej właściwości intelektualnej", correct:true,
      fb:"✅ Pułapka definicji przez przejaw: opisujemy kiedy inteligencja jest widoczna (przy rozwiązywaniu problemów), ale nie wyjaśniamy, czym jest inteligencja jako mechanizm czy właściwość." },
    { text:"Piaget: inteligencja = zdolność uczenia się = repertuar technik. Słabość: inteligencja tak rozumiana jest też zwierzęca, co deprecjonuje jej specyficznie ludzki charakter", correct:false,
      fb:"❌ To definicja Fergusona (nie Piageta). Ferguson rzeczywiście był krytykowany za nadmiernie szerokie ujęcie (inteligencja jako właściwość wszystkich uczących się organizmów). Piaget skupił się na problemach, nie uczeniu się." },
    { text:"Piaget: inteligencja = przystosowanie do nowych warunków przez wyzbywanie się starych nawyków. Słabość: zbyt ewolucyjna, ignoruje procesy poznawcze", correct:false,
      fb:"❌ To definicja Pitnera (nie Piageta). Pitner kładzie nacisk na adaptację i plastyczność nawyków. Piaget skupiał się na rozwiązywaniu problemów i opracował teorię etapów poznawczych (sensomotoryczny → formalnych operacji)." },
    { text:"Piaget: inteligencja = efektywność wykonywania zadań — mierzona przez czas i dokładność. Słabość: efektywność zależy też od temperamentu i motywacji", correct:false,
      fb:"❌ To definicja Tiepłowa (rosyjska szkoła, nie Piageta). Tiepłow był krytykowany za to, że efektywność zależy od czynników innych niż inteligencja (np. wytrzymałość z RTT). Piaget definiował przez rozwiązywanie problemów." }
  ],
  hint:"Piaget=rozwiązywanie problemów; przejaw nie istota; zachowanie inteligentne.",
  lesson:"Piaget (choć znany głównie z teorii stadialnej) definiował inteligencję przez jej PRZEJAW: zdolność rozwiązywania problemów. Krytyka (wskazana w materiałach Boguszewskiej): zamiast opisywać istotę inteligencji, opisujemy okoliczności jej manifestacji. Analogia: 'ptak to coś, co lata' — to opis zachowania ptaka, nie istoty ptactwa. Dlatego nowsze definicje (Nęcka, Gottfredson) starają się opisać MECHANIZM (relacje abstrakcyjne, metapoznanie) lub FUNKCJĘ (adaptacja), nie zachowanie." },

{ id:520, block:5, source:"cwiczenia", level:3, topic:"Inteligencja — definicja operacyjna Nęcki vs Gottfredson",
  question:"Czym różni się definicja Nęcki (2003) od definicji Gottfredson (1997) i co każda akcentuje?",
  answers:[
    { text:"Gottfredson (1997): definicja KONSENSUALNY — wylicza 5 zdolności ogólnych; szersza, opisowa. Nęcka (2003): definicja MECHANISTYCZNA — wskazuje 3 mechanizmy (relacje abstrakcyjne, doświadczenie, metapoznanie); węższa, procesowa", correct:true,
      fb:"✅ Gottfredson: co inteligencja POTRAFI (rozumowanie, planowanie...). Nęcka: JAK inteligencja działa (przez relacje abstrakcyjne + doświadczenie + kontrolę metacognitive). Obie są komplementarne." },
    { text:"Obie definicje są identyczne — opisują te same 5 składników innymi słowami", correct:false,
      fb:"❌ Są wyraźnie różne. Gottfredson wymienia zdolności (rozumowanie, planowanie, szybkość uczenia się). Nęcka wskazuje mechanizmy (relacje abstrakcyjne, metapoznanie). Gottfredson opisuje produkty, Nęcka — procesy." },
    { text:"Nęcka odrzuca definicję Gottfredson jako zbyt szeroką — krytykuje ją za włączenie szybkości uczenia się do inteligencji", correct:false,
      fb:"❌ Nie ma takiej polemiki w materiałach. Obie definicje są przedstawiane jako uzupełniające się. Nęcka nie jest krytykiem Gottfredson — tworzy własną teorię mechanizmów, a nie polemikę z konsensualną definicją." },
    { text:"Gottfredson definiuje inteligencję kulturowo (zależną od kontekstu), Nęcka — biologicznie (niezależną od kultury)", correct:false,
      fb:"❌ Gottfredson prezentuje KONSENSUS akademicki bez wyraźnego stanowiska w kwestii biologia/kultura. Nęcka bada MECHANIZMY kognitywne (uwaga, pamięć robocza) — które są biologiczne, ale Nęcka nie stawia tego jako centralnej tezy." }
  ],
  hint:"Gottfredson=zdolności (co); Nęcka=mechanizmy (jak); konsensus vs procesowe.",
  lesson:"Porównanie definicji Gottfredson i Nęcki ukazuje dwa podejścia do definiowania inteligencji. Gottfredson (definicja konsensualna): wylicza zdolności — co inteligencja umożliwia. Jest opisowa, ale nie wyjaśnia mechanizmu. Nęcka (definicja procesowa/FTI): wskazuje mechanizmy — jak inteligencja działa. Jest wyjaśniająca, ale węższa. Wzajemne uzupełnienie: Gottfredson odpowiada 'co to jest', Nęcka — 'jak to działa'. W psychologii różnic indywidualnych obie definicje są cytowane jako komplementarne." }

,

// ─────────────────────────────────────────────────────────────
// BLOK 6 — INTELIGENCJA EMOCJONALNA I INTELIGENCJE WIELORAKIE
// ─────────────────────────────────────────────────────────────

{ id:601, block:6, source:"cwiczenia", level:1, topic:"IE — definicja i twórcy",
  question:"Kto stworzył pojęcie inteligencji emocjonalnej (IE) i jak ją zdefiniowali Mayer i Salovey?",
  answers:[
    { text:"Salovey i Mayer (1990) — twórcy pojęcia; IE = zdolność rozpoznawania znaczenia emocji i ich związków, wyrażania, rozumienia i rozwiązywania problemów na ich podstawie. Goleman (1995) spopularyzował", correct:true,
      fb:"✅ Ważna kolejność: Salovey i Mayer STWORZYLI pojęcie (1990), Goleman JE SPOPULARYZOWAŁ (1995). Times 1995: 'minęła era IQ, liczy się iloraz emocjonalny'. Jednak Goleman znacznie rozszerzył i rozmył definicję." },
    { text:"Daniel Goleman (1995) stworzył pojęcie IE w książce 'Inteligencja Emocjonalna', definiując ją jako zdolność motywacji i wytrwałości w dążeniu do celu", correct:false,
      fb:"❌ Goleman spopularyzował IE, ale nie stworzył. Salovey i Mayer (1990) to pierwotni autorzy precyzyjnej definicji naukowej. Goleman włączył za dużo do IE (temperament, motywacja, sumienność) — stąd krytyka 'zlewu kuchennego'." },
    { text:"Howard Gardner (1983) wyróżnił IE jako ósmy rodzaj inteligencji wielorakiej, obok inteligencji muzycznej i kinestetycznej", correct:false,
      fb:"❌ Gardner wyróżnił inteligencję intrapersonalną i interpersonalną — bliskie IE, ale nie tożsame. IE Mayera-Saloveyego to odrębny konstrukt skupiający się na poznawczej obróbce emocji, a nie na ogólnych zdolnościach społecznych." },
    { text:"Matczak i Jaworowska (2008) stworzyły polską wersję IE, definiując ją jako rozumienie emocji własnych i cudzych, co jest identyczne z definicją Golimana", correct:false,
      fb:"❌ Matczak i Jaworowska adaptowały narzędzia pomiarowe IE w Polsce, nie tworzyły definicji. Goleman (nie 'Goliman') i Matczak różnią się zakresem — Matczak jest bliżej modelu Mayera-Saloveyego (zdolnościowego), nie Golemana." }
  ],
  hint:"Salovey+Mayer 1990=twórcy; Goleman 1995=popularyzacja; Times 1995.",
  lesson:"Historia IE: Salovey i Mayer (1990) jako pierwsi definiują IE jako grupę zdolności do poznawczej obróbki emocji. Goleman (1995) w bestsellerze 'Emotional Intelligence' spopularyzował pojęcie, ale zarazem rozmył je — włączając motywację, temperament, sumienność. Sternberg nazwał definicję Golemana 'zlewem kuchennym'. Efekt: rozczarowanie niską predyktywnością IQ w przewidywaniu sukcesu życiowego → wiara w IE jako remedium → ale modele mieszane (Goleman) nie mają wystarczającego zaplecza empirycznego." },

{ id:602, block:6, source:"cwiczenia", level:2, topic:"IE — cztery komponenty Mayera-Saloveyego",
  question:"Jakie są cztery komponenty IE w modelu hierarchicznym Mayera, Saloveyego i Caruso (1999)?",
  answers:[
    { text:"(1) Percepcja i wyrażanie emocji; (2) Asymilacja emocji (wspomaganie myślenia); (3) Rozumienie emocji; (4) Zarządzanie emocjami — ułożone hierarchicznie od najprostszego do najbardziej złożonego", correct:true,
      fb:"✅ Hierarchia: percepcja (czuję emocję) → asymilacja (emocja pomaga myśleć) → rozumienie (analizuję złożone stany) → zarządzanie (reguluję własne i cudze emocje). Każdy wyższy poziom wymaga niższych." },
    { text:"(1) Samoświadomość emocjonalna; (2) Motywacja wewnętrzna; (3) Empatia; (4) Zarządzanie relacjami — model Golemana (1995)", correct:false,
      fb:"❌ To składniki modelu GOLEMANA, nie Mayera-Saloveyego. Kluczowa różnica: Mayer-Salovey = model zdolnościowy (zdolności poznawcze dotyczące emocji). Goleman = model mieszany (zdolności + cechy osobowości + motywacja)." },
    { text:"(1) Inteligencja werbalna; (2) Inteligencja przestrzenna; (3) Inteligencja interpersonalna; (4) Inteligencja intrapersonalna — model Gardnera", correct:false,
      fb:"❌ To uproszczony opis inteligencji Gardnera, nie IE Mayera. Gardner używa pojęć inter- i intrapersonalnej inteligencji — bliskich IE, ale Gardner nie stworzył 4-komponentowego modelu IE." },
    { text:"(1) Percepcja emocji; (2) Regulacja emocji; (3) Rozumienie emocji; (4) Wyrażanie emocji — model Matczak (2006)", correct:false,
      fb:"❌ Matczak (2006) adaptowała podejście Mayera-Saloveyego, ale nie stworzyła samodzielnego 4-komponentowego modelu. Oryginalny model Mayer-Salovey-Caruso (MSC) to percepcja → asymilacja → rozumienie → zarządzanie." }
  ],
  hint:"Percepcja→Asymilacja→Rozumienie→Zarządzanie; hierarchia; MSC 1999.",
  lesson:"Model hierarchiczny MSC (Mayer-Salovey-Caruso, 1999): (1) Percepcja i wyrażanie — identyfikacja emocji u siebie, innych, w sztuce; rozróżnianie szczerych od udawanych. (2) Asymilacja — emocje nadają priorytety myśleniu; stymulują różne perspektywy; wspomagają pamięć. (3) Rozumienie — nazywanie emocji, rozumienie złożonych stanów (zakłopotanie = co to jest?), przewidywanie zmian emocjonalnych. (4) Zarządzanie — otwartość na emocje przyjemne i nieprzyjemne; świadome monitorowanie; panowanie nad emocjami własnymi i cudzymi." },

{ id:603, block:6, source:"cwiczenia", level:2, topic:"IE — krytyka Golemana",
  question:"Dlaczego krytycy zarzucają definicji Golemana zbyt szerokie ujęcie IE i co konkretnie Strelau mu zarzuca?",
  answers:[
    { text:"Goleman włącza do IE: motywację, temperament, talenty, samoregulację, empatię, sumienność — cechy, które da się sprowadzić do istniejących konstruktów osobowości i temperamentu; IE traci odrębność pojęciową", correct:true,
      fb:"✅ Sternberg: definicja Golemana to 'zlew kuchenny'. Strelau (2021): poprzez szerokie ujęcie IE ma charakter iluzoryczny — da się ją sprowadzić do cech osobowości lub temperamentu (np. sumienność = OCEAN)." },
    { text:"Goleman zbyt wąsko definiuje IE, ignorując percepcję emocji w sztuce i muzyce — co eliminuje ważne komponenty twórcze", correct:false,
      fb:"❌ Goleman jest krytykowany za zbyt SZEROKIE, nie wąskie ujęcie. Percepcja emocji w sztuce to element modelu Mayera-Saloveyego (komponent 1). Goleman idzie w kierunku zbyt szerokiej 'mieszaniny' cech." },
    { text:"Goleman ignoruje biologiczne podstawy IE — pomija struktury mózgowe (ciało migdałowate, kora przedczołowa) leżące u podstaw emocji", correct:false,
      fb:"❌ Biologiczne podstawy IE to osobny problem (brak konkluzywnych wniosków wg Strelau 2021). Główna krytyka Golemana to POJĘCIOWA rozmytość, nie brak biologicznego zakorzenienia." },
    { text:"Goleman błędnie twierdził, że IE pozwala przewidywać sukces życiowy lepiej niż IQ — a w rzeczywistości IQ lepiej przewiduje sukces zawodowy", correct:false,
      fb:"❌ To inna krytyka — dotycząca predykcji sukcesu (rozczarowanie było głównie motywacją do zainteresowania IE). Główna POJĘCIOWA krytyka Golemana: zbyt szerokie włączenie niezwiązanych cech." }
  ],
  hint:"'Zlew kuchenny' Sternberga; motywacja+temperament+sumienność w IE; Strelau 2021.",
  lesson:"Krytyka Golemana skupia się na dwóch aspektach. (1) POJĘCIOWYM: włączenie do IE motywacji, temperamentu, wytrwałości, empatii i sumienności sprawia, że IE 'wchłania' wiele istniejących konstruktów — traci odrębność. Strelau (2021): IE ma charakter iluzoryczny w tym ujęciu. (2) EMPIRYCZNYM: modele mieszane (jak Golemana) są trudne do operacjonalizacji i pomiaru. W odróżnieniu, zdolnościowy model MSC jest mierzalny (MSCEIT) i ma lepsze zaplecze empiryczne." },

{ id:604, block:6, source:"cwiczenia", level:2, topic:"IE — biologiczne podstawy i aleksytymia",
  question:"Co wiemy o biologicznych podstawach IE i czym jest aleksytymia?",
  answers:[
    { text:"Biologiczne podstawy IE: brak konkluzywnych wniosków — ustalenia są wieloznaczne lub sprzeczne. Aleksytymia: trudność w dostępie do własnych emocji; silny NEGATYWNY związek z IE; używana jako odwrócona miara IE", correct:true,
      fb:"✅ W odróżnieniu od g (h²≈50% genetyczna), IE w znacznie większym stopniu zależy od środowiska (wychowania). Aleksytymia to dosłownie 'brak słów na emocje' — niemożność nazwania własnych stanów emocjonalnych." },
    { text:"IE jest w 80% genetycznie zdeterminowana (podobnie jak g); biologiczne badania EEG pokazują jednoznacznie wyższe gamma u osób z wysoką IE", correct:false,
      fb:"❌ Strelau (2021) podkreśla, że w odróżnieniu od inteligencji ogólnej (h²≈50%), na IE w ZNACZNIE WIĘKSZYM STOPNIU mają wpływ czynniki środowiskowe (wychowawcze). Ustalenia neuronaukowe są niekonkluzywne." },
    { text:"Aleksytymia to synonim niskiej IE — oznacza brak wszelkich zdolności emocjonalnych, zarówno percepcji jak i zarządzania emocjami", correct:false,
      fb:"❌ Aleksytymia to specyficznie TRUDNOŚĆ W DOSTĘPIE do własnych emocji (i ich werbalizacji) — nie brak wszystkich zdolności emocjonalnych. Aleksytymia jest NEGATYWNĄ miarą IE (wyższy poziom aleksytymii → niższe IE)." },
    { text:"IE jest zlokalizowana w prawej półkuli mózgu — ciało migdałowate jest jedynym substratem neuronalnym; lezje prawostronnej kory = brak IE", correct:false,
      fb:"❌ Ustalenia neuronaukowe są wieloznaczne i sprzeczne — to dosłowny cytat z materiałów Boguszewskiej/Strelau (2021). Nie można twierdzić o jednej lokalizacji IE; zaangażowane są rozległe sieci neuronalne." }
  ],
  hint:"Środowisko>genetyka dla IE; aleksytymia=brak słów na emocje; odwrócona miara IE.",
  lesson:"Biologiczne podstawy IE pozostają niejasne — w odróżnieniu od g. Co wiadomo: nadopiekuńczość lub nadmierna surowość rodziców nie służy rozwojowi IE (Jaworowska, Matczak, 2008). Aleksytymia (gr. a-lexis-thymos = 'brak słów na nastrój') to konstrukt opisujący osoby mające problem z identyfikacją własnych stanów emocjonalnych. Związek z IE: silnie ujemny korelat. W badaniach aleksytymia służy jako odwrócona miara IE — im wyższa aleksytymia, tym prawdopodobnie niższa IE." },

{ id:605, block:6, source:"cwiczenia", level:2, topic:"Inteligencje wielorakie Gardnera — kryteria i wartość",
  question:"Na jakich KRYTERIACH Gardner oparł wyodrębnienie swoich inteligencji i dlaczego badacze inteligencji odmawiają tej teorii statusu naukowego?",
  answers:[
    { text:"Kryteria Gardnera: lokalizacja mózgowa, przypadki savantów/prodigies, historia ewolucyjna, systemy symboli. Zarzut: brak powtarzalnych wyników czynnikowych; wyodrębnione 'inteligencje' to zdolności specjalne lub talenty, nie konstrukty poznawcze", correct:true,
      fb:"✅ Zdolność można nazwać inteligencją (zdaniem krytyków) tylko gdy jej podłożem jest myślenie, rozwiązywanie problemów lub inne czynności poznawcze. Muzyczność czy kinestetyczność to talenty, nie inteligencja." },
    { text:"Gardner oparł swoją teorię na analizie czynnikowej wyników 50 różnych testów; zarzut badaczy to brak standaryzacji narzędzi pomiarowych", correct:false,
      fb:"❌ Gardner celowo ODRZUCIŁ analizę czynnikową — to jego świadomy wybór metodologiczny. Właśnie brak poparcia czynnikowego jest głównym zarzutem, nie brak narzędzi." },
    { text:"Teoria Gardnera ma silne zaplecze neuronaukowe; zarzut to brak danych longitudinalnych pokazujących stabilność inteligencji wielorakich w czasie", correct:false,
      fb:"❌ Zaplecze neuronaukowe teorii Gardnera jest kwestionowane (Sternberg, Jensen). Podstawowy zarzut to brak EMPIRYCZNEJ walidacji — brak powtarzalnych danych czynnikowych potwierdzających niezależność 7/8 inteligencji." },
    { text:"Teoria Gardnera jest w pełni zaakceptowana przez psychologów inteligencji, a kontrowersje dotyczą tylko klasyfikacji 8. inteligencji (przyrodniczej)", correct:false,
      fb:"❌ Wśród zawodowych badaczy inteligencji (psychometryki, kognitywistycy) teoria Gardnera 'budzi bardzo silny sprzeciw' — cytat z materiałów Boguszewskiej. Popularność w edukacji nie równa się akceptacji naukowej." }
  ],
  hint:"Lokalizacja mózgowa+savanty+ewolucja+symbole; brak analizy czynnikowej; talenty nie inteligencje.",
  lesson:"Gardner (1983) oparł teorię na biologicznych i kulturowych kryteriach: (1) specyficzna lokalizacja mózgowa; (2) przypadki savantów (niezwykła zdolność przy niskim IQ) i prodigies (cudowne dzieci); (3) historia ewolucyjna; (4) istnienie systemu symboli. Popularna w edukacji, ale bez mocnego zaplecza empirycznego. Krytycy: 'inteligencja muzyczna' to talent muzyczny — nie sposób wnioskowania. Brak dowodów na NIEZALEŻNOŚĆ 7/8 inteligencji (analiza czynnikowa potwierdzałaby korelacje między nimi = g)." },

{ id:606, block:6, source:"cwiczenia", level:3, topic:"IE jako zdolność vs mieszana — porównanie modeli",
  question:"Czym różnią się model ZDOLNOŚCIOWY (Mayer-Salovey) od MIESZANEGO (Goleman) w ujmowaniu IE?",
  answers:[
    { text:"Zdolnościowy: IE = zdolności poznawcze dotyczące emocji (mierzone testami maksymalnego wykonania). Mieszany: IE = zdolności + cechy osobowości + motywacja + temperament (mierzone kwestionariuszami samoopisu)", correct:true,
      fb:"✅ Kluczowe: model zdolnościowy → test wykonania (MSCEIT: wybierasz emocję na twarzy). Model mieszany → kwestionariusz samoopisu ('Potrafię regulować swoje emocje' = T/N). Samoopisy mierzą subiektywny obraz, nie rzeczywistą zdolność." },
    { text:"Model zdolnościowy mierzy IQ, model mieszany — EQ; oba są równie dobrymi predyktorami sukcesu życiowego", correct:false,
      fb:"❌ Model zdolnościowy mierzy zdolności emocjonalno-poznawcze, nie IQ. IQ i IE to odrębne konstrukty. Modele mieszane (Goleman) mają słabsze zaplecze empiryczne w predykcji sukcesu niż model MSC." },
    { text:"Różnica jest tylko terminologiczna — oba modele mierzą te same konstrukty, lecz używają innych nazw", correct:false,
      fb:"❌ To nie jest różnica terminologiczna — to fundamentalna różnica pojęciowa. Model zdolnościowy (Mayer) wyklucza z IE temperament i motywację; model mieszany (Goleman) je włącza. To różnica w definicji." },
    { text:"Model mieszany jest bardziej rzetelny empirycznie, bo uwzględnia więcej czynników predykujących zachowanie społeczne", correct:false,
      fb:"❌ Model mieszany jest mniej rzetelny empirycznie (Strelau, 2021). Włączając zbyt wiele różnych konstruktów, traci precyzję pomiarową. Model zdolnościowy (MSCEIT) jest bardziej operacjonalizowalny i mierzalny." }
  ],
  hint:"Zdolnościowy=test wykonania=MSCEIT; mieszany=kwestionariusz+osobowość+temperament.",
  lesson:"Podział na modele zdolnościowe i mieszane to kluczowe rozróżnienie w badaniach IE. Model zdolnościowy (MSC): IE = specyficzne zdolności poznawcze dotyczące emocji → mierzone testami wykonania (MSCEIT). Ma lepsze właściwości psychometryczne. Model mieszany (Goleman, Bar-On): IE = zdolności + cechy osobowości + motywacja → mierzone kwestionariuszami. Łatwiejszy w użyciu, ale mieszanie różnych konstruktów prowadzi do utraty precyzji pojęciowej." },

{ id:607, block:6, source:"cwiczenia", level:1, topic:"MSCEIT — budowa i gałęzie",
  question:"MSCEIT (Mayer-Salovey-Caruso Emotional Intelligence Test) składa się z czterech gałęzi. Co mierzy Gałąź 1 — Percepcja Emocji?",
  answers:[
    { text:"Zdolność do rozpoznawania emocji w twarzach, obrazach i melodiach — osoba wybiera, która emocja jest przedstawiona na fotografii twarzy lub obrazie abstrakcyjnym", correct:true,
      fb:"✅ Gałąź 1 (Percepcja) to najniższy, podstawowy poziom MSC. W teście: oglądasz twarz lub obraz i wybierasz spośród opcji: 'szczęście=45%, smutek=20%, gniew=10%...' Dokładność percepcji twarzy koreluje z empatią i trafnością społeczną." },
    { text:"Zdolność do regulowania własnych emocji — wybierasz strategię regulacji emocji najlepszą w danej sytuacji zawodowej", correct:false,
      fb:"❌ Regulacja emocji to Gałąź 4 (najwyższa, najtrudniejsza). Gałąź 1 to percepcja: czy potrafisz odczytać, co jest przedstawione na twarzy/obrazie? Regulacja wymaga bardziej złożonych operacji poznawczych." },
    { text:"Zdolność do rozumienia złożonych emocji — wiedza o tym, jak łączą się i przechodzą w siebie emocje podstawowe (np. pogarda = gniew + wstręt)", correct:false,
      fb:"❌ To opis Gałęzi 3 (Rozumienie emocji) — wiedza semantyczna o emocjach i ich kombinacjach. Gałąź 1 jest prostsza: percepcja = czy widzę emocję na twarzy?" },
    { text:"Zdolność do używania emocji do wspomagania myślenia — wiedza, które emocje sprzyjają kreatywności, a które analityczności", correct:false,
      fb:"❌ To opis Gałęzi 2 (Facylitacja emocjonalna — użycie emocji). Gałąź 1 jest bardziej podstawowa: percepcja = odczytywanie emocji ze środowiska (twarze, głos, muzyka, obrazy)." }
  ],
  hint:"G1=percepcja (twarze/obrazy), G2=facylitacja (emocje→myślenie), G3=rozumienie (semantyka), G4=regulacja.",
  lesson:"MSCEIT to test wykonania dla modelu MSC (Mayer-Salovey-Caruso, 2002). Składa się z 4 gałęzi odzwierciedlających hierarchię zdolności emocjonalnych: G1 Percepcja (odczytywanie emocji z twarzy, obrazów, muzyki), G2 Facylitacja (użycie emocji do wspomagania myślenia — np. smutek sprzyja analizie detalicznej), G3 Rozumienie (wiedza semantyczna o emocjach: jak się łączą, przechodzą w siebie, narastają), G4 Regulacja (zarządzanie emocjami własnymi i innych). Gałęzie są hierarchiczne: wyższe zakładają sprawność niższych. Odpowiedzi scorowane metodą konsensusową lub ekspercką." },

{ id:608, block:6, source:"cwiczenia", level:2, topic:"MSCEIT — gałąź 2 i 3",
  question:"Co ilustruje Gałąź 2 (Facylitacja emocjonalna) i Gałąź 3 (Rozumienie emocji) w MSCEIT?",
  answers:[
    { text:"G2 (Facylitacja): emocje wspomagają poznanie — np. smutek sprzyja analitycznym zadaniom, radość — twórczym; G3 (Rozumienie): wiedza semantyczna — np. pogarda = gniew + wstręt, wzruszenie może przekształcić się w smutek", correct:true,
      fb:"✅ Facylitacja = emocje jako narzędzie myślenia. Rozumienie = słownik emocji: widzę, że ta osoba odczuwa X, bo X to kombinacja Y+Z. Oba wymagają integracji wiedzy emocjonalnej z procesami poznawczymi." },
    { text:"G2: zdolność do udawania emocji w celu manipulacji — teatralność; G3: zdolność do oceniania cudzych emocji jako adekwatnych lub nieadekwatnych do sytuacji", correct:false,
      fb:"❌ Udawanie emocji i ocena adekwatności to koncepcje spoza modelu MSC. G2 dotyczy rzeczywistego wpływu emocji na procesy poznawcze (uwaga, pamięć, kreatywność). G3 to wiedza semantyczna o strukturze emocji." },
    { text:"G2: rozpoznawanie emocji z tonu głosu i gestów; G3: przewidywanie, jakie emocje wywoła dane zachowanie u innych osób", correct:false,
      fb:"❌ Rozpoznawanie emocji z głosu/gestów to rozszerzona G1 (percepcja). G2 dotyczy tego, jak emocje modulują myślenie (np. lęk zwęża uwagę, radość ją poszerza). G3 to wiedza o łączeniu się emocji, nie przewidywanie cudzych reakcji." },
    { text:"G2: regulacja własnych emocji podczas stresu; G3: umiejętność oceniania własnej inteligencji emocjonalnej metodą samoopisu", correct:false,
      fb:"❌ Regulacja = G4 (najwyższa gałąź). Samoopis nie należy do modelu zdolnościowego MSC — wręcz przeciwnie, MSCEIT powstał, bo samoocena IE jest subiektywna i mało trafna. G2 i G3 to procesy poznawczo-emocjonalne, nie samoocena." }
  ],
  hint:"G2=emocje modulują poznanie (smutek→analityczność, radość→kreatywność); G3=semantyka emocji (pogarda=gniew+wstręt).",
  lesson:"Gałąź 2 Facylitacji emocjonalnej (MSCEIT) bada, czy osoba potrafi użyć emocji do wspomagania myślenia. Np. lekki smutek może sprzyjać precyzyjnemu analizowaniu, zaś entuzjazm — myśleniu dywergencyjnemu. W zadaniach testowych: 'Jaką emocję odczuwałbyś, żeby lepiej wykonać zadanie X?'. Gałąź 3 Rozumienia emocji to wiedza semantyczna: emocje podstawowe (Ekman), ich kombinacje (pogarda = gniew + wstręt), sekwencje (niechęć → wstręt → odraza przy rosnącym natężeniu), jak emocje przechodzą w siebie w czasie. Obie gałęzie wymagają wiedzy emocjonalnej, ale G2 — jej zastosowania, G3 — jej posiadania." },

{ id:609, block:6, source:"cwiczenia", level:2, topic:"IE — predykcja sukcesu",
  question:"Jak modele zdolnościowy (MSC) i mieszany (Goleman) różnią się co do predykcji sukcesu życiowego i zawodowego?",
  answers:[
    { text:"Model MSC: IE przewiduje sukces w zawodach wymagających pracy emocjonalnej (nauczyciel, terapeuta, menedżer) ponad kontrolę g; model Golemana: twierdzenia o 'IE odpowiada za 80% sukcesu' są empirycznie nieudokumentowane", correct:true,
      fb:"✅ Goleman popularnonaukowe twierdzenia '80% sukcesu' są mocno krytykowane (Locke 2005, Strelau 2021). Model MSC wykazuje przyrostową trafność predykcyjną w zawodach emocjonalnych ponad IQ, ale efekty są umiarkowane (r ≈ 0,2–0,3)." },
    { text:"Oba modele są równie skuteczne w przewidywaniu sukcesu; różnią się jedynie metodologią pomiaru, nie siłą efektów", correct:false,
      fb:"❌ Modele nie są równie skuteczne w sensie empirycznym. Model Golemana ma słabsze dowody empiryczne na predykcję sukcesu. Model MSC ma bardziej rzetelne dane, choć efekty są umiarkowane. Różnica nie sprowadza się jedynie do metodologii pomiaru." },
    { text:"Model MSC lepiej przewiduje wyniki akademickie (GPA) niż IQ, co świadczy o jego przewadze nad klasycznymi testami inteligencji", correct:false,
      fb:"❌ IQ (g) pozostaje silniejszym predyktorem GPA niż IE. IE mierzona MSCEIT ma przyrostową trafność ponad IQ głównie w kontekstach społecznych (relacje, satysfakcja z życia, efektywność w pracy z ludźmi), nie w predykcji wyników akademickich." },
    { text:"Model Golemana jest lepszy dla organizacji, bo uwzględnia motywację i samoregulację; model MSC nadaje się tylko do badań laboratoryjnych", correct:false,
      fb:"❌ Model Golemana jest popularny w HR/organizacjach właśnie ze względu na szeroką definicję, ale to prowadzi do rozmycia konstruktu. Model MSC (MSCEIT) jest stosowany w badaniach klinicznych, organizacyjnych i edukacyjnych — nie tylko laboratoryjnych." }
  ],
  hint:"MSC: umiarkowana predykcja zawodów emocjonalnych; Goleman '80%' = nieudokumentowane.",
  lesson:"Trafność predykcyjna IE zależy od modelu i domeny. Model zdolnościowy (MSCEIT): IE wykazuje przyrostową trafność ponad IQ w obszarach: satysfakcja z relacji, radzenie sobie ze stresem, efektywność w zawodach wymagających pracy emocjonalnej (nauczyciel, pielęgniarka, terapeuta). Efekty umiarkowane (r≈0,2–0,3). Model Golemana: słabsze dowody empiryczne, częste mieszanie IE z sumiennością i ugodowością z Wielkiej Piątki. Twierdzenie '80% sukcesu zawodowego to IE' — brak replikacji (krytyka Locke'a 2005). Wniosek: IE jest realnym konstruktem, ale nie zastępuje IQ ani osobowości — uzupełnia je." },

{ id:610, block:6, source:"cwiczenia", level:2, topic:"IE a aleksytymia — definicja i pomiar",
  question:"Czym jest aleksytymia i jakie narzędzie służy do jej pomiaru?",
  answers:[
    { text:"Aleksytymia (gr. 'brak słów na emocje') = trudność w identyfikowaniu i opisywaniu własnych uczuć, ubóstwo wyobraźni, zorientowanie na zewnętrzne fakty zamiast wewnętrzne przeżycia. Mierzona TAS-20 (Toronto Alexithymia Scale, 20 itemów, 3 podskale)", correct:true,
      fb:"✅ TAS-20 podskale: (1) Trudność Identyfikowania Uczuć (np. 'Jestem skołowany/a moimi emocjami'), (2) Trudność Opisywania Uczuć, (3) Zewnętrznie Zorientowany Styl Myślenia. Aleksytymia to biegun przeciwny wysokiej IE; koreluje z zaburzeniami psychosomatycznymi." },
    { text:"Aleksytymia = choroba psychiczna charakteryzująca się brakiem emocji (afekt płaski); mierzona MMPI-2 podskalą depresji", correct:false,
      fb:"❌ Aleksytymia to nie choroba, lecz cecha osobowości/styl przetwarzania informacji emocjonalnych. Afekt płaski (schizofrenia) to coś innego — brak wyrażania emocji. Aleksytymia = trudność w identyfikowaniu i werbalizacji wewnętrznych stanów. MMPI-2 nie mierzy aleksytymii — służy do diagnozowania psychopatologii." },
    { text:"Aleksytymia = nadwrażliwość emocjonalna — osoba odczuwa emocje zbyt intensywnie i nie może ich kontrolować. Mierzona EQ-i Bar-Ona", correct:false,
      fb:"❌ Nadwrażliwość emocjonalna to przeciwieństwo aleksytymii. Aleksytymia = zbyt słaby dostęp do emocji (nie za silny). EQ-i Bar-Ona mierzy 'mieszaną' IE — nie jest narzędziem specyficznym dla aleksytymii. TAS-20 jest narzędziem do oceny aleksytymii." },
    { text:"Aleksytymia = wysoka reaktywność emocjonalna połączona z niską regulacją — pojęcie tożsame z neurotyzmem (N) w Wielkiej Piątce", correct:false,
      fb:"❌ Aleksytymia i neurotyzm korelują umiarkowanie, ale to różne konstrukty. Neurotyzm = tendencja do negatywnych emocji. Aleksytymia = ubóstwo introspekcji emocjonalnej (trudność w identyfikowaniu i nazywaniu emocji). Można być neurotykiem z wysoką introspek­cją emocjonalną." }
  ],
  hint:"Aleksytymia=brak słów na emocje, TAS-20: Identyfikacja+Opis+Styl zewnętrzny.",
  lesson:"Aleksytymia (Sifneos, 1973; gr. a- + thymia + lexis) to trudność w identyfikowaniu i opisywaniu własnych uczuć, ubóstwo wyobraźni fantazjowania, zewnętrznie zorientowany styl myślenia (skupienie na faktach, nie przeżyciach). TAS-20 (Bagby et al., 1994) — 20 itemów, 3 podskale: (1) Trudność Identyfikowania Uczuć, (2) Trudność Opisywania Uczuć (dla innych), (3) Zewnętrznie Zorientowany Styl Myślenia. Aleksytymia koreluje z zaburzeniami psychosomatycznymi, depresją, zaburzeniami lękowymi. W kontekście IE: aleksytymia = biegun niskiej zdolności percepcji i rozumienia emocji (G1, G3 MSCEIT)." },

{ id:611, block:6, source:"cwiczenia", level:3, topic:"IE a Wielka Piątka — nakładanie się konstruktów",
  question:"Dlaczego krytycy twierdzą, że 'mieszana IE' Golemana nie jest odrębnym konstruktem, lecz kombinacją znanych wymiarów osobowości?",
  answers:[
    { text:"Modele mieszane (Goleman, Bar-On) włączają do IE konstrukty takie jak: niska neurotyczność, wysoka ugodowość, sumienność, optymizm — które są już mierzone przez Wielką Piątkę; 'mieszana IE' jest zatem redundantna wobec NEO-PI-R", correct:true,
      fb:"✅ Kluczowa krytyka: Goleman włącza do IE empatię (=ugodowość), motywację (=sumienność), samoregulację (=niska neurotyczność). To cechy z Wielkiej Piątki, nie nowy konstrukt. Davies et al. (1998): korelacje EQ-i z N, A, C są bardzo wysokie — co sugeruje brak unikalności." },
    { text:"Modele mieszane są krytykowane, bo mierzą IE gorszą metodą (samoopis), ale wykazują pełną niezależność od Wielkiej Piątki i mierzą coś rzeczywiście nowego", correct:false,
      fb:"❌ Modele mieszane NIE wykazują pełnej niezależności od Wielkiej Piątki — wręcz przeciwnie. Wysokie korelacje z N, A, C to główny argument za redundancją. Problem nie jest tylko metodologiczny (samoopis), ale konceptualny: IE mieszana = cechy osobowości pod nową nazwą." },
    { text:"Modele mieszane są krytykowane, bo pomijają komponenty biologiczne IE — hormony i neuroplastyczność ciała migdałowatego; bez biologii IE nie można mierzyć", correct:false,
      fb:"❌ Brak uwzględnienia biologii to nie główna krytyka modeli mieszanych. Krytyka koncentruje się na nakładaniu się z istniejącymi konstruktami osobowości (Wielka Piątka) i na problemach z trafnością pomiarową. Biologia jest ważna dla rozumienia IE, nie dla jej operacjonalizacji w testach." },
    { text:"Goleman jest krytykowany za zbyt wąską definicję IE — jego model pomija inteligencję społeczną i inteligencję praktyczną Sternberga", correct:false,
      fb:"❌ Goleman jest krytykowany za zbyt SZEROKĄ definicję IE, nie zbyt wąską. Włączając motywację, sumienność, empatię, optymizm — traci precyzję. Inteligencja praktyczna Sternberga to odrębny konstrukt — nie jest pomijana przez Golemana, po prostu należy do innej teorii." }
  ],
  hint:"Mieszana IE = niska N + wysoka A + sumienność = konstrukty z Wielkiej Piątki → redundancja.",
  lesson:"Krytyka modeli mieszanych IE (Goleman, Bar-On) skoncentrowana jest na problemie redundancji wobec Wielkiej Piątki. Goleman definiuje IE jako: samoświadomość (↔niska N), samoregulacja (↔niska N, wysoka C), motywacja (↔C, sumienność), empatia (↔A, ugodowość), umiejętności społeczne (↔A, E). Każdy z tych elementów koreluje silnie z wymiarami NEO-PI-R. Davies et al. (1998) w metaanalizie: EQ-i (Bar-On) jest statystycznie w dużym stopniu redundantny wobec N i A. Wniosek: 'mieszana IE' może nie dodawać nowej informacji diagnostycznej ponad Wielką Piątkę. Model zdolnościowy MSC jest mniej redundantny — koreluje z g na poziomie r≈0,3 i ma unikalną wariancję." },

{ id:612, block:6, source:"cwiczenia", level:2, topic:"Inteligencje wielorakie — 8 typów Gardnera",
  question:"Teoria Inteligencji Wielorakich Gardnera (1983, 'Frames of Mind') wyróżnia pierwotnie 7, a później 8 inteligencji. Które z poniższych zestawów jest kompletny i poprawny?",
  answers:[
    { text:"Językowa, logiczno-matematyczna, przestrzenna, muzyczna, cielesno-kinestetyczna, interpersonalna, intrapersonalna + (8.) przyrodnicza (naturalistyczna, 1999)", correct:true,
      fb:"✅ 8 inteligencji Gardnera (pierwsze 7 z 1983, ósma — przyrodnicza — dodana w 1999). Gardner rozważał też: egzystencjalną (duchową), ale nie włączył jej oficjalnie. Każda z tych inteligencji ma odrębne biologiczne podłoże (dowody z neuropsychologii)." },
    { text:"Językowa, logiczno-matematyczna, przestrzenna, muzyczna, cielesno-kinestetyczna, interpersonalna, intrapersonalna + emocjonalna", correct:false,
      fb:"❌ Gardner nie wyróżnił inteligencji emocjonalnej jako osobnej kategorii. Salovey i Mayer (1990) odwołali się do inteligencji interpersonalnej i intrapersonalnej Gardnera jako punktu wyjścia dla IE, ale Gardner sam nie używał tego terminu. Ósma inteligencja = przyrodnicza (naturalistyczna)." },
    { text:"Językowa, logiczna, wizualna, muzyczna, kinetyczna, emocjonalna, społeczna, duchowa", correct:false,
      fb:"❌ To nieprecyzyjne nazwy i niepoprawna lista. Gardner używa: 'językowa' (nie wizualna = przestrzenna), 'cielesno-kinestetyczna' (nie kinetyczna), 'interpersonalna/intrapersonalna' (nie 'emocjonalna/społeczna'). Duchowa nie jest oficjalnie zatwierdzona przez Gardnera." },
    { text:"Językowa, logiczno-matematyczna, przestrzenna, muzyczna, motoryczna, empatyczna, refleksyjna, przyrodnicza", correct:false,
      fb:"❌ Gardner nie używa terminów 'motoryczna', 'empatyczna', 'refleksyjna'. Poprawne nazwy: cielesno-kinestetyczna (nie motoryczna), interpersonalna (nie empatyczna), intrapersonalna (nie refleksyjna). Ważne są oryginalne terminy, bo są precyzyjnie zdefiniowane." }
  ],
  hint:"7 oryginalnych (1983) + przyrodnicza (1999) = 8. Nie ma 'emocjonalnej'.",
  lesson:"Howard Gardner (1983) zaproponował teorię inteligencji wielorakich (MI theory) jako krytykę tradycyjnego, jednowymiarowego IQ. Oryginalne 7 inteligencji: (1) Językowa (leksykalna, narracyjna), (2) Logiczno-matematyczna, (3) Przestrzenna (wizualizacja, orientacja), (4) Muzyczna (rytm, melodia, harmonia), (5) Cielesno-kinestetyczna (kontrola ciała, ruch), (6) Interpersonalna (rozumienie innych), (7) Intrapersonalna (rozumienie siebie). W 1999 Gardner dodał: (8) Przyrodniczą (klasyfikacja organizmów, wrażliwość na świat natury). Kryteria wyodrębniania inteligencji: izolacja przez uszkodzenia mózgu, istnienie jednostek wyjątkowych (sawanci, prodigy), możliwość odkodowania, historia ewolucyjna, psychologiczna odrębność, badania eksperymentalne, kodowanie w systemie symbolicznym." },

{ id:613, block:6, source:"cwiczenia", level:3, topic:"Krytyka teorii inteligencji wielorakich Gardnera",
  question:"Jakie są główne zarzuty stawiane teorii MI Gardnera przez psychologów i psychometyków?",
  answers:[
    { text:"Brak testów do pomiaru MI (nie ma wystandaryzowanych narzędzi), słabe dowody na niezależność inteligencji (korelują ze sobą), Gardner miesza inteligencję z talentem i osobowością, teoria jest niefalsyfikowalna", correct:true,
      fb:"✅ Kluczowe zarzuty: (1) brak pomiaru — jak zmierzyć inteligencję muzyczną? (2) korelacje między MI = dowód na czynnik g; (3) 'inteligencja cielesna' = sprawność motoryczna/talent; (4) Gardner sam przyznał, że wybór kryterium 'inteligencja' jest częściowo arbitralny — dlaczego nie 'talent'?" },
    { text:"Teoria MI jest zbyt redukcjonistyczna — sprowadza wszystkie formy poznania do 8 kategorii, ignorując nieskończoną złożoność ludzkich zdolności", correct:false,
      fb:"❌ Zarzut jest odwrotny: Gardner jest krytykowany za NADMIERNĄ szerokość, nie redukcjonizm. Mnożenie kategorii ('talenty' → 'inteligencje') bez rygorystycznych kryteriów to problem proliferacji, nie redukcji. Gardner rozważa też inne inteligencje (duchową), co wskazuje na ekspansję, nie zawężenie." },
    { text:"Teoria MI jest zbyt mocno zakorzeniona w biologii (neuropsychologii) i ignoruje środowiskowe uwarunkowania zdolności", correct:false,
      fb:"❌ Wręcz przeciwnie: Gardner używa neuropsychologii (izolacja przez uszkodzenia mózgu) jako ARGUMENTU na rzecz teorii, nie jako jej słabości. Zarzuty dotyczą raczej braku rygorystycznych testów empirycznych i nazbyt szerokiego użycia terminu 'inteligencja'." },
    { text:"Teoria MI zakłada stałość inteligencji i ignoruje plastyczność — co jest niezgodne z wynikami badań nad uczeniem się i treningiem", correct:false,
      fb:"❌ Gardner nie twierdzi, że inteligencje są niezmienne. Wręcz przeciwnie — teoria MI jest entuzjastycznie stosowana w edukacji (różne style uczenia się). Krytyka dotyczy braku operacjonalizacji i mieszania zdolności z cechami osobowości, nie założeń o plastyczności." }
  ],
  hint:"Krytyka: brak testów, korelacje (→g), mieszanie z talentem, niefalsyfikowalność.",
  lesson:"Teoria Inteligencji Wielorakich Gardnera jest popularna w edukacji, ale spotyka się z poważną krytyką naukową. Główne zarzuty (Waterhouse 2006, Klein 1997, Strelau 2001): (1) Brak pomiaru: nie istnieją wystandaryzowane testy MI — jak mierzyć inteligencję muzyczną niezależnie od talentu i doświadczenia? (2) Korelacje: badania pokazują, że różne 'inteligencje' Gardnera korelują ze sobą pozytywnie — sugerując istnienie czynnika g (Visser 2006). (3) Pojęciowe rozmycie: Gardner mieszy 'inteligencję' z 'talentem', 'zdolnościami', 'kompetencjami' i cechami osobowości. (4) Popularność pedagogiczna ≠ trafność naukowa: mimo braku solidnych dowodów, teoria szeroko stosowana w szkołach. Gardner sam przyznał, że decyzja, by nazywać wyróżniane zdolności 'inteligencjami', miała charakter retoryczny." },

{ id:614, block:6, source:"cwiczenia", level:2, topic:"IE — historia pojęcia i twórcy",
  question:"Jakie jest chronologiczne pierwszeństwo pojęcia 'inteligencja emocjonalna' — kto go użył jako pierwszy i kiedy?",
  answers:[
    { text:"Pojęcie 'inteligencja emocjonalna' jako pierwsi użyli Salovey i Mayer (1990) w artykule 'Emotional Intelligence' w piśmie Imagination, Cognition and Personality. Goleman spopularyzował je w 1995 r. w bestselerze dla szerokiej publiczności", correct:true,
      fb:"✅ Salovey & Mayer 1990 = pierwsza naukowa definicja. Goleman 1995 = popularyzacja i rozszerzenie na szeroką publiczność. Ważne: Payne (1985) użył terminu 'emotional intelligence' w nieopublikowanej rozprawie doktorskiej, ale bez operacjonalizacji naukowej — Salovey-Mayer mają pierwszeństwo w literaturze naukowej." },
    { text:"Goleman (1995) jako pierwszy wprowadził pojęcie IE w swojej książce 'Inteligencja emocjonalna'; Salovey i Mayer dopiero potem opracowali naukowy model", correct:false,
      fb:"❌ Chronologia jest odwrócona. Salovey i Mayer (1990) opublikowali naukowy model w recenzowanym czasopiśmie 5 lat przed bestsellerem Golemana. Goleman zaczerpnął pojęcie z ich pracy i znacząco rozszerzył jego znaczenie (co jest źródłem krytyki)." },
    { text:"Thorndike (1920) jako pierwszy wprowadził pojęcie IE, definiując 'inteligencję społeczną' jako zdolność do rozumienia i kierowania ludźmi; Salovey i Mayer rozwinęli tę ideę", correct:false,
      fb:"❌ Thorndike (1920) wprowadził pojęcie INTELIGENCJI SPOŁECZNEJ (nie emocjonalnej), którą zdefiniował jako zdolność rozumienia i kierowania ludźmi oraz działania w sytuacjach społecznych. To bliskie, ale nie tożsame z IE. Termin 'emotional intelligence' pochodzi z 1990 (Salovey-Mayer) lub 1985 (Payne, niepublikowana)." },
    { text:"Gardner (1983) jako pierwszy użył terminu 'inteligencja emocjonalna', opisując inteligencję interpersonalną i intrapersonalną w 'Frames of Mind'", correct:false,
      fb:"❌ Gardner użył terminów 'interpersonalna' i 'intrapersonalna', nie 'emocjonalna'. To Salovey i Mayer (1990) odwołali się do tych kategorii Gardnera jako inspiracji, ale sami stworzyli nowe pojęcie 'emotional intelligence' z precyzyjną definicją." }
  ],
  hint:"Salovey-Mayer (1990) = naukowe pierwszeństwo; Goleman (1995) = popularyzacja.",
  lesson:"Historia pojęcia IE: Thorndike (1920) — inteligencja społeczna (poprzednik). Gardner (1983) — inteligencje interpersonalna i intrapersonalna (inspiracja). Payne (1985) — użycie terminu 'emotional intelligence' w niepublikowanej pracy doktorskiej. Salovey & Mayer (1990) — pierwszy naukowy artykuł definiujący IE jako zdolność do monitorowania własnych i cudzych uczuć, różnicowania między nimi i używania tej informacji do kierowania myśleniem i działaniem. Mayer, DiPaolo & Salovey (1990) — pierwsza hierarchia komponentów IE. Goleman (1995) — bestseller 'Emotional Intelligence: Why It Can Matter More Than IQ' — popularyzacja, ale rozszerzenie definicji poza granice naukowego konstruktu. Mayer, Salovey & Caruso (2002) — MSCEIT jako operacjonalizacja modelu MSC." },

{ id:615, block:6, source:"cwiczenia", level:3, topic:"IE — rozwój w ciągu życia",
  question:"Jak zmienia się inteligencja emocjonalna (IE) w modelu MSC w trakcie rozwoju od dzieciństwa do dorosłości?",
  answers:[
    { text:"IE w modelu MSC wzrasta wraz z wiekiem i doświadczeniem — szczególnie G3 (rozumienie) i G4 (regulacja), które wymagają wiedzy emocjonalnej zdobytej przez lata; dzieci lepiej wypadają jedynie w G1 (percepcja) w porównaniu z dorosłymi o niskiej IE", correct:true,
      fb:"✅ Badania Mayera: dorośli osiągają wyższe wyniki na MSCEIT niż nastolatkowie, którzy wypadają lepiej niż dzieci. Wyższy wiek i edukacja emocjonalna = wyższe G3 i G4. Percepcja emocji (G1) jest najbardziej biologicznie zakorzeniona i dojrzewa wcześniej." },
    { text:"IE jest stała przez całe życie — jest zdolnością wrodzoną jak IQ, nie podlega uczeniu się; jedyna zmiana to stopniowe pogarszanie się IE po 60. roku życia", correct:false,
      fb:"❌ IE nie jest stała jak 'wrodzone IQ' — można ją rozwijać, szczególnie G3 (rozumienie słownictwa emocjonalnego) i G4 (strategie regulacji). W badaniach MSCEIT wyniki rosną z wiekiem do dorosłości. Po 60. r.ż. dane są mieszane — percepcja emocji może słabnąć, ale rozumienie i regulacja mogą być stabilne." },
    { text:"IE jest najwyższa w dzieciństwie (dzieci są bardziej autentyczne emocjonalnie), a maleje wraz z socjalizacją i wyuczoną kontrolą emocjonalną w dorosłości", correct:false,
      fb:"❌ To intuicyjne, ale empirycznie błędne. Autentyczność emocjonalna ≠ IE. Dzieci mają niższe wyniki na MSCEIT niż dorośli, bo IE wymaga wiedzy, doświadczenia i zdolności refleksji, które rozwijają się z wiekiem. Socjalizacja wzbogaca IE, nie ją niszczy." },
    { text:"IE wzrasta z wiekiem tylko u kobiet; u mężczyzn pozostaje na stałym poziomie od wczesnej dorosłości, co wynika z różnic biologicznych w ciałach migdałowatych", correct:false,
      fb:"❌ Badania MSCEIT pokazują, że kobiety osiągają wyższe wyniki niż mężczyźni (efekt płci), ale IE wzrasta z wiekiem u obu płci. Różnica płciowa nie jest interpretowana jako niezmienność IE u mężczyzn — wszyscy poprawiają wyniki, różnica jest w poziomie wyjściowym i końcowym." }
  ],
  hint:"IE rośnie z wiekiem (G3,G4 najbardziej); kobiety>mężczyźni w MSCEIT; dzieci<nastolatkowie<dorośli.",
  lesson:"Rozwój IE w modelu MSC: badania przekrojowe i podłużne (Mayer et al.) wskazują na wzrost wyników MSCEIT z wiekiem. Dzieci < nastolatkowie < dorośli w zakresie rozumienia i regulacji emocji. Gałąź 1 (percepcja) dojrzewa wcześniej i jest mniej podatna na trening. Gałęzie 3 i 4 (rozumienie, regulacja) rozwijają się przez całe życie wraz z nabywaniem słownictwa emocjonalnego, doświadczeń i strategii radzenia sobie. Różnice płci: kobiety osiągają wyższe średnie wyniki MSCEIT niż mężczyźni — wyjaśniane różnicami w socjalizacji emocjonalnej (dziewczynki zachęcane do rozmów o uczuciach). Edukacja formalna koreluje z wyższą IE. Programy SEL (Social-Emotional Learning) w szkołach wykazują skuteczność w podnoszeniu IE dzieci." },

{ id:616, block:6, source:"cwiczenia", level:2, topic:"Bar-On EQ-i — model mieszany IE",
  question:"Co mierzy kwestionariusz EQ-i Bar-Ona i czym różni się od MSCEIT?",
  answers:[
    { text:"EQ-i (Bar-On, 1997) mierzy 'emocjonalne i społeczne kompetencje' w 5 obszarach (intrapersonalny, interpersonalny, radzenie sobie ze stresem, adaptowalność, ogólny nastrój) — jest kwestionariuszem samoopisu, w odróżnieniu od MSCEIT, który jest testem wykonania", correct:true,
      fb:"✅ EQ-i = samoopis ('Rozumiem emocje innych' — T/N). MSCEIT = test wykonania (rozpoznajesz emocję na twarzy). Oba mierzą 'IE', ale różne aspekty. EQ-i bardziej nakłada się na osobowość (Wielka Piątka), MSCEIT ma więcej unikalnej wariancji poza osobowością." },
    { text:"EQ-i i MSCEIT mierzą dokładnie to samo, bo obydwa opierają się na modelu MSC Mayera-Salovey-Caruso; EQ-i jest krótszą wersją MSCEIT dla celów praktycznych", correct:false,
      fb:"❌ EQ-i (Bar-On) i MSCEIT (Mayer-Salovey-Caruso) to zupełnie inne narzędzia oparte na różnych modelach teoretycznych. EQ-i opiera się na modelu mieszanym Bar-Ona, MSCEIT — na zdolnościowym modelu MSC. Nie są wersjami tego samego testu." },
    { text:"EQ-i mierzy wyłącznie inteligencję intrapersonalną (samoświadomość), podczas gdy MSCEIT obejmuje zarówno aspekty intra- jak i interpersonalne", correct:false,
      fb:"❌ EQ-i ma 5 szerokich skal, w tym interpersonalną (empatia, relacje). MSCEIT obejmuje emocje własne i cudze (G1 percepcja twarzy innych). Oba narzędzia uwzględniają aspekty interpersonalne i intrapersonalne — różnią się metodą pomiaru i modelem teoretycznym." },
    { text:"EQ-i jest testem opartym na obserwacji behawioralnej (inne osoby oceniają badanego), a MSCEIT — na projekcji (odpowiedzi na obrazy niejednoznaczne)", correct:false,
      fb:"❌ EQ-i to kwestionariusz samoopisu (badany ocenia siebie), nie obserwacja zewnętrzna. Istnieją wersje 360° EQ-i (ocena przez innych), ale standardowa forma to samoopis. MSCEIT nie jest testem projekcyjnym — ma obiektywnie scorowane odpowiedzi (konsensus ekspertów)." }
  ],
  hint:"EQ-i=samoopis, 5 obszarów (mieszany model Bar-Ona); MSCEIT=test wykonania (model MSC).",
  lesson:"EQ-i (Emotional Quotient Inventory, Bar-On, 1997) to 133-itemowy kwestionariusz samoopisu mierzący 'inteligencję emocjonalną i społeczną' w 5 obszarach: (1) Intrapersonalny (samoświadomość emocjonalna, asertywność, szacunek do siebie, samorealizacja, niezależność), (2) Interpersonalny (empatia, odpowiedzialność społeczna, relacje interpersonalne), (3) Radzenie sobie ze stresem (tolerancja stresu, kontrola impulsów), (4) Adaptowalność (testowanie rzeczywistości, elastyczność, rozwiązywanie problemów), (5) Ogólny nastrój (optymizm, szczęście). Główna różnica od MSCEIT: EQ-i = subiektywna samoocena (podatna na efekty społeczne pożądalności), MSCEIT = obiektywne zadania (percepujesz emocję lub nie). EQ-i koreluje silnie z N i A z Wielkiej Piątki — krytyka redundancji." },

{ id:617, block:6, source:"cwiczenia", level:2, topic:"IE a biologiczne podłoże — ciało migdałowate",
  question:"Jaką rolę odgrywa ciało migdałowate (amygdala) w inteligencji emocjonalnej według badań neuropsychologicznych?",
  answers:[
    { text:"Ciało migdałowate odpowiada za błyskawiczne przetwarzanie bodźców emocjonalnych (szczególnie zagrożenia) — uszkodzenie amygdali zaburza percepcję emocji w twarzach (G1 MSC) i regulację emocjonalną (G4 MSC)", correct:true,
      fb:"✅ Pacjenci z obustronnym uszkodzeniem ciała migdałowatego (syndrom Klüvera-Bucy'ego, pacjentka S.M. Damasia) mają trudności z rozpoznawaniem strachu na twarzach i ocenianiem zagrożeń społecznych — bezpośredni dowód na biologiczne podłoże percepcji emocji (G1 MSC)." },
    { text:"Ciało migdałowate kontroluje wyłącznie emocje negatywne (strach, gniew) — uszkodzenie powoduje brak strachu, ale nie wpływa na rozpoznawanie radości i miłości", correct:false,
      fb:"❌ Amygdala przetwarza szeroki zakres emocji, choć szczególnie aktywna jest przy strachu i zagrożeniu. Badania wskazują, że uszkodzenie amygdali zaburza percepcję różnych emocji — strach jest najbardziej podatny, ale nie jedyny. Ciało migdałowate uczestniczy też w przetwarzaniu nagród (emocje pozytywne)." },
    { text:"Ciało migdałowate odpowiada wyłącznie za IQ emocjonalne — jego rozmiar koreluje bezpośrednio z wynikami MSCEIT, niezależnie od doświadczeń życiowych", correct:false,
      fb:"❌ Objętość amygdali koreluje z niektórymi aspektami społecznego poznania, ale nie bezpośrednio z wynikami MSCEIT. Neuroplastyczność oznacza, że doświadczenia (traumatyczne i pozytywne) zmieniają strukturę amygdali. Jeden wynik korelacyjny nie dowodzi, że rozmiar determinuje IE." },
    { text:"Ciało migdałowate nie odgrywa roli w IE — odpowiada wyłącznie za pamięć deklaratywną; za emocje odpowiedzialna jest wyłącznie kora przedczołowa", correct:false,
      fb:"❌ Błąd anatomiczny. Pamięć deklaratywna to hipokamp. Ciało migdałowate = pamięć emocjonalna (warunkowanie strachu) i szybkie przetwarzanie bodźców emocjonalnych. Kora przedczołowa (OFC, VMPFC) odpowiada za regulację emocji (G4 MSC). Oba obszary współpracują w procesach emocjonalnych." }
  ],
  hint:"Amygdala: percepcja strachu na twarzach (G1); uszkodzenie → brak rozpoznawania zagrożeń (S.M. Damasio).",
  lesson:"Neuropsychologiczne podstawy IE. Ciało migdałowate (amygdala): błyskawiczne przetwarzanie emocjonalnych bodźców, szczególnie zagrożeń — tzw. 'droga dolna' (LeDoux: wzgórze → amygdala, bez kory). Uszkodzenie amygdali zaburza percepcję emocji na twarzach (G1 MSC), szczególnie strach. Pacjentka S.M. (Damasio): obustronne uszkodzenie amygdali → niemożność identyfikacji strachu, brak intuicji społecznej zagrożenia. Kora przedczołowa (VMPFC, OFC): regulacja emocji, podejmowanie decyzji emocjonalnych — odpowiada za G4 MSC. Wentromedialny uszkodzenie → 'somatic marker hypothesis' Damasia: decyzje bez emocjonalnego znacznikowania = złe decyzje. Gyrus obręczy (ACC): monitorowanie konfliktów emocjonalnych. IE ma solidne podłoże neuronalne, co wspiera model zdolnościowy MSC." },

{ id:618, block:6, source:"cwiczenia", level:3, topic:"IE w miejscu pracy i przywództwo",
  question:"Jakie są empiryczne dowody na związek IE z efektywnością zawodową i przywództwem?",
  answers:[
    { text:"Meta-analizy (O'Boyle et al. 2011) wykazały, że IE przewiduje efektywność zawodową ponad kontrolę inteligencji i Wielkiej Piątki — szczególnie silnie w zawodach wymagających pracy emocjonalnej; efekt jest umiarkowany (r≈0,24)", correct:true,
      fb:"✅ O'Boyle et al. (2011) — meta-analiza 65 badań: IE wyjaśnia dodatkowe 5,6% wariancji efektywności pracy ponad g i Wielką Piątkę. Efekty silniejsze w zawodach emocjonalnych (sprzedaż, obsługa klienta, pielęgniarstwo) niż technicznych. Model zdolnościowy (MSCEIT) > mieszany w predykcji zachowań relacyjnych." },
    { text:"IE jest silniejszym predyktorem sukcesu zawodowego niż IQ we wszystkich branżach; wynik MSCEIT powyżej 110 gwarantuje awans zawodowy niezależnie od specjalizacji", correct:false,
      fb:"❌ IQ pozostaje silniejszym predyktorem w złożonych zawodach wymagających analitycznego myślenia. IE przewyższa IQ jedynie w zawodach emocjonalnych. Nie istnieje 'próg' MSCEIT gwarantujący awans — efekty są probabilistyczne, nie deterministyczne." },
    { text:"Badania nad przywództwem wykazały, że IE nie koreluje z efektywnością lidera — ważniejsza jest inteligencja analityczna (g) i sumienność (C z Wielkiej Piątki)", correct:false,
      fb:"❌ Badania (np. Côté & Miners 2006) wykazują, że IE koreluje z efektywnością przywódców, szczególnie transformacyjnego stylu przywództwa. Efekty są umiarkowane, ale istotne. IE nie zastępuje g, ale je uzupełnia — liderzy potrzebują obu." },
    { text:"IE jest predyktorem sukcesu wyłącznie w kulturach kolektywistycznych (Azja, Afryka); w kulturach indywidualistycznych (Zachód) nie wykazuje trafności predykcyjnej", correct:false,
      fb:"❌ Brak takiego spójnego podziału w badaniach. IE jest badana i wykazuje trafność predykcyjną w różnych kulturach, choć normy emocjonalne i ekspresja emocji różnią się kulturowo. Nie ma dowodów na całkowity brak trafności IE w kulturach indywidualistycznych." }
  ],
  hint:"O'Boyle 2011: IE →+5,6% wariancji ponad g+Piątka; silniej w zawodach emocjonalnych.",
  lesson:"Trafność predykcyjna IE w pracy. Meta-analiza O'Boyle et al. (2011, Journal of Organizational Behavior) — 65 badań, N>10 000: IE wyjaśnia przyrostową wariancję efektywności zawodowej (5,6%) ponad IQ i Wielką Piątkę. Efekty silniejsze dla: pracy emocjonalnej (nauczyciel, pielęgniarka, sprzedaż) niż zawodów technicznych. Przywództwo transformacyjne: korelacja IE z oceną efektywności liderów (r≈0,24). Côté & Miners (2006): IE ważniejsza dla pracowników o niższym IQ — kompensacja zdolności poznawczych przez zdolności emocjonalne. Ograniczenia: większość badań oparta na samoocenie IE (modele mieszane) — nadmiar wariancji wspólnej z predyktorem. Badania z MSCEIT dają mniejsze, ale bardziej rzetelne efekty." },

{ id:619, block:6, source:"cwiczenia", level:2, topic:"Inteligencja społeczna — historia i związek z IE",
  question:"Jak inteligencja społeczna (Thorndike 1920) ma się do inteligencji emocjonalnej (Salovey-Mayer 1990) — czy to ten sam konstrukt?",
  answers:[
    { text:"Inteligencja społeczna (IS) i IE to powiązane, ale odrębne konstrukty: IS = zdolność rozumienia i kierowania ludźmi w sytuacjach społecznych (wiedza o regułach społecznych); IE = zdolności emocjonalne (percepcja, regulacja emocji). IE jest węższa i bardziej operacjonalizowalna niż IS", correct:true,
      fb:"✅ Thorndike (1920) zdefiniował IS bardzo szeroko: 'zdolność do rozumienia mężczyzn, kobiet, chłopców i dziewcząt — do działania mądrze w relacjach ludzkich'. IE wyewoluowała z koncepcji IS i inteligencji intrapersonalnej Gardnera, ale jest bardziej precyzyjnie zdefiniowana przez skupienie na emocjach." },
    { text:"Inteligencja społeczna i IE to synonimy — Thorndike jako pierwszy opisał IE pod inną nazwą; Salovey i Mayer jedynie zmienili terminologię i dodali narzędzie pomiarowe", correct:false,
      fb:"❌ To nie synonimy — IS Thorndike'a obejmuje wiedzę o regułach społecznych, zdolności komunikacyjne i rozumienie motywacji ludzkich, nie tylko emocje. IE skupia się specyficznie na zdolnościach emocjonalnych (percepcja, facylitacja, rozumienie, regulacja emocji). Zakres i operacjonalizacja są różne." },
    { text:"Inteligencja społeczna jest częścią składową IE — stanowi jej 'piątą gałąź' obok czterech gałęzi MSC; Mayer-Salovey uwzględnili ją w MSCEIT jako zadania interakcji społecznych", correct:false,
      fb:"❌ MSCEIT ma 4 gałęzie, nie 5 — i nie obejmuje oddzielnej 'gałęzi społecznej'. IS to szerszy konstrukt, z którego IE wyewoluowała jako węższa specjalizacja. IS i IE to równoległe, powiązane konstrukty, nie hierarchiczne." },
    { text:"Inteligencja społeczna jest bardziej naukowo rygorystycznym konstruktem niż IE, bo Thorndike opracował wystandaryzowane testy IS; IE nadal nie ma dobrego narzędzia pomiaru", correct:false,
      fb:"❌ Odwrotnie: IS Thorndike'a miała ogromne trudności z operacjonalizacją — korelowała z IQ werbalnym i długo nie udawało się jej zmierzyć niezależnie od g. MSCEIT dla IE jest lepiej wystandaryzowanym narzędziem niż historyczne testy IS. Brak precyzyjnych narzędzi IS to historyczny problem tego konstruktu." }
  ],
  hint:"IS (Thorndike 1920)=szeroka, trudno mierzalna; IE (Salovey-Mayer 1990)=węższa, skupiona na emocjach, operacjonalizowalna.",
  lesson:"Historia konstruktów społeczno-emocjonalnych: Thorndike (1920) — inteligencja społeczna jako 'zdolność rozumienia i mądrego postępowania z ludźmi' — bardzo szeroka definicja, trudna do operacjonalizacji (korelowała z werbalnym IQ). Moss & Hunt (1927) — pierwsze próby pomiaru IS. Gardner (1983) — inteligencje interpersonalna i intrapersonalna jako wyróżnione typy zdolności. Salovey & Mayer (1990) — IE jako precyzyjnie zdefiniowany podzbiór IS, skupiony na emocjach: percepcja, facylitacja, rozumienie, regulacja. Związek IS-IE: IE jest operacjonalizacją emocjonalnej części IS. IS obejmuje szerzej: wiedza o normach, komunikacja, rozwiązywanie konfliktów. Oba konstrukty korelują umiarkowanie (r≈0,3–0,5 zależnie od miar)." },

{ id:620, block:6, source:"cwiczenia", level:3, topic:"IE — krytyka Locke'a i stanowisko naukowe",
  question:"Jakie są główne argumenty krytyków IE jako konstruktu naukowego (Locke 2005, Waterhouse 2006)?",
  answers:[
    { text:"Zarzuty: (1) IE mieszana jest zbędna pojęciowo (=cechy osobowości); (2) twierdzenia o IE jako predyktorze sukcesu są wyolbrzymione i niereplikowane; (3) nie istnieje spójne naukowe uzasadnienie dla wyróżniania IE jako osobnej inteligencji", correct:true,
      fb:"✅ Locke (2005) twierdził, że IE to 'pseudokoncepcja' — nie spełnia kryteriów inteligencji (nie pozwala przewidywać niczego ponad g i osobowość). Waterhouse (2006): brak replikacji twierdzeń Golemana, problem z definicją. Obrona MSC: model zdolnościowy ma lepsze dowody niż mieszany." },
    { text:"Krytycy twierdzą, że IE jest niemierzalna w zasadzie, bo emocje są zawsze subiektywne — nie można ustalić 'prawidłowej' odpowiedzi w zadaniach emocjonalnych", correct:false,
      fb:"❌ To był pierwotny zarzut, ale MSCEIT go rozwiązuje: odpowiedzi są scorowane metodą konsensusową (co większość ekspertów wybrała) lub ekspercką (co eksperci od emocji wskazują). Korelacje między metodami scorowania są wysokie. Subiektywność emocji nie uniemożliwia obiektywnego pomiaru zdolności emocjonalnych." },
    { text:"Krytycy IE kwestionują wyłącznie model Mayera-Salovey-Caruso, uznając model Golemana za bardziej naukowo wartościowy ze względu na szerokość definicji", correct:false,
      fb:"❌ Jest odwrotnie. W środowisku naukowym model MSC (Mayer-Salovey-Caruso) jest uznawany za bardziej rzetelny niż model Golemana. Krytyka Locke'a i Waterhouse dotyczy głównie popularnonaukowych twierdzeń Golemana i modeli mieszanych. Model zdolnościowy MSC jest bardziej akceptowany akademicko." },
    { text:"Krytycy IE domagają się, by IE włączyć do modelu czynnikowego g jako jeden z czynników grupowych (jak fluencja słowna czy wzrokowo-przestrzenna) zamiast traktować ją jako osobną inteligencję", correct:false,
      fb:"❌ To propozycja teoretyczna niektórych badaczy (MacCann et al. 2014 sugeruje IE jako zasób wiedzy emocjonalnej podobny do wiedzy skrystalizowanej), ale nie jest to główna krytyka IE. Główne zarzuty: redundancja wobec Wielkiej Piątki, wyolbrzymione twierdzenia predykcyjne, problemy z definicją." }
  ],
  hint:"Locke 2005: IE=pseudokoncepcja; Waterhouse: brak replikacji; MSC lepiej ugruntowany niż Goleman.",
  lesson:"Debata naukowa o IE. Główne zarzuty krytyczne (Locke 2005, Waterhouse 2006, Strelau 2021): (1) Pojęciowa redundancja: mieszana IE = stara wino w nowych butelkach (cechy osobowości, czynnik g). (2) Wyolbrzymione twierdzenia: 'IE odpowiada za 80% sukcesu' (Goleman) — brak replikacji. (3) Proliferacja testów: dziesiątki kwestionariuszy 'IE' mierzą różne rzeczy — brak spójności pola. Obrona modelu MSC (Mayer, Salovey, Caruso): (1) MSCEIT ma zadowalające właściwości psychometryczne (rzetelność, trafność). (2) Model zdolnościowy koreluje z g (r≈0,3) i ma unikalną wariancję. (3) Przyrostowa trafność w zawodach emocjonalnych. Konsensus akademicki: IE jako konstrukt zdolnościowy (MSC) — uzasadniony naukowo; IE jako model mieszany (Goleman) — problematyczny. Nie jest to 'superkonstrukt' zastępujący IQ i osobowość." },

// ─────────────────────────────────────────────────────────────
// BLOK 7 — STYLE POZNAWCZE
// ─────────────────────────────────────────────────────────────

{ id:701, block:7, source:"cwiczenia", level:1, topic:"Definicja stylu poznawczego",
  question:"Jak definiuje styl poznawczy Matczak (2001) i czym styl różni się od strategii i od inteligencji?",
  answers:[
    { text:"Matczak (2001): styl = preferowany sposób funkcjonowania poznawczego, odpowiadający indywidualnym potrzebom — wybierany spontanicznie, bez przymusu. Styl ≠ strategia (strategia to celowa metoda). Styl ≠ inteligencja (nie dotyczy poziomu, lecz formy)", correct:true,
      fb:"✅ Kluczowe: styl jest DWUBIEGUNOWY i nie podlega wartościowaniu — oba bieguny mają zalety. Inteligencja ma kierunek (więcej = lepiej). Strategia jest celowa i zmienna. Styl — spontaniczny i względnie stały." },
    { text:"Styl poznawczy = zdolność do przetwarzania informacji — jest tożsamy z inteligencją płynną (Gf), bo obie zależą od sprawności procesów poznawczych", correct:false,
      fb:"❌ Styl ≠ inteligencja. Najważniejsza różnica: zdolności podlegają wartościowaniu (wyższe IQ = lepiej), style — NIE. Styl to SPOSÓB (forma), nie poziom (efektywność). Choć Z-N od pola koreluje z Gf, nie są tożsame." },
    { text:"Styl = strategia kognitywna — to planowe, celowe podejście do rozwiązywania problemów, które można świadomie modyfikować", correct:false,
      fb:"❌ Strategia jest celowa i zmienna — świadomie dobierasz metodę. Styl jest spontaniczny i względnie stały. Gdy są wyraźne instrukcje, osoba może porzucić swój styl i zastosować inną strategię — ale domyślnie wraca do swojego stylu." },
    { text:"Style poznawcze to cechy temperamentu w domenie poznawczej — są w pełni biologicznie zdeterminowane i niezmienne przez całe życie", correct:false,
      fb:"❌ Niektórzy badacze łączą style z temperamentem, ale nie są w pełni biologicznie zdeterminowane ani niezmienne. Style leżą NA POGRANICZU osobowości i inteligencji — nie należą w pełni do żadnej z tych domen." }
  ],
  hint:"Preferowany+spontaniczny+bez przymusu; dwubiegunowy; bez wartościowania; nie inteligencja.",
  lesson:"Styl poznawczy (Allison & Hayes, 2012): preferowany przez jednostkę sposób zbierania, przetwarzania i oceny danych — wpływa na to, jak skanujemy środowisko, organizujemy informacje i tworzymy modele umysłowe. Cechy stylów poznawczych: (1) dotyczą formy (nie treści) — niezależne od dziedziny. (2) wymiary o szerokim zasięgu (holistyczne). (3) względna stałość czasowa i sytuacyjna. (4) DWUBIEGUNOWOŚĆ — oba bieguny są adaptacyjne w różnych kontekstach. (5) brak wartościowania — to fundamentalna różnica od zdolności." },

{ id:702, block:7, source:"cwiczenia", level:1, topic:"Witkin — zależność/niezależność od pola",
  question:"Na czym polega wymiar Zależność–Niezależność od pola (Z-N) Witkina (1968) i jak się go mierzy?",
  answers:[
    { text:"Z od pola: globalne spostrzeganie, części 'stopione' w całość. N od pola: analityczne spostrzeganie, 'przełamywanie' pola, wyodrębnianie części. Mierzy się Testem Ukrytych Figur (EFT, Witkin 1971): czas wyszukiwania prostej figury w złożonym wzorze", correct:true,
      fb:"✅ Badania wyjściowe: percepcja pionu w przestrzeni (test Pręta i Ramy). EFT: wysoka N → szybkie wyodrębnienie prostej figury ze złożonej całości. Niezależność od modalności: podobne wyniki dla wzroku, słuchu i dotyku." },
    { text:"Z od pola = myślenie indukcyjne; N od pola = myślenie dedukcyjne. Mierzy się testem MFF (Matching Familiar Figures) Kagana", correct:false,
      fb:"❌ MFF (Kagan) mierzy REFLEKSYJNOŚĆ-IMPULSYWNOŚĆ — inny wymiar stylu poznawczego. EFT (Witkin) mierzy Z-N od pola. Indukcja/dedukcja to typy wnioskowania, nie wymiar stylu poznawczego Witkina." },
    { text:"Z od pola = wysoka inteligencja płynna; N od pola = wysoka inteligencja skrystalizowana. Witkin rozumiał Z-N jako biologiczny przejaw zdolności", correct:false,
      fb:"❌ Z-N od pola koreluje z Gf (r=0.4–0.6), ale nie jest jej tożsame. Ważne: brak korelacji z Gc (WAIS werbalny). Witkin uważał Z-N za styl (nie zdolność) — komponent szerszego wymiaru osobowości zróżnicowania psychologicznego." },
    { text:"Z od pola = tendencja do szczegółowego analizowania. N od pola = tendencja do myślenia globalnego, 'z lotu ptaka'. Test: sortowanie kategorii pojęciowych", correct:false,
      fb:"❌ Odwrotnie! Niezależność od pola (N) = analityczne, wyodrębniające spostrzeganie. Zależność od pola (Z) = globalne, integrujące. To częsty błąd — 'niezależny' nie oznacza 'ogólnikowy', lecz 'niezależny od kontekstu percepcyjnego'." }
  ],
  hint:"Z=globalne; N=analityczne; EFT=czas wyodrębnienia figury; r=0.4-0.6 z Gf.",
  lesson:"Witkin (1968) wychodził od badań percepcji pionu w przestrzeni (Test Pręta i Ramy). Osoby Z od pola reagowały na kontekst (ramę) przy ocenie pionu; N od pola — na wewnętrzne sygnały (grawitacja). EFT (Embedded Figures Test, 1971): wyszukaj prostą figurę ukrytą w złożonym wzorze. Im szybciej → wyższa N od pola. Zmiany rozwojowe: Z-N tworzy odwróconą U z wiekiem — narasta do 17. roku, spada po 60. Płeć: kobiety bardziej Z od pola niż mężczyźni (od 8. roku życia)." },

{ id:703, block:7, source:"cwiczenia", level:2, topic:"Z-N od pola — korelaty społeczne i zawodowe",
  question:"Jakie różnice społeczne i zawodowe wynikają z wymiaru Z-N od pola Witkina?",
  answers:[
    { text:"Z od pola: więcej kontaktów społecznych, wrażliwość społeczna, lepsze zapamiętywanie twarzy, zainteresowania humanistyczne i zawody z kontaktem z ludźmi. N od pola: kompetencje przywódcze, lepsza manipulacja innymi, zainteresowania matematyczne/przyrodnicze, zawody inżynierskie", correct:true,
      fb:"✅ Paradoks: Z są bardziej społeczni i empatyczni, ale N — lepsi w wywieraniu wpływu. Słabsza artykulacja Ja u osób Z koreluje z potrzebą zewnętrznych wskazówek jako źródła samooceny." },
    { text:"N od pola: lepsze wyniki w zadaniach szkolnych i wyższy SES. Z od pola: gorsze wyniki i niższy SES — co dowodzi, że N jest 'lepszym' stylem", correct:false,
      fb:"❌ Styl poznawczy nie podlega wartościowaniu — to kluczowa zasada! Z i N od pola są adaptacyjne w różnych środowiskach. N lepiej radzi sobie w zadaniach restrukturyzacyjnych; Z — w zadaniach interpersonalnych i artystycznych." },
    { text:"Osoby Z od pola preferują zawody inżynierskie i architekturę, bo globalne spostrzeganie pomaga w projektowaniu przestrzeni", correct:false,
      fb:"❌ Odwrotnie. Architekturę preferują osoby N od pola (analityczne, matematyczne, przestrzenne). Z od pola preferują zawody z kontaktem z ludźmi (nauczanie, praca socjalna, handel)." },
    { text:"N od pola koreluje silnie ze stylem Z-N, więc praktycznie każda osoba N jest jednocześnie refleksywna, a każda Z — impulsywna", correct:false,
      fb:"❌ Z-N od pola (Witkin) i Refleksyjność-Impulsywność (Kagan) to ODRĘBNE wymiary stylu poznawczego. Korelują umiarkowanie, ale nie determinują się wzajemnie. Można być N i impulsywnym lub Z i refleksywnym." }
  ],
  hint:"Z=wrażliwość społeczna+twarze+humanistyka; N=przywództwo+manipulacja+ścisłe; nie wartościowanie.",
  lesson:"Witkin wykazał, że Z-N od pola to nie tylko zdolność percepcyjna — to 'poznawczy komponent szerszego wymiaru osobowości' (zróżnicowania psychologicznego Ja od nie-Ja). Z od pola: słabsza artykulacja Ja → potrzeba zewnętrznych wskazówek → intensywne życie społeczne → wrażliwość interpersonalna → zawody humanistyczne i społeczne. N od pola: silna artykulacja Ja → własne standardy → asertywność i manipulacja → zawody analityczne i techniczne. Ważne: obie grupy odnoszą sukcesy zawodowe — w odpowiednich dziedzinach." },

{ id:704, block:7, source:"cwiczenia", level:2, topic:"Z-N od pola — uwarunkowania",
  question:"Jakie są główne uwarunkowania Zależności–Niezależności od pola według badań Witkina?",
  answers:[
    { text:"(1) Środowiskowe: autokratyzm rodziców → Z od pola; szanowanie samodzielności → N od pola. (2) Biologiczne: osoby Z mają większą wrażliwość AUN i słabszą lateralizację. (3) Osobowościowe: Z-N jako komponent zróżnicowania psychologicznego Ja", correct:true,
      fb:"✅ Wychowanie jest kluczowe: autokratyczni rodzice (szczególnie matka w stosunku do syna) → ograniczenie samodzielności → Z od pola. Szanowanie autonomii → N od pola. To implikacja wychowawcza stylu." },
    { text:"Z-N od pola jest w 100% genetycznie zdeterminowana — wychowanie nie ma żadnego wpływu na jej kształtowanie", correct:false,
      fb:"❌ Witkin wykazał WPŁYW WYCHOWANIA na Z-N. Autokratyzm rodziców sprzyja Z od pola; szanowanie samodzielności — N od pola. Wychowanie współkształtuje styl, choć czynniki biologiczne też odgrywają rolę." },
    { text:"N od pola wiąże się z wyższym IQ i lepszym funkcjonowaniem szkolnym — dlatego szkoła automatycznie kształtuje niezależność od pola u wszystkich uczniów", correct:false,
      fb:"❌ Szkoła nie 'automatycznie' kształtuje N od pola. Korelacja N z Gf (r=0.4–0.6) nie oznacza tożsamości. Szkoła może faworyzować N w zadaniach analitycznych, ale wiele zadań szkolnych (np. praca grupowa) sprzyja Z od pola." },
    { text:"Z-N od pola jest stabilna od urodzenia i nie zmienia się do 18. roku życia — jest wrodzoną właściwością percepcji", correct:false,
      fb:"❌ Zmiany rozwojowe: Z-N od pola nasilanie się niezależności głównie MIĘDZY 10 A 17 r.ż. (nie stabilna). Po 60. roku nagły spadek N od pola. Wzorzec odwróconego U wyklucza czysto wrodzoną, niezmienną właściwość." }
  ],
  hint:"Autokratyzm=Z; samodzielność=N; AUN i lateralizacja; Ja/nie-Ja Witkin.",
  lesson:"Witkin zbadał uwarunkowania Z-N wielopoziomowo: (1) Środowiskowe/wychowawcze: autokratyzm rodziców ogranicza samodzielność dziecka → Z od pola. Szanowanie autonomii sprzyja N od pola. Wpływ matki na syna szczególnie silny. (2) Biologiczne: osoby Z = większa wrażliwość autonomicznego układu nerwowego na zagrożenia; słaba lub nieustalona lateralizacja (osoby 'obustronne'). (3) Osobowościowe/strukturalne: Witkin rozumiał Z-N jako percepcyjny aspekt szerszego wymiaru 'zróżnicowania psychologicznego' — siły i odrębności Ja." },

{ id:705, block:7, source:"cwiczenia", level:2, topic:"Refleksyjność-Impulsywność Kagana",
  question:"Jak Kagan (1966) zdefiniował wymiar refleksyjność–impulsywność i jakimi testami go mierzy?",
  answers:[
    { text:"Impulsywność: szybkie odpowiedzi + wiele błędów. Refleksyjność: długi namysł + mało błędów. Dwa wyznaczniki: czas i poprawność. Mierzy się testem MFF (Matching Familiar Figures) — porównywanie znanych kształtów", correct:true,
      fb:"✅ Kagan (1966): R-I to 'tempo poznawcze'. Ważne: poprawność jest POCHODNA czasu — głównym wyznacznikiem jest CZAS, nie błędy. MFF: wybierz spośród 6 wariantów tę figurę, która jest identyczna z wzorcem." },
    { text:"Impulsywność = wysoka reaktywność emocjonalna (RE z RTT). Refleksyjność = wysoka wytrzymałość (WT). Mierzy się kwestionariuszem FCZ-KT(R)", correct:false,
      fb:"❌ Impulsywność w sensie Kagana to POZNAWCZE tempo — czas decyzji. Reaktywność emocjonalna (RE) z RTT to intensywność reakcji emocjonalnych — inny konstrukt. MFF mierzy tempo poznawcze; FCZ-KT mierzy temperament." },
    { text:"Refleksyjność to tendencja do myślenia konwergencyjnego (jeden wynik), impulsywność — do dywergencyjnego (wiele pomysłów). Test: RAT Mednicka", correct:false,
      fb:"❌ RAT Mednicka mierzy TWÓRCZOŚĆ przez odległe skojarzenia (konwergencyjne). Refleksyjność-impulsywność (Kagan) to tempo i dokładność decyzji percepcyjnych — niezależny wymiar. Dywergencja/konwergencja to typologia myślenia Guilforda." },
    { text:"Refleksyjność-impulsywność jest w zasadzie synonimem Z-N od pola — oba wymiary mierzą skłonność do analitycznego spostrzegania", correct:false,
      fb:"❌ Z-N od pola i R-I to ODRĘBNE wymiary stylu poznawczego. Korelują umiarkowanie (oba: analityczna tendencja N od pola i refleksyjność mogą współwystępować), ale są mierzone różnymi narzędziami i mają różne uwarunkowania." }
  ],
  hint:"Czas=główny wyznacznik; poprawność=pochodna; MFF; tempo poznawcze; Kagan 1966.",
  lesson:"Kagan (1965/1966) wyróżnił R-I ('tempo poznawcze') badając dzieci w zadaniach percepcyjnych zamkniętych (podane gotowe opcje, jedno rozwiązanie). MFF (Matching Familiar Figures Test): wzorzec + 6 wariantów, wybierz identyczny. Impulsywność: szybka odpowiedź + błędy. Refleksyjność: wolna odpowiedź + poprawność. Matczak (2020) wskazuje na cztery interpretacje R-I: kontrola nad funkcjonowaniem, definicja kompetencji (szybkość vs poprawność), tolerancja odroczonego wzmocnienia, strategia poszukiwania informacji (refleksyjność = systematyczna; impulsywność = chaotyczna)." },

{ id:706, block:7, source:"cwiczenia", level:2, topic:"Style poznawcze — osobowość czy inteligencja?",
  question:"Jak Sternberg i Matczak różnią się w odpowiedzi na pytanie, czy style poznawcze należą do domeny inteligencji czy osobowości?",
  answers:[
    { text:"Sternberg (1994): style = sposoby eksploatowania inteligencji → należą do domeny inteligencji. Matczak (2007): styl nie dotyczy poziomu ani efektywności → należy do domeny osobowości. Oba poglądy są komplementarne", correct:true,
      fb:"✅ Sternberg: styl rządzi i inteligencją. Matczak: styl nie jest ani lepszy ani gorszy — to preferencja w domenie osobowości. Konsensus: style leżą na pograniczu, pośrednicząc między temperamentem/osobowością a inteligencją." },
    { text:"Sternberg uznał, że style to osobowość; Matczak — że to inteligencja. To odwrotne stanowiska niż podawane w materiałach", correct:false,
      fb:"❌ Odwrotnie. To Sternberg (1994) łączy style z inteligencją ('sposoby eksploatowania inteligencji'). Matczak (2007) umieszcza style w domenie osobowości (nie dotyczą poziomu efektywności)." },
    { text:"Zarówno Sternberg jak i Matczak zgodnie twierdzą, że style są wyłącznie zdolnościami poznawczymi — wymagają operacjonalizacji testami wykonania, nie kwestionariuszami", correct:false,
      fb:"❌ To stanowisko niezgodne z materiałami. Matczak wyraźnie stwierdza, że style należą do domeny osobowości i nie powinny być mierzone testami wykonania. Kossowska badała jednak, jak styl (N od pola) wpływa na wyniki Matryc Ravena (strategia analityczna = lepsze wyniki)." },
    { text:"Debata jest rozstrzygnięta na rzecz koncepcji Sternberga — style zostały włączone do CHC jako czynnik trzeciego rzędu", correct:false,
      fb:"❌ Debata nie jest rozstrzygnięta, a style nie zostały włączone do modelu CHC jako formalny czynnik. CHC operuje na zdolnościach (Gf, Gc, Gm itd.), nie na preferencjach behawioralnych." }
  ],
  hint:"Sternberg=eksploatowanie inteligencji; Matczak=osobowość; pogranicze obu domen.",
  lesson:"Style poznawcze jako 'zjawisko pogranicza' (Matczak): nie są ani wyłącznie inteligencją, ani wyłącznie osobowością. Dwie funkcje stylów: (1) opisują związki między temperamentem/osobowością a zdolnościami; (2) wyjaśniają, dlaczego osoby o zbliżonym IQ różnią się w wynikach konkretnych zadań, wyborach kariery i strategiach osiągania sukcesu. Kossowska: w testach Matryc Ravena osoby N od pola stosowały bardziej analityczną strategię → lepsze wyniki. Styl moduluje efektywność inteligencji w konkretnych zadaniach." },

{ id:707, block:7, source:"cwiczenia", level:1, topic:"Wymiary stylów poznawczych — przegląd",
  question:"Które z poniższych to uznane wymiary stylów poznawczych wyróżniane w literaturze psychologicznej?",
  answers:[
    { text:"Zależność–niezależność od pola (Witkin), refleksyjność–impulsywność (Kagan), szerokość kategoryzacji (Pettigrew), zaostrzanie–wygładzanie (Holzman), abstrakcyjność–konkretność (Harvey)", correct:true,
      fb:"✅ To pięć klasycznych wymiarów stylów poznawczych. Witkin (ZNP) i Kagan (R-I) są najlepiej zbadane. Pettigrew: tendencja do szerokich vs wąskich kategorii. Holzman: zaostrzanie (wyostrzanie różnic) vs wygładzanie (zacieranie różnic). Harvey: preferencja myślenia abstrakcyjnego vs konkretnego." },
    { text:"Introwekcja–ekstrowekcja (Jung), analityczność–holistyczność (Luria), intuicja–logika (Myers-Briggs), intraceptywność–ekstraceptywność (Murray)", correct:false,
      fb:"❌ Introwekcja/ekstrowekcja to cechy temperamentu/osobowości, nie style poznawcze w ścisłym sensie. Luria opisywał hemisferyczne różnice w przetwarzaniu, nie style. Myers-Briggs (MBTI) to typologia osobowości, nie model stylów poznawczych. Murray – potrzeby, nie style." },
    { text:"Konwergencja–dywergencja (Guilford), mobilizacja–konsolidacja (Claridge), inhibicja–ekscytacja (Pawłow), analiza–synteza (Łuria)", correct:false,
      fb:"❌ Konwergencja/dywergencja to typy myślenia Guilforda (ważne, ale w kontekście twórczości, nie stylów poznawczych). Claridge i Pawłow opisują procesy nerwowe/temperamentalne. To nie są klasyczne wymiary stylów poznawczych w sensie Witkina-Kagana-Pettgrewa." },
    { text:"Zależność–niezależność od pola (Witkin), neurotyczność–stabilność (Eysenck), impulsywność–refleksyjność (Barratt), wewnętrzna–zewnętrzna kontrola (Rotter)", correct:false,
      fb:"❌ Neurotyczność to wymiar temperamentu/osobowości (Eysenck). Skala impulsywności Barratta mierzy impulsywność jako cechę temperamentu. Umiejscowienie kontroli (Rotter) to konstrukt z obszaru przekonań, nie stylów poznawczych. Tylko ZNP (Witkin) należy tu do stylów poznawczych." }
  ],
  hint:"5 klasycznych wymiarów: ZNP (Witkin), R-I (Kagan), szer. kategoryzacji, zaostrzanie-wygładzanie, abstrakcja-konkrety.",
  lesson:"Klasyczne wymiary stylów poznawczych: (1) Zależność–Niezależność od Pola (Witkin, 1954): globalne vs analityczne przetwarzanie. (2) Refleksyjność–Impulsywność (Kagan, 1965): szybkość vs dokładność odpowiedzi na nowe zadania. (3) Szerokość kategoryzacji (Pettigrew, 1958): tendencja do szerokich (wiele elementów w kategorii) vs wąskich kategorii. (4) Zaostrzanie–Wygładzanie (Holzman, 1954): wyostrzanie różnic między porównywanymi bodźcami vs tendencja do ich zacierania. (5) Abstrakcyjność–Konkretność (Harvey, Hunt, Schroder, 1961): preferowanie abstrakcyjnych zasad i wieloznaczności vs konkretnych faktów i jasnych reguł. Każdy wymiar jest dwubiegunowy i nie podlega ocenie wartościującej — oba bieguny mają zalety." },

{ id:708, block:7, source:"cwiczenia", level:2, topic:"Szerokość kategoryzacji — Pettigrew",
  question:"Na czym polega styl 'szerokości kategoryzacji' Pettgrewa i co różnicuje osoby o szerokich vs wąskich kategoriach?",
  answers:[
    { text:"Szeroka kategoryzacja (SC): tendencja do zaliczania dużej liczby elementów do jednej kategorii (duże zakresy, tolerancja granic). Wąska kategoryzacja (WK): małe, homogeniczne kategorie z ostrymi granicami. SC = większa tolerancja błędu, WK = większa precyzja", correct:true,
      fb:"✅ Test: ile Ci waży 'dorosły mężczyzna'? Szerokacze podają duże przedziały, wąskacze — małe. SC koreluje z tolerancją niejednoznaczności i otwartością na doświadczenia. WK — z dokładnością i analitycznością. Efekty łączą się z profilem zawodowym i decyzyjnym." },
    { text:"Szeroka kategoryzacja = inteligencja wyższa (więcej skojarzeń), wąska = inteligencja niższa (biedniejszy zasób pojęciowy); wymiar jest wartościujący", correct:false,
      fb:"❌ Szerokość kategoryzacji to styl — oba bieguny mają zalety i wady, brak jednoznacznego wartościowania. SC nie koreluje z wyższym IQ. Wąska kategoryzacja = precyzja, dokładność, przydatna w analizie naukowej. SC = elastyczność i inkluzywność, przydatna w pracy konceptualnej i artystycznej." },
    { text:"Szerokość kategoryzacji mierzy zdolność do myślenia abstrakcyjnego — osoby z szeroką kategoryzacją potrafią abstrahować, wąską — nie", correct:false,
      fb:"❌ Szerokość kategoryzacji to styl, nie zdolność do abstrakcji. Abstrakcyjność–Konkretność to osobny wymiar stylów poznawczych (Harvey). Pettigrew mierzył zakres granic kategorii w zadaniach oceny (np. 'co to jest typowy samochód?'), nie poziom abstrakcji." },
    { text:"Szeroka kategoryzacja = hemisfery prawe (holistyczne), wąska = półkule lewe (analityczne); wymiar odzwierciedla dominację hemisferyczną", correct:false,
      fb:"❌ Neuropsychologiczne modele stylów poznawczych (lateralizacja) mają ograniczone wsparcie empiryczne i nie są tożsame z wymiarami Pettgrewa. Szerokość kategoryzacji to zjawisko na poziomie zachowania i poznania, nie bezpośrednio lateralizacji mózgowej." }
  ],
  hint:"SC=duże zakresy, tolerancja granic; WK=małe homogeniczne kategorie; oba bieguny wartościowo równe.",
  lesson:"Szerokość kategoryzacji (Pettigrew, 1958) — wymiar stylu poznawczego opisujący tendencję do tworzenia szerokich lub wąskich kategorii pojęciowych. Pomiar: zadania oceny typowości i zakresu (np. 'ile waży przeciętny dorosły mężczyzna?' — podaj minimum i maksimum). Szeroka kategoryzacja (SC): duże zakresy, tolerancja różnorodności w ramach kategorii, tolerancja niejednoznaczności, większa inkluzywność. Wąska kategoryzacja (WK): małe zakresy, homogeniczne kategorie, precyzja, dokładność, nietolerancja granic. Korelaty SC: otwartość na doświadczenia, twórczość dywergencyjna. Korelaty WK: sumienność, precyzja, analityczność. Brak wartościowania: WK lepsza w zadaniach wymagających precyzji (chirurg), SC — w zadaniach konceptualnych (brainstorming)." },

{ id:709, block:7, source:"cwiczenia", level:2, topic:"Zaostrzanie–wygładzanie — Holzman",
  question:"Co opisuje wymiar 'zaostrzanie–wygładzanie' (leveling–sharpening) Holzmana i jak jest mierzony?",
  answers:[
    { text:"Zaostrzacze (sharpeners): wyostrzają różnice między kolejnymi bodźcami w seriach — dostrzegają zmiany szybko. Wygładzacze (levelers): zacierają drobne zmiany, asymilują nowe bodźce do schematów — dostrzegają zmiany z opóźnieniem. Mierzony testem stopniowych zmian rozmiaru figur (Schematizing Test)", correct:true,
      fb:"✅ W Schematizing Test: badanemu pokazuje się serię kwadratów stopniowo powiększanych. Wygładzacze 'nie widzą' drobnych zmian — asymilują nowy bodziec do poprzedniego. Zaostrzacze rejestrują zmiany błyskawicznie. Korelaty: wygładzanie ~ ZNP (Witkin), zaostrzanie ~ NNP." },
    { text:"Zaostrzanie–wygładzanie odnosi się do stylu argumentacji: zaostrzacze zaostrzają konflikty społeczne, wygładzacze łagodzą napięcia — to styl komunikacyjny, nie poznawczy", correct:false,
      fb:"❌ Zaostrzanie–wygładzanie Holzmana to styl percep­cyjno-poznawczy, nie komunikacyjny. Dotyczy przetwarzania szeregów bodźców i wykrywania zmian w czasie. Nie odnosi się do zachowań społecznych czy argumentacji." },
    { text:"Wymiar mierzy tolerancję na wieloznaczność: zaostrzacze nie tolerują niejednoznaczności (zaostrzają granice), wygładzacze tolerują wieloznaczność (wygładzają granice)", correct:false,
      fb:"❌ Tolerancja niejednoznaczności to osobny konstrukt (Frenkel-Brunswik). Zaostrzanie–wygładzanie dotyczy percepcji zmian w seriach bodźców, nie stosunku do niejednoznaczności. Mylenie tych konstruktów to częsty błąd." },
    { text:"Wygładzacze to osoby kreatywne — tworząc 'płynne' asocjacje, łatwo generują nowe pomysły; zaostrzacze są mniej twórcze ze względu na nadmierną analityczność", correct:false,
      fb:"❌ Związek z twórczością nie jest taki prosty. Wygładzanie = asymilacja do schematów = paradoksalnie mniej elastyczne przetwarzanie nowych bodźców. Zaostrzanie = wrażliwość na zmiany = lepsza aktualizacja informacji. Oba bieguny mają zalety w różnych typach zadań twórczych i analitycznych." }
  ],
  hint:"Zaostrzacze=widzą drobne zmiany szybko; wygładzacze=asymilują nowe do starych schematów. Test: seria kwadratów.",
  lesson:"Zaostrzanie–wygładzanie (leveling–sharpening, Holzman & Klein, 1954) to styl poznawczy opisujący sposób przetwarzania zmian w seriach bodźców. Schematizing Test: badanemu pokazuje się kolejne kwadraty o stopniowo rosnącym rozmiarze (12 faz, każdy jest nieco większy). Zadanie: ocenić rozmiar aktualnego kwadratu. Wygładzacze (levelers): niedoszacowują zmian — aktualny bodziec jest asymilowany do śladu pamięciowego poprzednich. Zaostrzacze (sharpeners): trafnie lub przeszacowują zmiany — każdy nowy bodziec jest wyraźnie odróżniany od poprzednich. Korelaty: wygładzanie koreluje z ZNP od pola (Witkin) — obydwa odzwierciedlają globalny, schematyczny styl przetwarzania. Zaostrzanie koreluje z NNP." },

{ id:710, block:7, source:"cwiczenia", level:2, topic:"Abstrakcyjność–Konkretność — Harvey, Hunt, Schroder",
  question:"Jak Harvey, Hunt i Schroder (1961) opisują wymiar abstrakcyjności–konkretności w ramach stylów poznawczych?",
  answers:[
    { text:"Myślenie abstrakcyjne: wielowymiarowe, toleruje wieloznaczność, tworzy złożone schematy relacyjne, przystosowuje się elastycznie. Myślenie konkretne: uproszczone, czarno-białe, silne wiązanie z autorytetami i regułami, sztywność w nowych sytuacjach", correct:true,
      fb:"✅ Harvey i in. opisali 4 poziomy konkretu (System 1–4). System 1 (najbardziej konkretny): rygorystyczne reguły, konformizm, zależność od autorytetów. System 4 (abstrakcyjny): autonomia, tolerancja sprzeczności, zdolność do widzenia wielu perspektyw jednocześnie." },
    { text:"Myślenie abstrakcyjne = inteligencja płynna (Gf), konkretne = inteligencja skrystalizowana (Gc); Harvey mierzył po prostu poziom IQ pod innymi nazwami", correct:false,
      fb:"❌ Abstrakcyjność–konkretność Harveya to styl (preferowany sposób przetwarzania), nie zdolność poznawcza. Gf/Gc to poziom — więcej = lepiej. U Harveya: oba bieguny mają zalety. Myślenie konkretne to np. silna orientacja na reguły i struktury, co jest przydatne w zawodach proceduralnych." },
    { text:"Wymiar abstrakcyjności–konkretności to to samo co zależność–niezależność od pola (Witkin) — oba opisują analityczność przetwarzania poznawczego", correct:false,
      fb:"❌ To różne konstrukty, choć korelują umiarkowanie. ZNP (Witkin) dotyczy wyodrębniania elementów z tła percepcyjnego. Abstrakcyjność-konkretność (Harvey) opisuje strukturę myślenia pojęciowego i relację do reguł/autorytetów. Zbieżność konceptualna nie oznacza tożsamości." },
    { text:"Osoby myślące konkretnie są bardziej twórcze, bo operują na konkretnych obrazach i skojarzeniach; abstrakcyjność blokuje twórczość przez nadmierną intelektualizację", correct:false,
      fb:"❌ Badania wskazują, że myślenie abstrakcyjne sprzyja twórczości: tolerancja wieloznaczności, widzenie wielu perspektyw, elastyczność schematów — to cechy kojarzone z twórczością dywergencyjną. Myślenie konkretne sprzyja precyzji i efektywności w zadaniach proceduralnych, nie twórczości." }
  ],
  hint:"Harvey: 4 systemy (1=konkretny, 4=abstrakcyjny); abstrakcyjny=tolerancja wieloznaczności, wielowymiarowość.",
  lesson:"Abstrakcyjność–Konkretność (Harvey, Hunt, Schroder, 1961) — wymiar stylów poznawczych odnoszący się do struktury pojęciowej i stosunku do reguł. Harvey wyróżnił 4 systemy: System 1 (konkretny): zależność od autorytetów, sztywne reguły, czarno-biała ocena, nietolerancja wieloznaczności, silna konformizacja. System 2–3: pośrednie. System 4 (abstrakcyjny): autonomia, wielowymiarowe konstrukty, tolerancja sprzeczności i wieloznaczności, zdolność do wieloperspektywowego myślenia, elastyczność. Korelaty myślenia abstrakcyjnego: otwartość na doświadczenia, twórczość dywergencyjna, efektywność w złożonych, niestrukturowanych zadaniach. Korelaty myślenia konkretnego: efektywność w zadaniach proceduralnych, hierarchicznych, silnie ustrukturowanych." },

{ id:711, block:7, source:"cwiczenia", level:2, topic:"Refleksyjność–Impulsywność — Kagan (rozszerzenie)",
  question:"Jak Kagan (1965) mierzył refleksyjność–impulsywność i co odkrył w badaniach podłużnych?",
  answers:[
    { text:"Kagan stosował MFF (Matching Familiar Figures Test) — zadanie dopasowania wzorca do 6 podobnych figur. Refleksyjni: wolno + mało błędów. Impulsywni: szybko + dużo błędów. Styl stabilny w dzieciństwie i wykazuje umiarkowaną ciągłość do adolescencji", correct:true,
      fb:"✅ MFF mierzy czas pierwszej odpowiedzi i liczbę błędów. Osoby 'szybkie i trafne' to efektywni (nie impulsywni). Kagan w badaniach podłużnych: dzieci refleksyjne w wieku 6 lat były refleksyjne też w wieku 10 lat. Styl ma umiarkowaną stabilność — bardziej niż strategie, mniej niż cechy temperamentu." },
    { text:"Kagan mierzył R-I kwestionariuszem samooceny ('Czy jesteś osobą impulsywną?'); wyniki były stabilne przez całe życie bez zmian", correct:false,
      fb:"❌ MFF (Matching Familiar Figures Test) to test wykonania, nie kwestionariusz. Samoocena impulsywności jest metodą stosowaną w pomiarze temperamentu, nie stylu R-I Kagana. Stabilność stylu jest umiarkowana — nie absolutna; trening i wiek wpływają na R-I." },
    { text:"Kagan odkrył, że impulsywność jest wyłącznie cechą temperamentalną (biologicznie uwarunkowaną) i nie ulega zmianie pod wpływem treningu poznawczego", correct:false,
      fb:"❌ Kagan traktował R-I jako styl poznawczy, nie czystą cechę temperamentu. Badania wykazały, że trening (np. uczenie strategii 'zatrzymaj się i sprawdź') może modyfikować impulsywność. R-I ma komponenty biologiczne, ale jest plastyczny — bardziej niż np. reaktywność emocjonalna." },
    { text:"W MFF impulsywni zawsze osiągają gorsze wyniki akademickie niż refleksyjni, co czyni R-I wymiarem wartościującym (refleksyjność = lepsza)", correct:false,
      fb:"❌ Impulsywni (szybko+błędy) zazwyczaj mają słabsze wyniki w zadaniach wymagających dokładności, ale w zadaniach wymagających szybkości decyzji mogą być efektywniejsi. Kagan nie uważał R-I za wymiar wartościujący. Oprócz R i I wyróżniał też: szybki+trafny (efektywny) i wolny+błędny (niski performer)." }
  ],
  hint:"MFF: czas + błędy. R: wolno+mało błędów. I: szybko+dużo błędów. Stabilność umiarkowana od 6 do 10 lat.",
  lesson:"Refleksyjność–Impulsywność (Kagan, 1965) mierzona MFF (Matching Familiar Figures Test): badanemu prezentowany jest wzorzec i 6–8 niemal identycznych figur; ma wskazać tę, która jest dokładnie taka sama. Mierzy się: czas pierwszej odpowiedzi + liczba błędów. Cztery kwadranty: (1) Refleksyjny: wolno+mało błędów — dominuje strategia analityczna. (2) Impulsywny: szybko+dużo błędów — dominuje odpowiedź intuicyjna. (3) Szybki i trafny (efektywny). (4) Wolny i błędny (niski performer). Badania podłużne Kagana: R-I mierzone w wieku 6–7 lat wykazuje umiarkowaną ciągłość do wczesnej adolescencji. Czynniki modyfikujące: trening strategii, lęk przed popełnieniem błędu (zwiększa refleksyjność), środowisko szkolne (nacisk na szybkość vs dokładność)." },

{ id:712, block:7, source:"cwiczenia", level:3, topic:"Z-N od pola — zmiany rozwojowe i różnice płci",
  question:"Jak zmienia się zależność/niezależność od pola (ZNP) z wiekiem i czy istnieją różnice płci?",
  answers:[
    { text:"Niezależność od pola (NNP) wzrasta od dzieciństwa do wczesnej dorosłości (pik ok. 17–20 lat), a następnie nieznacznie spada w starości. Mężczyźni wykazują średnio wyższą NNP niż kobiety; różnica wyjaśniana socjalizacją i czynnikami biologicznymi", correct:true,
      fb:"✅ Witkin: trend rozwojowy polega na różnicowaniu percepcyjnym — dzieci są bardziej ZNP, dorośli bardziej NNP. Różnica płci (d≈0,3–0,5 na korzyść mężczyzn) jest spójnie replikowana, ale efekt maleje w nowszych badaniach — sugeruje rolę socjalizacji i stereotypów (kobiety socjalizowane do relacyjności = ZNP)." },
    { text:"Zależność od pola wzrasta z wiekiem — starsi dorośli stają się bardziej niezależni od pola dzięki większemu doświadczeniu i wiedzy eksperckiej, która kompensuje starzenie się percepcji", correct:false,
      fb:"❌ Tendencja jest odwrotna: NNP osiąga pik w wczesnej dorosłości i nieznacznie spada w późnej starości (Witkin). Wiedza ekspercka może kompensować niektóre deficyty, ale ogólny trend to wzrost ZNP w bardzo późnej dorosłości (związany ze zmianami w układzie przedsionkowym i percepcji przestrzennej)." },
    { text:"Nie ma różnic płci w ZNP — badania Witkina były przeprowadzone tylko na próbach zachodnich i nie replikują się w badaniach cross-kulturowych", correct:false,
      fb:"❌ Różnica płci w ZNP jest jednym z najlepiej replikowanych wyników w historii stylów poznawczych, choć jej wielkość jest umiarkowana. Witkin prowadził badania cross-kulturowe (Meksyk, Holandia, Afryka Zachodnia) i znajdował różnice płci w wielu kulturach. Efekt jest mniejszy w kulturach egalitarnych płciowo." },
    { text:"ZNP jest całkowicie stabilna od 5. roku życia — dzieci i dorośli mają identyczne wyniki na RFT/EFT, co dowodzi, że styl jest w pełni uwarunkowany genetycznie", correct:false,
      fb:"❌ ZNP wykazuje systematyczny trend rozwojowy — dzieci są bardziej ZNP, dorośli bardziej NNP (różnicowanie percepcyjne wzrasta z wiekiem). Całkowita stabilność od 5 lat i pełne uwarunkowanie genetyczne są niezgodne z danymi empirycznymi Witkina (1977)." }
  ],
  hint:"NNP rośnie od dzieciństwa do ok. 20 lat, potem lekko spada; mężczyźni>kobiety (d≈0,3–0,5); efekt maleje cross-kulturowo.",
  lesson:"Zmiany rozwojowe ZNP (Witkin, 1977): (1) Trend wiekowy: dzieci (5–7 lat) wykazują globalny, ZNP styl; wraz z rozwojem myślenia operacyjnego (Piaget) wzrasta analityczność → NNP. Pik NNP: ok. 17–20 lat. Późna dorosłość (70+): nieznaczny powrót do ZNP (zmiany w układzie przedsionkowym, percepcji przestrzennej). (2) Różnice płci: mężczyźni > kobiety w NNP (d≈0,3–0,5) — jeden z najbardziej replikowanych wyników w literaturze stylów poznawczych. Hipotezy wyjaśniające: biologiczna (hormony, lateralizacja), socjalizacyjna (dziewczynki uczone relacyjności = ZNP), stereotypów (oczekiwania). Nowsze badania: efekt płci maleje w kulturach o wyższym równouprawnieniu (Skandynawia) — sugeruje dominującą rolę socjalizacji." },

{ id:713, block:7, source:"cwiczenia", level:2, topic:"Test CRT — Cognitive Reflection Test (Frederick)",
  question:"Co mierzy Cognitive Reflection Test (CRT) Fredericka (2005) i jak różni się od pomiaru stylów poznawczych?",
  answers:[
    { text:"CRT mierzy tendencję do refleksyjnego vs intuicyjnego myślenia w zadaniach, gdzie intuicja podsuwa błędną odpowiedź (np. 'Kij i piłka kosztują łącznie 1,10 zł; kij kosztuje 1 zł więcej niż piłka — ile kosztuje piłka?'). CRT mierzy skłonność do Systemu 2 (analitycznego), nie styl per se", correct:true,
      fb:"✅ Intuicyjna odpowiedź: 10 groszy. Poprawna: 5 groszy. CRT to 3-itemowy test zaprojektowany do pomiaru tendencji do hamowania intuicji i uruchamiania analitycznego myślenia. Koreluje z refleksyjnością Kagana, ale mierzy coś nieco innego — hamowanie błędnej intuicji, nie tempo-dokładność." },
    { text:"CRT to aktualizacja MFF Kagana — Frederick zastąpił zadania wzrokowe (figury) zadaniami werbalnymi o identycznej strukturze; oba testy mierzą dokładnie to samo", correct:false,
      fb:"❌ CRT i MFF mierzą podobne, ale nie identyczne konstrukty. MFF (Kagan): szybkość pierwszej odpowiedzi + błędy w dopasowywaniu wzorców. CRT (Frederick): 3 zadania matematyczne, gdzie intuicja podsuwa zły wynik — mierzy czy badany 'zauważy' błąd intuicji. CRT jest silniej powiązany z myśleniem analitycznym i Systemem 2 (Kahneman)." },
    { text:"CRT mierzy inteligencję matematyczną — jest to skrócona wersja testu IQ dla celów badań ekonomicznych i finansowych", correct:false,
      fb:"❌ CRT koreluje z IQ, ale mierzy coś innego: tendencję do refleksji, nie zdolność matematyczną. Zadania CRT są celowo łatwe matematycznie — osoba z podstawową arytmetyką je rozwiąże, jeśli zahamuje intuicję. Twórcy CRT (Frederick 2005) wyraźnie odróżniają CRT od testów zdolności." },
    { text:"CRT mierzy impulsywność motoryczną (szybkość reakcji manualnej), będąc wersją komputerową go/no-go; koreluje z impulsywnością Barratta (BIS-11)", correct:false,
      fb:"❌ CRT nie mierzy impulsywności motorycznej. To test papier-ołówek (lub online) ze słownie podanymi zadaniami — badany ma czas do namysłu. Impulsywność motoryczna mierzy BIS-11 lub komputerowe paradygmaty stop-signal. CRT dotyczy poznawczego hamowania błędnej intuicji." }
  ],
  hint:"CRT: 3 zadania, gdzie intuicja sugeruje zły wynik (np. 10gr zamiast 5gr); mierzy System 2 vs intuicja.",
  lesson:"Cognitive Reflection Test (Frederick, 2005) — 3-itemowy test mierzący tendencję do refleksyjnego vs intuicyjnego podejmowania decyzji. Trzy klasyczne zadania: (1) Kij i piłka (1,10 zł total; kij o 1 zł droższy → piłka = 5 gr, nie 10 gr). (2) Maszyny i minuty: 5 maszyn → 5 minut na 5 widżetów → 100 maszyn na 100 widżetów = 5 minut (nie 100). (3) Lilie na jeziorze: liczba podwaja się co dzień; w 48. dniu zajmują pół jeziora → pełne w dniu 49. (nie 96.). Wynik: 0–3 punkty. CRT koreluje z myśleniem racjonalnym, otwartością, refleksyjnością (Kagan), niską impulsywnością. Różnica od R-I: R-I (MFF) mierzy tempo odpowiedzi + błędy w percepcji; CRT — hamowanie specyficznie błędnej intuicji matematyczno-logicznej." },

{ id:714, block:7, source:"cwiczenia", level:3, topic:"Style poznawcze a edukacja i kariera",
  question:"Jak style poznawcze (ZNP, R-I) różnicują wybory edukacyjne, zawodowe i efektywność w nauce?",
  answers:[
    { text:"NNP (niezależność od pola): sprzyja naukom ścisłym, przyrodniczym, matematyce, zawodach wymagającym analizy (chirurg, inżynier). ZNP (zależność): sprzyja zawodom interpersonalnym (nauczyciel, terapeuta, sprzedawca). Refleksyjni lepsi w zadaniach wymagających dokładności; impulsywni — w szybkich decyzjach", correct:true,
      fb:"✅ Witkin (1977): NNP koreluje z preferencją dla nauk ścisłych i przyrodniczych; ZNP — dla nauk humanistycznych i społecznych. Kagan: refleksyjni lepiej w szkole (mniej błędów ortograficznych, lepsza matematyka), ale impulsywni efektywniejsi w zadaniach wymagających szybkości." },
    { text:"Style poznawcze nie różnicują preferencji zawodowych — są neutralne kulturowo i determinowane wyłącznie przez IQ; wyższe IQ = NNP = lepsza ścieżka kariery niezależnie od zawodu", correct:false,
      fb:"❌ Style poznawcze różnicują preferencje zawodowe niezależnie od IQ. Witkin prowadził badania na studentach o wyrównanym IQ i znajdował różnice w wyborach kierunków. Style to nie zdolności — NNP nie jest 'lepsza' od ZNP; zależy od wymagań środowiska zawodowego." },
    { text:"Impulsywność zawsze negatywnie wpływa na wyniki szkolne — szkoły powinny eliminować impulsywność przez naukę refleksyjności u wszystkich uczniów", correct:false,
      fb:"❌ Impulsywność ma zalety w szybkich decyzjach i zadaniach czasowych. 'Eliminowanie' jednego stylu na rzecz drugiego jest niepedagogiczne. Celem edukacji powinno być rozwijanie kompetencji zarówno refleksyjnych (kontrola), jak i szybkich odpowiedzi (intuicja) — dopasowanie do wymagań zadania." },
    { text:"ZNP (zależni od pola) mają przewagę we wszystkich zawodach kreatywnych, bo syntetyczne myślenie globalne sprzyja oryginalności i twórczości dywergencyjnej", correct:false,
      fb:"❌ Badania nad twórczością wskazują, że NNP (niezależność) koreluje silniej z kreatywnością artystyczną i naukową niż ZNP. Analityczne wyodrębnianie elementów z tła umożliwia oryginalne rekombinacje. Globalne przetwarzanie (ZNP) sprzyja raczej spójności narracyjnej i integracji społecznej." }
  ],
  hint:"NNP→nauki ścisłe, analiza; ZNP→zawody interpersonalne; refleksyjni→dokładność w szkole.",
  lesson:"Implikacje stylów poznawczych dla edukacji i kariery. Zależność–Niezależność od Pola (Witkin 1977): NNP koreluje z: matematyką, naukami przyrodniczymi, ścisłymi, zawodami analitycznymi (inżynieria, medycyna, badania). ZNP koreluje z: naukami humanistycznymi i społecznymi, zawodami interpersonalnymi (doradztwo, edukacja, sprzedaż, terapia). Refleksyjność–Impulsywność (Kagan): refleksyjni: lepsze wyniki akademickie w zadaniach wymagających dokładności (matematyka pisemna, testy wielokrotnego wyboru). Impulsywni: efektywniejsi w zadaniach wymagających szybkości, spontaniczności, kreatywności w czasie. Implikacje pedagogiczne (Witkin): efektywne nauczanie dostosowuje styl przekazu do profilu stylów uczniów lub celowo trenuje styl mniej preferowany (restrukturyzacja poznawcza). Style mają znaczenie diagnostyczne przy wyborze kariery i dopasowaniu do środowiska pracy." },

{ id:715, block:7, source:"cwiczenia", level:2, topic:"ZNP od pola — narzędzia pomiaru",
  question:"Jakie narzędzia służą do pomiaru zależności/niezależności od pola i czym się różnią?",
  answers:[
    { text:"RFT (Rod and Frame Test): badany ma poziomować pręt w ramce przechylonej pod kątem — ignorowanie ramy (NNP) vs uleganie jej (ZNP). EFT (Embedded Figures Test): wyszukiwanie prostej figury ukrytej w złożonym wzorze — wyodrębnianie figury z tła. Oba mierzą ZNP, ale RFT jest bardziej percepcyjny, EFT — bardziej analityczno-poznawczy", correct:true,
      fb:"✅ RFT (Witkin 1949): aparatura laboratoryjna (pokój, rama, pręt). EFT (Witkin 1950): papier-ołówek, dostępny do masowych badań. GEFT (Group EFT) — wersja grupowa EFT, najszerzej stosowana. Korelacja RFT–EFT: r≈0,5 — oba mierzą ZNP, ale różne aspekty (percepcja ruchu vs wyodrębnianie figury)." },
    { text:"ZNP mierzy się wyłącznie kwestionariuszem samoopisu (np. skala Witkina do oceny globalności percepcji); testy aparaturowe są przestarzałe i nie są już używane", correct:false,
      fb:"❌ ZNP jest właśnie mierzona testami wykonania (RFT, EFT), nie kwestionariuszami. Witkin celowo unikał samoopisu, bo ZNP to styl percepcyjny, nie subiektywne przekonanie. RFT wciąż używany w badaniach — wersje komputerowe zastąpiły aparaturę laboratoryjenną." },
    { text:"EFT i MFF (Kagan) mierzą to samo — oba polegają na wyszukiwaniu elementów wśród podobnych figur; są wymienne w badaniach", correct:false,
      fb:"❌ EFT (Witkin): wyszukaj prostą figurę ukrytą w złożonym tle — mierzy zdolność do wyodrębniania figury z tła (ZNP). MFF (Kagan): dopasuj wzorzec do 8 podobnych figur — mierzy szybkość vs dokładność (R-I). Podobna forma wizualna, ale mierzą różne konstrukty." },
    { text:"Do pomiaru ZNP stosuje się wyłącznie RFT, bo EFT mierzy inteligencję przestrzenną (czynnik Gv w modelu CHC), a nie styl poznawczy", correct:false,
      fb:"❌ EFT koreluje z inteligencją przestrzenną (Gv), co jest jednym z argumentów w debacie 'styl vs zdolność'. Niemniej w tradycji badań Witkina EFT operacjonalizuje ZNP. Korelacja EFT z Gv nie wyklucza jego interpretacji jako stylu — styl i zdolność mogą być ze sobą powiązane." }
  ],
  hint:"RFT=pręt w ramce (laboratorium); EFT=figura w tle (papier); GEFT=grupowy EFT. Korelacja r≈0,5.",
  lesson:"Narzędzia pomiaru ZNP: (1) RFT (Rod and Frame Test, Witkin 1949): aparatura — badany siedzi w ciemnym pokoju, widzi podświetloną ramkę (przechyloną) i pręt; zadanie: ustawić pręt pionowo ignorując ramkę. NNP: pręt pionowy niezależnie od ramy. ZNP: pręt pochylony zgodnie z ramą. Precyzyjny, ale wymaga laboratorium. (2) EFT (Embedded Figures Test, Witkin 1950): papier-ołówek — badany szuka prostej figury ukrytej w złożonym wzorze. Mierzy zdolność wyodrębniania figury z tła. (3) GEFT (Group Embedded Figures Test): grupowa wersja EFT — najszerzej stosowana w badaniach masowych. Walidność zbieżna RFT–EFT: r≈0,50 — mierzą podobny konstrukt, ale są to różne aspekty ZNP (percepcja przestrzenna vs analityczne wyodrębnianie)." },

{ id:716, block:7, source:"cwiczenia", level:3, topic:"Style poznawcze a osobowość — wartościowanie i neutralność",
  question:"Dlaczego psychologowie podkreślają, że style poznawcze są NEUTRALNE i nie podlegają wartościowaniu — i jakie jest tego znaczenie praktyczne?",
  answers:[
    { text:"Style to bipolarne wymiary bez wartościowania (oba bieguny mają zalety i wady w różnych kontekstach). Etykietowanie jednego bieguna jako 'lepszego' (np. NNP=lepsza) jest błędem: ZNP sprzyja pracy z ludźmi, NNP — analizie. Praktycznie: diagnoza stylu służy dopasowaniu, nie ocenie", correct:true,
      fb:"✅ Przykład neutralności: ZNP (zależność od pola) nie jest gorsza — terapeuci, nauczyciele, sprzedawcy z ZNP są lepsi w nawiązywaniu relacji. NNP sprzyja analizie. Diagnoza stylu ≠ ocena zdolności. W edukacji: dostosuj metodę nauczania do stylu ucznia, nie forsuj jednego stylu jako 'właściwego'." },
    { text:"Style poznawcze są neutralne tylko teoretycznie — w praktyce NNP zawsze przynosi lepsze wyniki szkolne i zawodowe, więc wartościowanie jest uzasadnione empirycznie", correct:false,
      fb:"❌ Empirycznie NNP koreluje z lepszymi wynikami w zadaniach analitycznych i naukach ścisłych, ale ZNP koreluje z efektywnością w zawodach interpersonalnych. Żaden biegun nie jest 'zawsze lepszy' — zależy od kontekstu. Wartościowanie stylów prowadzi do błędnej selekcji (np. odrzucanie ZNP uczniów jako 'gorszych')." },
    { text:"Neutralność stylów to mit politycznej poprawności — testy ZNP są de facto testami inteligencji przestrzennej, więc wyższy wynik (NNP) jest zawsze lepszy w sensie adaptacyjnym", correct:false,
      fb:"❌ Argument, że EFT mierzy inteligencję przestrzenną (Gv), jest zasadny, ale nie obala neutralności stylu. Styl opisuje PREFEROWANY sposób przetwarzania, nie poziom zdolności. Nawet jeśli EFT koreluje z Gv, to kontekst zawodowy decyduje, który biegun jest adaptacyjny — nie ma jednej 'lepszej' odpowiedzi." },
    { text:"Style są neutralne, bo Witkin odkrył, że ZNP i NNP mają identyczne korelaty z satysfakcją życiową, zdrowiem psychicznym i sukcesem zawodowym we wszystkich badanych grupach", correct:false,
      fb:"❌ Neutralność nie wynika z identycznych korelatów, lecz z braku jednoznacznej hierarchii. Korelaty ZNP i NNP różnią się — ale żaden biegun nie dominuje we wszystkich dziedzinach. Neutralność = brak globalnej wyższości jednego bieguna, a nie równość wszystkich korelatów." }
  ],
  hint:"Neutralność stylów: oba bieguny mają zalety w różnych kontekstach. Diagnoza=dopasowanie, nie ocena.",
  lesson:"Neutralność stylów poznawczych (Matczak 2001, Witkin 1977): kluczowa zasada odróżniająca style od zdolności (inteligencji). Zdolność: ma kierunek (więcej=lepiej) — IQ, Gf, Gc. Styl: bipolarny, bez kierunku wartościowania — oba bieguny adaptacyjne w odpowiednich kontekstach. Przykłady: ZNP (zależność od pola) + zawody interpersonalne = korzyść. NNP (niezależność) + nauki ścisłe = korzyść. Refleksyjność + zadania dokładnościowe = korzyść. Impulsywność + zadania wymagające szybkich decyzji = korzyść. Konsekwencje praktyczne: (1) Edukacja: dostosowanie metod nauczania, nie selekcja uczniów. (2) Doradztwo zawodowe: dopasowanie stylu do wymagań zawodu. (3) Praca w grupie: różnorodność stylów może być zasobem (ZNP + NNP w jednym zespole). Ostrzeżenie: ZNP jest czasem błędnie traktowana jako 'gorszy' biegun — szczególnie w kulturach ceniących analityczność." },

{ id:717, block:7, source:"cwiczenia", level:2, topic:"Styl poznawczy a uczenie się — implikacje Witkina",
  question:"Jakie implikacje dla nauczania wynikają z badań Witkina nad ZNP i jak powinien reagować nauczyciel świadomy stylów?",
  answers:[
    { text:"Uczniowie ZNP: uczą się lepiej przez dyskusję, przykłady społeczne, kontekst relacyjny, potrzebują zewnętrznej struktury narzuconej przez nauczyciela. Uczniowie NNP: uczą się przez samodzielne strukturyzowanie materiału, analizę, pracę indywidualną. Nauczyciel: dostosowuje metodę do profilu uczniów lub celowo trenuje słabszy styl", correct:true,
      fb:"✅ Witkin (1977) postulował 'cognitive style matching': nauczyciel ZNP lepiej rozumie uczniów ZNP; nauczyciel NNP — uczniów NNP. Ale celowe eksponowanie ucznia na styl niepreferowany (restrukturyzacja poznawcza) może poszerzyć jego elastyczność. Brak uniwersalnej metody — liczy się dopasowanie." },
    { text:"Uczniowie NNP mają zawsze lepsze wyniki szkolne — nauczyciel powinien stosować wyłącznie metody analityczne, bo kształtują ten 'lepszy' styl u wszystkich uczniów", correct:false,
      fb:"❌ NNP koreluje z lepszymi wynikami w przedmiotach ścisłych, ale ZNP sprzyja naukom humanistycznym i społecznym. Narzucanie metod analitycznych uczniom ZNP może obniżyć ich motywację i wyniki. Styl jest neutralny — optymalne nauczanie dopasowuje metodę do ucznia." },
    { text:"Style poznawcze nie mają znaczenia dla nauczania — liczy się wyłącznie IQ ucznia i motywacja; Witkin sam przyznał, że ZNP nie ma implikacji pedagogicznych", correct:false,
      fb:"❌ Witkin (1977) poświęcił całą monografię implikacjom pedagogicznym ZNP. Styl poznawczy wyjaśnia wariancję w wynikach szkolnych ponad IQ. Uczniowie o tym samym IQ, ale różnym stylu, uczą się efektywniej przy różnych metodach nauczania." },
    { text:"Nauczyciel powinien zawsze stosować mieszane metody (ZNP + NNP) w równych proporcjach, niezależnie od składu klasy — żeby żaden uczeń nie był faworyzowany", correct:false,
      fb:"❌ Równy podział metod nie jest optymalną strategią — klasy mają różne składy stylów poznawczych uczniów. Skuteczniejsza jest diagnoza stylów i świadome dostosowywanie metod. Mechaniczne mieszanie bez diagnozy nie gwarantuje efektywności." }
  ],
  hint:"ZNP→struktura zewnętrzna, kontekst społeczny; NNP→samodzielne strukturyzowanie, analiza. Nauczyciel: dopasowuje metodę.",
  lesson:"Implikacje pedagogiczne ZNP (Witkin, Moore, Goodenough, Cox, 1977 — monografia). Uczniowie ZNP: preferują zewnętrzną strukturę (nauczyciel organizuje materiał), uczą się przez przykłady osadzone w kontekście społecznym (personalizacja), potrzebują wskazówek do wyodrębniania kluczowych informacji, dobrze pracują w grupach i dyskusjach. Uczniowie NNP: samodzielnie strukturyzują materiał, uczą się przez abstrakcyjne zasady i definicje, efektywni w pracy indywidualnej i zadaniach analitycznych, mniej potrzebują wskazówek organizacyjnych. Strategie nauczyciela: (1) Matching: dostosowanie metody do stylu uczniów. (2) Mismatching (restrukturyzacja): celowe ćwiczenie słabszego stylu dla poszerzenia elastyczności poznawczej. (3) Diagnoza: EFT/GEFT jako narzędzie identyfikacji ZNP uczniów." },

{ id:718, block:7, source:"cwiczenia", level:2, topic:"Style Sternberga — teoria samozarządzania umysłowego",
  question:"Jak Sternberg (1997) definiuje style myślenia w teorii samozarządzania umysłowego i czym różni się od klasycznych stylów poznawczych?",
  answers:[
    { text:"Sternberg: style myślenia = preferowane sposoby używania zdolności (nie same zdolności). Wyróżnia 13 stylów w 5 wymiarach (funkcje, formy, poziomy, zasięg, skłonności). Różnica od klasycznych stylów: Sternberg traktuje style jako analogię do form rządzenia (legislatywny, wykonawczy, sądowy)", correct:true,
      fb:"✅ Kluczowe rozróżnienie Sternberga: zdolność = czy potrafisz, styl = jak lubisz używać zdolności. Styl legislatywny: tworzenie własnych reguł, twórczość. Wykonawczy: realizacja zadań według reguł. Sądowy: ocenianie i krytyka. Stosowanie w edukacji: dopasowanie zadań do stylu ucznia." },
    { text:"Sternberg twierdzi, że style myślenia są tożsame z typami osobowości MBTI (Myers-Briggs) — jego teoria to psychometryczna walidacja Jungowskich typów w edukacji", correct:false,
      fb:"❌ Teoria Sternberga jest niezależna od MBTI i Junga. Sternberg inspirował się metaforą rządów (style jako formy zarządzania własnym umysłem), nie typologią Jungowską. Choć pewne korelacje między Sternbergiem a MBTI istnieją, to odrębne modele." },
    { text:"Style Sternberga to to samo co style uczenia się Kolba (konwergent, dywergent, asymilator, akomodator) — Kolb i Sternberg niezależnie odkryli ten sam model", correct:false,
      fb:"❌ Kolb (1984) opisuje style uczenia się przez doświadczenie (cykl doświadczenie → refleksja → konceptualizacja → eksperymentowanie). Sternberg (1997) opisuje style zarządzania własnym umysłem (legislatywny, wykonawczy, sądowy + 10 innych). To odrębne, nieizomorficzne modele." },
    { text:"Sternberg odrzuca pojęcie 'stylu' na rzecz pojęcia 'preferencja intelektualna' — uważa, że style są zbyt stałe, a preferencje są zmienne sytuacyjnie, co jest naukowe poprawniejsze", correct:false,
      fb:"❌ Sternberg używa terminu 'style myślenia' (thinking styles), nie 'preferencje intelektualne'. Nie odrzuca pojęcia stylu — twierdzi, że style są relatywnie stabilne, ale mogą się zmieniać w zależności od zadania, kulturowego kontekstu i etapu kariery." }
  ],
  hint:"Sternberg: 13 stylów, metafora rządzenia (legislatywny=tworzenie reguł, wykonawczy=realizacja, sądowy=ocena).",
  lesson:"Teoria samozarządzania umysłowego (Mental Self-Government, Sternberg, 1997): style myślenia jako preferowane sposoby organizowania własnych zdolności. Metafora: rządzenie własnym umysłem analogiczne do form rządzenia państwem. 5 wymiarów, 13 stylów: (1) Funkcje: legislatywny (tworzenie reguł, twórczość), wykonawczy (realizacja reguł, implementacja), sądowy (ocenianie i krytyka). (2) Formy: monarchiczny (jeden cel), hierarchiczny (lista priorytetów), oligarchiczny (wiele celów równolegle), anarchiczny (brak priorytetów). (3) Poziomy: globalny (ogólne idee) vs lokalny (szczegóły). (4) Zasięg: wewnętrzny (praca samodzielna) vs zewnętrzny (praca z innymi). (5) Skłonności: liberalny (nowość, zmiana) vs konserwatywny (tradycja, reguły). Różnica od ZNP/R-I: Sternberg koncentruje się na sposobach używania inteligencji, nie na percepcji czy tempie odpowiedzi." },

{ id:719, block:7, source:"cwiczenia", level:3, topic:"Style poznawcze a twórczość",
  question:"Jakie style poznawcze korelują z twórczością i dlaczego?",
  answers:[
    { text:"NNP (niezależność od pola) koreluje z twórczością — zdolność do wyodrębniania elementów i restrukturyzacji pomaga w tworzeniu nowych konfiguracji. Styl legislatywny Sternberga, szeroka kategoryzacja i tolerancja wieloznaczności (abstrakcyjność) również korelują z kreatywnością", correct:true,
      fb:"✅ Witkin: NNP architekci i designerzy osiągają wyższe wyniki w testach DT. Mechanizm: NNP = zdolność do wyodrębniania elementów z kontekstu = warunek wstępny rekombinacji twórczej. Szeroka kategoryzacja: twórcze skojarzenia odległych pojęć. Styl legislatywny: tworzenie własnych reguł = istota twórczości." },
    { text:"ZNP (zależność od pola) koreluje silniej z twórczością, bo myślenie globalne (holistyczne) umożliwia dostrzeganie niespodziewanych wzorców i analogii ukrytych w kontekście", correct:false,
      fb:"❌ Badania wskazują na NNP jako korelat twórczości, nie ZNP. Myślenie globalne ZNP utrudnia restrukturyzację — elementy są silnie powiązane z kontekstem. Twórczość wymaga zdolności do wyodrębniania elementów i łączenia ich w nowe konfiguracje — to charakterystyczne dla NNP." },
    { text:"Style poznawcze nie korelują z twórczością — twórczość wyjaśniana jest wyłącznie przez zmienne osobowościowe (O z Big Five) i zdolności DT; style są statystycznie pomijalne", correct:false,
      fb:"❌ NNP koreluje z twórczością nawet po kontroli O i IQ (Nosal, Strelau). Style mają unikalną wariancję w predykcji kreatywności. O (otwartość) i styl poznawczy to różne konstrukty, które razem wyjaśniają twórczość lepiej niż każdy osobno." },
    { text:"Tylko styl impulsywny (R-I Kagana) koreluje z twórczością — szybkie, niefiltrowane odpowiedzi generują więcej oryginalnych pomysłów niż refleksyjne, krytyczne myślenie", correct:false,
      fb:"❌ Impulsywność nie jest jednoznacznie powiązana z wyższą twórczością. Twórczość wymaga zarówno fazy generowania (DM — tu impulsywność może pomagać) jak i fazy oceny i elaboracji (gdzie refleksyjność jest potrzebna). Badania: brak spójnych dowodów, że impulsywność > refleksyjność w testach DT." }
  ],
  hint:"NNP + szeroka kategoryzacja + styl legislatywny + tolerancja wieloznaczności = korelaty twórczości.",
  lesson:"Style poznawcze a twórczość: NNP (Witkin): wyodrębnianie elementów z kontekstu → rekombinacja twórcza. Badania Nosala: NNP koreluje z fluencją i oryginalnością w testach DT. Mechanizm: NNP pozwala 'wyciągnąć' element z dotychczasowego kontekstu i wbudować go w nową strukturę. Szeroka kategoryzacja (Pettigrew): duże zakresy kategorii → odległe skojarzenia → wyższe wyniki w RAT Mednicka. Abstrakcyjność (Harvey): tolerancja wieloznaczności i wieloperspektywowość → otwartość na oryginalne rozwiązania. Styl legislatywny (Sternberg): tworzenie własnych reguł = rdzeń twórczości. Uwaga: style to czynniki wspomagające twórczość, nie wystarczające. Pełen obraz wymaga: O (otwartość), DT (zdolności dywergencyjne), motywacji wewnętrznej (Amabile), wiedzy dziedzinowej." },

{ id:720, block:7, source:"cwiczenia", level:2, topic:"Globalne vs analityczne przetwarzanie — neuropsychologia",
  question:"Jakie jest neuropsychologiczne podłoże globalnego (ZNP) i analitycznego (NNP) przetwarzania informacji?",
  answers:[
    { text:"Prawa półkula dominuje w globalnym, holistycznym przetwarzaniu (całości, konteksty, twarze); lewa — w analitycznym, sekwencyjnym. NNP koreluje z relatywną dominacją lewej półkuli; ZNP — prawej. Jednak lateralizacja wyjaśnia tylko część wariancji ZNP", correct:true,
      fb:"✅ Badania EEG (Pizzamiglio): osoby NNP wykazują większą aktywność lewopółkulową w zadaniach EFT. Jednak korelacje lateralizacji z ZNP są umiarkowane — sugerując, że ZNP to fenomen wyższego poziomu integracji, nie prostej dominacji hemisferycznej." },
    { text:"ZNP jest wyłącznie funkcją płata czołowego (kora przedczołowa) — osoby z uszkodzeniami PFC stają się ZNP, co dowodzi, że niezależność od pola wymaga intaktnych funkcji wykonawczych", correct:false,
      fb:"❌ Uszkodzenia kory przedczołowej faktycznie utrudniają NNP (planowanie, abstrakcja), ale ZNP nie jest 'wyłącznie' funkcją PFC. Badania neuropsychologiczne wskazują też na rolę płata ciemieniowego (przetwarzanie przestrzenne) i układu wzgórzowo-korowego w ZNP." },
    { text:"NNP jest całkowicie zdeterminowana przez poziom testosteronu prenatalnego — wyższy testosteron = lepsza lateralizacja = wyższa NNP; ZNP wynika z niedoboru testosteronu", correct:false,
      fb:"❌ Hipoteza testosteronu prenatalnego (Geschwind-Galaburda) dotyczy lateralizacji i pewnych zdolności przestrzennych, ale nie jest pełnym wyjaśnieniem ZNP. Różnice płci w ZNP (mężczyźni > kobiety w NNP) są częściowo zgodne z tą hipotezą, ale efekty są złożone i wieloczynnikowe." },
    { text:"Globalne i analityczne przetwarzanie to dwa niezależne systemy mózgowe bez żadnych połączeń — osoba może być jednocześnie ZNP i NNP w różnych modalnościach bez żadnej interferencji", correct:false,
      fb:"❌ ZNP/NNP to wymiar ciągły, nie dwa izolowane systemy. Obie strategie przetwarzania (globalna i analityczna) współistnieją i wzajemnie się modulują przez ciało modzelowate i inne połączenia. Spójność stylu jest względna — osoba może być umiarkowanie ZNP w jednej modalności i NNP w innej, choć ogólny profil jest spójny." }
  ],
  hint:"Prawa półkula=globalne/holistyczne (ZNP); lewa=analityczne/sekwencyjne (NNP). Korelacje umiarkowane.",
  lesson:"Neuropsychologiczne podstawy ZNP. Lateralizacja hemisferyczna: prawa półkula specjalizuje się w przetwarzaniu globalnym, holistycznym, topograficznym (twarze, przestrzeń, melodie). Lewa półkula — w analitycznym, sekwencyjnym, kategorialnym (język, logika). NNP koreluje z relatywną dominacją lewopółkulową (Pizzamiglio, Zoccolotti — badania EEG). ZNP — prawopółkulową. Ograniczenia hipotezy lateralizacyjnej: korelacje ZNP z miarami lateralizacji są umiarkowane (r≈0,3–0,4), co sugeruje, że ZNP jest fenomenem wyższego rzędu, angażującym sieci korowo-podkorowe. Rola płata ciemieniowego: przetwarzanie przestrzenne i integracja bodźców wzrokowo-przestrzennych (istotne dla RFT/EFT). Kora przedczołowa: planowanie i kontrola analitycznej strategii w EFT. Podsumowanie: ZNP ma podłoże neurobiologiczne, ale nie jest prostą funkcją jednej struktury mózgu." },

{ id:721, block:7, source:"cwiczenia", level:2, topic:"Styl atrybucji — Seligman i wyuczona bezradność",
  question:"Jak styl atrybucji (optymistyczny vs pesymistyczny) różni się od stylów poznawczych Witkina/Kagana i jaką rolę odgrywa w wyuczonej bezradności?",
  answers:[
    { text:"Styl atrybucji (Seligman): sposób wyjaśniania przyczyn zdarzeń na 3 wymiarach (wewnętrzny/zewnętrzny, stały/niestały, globalny/specyficzny). Pesymistyczny: porażki = wewnętrzne+stałe+globalne → wyuczona bezradność. Różnica od ZNP/R-I: styl atrybucji dotyczy poznawczej interpretacji przyczyn, nie percepcji czy tempa odpowiedzi", correct:true,
      fb:"✅ Seligman (1975, 1990): 'reformowana wyuczona bezradność' — bezradność pojawia się, gdy osoba przypisuje porażkę przyczynom stałym i globalnym ('jestem głupi' = wewnętrzna+stała+globalna). Styl atrybucji jest nawykowym sposobem wyjaśniania — koreluje z depresją i motywacją osiągnięć." },
    { text:"Styl atrybucji to inaczej ZNP od pola — obydwa mierzą skłonność do wyjaśniania zdarzeń przez czynniki wewnętrzne (NNP = wewnętrzny LOC) lub zewnętrzne (ZNP = zewnętrzny LOC)", correct:false,
      fb:"❌ ZNP (Witkin) i styl atrybucji (Seligman) to różne konstrukty. ZNP mierzy percepcyjne wyodrębnianie figury z tła, nie atrybucje przyczynowe. LOC (locus of control, Rotter) jest bliższy stylowi atrybucji, ale też odrębny (LOC to ogólne przekonanie o kontroli, nie nawykowy styl wyjaśniania konkretnych zdarzeń)." },
    { text:"Styl atrybucji jest wymiarem jednorodnym (optymistyczny–pesymistyczny na jednej osi); wyuczona bezradność dotyczy wyłącznie zwierząt — u ludzi jest niemożliwa ze względu na zdolność do racjonalnej reinterpretacji", correct:false,
      fb:"❌ Styl atrybucji ma 3 niezależne wymiary (wewnętrzny/zewnętrzny, stały/niestały, globalny/specyficzny), nie jeden. Wyuczona bezradność u ludzi jest dobrze udokumentowana (Hiroto & Seligman 1975, badania z nierozwiązywalnymi anagramami). Zdolność do reinterpretacji może zapobiegać bezradności, ale jej nie wyklucza." },
    { text:"Pesymistyczny styl atrybucji = ZNP; optymistyczny = NNP — to te same konstrukty mierzone różnymi narzędziami, ale empirycznie tożsame", correct:false,
      fb:"❌ Brak empirycznych dowodów na tożsamość ZNP i stylu atrybucji. ZNP mierzy percepcję przestrzenną i wyodrębnianie figury z tła. Styl atrybucji mierzy wyjaśnianie przyczyn sukcesów i porażek. Mogą korelować umiarkowanie (NNP koreluje z poczuciem kontroli wewnętrznej), ale to różne konstrukty." }
  ],
  hint:"Seligman: 3 wymiary atrybucji (wew/zew, stały/niestały, globalny/specyficzny). Pesymistyczny+stały+globalny → bezradność.",
  lesson:"Styl atrybucji (Seligman, 1975, 1990; Peterson & Seligman 1984): nawykowy sposób wyjaśniania przyczyn zdarzeń na 3 wymiarach: (1) Wewnętrzny vs Zewnętrzny: 'to moja wina' vs 'to przez okoliczności'. (2) Stały vs Niestały: 'zawsze tak jest' vs 'tym razem tak wyszło'. (3) Globalny vs Specyficzny: 'jestem do niczego' vs 'nie udało mi się w tym zadaniu'. Pesymistyczny styl: porażki = wewnętrzne + stałe + globalne; sukcesy = zewnętrzne + niestałe + specyficzne → wyuczona bezradność → depresja. Optymistyczny styl: odwrotnie. Pomiar: ASQ (Attributional Style Questionnaire). Wyuczona bezradność: Hiroto & Seligman (1975) — ludzie eksponowani na niekontrolowany hałas tracili motywację do rozwiązywania rozwiązywalnych zadań. Różnica od ZNP: styl atrybucji = interpretacja przyczyn; ZNP = percepcja pola; R-I = tempo odpowiedzi." },

{ id:722, block:7, source:"cwiczenia", level:3, topic:"Krytyka i aktualność stylów poznawczych",
  question:"Dlaczego style poznawcze 'wychodzą z mody' w badaniach psychologicznych i jakie są główne zarzuty wobec tej tradycji?",
  answers:[
    { text:"Główne zarzuty: (1) problem 'styl vs zdolność' — EFT koreluje z IQ przestrzennym; (2) proliferacja stylów bez integracji — dziesiątki niezależnych wymiarów, brak ogólnej teorii; (3) słaba predykcja kryterium ponad g i Wielką Piątkę; (4) brak spójnych implikacji klinicznych i pedagogicznych", correct:true,
      fb:"✅ Messick (1984): 'lista stylów poznawczych to lista bez końca'. Koschack i in.: korelacje między ZNP, R-I, szerokością kategoryzacji — umiarkowane lub bliskie zera → to nie jeden konstrukt. Główny problem: jeśli EFT mierzy Gv (inteligencję przestrzenną), to ZNP = zdolność, nie styl." },
    { text:"Style poznawcze wychodzą z mody, bo badania wykazały, że są identyczne z temperamentem — wszystkie wymiary stylów sprowadzają się do reaktywności Strelaua i cech FCZ-KT", correct:false,
      fb:"❌ ZNP i R-I korelują z cechami temperamentu (ZNP ~ aktywność i perseweratywność), ale nie są z nimi identyczne. Strelau sam odróżniał temperament od stylu poznawczego. Redukcja stylów do temperamentu jest zbyt uproszczona i nie jest uzasadniona empirycznie." },
    { text:"Style wychodzą z mody wyłącznie z powodów politycznych — psycholodzy zrezygnowali z nich, bo wyniki ujawniały różnice między grupami etnicznymi i mogły być dyskryminujące", correct:false,
      fb:"❌ To fałszywy powód. Style wychodzą z mody z powodów naukowych: brak spójnej teorii, problemy psychometryczne (styl vs zdolność), niska przyrostowa trafność predykcyjna. Różnice grupowe w stylach nie są głównym powodem zanikania zainteresowania tą tradycją." },
    { text:"Style wychodzą z mody, bo zostały włączone jako subfacety NEO-PI-R — Otwartość na doświadczenia zastąpiła wszystkie wcześniejsze style poznawcze jako lepszy, bardziej ogólny konstrukt", correct:false,
      fb:"❌ O (otwartość) koreluje ze stylami (ZNP, abstrakcyjność), ale ich nie zastępuje. ZNP mierzy percepcję przestrzenną, R-I — tempo odpowiedzi — to aspekty spoza zakresu O. Włączenie stylów do Big Five jest częściowe, nie pełne." }
  ],
  hint:"Krytyka: styl vs zdolność (EFT=Gv?), proliferacja bez teorii, słaba predykcja ponad g+Big Five.",
  lesson:"Dlaczego style poznawcze 'wychodzą z mody' (Strelau 2021, Matczak 2001). Główne problemy: (1) Problem styl vs zdolność: EFT koreluje z Gv (r≈0,4–0,5) → czy ZNP to styl czy zdolność przestrzenna? Jeśli zdolność, traci neutralność i sens jako konstrukt stylistyczny. (2) Proliferacja: w literaturze opisano 30+ wymiarów stylów (Riding & Rayner 1998) bez teorii integrującej — brak hierarchii, brak modelu łączącego ZNP z R-I czy szerokością kategoryzacji. (3) Słaba trafność przyrostowa: style wyjaśniają niewiele wariancji w ważnych kryteriach ponad g i Big Five. (4) Trudności pomiarowe: rzetelność testów stylów często jest niższa niż standardowych kwestionariuszy osobowości. Stan obecny: ZNP (Witkin) i R-I (Kagan) mają solidne zaplecze — inne wymiary są mniej aktywnie badane. Odrodzenie w obszarze neuropsychologii (global vs local processing) i edukacji." },

// ─────────────────────────────────────────────────────────────
// BLOK 8 — PSYCHOLOGIA TWÓRCZOŚCI
// ─────────────────────────────────────────────────────────────

{ id:801, block:8, source:"cwiczenia", level:1, topic:"Twórczość — definicja i 4P",
  question:"Jakie cztery aspekty twórczości wyróżnił Mooney (1963) i jak definiuje twórczość Morris Stein (1953)?",
  answers:[
    { text:"Mooney (1963): twórczość można przypisać — dziełu (product), procesowi (process), osobie (person) i otoczeniu/press (environment/press). Stein (1953): twórczość = proces prowadzący do nowego wytworu akceptowanego jako użyteczny przez pewną grupę w pewnym czasie", correct:true,
      fb:"✅ 4P (product, process, person, press) to ramowy model badań twórczości. Stein: ważne — twórczość jest 'powoływana do istnienia' przez pozytywną ocenę społeczną → nie ma twórczości absolutnej, lecz relatywna." },
    { text:"Mooney wyróżnił: płynność, giętkość, oryginalność i staranność jako cztery kryteria twórczości (rozwinięte przez Guilforda)", correct:false,
      fb:"❌ Płynność, giętkość, oryginalność i staranność to kryteria twórczości Guilforda i Torrance'a — nie Mooneya (1963). Mooney (1963) zaproponował strukturę 4P: dzieło, proces, osoba, otoczenie." },
    { text:"Stein (1953) definiował twórczość jako cechę trwałą osoby — albo jest się twórczym, albo nie; to elitarne ujęcie twórczości przez 'T'", correct:false,
      fb:"❌ Stein jest przedstawicielem ujęcia SPOŁECZNO-RELATYWNEGO — twórczość jest 'powoływana' przez ocenę społeczną, więc nie jest trwałą cechą osoby. To ujęcie atrybucyjne (Kastof, 1995), nie elitarne 'T'." },
    { text:"Kreatywność i twórczość są synonimami — oba pojęcia opisują ten sam fenomen i mogą być używane zamiennie", correct:false,
      fb:"❌ Strelau (2014) rozróżnia: kreatywność = cecha osoby lub proces zachodzący w człowieku. Twórczość = efekt procesu kreatywności = atrybut wytworu. Kreatywność prowadzi do twórczości, ale nie są synonimami." }
  ],
  hint:"Mooney=4P (product/process/person/press); Stein=ocena społeczna; kreatywność≠twórczość.",
  lesson:"4P Mooneya (1963) to fundamentalna rama organizacyjna badań twórczości: (1) PRODUCT — nowe i wartościowe dzieło. (2) PROCESS — ukryty proces psychiczny prowadzący do twórczego zachowania. (3) PERSON — cechy osoby twórczej. (4) PRESS — środowisko sprzyjające lub utrudniające twórczość. Stein (1953): twórczość jest relatywna — zależy od oceny społecznej w danym czasie i miejscu. Dziś coś może być twórcze, jutro banalne. To tłumaczy, dlaczego van Gogh był niedoceniany za życia." },

{ id:802, block:8, source:"cwiczenia", level:1, topic:"Kryteria twórczości — Guilford i Torrance",
  question:"Jakie cztery kryteria twórczości wyróżnia Guilford, a jakie kryterium dodał Torrance?",
  answers:[
    { text:"Guilford: (1) płynność (liczba pomysłów), (2) giętkość (różnorodność = liczba kategorii), (3) oryginalność (wskaźnik frekwencyjny — rzadkość). Torrance dodał: (4) staranność (ilość pracy w ekspresję pomysłu)", correct:true,
      fb:"✅ Płynność ≠ twórczość sama w sobie. Guilford: w masie wytworów znajdą się wartościowe. Efekt: z czasem badani stają się mniej płynni, ale bardziej oryginalni — po 'wyczerpaniu' banalnych pomysłów." },
    { text:"Guilford: originalność, użyteczność, nowość i adaptatywność. Torrance dodał: samoregulację emocjonalną jako warunek wstępny twórczości", correct:false,
      fb:"❌ To nie są kryteria Guilforda. Guilford skupił się na procesie generowania (płynność, giętkość, oryginalność). Samoregulacja emocjonalna to element osobowości twórczej (siła ego), nie kryterium produktu." },
    { text:"Guilford (1978): konwergencja, dywergencja, oryginalność, transformacja — wynikające wprost z modelu SI (struktury intelektu)", correct:false,
      fb:"❌ To uproszczona interpretacja modelu SI. Kryteria twórczości Guilforda to: płynność, giętkość, oryginalność. Dywergencja jest MECHANIZMEM twórczości, a nie kryterium oceny wytworów." },
    { text:"Guilford: płynność (liczba pomysłów), giętkość (elastyczność), oryginalność (nowość), elaboracja (rozwinięcie szczegółów). Torrance potwierdzał te same cztery bez modyfikacji", correct:false,
      fb:"❌ Elaboracja (elaboration) to kryterium używane w TTCT Torrance'a, nie Guilforda. Torrance dodał STARANNOŚĆ (ilość włożonej pracy). Guilford wyróżniał 3 główne kryteria; Torrance rozszerzył o staranność jako czwarte." }
  ],
  hint:"Guilford: płynność+giętkość+oryginalność (3); Torrance dodał staranność (4).",
  lesson:"Guilford (1967) jako pierwszy operacjonalizował twórczość. Trzy kryteria: Płynność (fluency) = liczba pomysłów w zadanym czasie. Giętkość (flexibility) = różnorodność kategorii pomysłów. Oryginalność (originality) = rzadkość pomysłu (wskaźnik frekwencyjny: ile % badanych podało ten pomysł?). Torrance dodał Staranność (elaboration) = ilość pracy w rozwinięcie pomysłu — wynika z motywacji samoistnej osób twórczych. Efekt czasu w testach twórczości: początkowo wiele płynnych, banalnych pomysłów; po ich 'wyczerpaniu' — mniej, ale bardziej oryginalne." },

{ id:803, block:8, source:"cwiczenia", level:2, topic:"RAT Mednicka — mechanizm twórczości",
  question:"Na czym polega Test Odległych Skojarzeń (RAT) Mednicka i jaki mechanizm twórczości zakłada?",
  answers:[
    { text:"RAT: znajdź JEDNO słowo łączące trzy podane (np. telefon–życie–odcinek → serial). Mechanizm: twórczość = dokonywanie ODLEGŁYCH SKOJARZEŃ. RAT to jedyny test twórczości oparty na myśleniu KONWERGENCYJNYM", correct:true,
      fb:"✅ RAT (Remote Associate Test): odległe skojarzenia łączą idee z odległych dziedzin. Konwergencyjny: jedno poprawne rozwiązanie. Odróżnia się od testów dywergencyjnych (TTCT). Korelacja RAT z IQ: r≈0.5." },
    { text:"RAT mierzy myślenie dywergencyjne (wiele różnych odpowiedzi); założenie: twórczość = maksymalna oryginalność bez ograniczeń przez logikę", correct:false,
      fb:"❌ RAT jest KONWERGENCYJNY (jedno rozwiązanie). To wyróżnia go spośród testów twórczości. Mednick zakładał, że twórczość polega na znajdowaniu UKRYTYCH połączeń między pozornie niezwiązanymi pojęciami — to wymaga logiki, nie odejścia od niej." },
    { text:"RAT to test osobowości twórczej z badań IPAR (Barron) — mierzy siłę ego i otwartość na doświadczenia u twórczych naukowców", correct:false,
      fb:"❌ IPAR (Barron) używało Testu Plam Barwnych Rorschacha, TAT, Testu Tytułów i Testu Anagramów. RAT to INNY test (Mednick, 1962) — odległe skojarzenia. Oba należą do badań twórczości, ale mierzą różne aspekty." },
    { text:"RAT koreluje z testami dywergencyjnymi (TTCT Torrance'a) r≈0.5, a z IQ — r≈0.2", correct:false,
      fb:"❌ Odwrotnie. RAT koreluje z IQ r≈0.5 (bo jest konwergencyjny). Z TTCT (dywergencyjnym) koreluje niżej r≈0.2. To empiryczny dowód, że myślenie konwergencyjne i dywergencyjne to RÓŻNE aspekty inteligencji/twórczości." }
  ],
  hint:"Jedno słowo do trzech; konwergencyjny; odległe skojarzenia; r=0.5 z IQ.",
  lesson:"RAT (Mednick, 1962): podaj jedno słowo łączące trzy pozornie niezwiązane słowa. Mechanizm: twórczość polega na skojarzeniu odległych, rzadko łączonych pojęć. Im dalsze skojarzenia — tym bardziej twórcze. Ważna własność: RAT jest KONWERGENCYJNY — ma jedno poprawne rozwiązanie. Dlatego koreluje z IQ (r≈0.5), a nie z testami dywergencyjnymi (TTCT, r≈0.2). Implikacja: twórczość ma dwa komponenty — dywergencyjny (generowanie wielu pomysłów) i konwergencyjny (znajdowanie trafnych połączeń)." },

{ id:804, block:8, source:"cwiczenia", level:2, topic:"Badania IPAR — osobowość twórcza",
  question:"Jakie wnioski przyniosły badania IPAR Barrona (1968) i co oznacza 'siła ego' u osób twórczych?",
  answers:[
    { text:"IPAR: 3-dniowa obserwacja pisarzy, naukowców, architektów. Wnioski: osoby twórcze są oryginalne i nietypowe; twórczość w jednej dziedzinie współistnieje z twórczością w wielu; twórczość niezależna od płci. Siła ego: wysoka samoocena, upór, niezależność, odporność na presję grupy", correct:true,
      fb:"✅ Siła ego (Barron) = ego-strength = spójność struktury Ja. Mierzona itemami MMPI. Konsekwencje silnego ego: ufność we własne siły, pragnienie dominacji, wytrwałość, niezależność sądów, ambicja, efektywność działań." },
    { text:"IPAR wykazał, że twórczość zależy głównie od IQ — osoby twórcze miały IQ powyżej 150. Siła ego = wysoki wynik w testach inteligencji", correct:false,
      fb:"❌ IPAR badał OSOBOWOŚĆ, nie IQ. Korelacja IQ i twórczości obowiązuje do ~110-120 IQ (hipoteza progu), powyżej zanika. Siła ego to konstrukt osobowościowy, nie intelektualny." },
    { text:"IPAR wykazał, że twórczość jest domeną wyłącznie mężczyzn — kobiety rzadko pojawiały się wśród badanych grup twórczych artystów i naukowców", correct:false,
      fb:"❌ Materiały Boguszewskiej wprost mówią: 'twórczość jest niezależna od płci'. Niereprezentatywność kobiet w badaniach IPAR wynikała z kontekstu historycznego (lata 50./60. XX w. — mniejszy dostęp kobiet do tych zawodów), nie z różnic twórczości." },
    { text:"Siła ego oznacza zdolność do represji nieprzyjemnych doświadczeń — osoby twórcze blokują negatywne emocje, co pozwala im skupić się na pracy twórczej", correct:false,
      fb:"❌ To freudowska represja, nie siła ego w sensie Barrona. Siła ego w IPAR = integracja motywów i emocji + efektywna adaptacja. Osoby twórcze paradoksalnie TOLERUJĄ dyskomfort i niejednoznaczność — nie blokują doświadczeń." }
  ],
  hint:"3 dni obserwacji; MMPI; oryginalne i nietypowe; twórczość niezależna od płci; siła ego.",
  lesson:"Badania IPAR (Institute of Personality Assessment and Research, UC Berkeley) Barrona (1968) były przełomowe metodologicznie: tygodniowe obserwacje uczestniczące, porównanie osób wysoko vs nisko twórczych (architekci, pisarze, matematycy, naukowcy). Kluczowe wyniki: (1) twórcy są oryginalni w zachowaniu. (2) twórczość jest dziedzinowo niespecyficzna — twórczy architekt jest twórczy w wielu obszarach. (3) płeć nie determinuje twórczości. Siła ego: mierzona testem Ego-Strength (Barron) z itemów MMPI — opisuje integralność i efektywność Ja." },

{ id:805, block:8, source:"cwiczenia", level:2, topic:"Hipoteza progu i korelacje IQ-twórczość",
  question:"Na czym polega hipoteza progu w relacji IQ-twórczość i jakie korelacje wykazują testy dywergencyjne vs konwergencyjne?",
  answers:[
    { text:"Hipoteza progu: IQ~110-120 to granica — poniżej korelacja IQ i twórczości jest pozytywna; powyżej — zanika. Twórczość naukowa wymaga wyższego IQ niż artystyczna. TTCT koreluje z IQ r≈0.2; RAT (konwergencyjny) r≈0.5", correct:true,
      fb:"✅ Sprawność umysłowa = warunek konieczny, ale niewystarczający twórczości. Metaanaliza Kim (2005): z 100+ badań tylko 21 spełniało kryteria — hipoteza progu kwestionowana. Malarze: korelacja może być nawet ujemna!" },
    { text:"Korelacja IQ i twórczości wynosi r=0.9 — inteligencja praktycznie w pełni determinuje twórczość. Guilford mylił się, twierdząc, że to odrębne konstrukty", correct:false,
      fb:"❌ Odwrotnie. Testy twórczości (TTCT) korelują z IQ zaledwie r≈0.2. Guilford miał rację: myślenie dywergencyjne i konwergencyjne (IQ) są odrębne. Wysoka korelacja r=0.9 wykluczałaby istnienie twórczych osób z przeciętnym IQ." },
    { text:"Hipoteza progu mówi, że powyżej IQ=150 twórczość gwałtownie wzrasta — geniusze są wyłącznie wysoko twórczy", correct:false,
      fb:"❌ Hipoteza progu twierdzi, że powyżej IQ~110-120 korelacja ZANIKA — nie że wzrasta. Osoby z wysokim IQ mogą być twórcze lub nie. Wysoki IQ nie gwarantuje twórczości — to warunek konieczny (poniżej progu), nie wystarczający (powyżej progu)." },
    { text:"TTCT Torrance'a koreluje z IQ r≈0.5, bo Torrance rozszerzył kryteria twórczości o staranność — zbliżając test do miar IQ", correct:false,
      fb:"❌ TTCT (dywergencyjny) koreluje z IQ r≈0.2 — nisko. RAT (konwergencyjny) koreluje r≈0.5 — wyżej. Staranność dodana przez Torrance'a nie zmienia fundamentalnie dywergencyjnego charakteru TTCT." }
  ],
  hint:"Próg 110-120; poniżej r>0; powyżej brak; TTCT r=0.2; RAT r=0.5; Kim 2005.",
  lesson:"Hipoteza progu (threshold hypothesis): sprawność umysłowa jest WARUNKIEM KONIECZNYM, ale nie wystarczającym twórczości. Poniżej IQ~110-120: niska inteligencja → niska twórczość (korelacja pozytywna). Powyżej progu: wysoka inteligencja nie gwarantuje twórczości — czynniki osobowościowe, motywacyjne i środowiskowe decydują. Wyjątek: malarze (wg badań IPAR) mogą mieć ujemną korelację IQ–twórczość powyżej pewnego progu. Metaanaliza Kim (2005) kwestionuje hipotezę progu — za mało badań spełnia kryteria metodologiczne." },

{ id:806, block:8, source:"cwiczenia", level:2, topic:"Otwartość na doświadczenia u twórców",
  question:"Jak Barron badał otwartość na doświadczenia u twórców i co wykazały badania McKinnona nad architektami?",
  answers:[
    { text:"Barron: twórcy preferują niesymetryczne, nieokreślone figury w teście Welcha-Barrona (tolerancja niejednoznaczności). McKinnon: twórczy architekci częściej mają nastawienie PERCEPCYJNE (vs osądzające) w typologii Junga — 58% percepcyjnych", correct:true,
      fb:"✅ Nastawienie percepcyjne Junga: otwarte, spontaniczne, elastyczne schematy. Osądzające: przewidywalne, kontrolowane schematy. Twórczy architekci: 58% percepcyjnych vs oczekiwana wartość 50% (co jest wyraźną nadreprezentacją)." },
    { text:"Barron wykazał, że twórcy mają niższe IQ niż populacja ogólna — otwartość na doświadczenia kompensuje braki intelektualne", correct:false,
      fb:"❌ Badania IPAR nie wykazały niskiego IQ u twórców — wręcz odwrotnie (hipoteza progu). Otwartość na doświadczenia to dodatkowy czynnik sprzyjający twórczości, nie substytut inteligencji." },
    { text:"McKinnon badał styl poznawczy Z-N od pola — twórczy architekci okazali się wybitnie niezależni od pola (N od pola), co potwierdza analityczne podstawy twórczości architektonicznej", correct:false,
      fb:"❌ McKinnon używał Jungowskiego wskaźnika typologicznego (percepcyjny vs osądzający), nie testu Witkina. Choć N od pola może korelować z twórczością architektoniczną (praca przestrzenna), to nie jest tożsame z badaniem McKinnona." },
    { text:"Test upodobań estetycznych Welcha-Barrona mierzy zdolność do oceny piękna — im wyższy wynik, tym wyższa estetyczna wrażliwość artystyczna", correct:false,
      fb:"❌ Test Welcha-Barrona nie mierzy estetycznej wrażliwości per se — mierzy PREFERENCJĘ nieokreślonych, niesymetrycznych, niestabilnych figur jako wskaźnik tolerancji sprzecznych/niejednoznacznych doświadczeń." }
  ],
  hint:"Test Welcha-Barrona=preferencja asymetrii; McKinnon=Jungowski wskaźnik; 58% percepcyjnych.",
  lesson:"Otwartość na doświadczenia u twórców ma dwa aspekty badania. (1) Barron: test upodobań estetycznych Welcha-Barrona — osoby twórcze preferują niesymetryczne, złożone, niestabilne figury → tolerancja niejednoznaczności, zdolność do radzenia sobie ze sprzecznymi doświadczeniami. (2) McKinnon: badania architektów — twórczy architekci częściej nastawieni percepcyjnie (w typologii Junga): otwartość, spontaniczność, realistyczna samoocena (wysoka zgodność samopisów z ocenami psychologów!). Nastawienie percepcyjne Junga = otwartość na doświadczenia + elastyczność vs nastawienie osądzające = kontrola i przewidywalność." },

{ id:807, block:8, source:"cwiczenia", level:1, topic:"Twórczość elitarna vs egalitarna",
  question:"Na czym polega podział na twórczość przez 'T' (elitarne) i przez 't' (egalitarne) i co proponuje Kocowski (1991)?",
  answers:[
    { text:"T (Twórczość elitarna): tylko wybitne umysły, dzieła o dużej wartości i dawce nowości. t (twórczość egalitarna): każdy człowiek jest twórczy w jakimś stopniu — twórczość jako ciągła cecha. Kocowski: Aktywność Potencjalnie Twórcza (APT) — zawierająca składniki procesu twórczego bez znamienitego dzieła", correct:true,
      fb:"✅ APT Kocowskiego to synteza: aktywność, która nie prowadzi do wybitnego dzieła, ale zawiera typowe składniki procesu twórczego (eksploracja, transformacja, ocena). 'Twórczość bez dzieł' — mogłaby do twórczości doprowadzić przy odpowiednio długiej kontynuacji." },
    { text:"T = twórczość instrumentalna (nastawiona na efekt), t = twórczość autoteliczna (nastawiona na proces). Kocowski: twórczość wymaga zawsze zewnętrznej oceny", correct:false,
      fb:"❌ To podział instrumentalna/autoteliczna (motywacja), nie T/t. T/t odnosi się do POZIOMU i ZAKRESU twórczości (wybitne dzieła vs codzienne). Kocowski proponuje APT jako pomost — nie twierdzi o wymogach oceny zewnętrznej." },
    { text:"T oznacza twórczość zbiorową (zespołową), t — indywidualną. Kocowski (1991) zbadał, że praca zespołowa jest zawsze bardziej twórcza niż indywidualna", correct:false,
      fb:"❌ T/t nie dotyczy zbiorowości. T = wielka twórczość (Einstein, Mozart), t = powszechna twórczość (każdy). Kocowski tworzył Aktywność Potencjalnie Twórczą jako pojęcie dla aktywności indywidualnej niekoniecznie prowadzącej do znamienitego dzieła." },
    { text:"Debata T/t jest rozstrzygnięta na rzecz ujęcia egalitarnego — psychologowie powszechnie uznają, że twórczość jest cechą ciągłą bez progu jakościowego", correct:false,
      fb:"❌ Debata NIE jest rozstrzygnięta. Obie tradycje badawcze istnieją: IPAR i badania wybitnych twórców (tradycja T), badania myślenia dywergencyjnego w populacji (tradycja t). Kocowski proponuje syntezę, nie rozstrzygnięcie." }
  ],
  hint:"T=wybitni; t=każdy=ciągła cecha; Kocowski=APT='twórczość bez dzieł'.",
  lesson:"Podział T/t (Rhodes, Stein, Nęcka) odzwierciedla napięcie w psychologii twórczości. Ujęcie elitarne (T): twórczość przysługuje nielicznym — wielkim artystom, naukowcom, wynalazcom. Tworzą dzieła o ponadprzeciętnej wartości i oryginalności. Ujęcie egalitarne (t): twórczość to cecha ciągła, różniąca się natężeniem. Każdy człowiek jest twórczy — inaczej niż geniusz, ale jakościowo podobnie. Kocowski (1991) — synteza: APT (Aktywność Potencjalnie Twórcza) = aktywność zawierająca składniki procesu twórczego, ale niekończąca się znamienitym dziełem. Mogłaby — gdyby ją kontynuować." },

{ id:808, block:8, source:"cwiczenia", level:2, topic:"Twórczość — definicja Trzebiński i Nęcka",
  question:"Jak twórczość definiuje Trzebiński (1976) oraz Nęcka (2001) — co je łączy, co różni?",
  answers:[
    { text:"Trzebiński (1976): twórczość = wytwarzanie wytworów nowych i wartościowych. Nęcka (2001): twórczość = aktywność przynosząca wytwory nowe, oryginalne i wartościowe — przy czym 'wartość' jest oceniana przez ekspertów lub społeczność. Łączy je kryterium nowości i wartości; różni — Nęcka podkreśla społeczny wymiar oceny", correct:true,
      fb:"✅ Oba kryterium nowości + wartości to minimum definicyjne twórczości. Nęcka rozszerza: nowość, oryginalność, wartość + kontekst społeczny (ekspert, społeczność). Trzebiński bardziej lapidarny. W psychologii polskiej oba ujęcia są fundamentalne." },
    { text:"Trzebiński twierdził, że twórczość jest wyłącznie procesem nieświadomym (jak Freud); Nęcka postulował pełną kontrolę świadomą w procesie twórczym", correct:false,
      fb:"❌ Żaden z autorów nie twierdził tak jednoznacznie. Nęcka (2001) opisuje zarówno świadome, jak i nieświadome etapy procesu twórczego (inkubacja = nieświadoma). Trzebiński koncentrował się na kryterium definicyjnym wytworu (nowość+wartość), nie na stopniu świadomości procesu." },
    { text:"Nęcka (2001) odrzucił kryterium wartości jako subiektywne; jego definicja opiera się wyłącznie na oryginalności (rzadkości statystycznej) wytworu", correct:false,
      fb:"❌ Nęcka (2001) zachował kryterium wartości jako konieczne — samo kryterium rzadkości statystycznej (oryginalność) jest niewystarczające (np. pisanie słów wspak jest rzadkie, ale nietwórcze). Definicja Nęcki: nowość + oryginalność + wartość (ocena ekspercka lub społeczna)." },
    { text:"Trzebiński i Nęcka są zgodni co do tego, że twórczość dotyczy wyłącznie wytworów materialnych (dzieła sztuki, wynalazki) — procesy myślowe bez efektu końcowego nie są twórcze", correct:false,
      fb:"❌ Obie definicje mogą obejmować wytwory niematerialne (np. oryginalne rozwiązanie problemu, nowa idea). Nęcka wyraźnie uwzględnia różne typy wytworów. Kocowski (APT) idzie dalej — opisuje aktywność twórczą bez wytworu. Ograniczenie do materiałów jest zbyt wąskie." }
  ],
  hint:"Trzebiński: nowość+wartość. Nęcka: nowość+oryginalność+wartość (ocena ekspercka/społeczna).",
  lesson:"Polskie definicje twórczości. Trzebiński (1976): twórczość to wytwarzanie wytworów nowych i wartościowych — lapidarność i precyzja. Nęcka (2001, 'Psychologia twórczości'): twórczość = aktywność przynosząca wytwory nowe, oryginalne i wartościowe, gdzie wartość jest określona przez ekspertów lub ważne grupy społeczne. Trzy kryteria Nęcki: (1) Nowość — wyrób musi być nowy dla twórcy lub kultury. (2) Oryginalność — statystyczna rzadkość, odmienność od istniejących wytworów. (3) Wartość — użyteczność, piękno, prawda — weryfikowana społecznie. Ważne: sama oryginalność bez wartości nie wystarcza (patologia bywa oryginalna, ale nietwórcza). Oba ujęcia łączy dyada nowość–wartość jako minimum definicyjne." },

{ id:809, block:8, source:"cwiczenia", level:2, topic:"Guilford — testy twórczości (DT)",
  question:"Jakie konkretne testy myślenia dywergencyjnego opracował Guilford do pomiaru twórczości?",
  answers:[
    { text:"Guilford opracował m.in.: Odległe Konsekwencje (list of consequences: 'Co by się stało, gdyby ludzie nie potrzebowali snu?'), Niezwykłe Zastosowania (co można zrobić z cegłą?), Szybkość Ideacyjna (wymień rzeczy okrągłe), Elastyczność Figuralna (ile figur widzisz na rysunku?)", correct:true,
      fb:"✅ Odległe Konsekwencje i Niezwykłe Zastosowania to klasyki DT Guilforda. Scorowane: fluencja (ile odpowiedzi), giętkość (ile kategorii), oryginalność (rzadkość odpowiedzi w normach), elaboracja (bogactwo szczegółów). Test Torrance'a (TTCT) rozwinął te same zasady." },
    { text:"Guilford mierzył twórczość wyłącznie przez testy projekcyjne (TAT, Rorschach), bo uważał, że twórczość tkwi w nieświadomości; testy dywergencyjne opracował Torrance", correct:false,
      fb:"❌ Guilford opracował właśnie testy dywergencyjne (DT), nie projekcyjne. To był jego kluczowy wkład: konceptualizacja fluencji, giętkości, oryginalności i elaboracji jako mierzalnych zdolności. Torrance rozwinął te testy (TTCT), ale pierwszeństwo należy do Guilforda." },
    { text:"Guilford stosował wyłącznie testy konwergentne (jedna prawidłowa odpowiedź) do pomiaru twórczości; teorie dywergencji opracował jako czysto teoretyczne, bez empirycznych narzędzi", correct:false,
      fb:"❌ Odwrotnie: Guilford wprowadził ROZRÓŻNIENIE myślenia konwergentnego i dywergencyjnego właśnie po to, by uzasadnić potrzebę nowych testów DT. Stworzył baterię testów dywergencyjnych jako praktyczne narzędzia do pomiaru twórczości (Structure of Intellect, SOI)." },
    { text:"Guilford mierzył twórczość przez czas reakcji (RT) — szybsze myślenie = bardziej twórcze; jego testy były komputerowe i reakcyjne", correct:false,
      fb:"❌ Testy Guilforda to papier-ołówek (otwarte odpowiedzi), nie pomiar czasu reakcji. Fluencja = liczba odpowiedzi w czasie limitowanym. Szybkość reakcji dotyczy innych konstruktów (temperament, R-I). Twórczość mierzy się przez jakość i różnorodność pomysłów, nie przez czas reakcji." }
  ],
  hint:"Odległe Konsekwencje ('Co gdyby nie trzeba było spać?'), Niezwykłe Zastosowania ('co z cegłą?'); fluencja+giętkość+oryginalność.",
  lesson:"Guilford (1950–1967) opracował baterię testów myślenia dywergencyjnego (DT) jako operacjonalizację twórczości. Klasyczne testy: (1) Odległe Konsekwencje (Consequences Test): 'Co by się stało, gdyby wszyscy ludzie nagle stali się niewidzialni?' — scorowane: fluencja, oryginalność. (2) Niezwykłe Zastosowania (Unusual Uses): 'Podaj jak najwięcej zastosowań cegły/spinacza biurowego' — fluencja + giętkość (kategorie). (3) Szybkość Ideacyjna (Ideational Fluency): 'Wymień jak najwięcej rzeczy okrągłych'. (4) Rozbudowywanie figury (Elaboration). Cztery wskaźniki DT: fluencja (ilość), giętkość (różnorodność kategorii), oryginalność (rzadkość statystyczna), elaboracja (bogactwo szczegółów). Torrance (TTCT, 1966) rozwinął te zasady na materiał figuralny i werbalny." },

{ id:810, block:8, source:"cwiczenia", level:2, topic:"IPAR — metody badania twórczości",
  question:"Jakie metody stosował IPAR (Institute of Personality Assessment and Research, MacKinnon) do badania wybitnie twórczych osób?",
  answers:[
    { text:"IPAR stosował: wywiady kliniczne, kwestionariusze osobowości (MMPI, MBTI, CPI), testy projekcyjne (Rorschach, TAT), testy asocjacji (RAT Mednicka), estetyczne zadania preferencji (Welsh Figure Preference Test), sędziowie kompetentni do oceny twórczości", correct:true,
      fb:"✅ Strategia IPAR: zaproszenie do centrum badań na kilka dni, intensywna ocena wielu wymiarów osobowości. Porównywano architektów twórczych vs mniej twórczych (ocena przez kompetentnych sędziów). Welsh Figure Preference: preferencja figur asymetrycznych i złożonych = korelat twórczości." },
    { text:"IPAR stosował wyłącznie testy zdolności (IQ, SAT, testy matryc) — MacKinnon uważał, że twórczość = wysoka inteligencja i badał tylko czynnik g", correct:false,
      fb:"❌ MacKinnon i IPAR wyszli od założenia, że twórczość ≠ sam IQ. Strategia IPAR: wielometodowe badanie osobowości, motywacji, stylów, wartości — nie tylko zdolności. Odkrycie: twórczy architekci mieli wyższe IQ niż średnia populacji, ale wewnątrz grupy twórczych korelacja IQ-twórczość była bliska zeru." },
    { text:"IPAR opierał się wyłącznie na badaniach laboratoryjnych z kontrolą zmiennych; nie stosował wywiadów ani samoopisu, by uniknąć subiektywności", correct:false,
      fb:"❌ IPAR słynął właśnie ze stosowania wielu różnych metod łącznie — w tym wywiadów, samoopisu i obserwacji zachowania podczas pobytu w centrum badań. Bogactwo metodologiczne (triangulacja) było mocną stroną IPAR, nie ograniczeniem do laboratorium." },
    { text:"IPAR stosował wyłącznie metody neuropsychologiczne (EEG, badanie przepływu krwi w mózgu) — MacKinnon był neuronaukowcem, nie psychologiem osobowości", correct:false,
      fb:"❌ MacKinnon był psychologiem osobowości (uczeń Murraya), nie neuronaukowcem. IPAR działał w latach 50.–60. XX w. — przed erą neuroimagingu. Metody: klasyczne narzędzia psychologiczne (kwestionariusze, testy projekcyjne, wywiady), nie neuronauka." }
  ],
  hint:"IPAR: wielometodowe (MMPI, TAT, Rorschach, RAT, Welsh FPT, wywiady) badanie osobowości twórczej przez kilka dni.",
  lesson:"IPAR (Institute for Personality Assessment and Research, Berkeley) kierowany przez Donalda MacKinnona. Badane grupy: wybitni architekci, matematycy, pisarze, naukowcy — nominowani przez kompetentnych sędziów jako twórczy vs mniej twórczy. Metody: (1) Kwestionariusze osobowości: MMPI (patologia), CPI (California Psychological Inventory), MBTI (typy Junga). (2) Testy projekcyjne: Rorschach (bogactwo wyobraźni), TAT (tematyczna apercepcja). (3) Testy asocjacji: RAT Mednicka. (4) Preferencje estetyczne: Welsh Figure Preference Test (preferencja złożonych, asymetrycznych figur = korelat twórczości). (5) Wywiady kliniczne i obserwacja. Wyniki: twórcy — wysoki O (otwartość), introwekcja, tolerancja sprzeczności, negatywna relacja z ojcem, preferencja estetyczna złożoności." },

{ id:811, block:8, source:"cwiczenia", level:2, topic:"Atrybucyjne ujęcie twórczości — Kasof",
  question:"Na czym polega atrybucyjne ujęcie twórczości Kasofa (1995)?",
  answers:[
    { text:"Kasof: twórczość nie jest obiektywną cechą wytworu — jest atrybucją (sądem) formułowanym przez obserwatora. Oceniający przypisuje twórczość dziełu na podstawie własnych schematów, wartości i kontekstu społecznego. 'Twórcze' = to, co społeczność uzna za twórcze", correct:true,
      fb:"✅ Kasof (1995) — konstruktywistyczny zwrot w psychologii twórczości. Obserwator stosuje kryterium nowości i wartości w kontekście swoich oczekiwań. Ta sama praca może być 'twórcza' dla jednej publiczności i 'banalna' dla innej. Wniosek: twórczość jest zrelatywizowana do obserwatora i kontekstu kulturowego." },
    { text:"Kasof twierdzi, że twórczość wynika wyłącznie z atrybucji wewnętrznej (twórca sam przypisuje sobie oryginalność); atrybucja zewnętrzna (ocena przez innych) nie ma znaczenia dla prawdziwej twórczości", correct:false,
      fb:"❌ Kasof koncentruje się na atrybucji OBSERWATORA (zewnętrznej), nie twórcy. Twórczość jako atrybucja = to, co odbiorcy i eksperci uznają za twórcze. Wewnętrzna atrybucja twórcy jest mniej ważna w tym ujęciu — twórczość jest konstruktem społecznym." },
    { text:"Atrybucyjne ujęcie Kasofa twierdzi, że im wyższe IQ obserwatora, tym trafniej ocenia twórczość; opiera się na teorii atrybucji Weinera", correct:false,
      fb:"❌ Kasof nie wiąże oceny twórczości z IQ obserwatora. Teoria Kasofa dotyczy społecznych i kulturowych uwarunkowań oceny twórczości — nie zdolności intelektualnych sędziów. Weiner zajmował się atrybucją przyczynową w kontekście osiągnięć (sukces/porażka), nie twórczości." },
    { text:"Kasof odrzuca rolę procesu i osoby twórcy — liczy się wyłącznie produkt (P) spośród 4P Rhodes'a; pozostałe P są irrelewantne dla definicji twórczości", correct:false,
      fb:"❌ Kasof nie odrzuca innych P — on kwestionuje obiektywność kryterium 'produktu'. Jego argument: sam produkt nie jest obiektywnie twórczy — staje się twórczy przez akt atrybucji obserwatora. To relatywizacja kryterium produktu, nie eliminacja pozostałych P." }
  ],
  hint:"Kasof: twórczość=atrybucja obserwatora (sąd społeczny), nie obiektywna cecha wytworu.",
  lesson:"Atrybucyjne ujęcie twórczości (Kasof, 1995): twórczość nie jest immanentną własnością wytworu ani osoby — jest sądem wartościującym formułowanym przez obserwatora. Obserwator (ekspert, publiczność, historyk sztuki) przypisuje twórczość na podstawie: własnych schematów, oczekiwań (co jest nowością w danej dziedzinie?), kontekstu kulturowego i historycznego, relacji do dotychczasowych wytworów. Konsekwencje: (1) Ta sama praca może być twórcza w jednym kontekście, nie w innym. (2) Twórczość jest konstruktem społecznym, nie absolutną cechą. (3) Zmiana kontekstu zmienia ocenę twórczości (Van Gogh: za życia nierozpoznany, po śmierci — geniusz). Ujęcie atrybucyjne uzupełnia inne teorie — podkreśla rolę społecznego uznania (Press) w modelu 4P." },

{ id:812, block:8, source:"cwiczenia", level:2, topic:"Zaburzenia psychiczne a twórczość",
  question:"Jakie są empiryczne ustalenia dotyczące związku między zaburzeniami psychicznymi a twórczością?",
  answers:[
    { text:"Meta-analizy wykazują wyższą częstość zaburzeń afektywnych (dwubiegunowych, depresji) wśród wybitnych twórców w sztuce i literaturze niż w populacji ogólnej; związek nie jest liniowy — ciężkie psychozy nie sprzyjają twórczości", correct:true,
      fb:"✅ Andreasen (1987): pisarze w Iowa Writers Workshop — 80% z zaburzeniami nastroju (vs 30% w grupie kontrolnej). Jamison (1993): poeci romantyczni — wysoka częstość ChAD. Ważne zastrzeżenie: łagodna hipomnia (ChAD II) sprzyja energii twórczej; ciężka mania lub psychoza — dezorganizuje myślenie." },
    { text:"Wybitni twórcy są zdrowsi psychicznie niż przeciętna populacja — twórczość jest czynnikiem ochronnym przed zaburzeniami, bo daje poczucie sensu i ekspresję emocji", correct:false,
      fb:"❌ Badania empiryczne (Andreasen, Jamison, Ludwig) wskazują na wyższe wskaźniki zaburzeń afektywnych wśród wybitnych twórców, szczególnie artystów i pisarzy. Twórczość może być czynnikiem ochronnym dla niektórych osób, ale nie jest odporna na wzrost wskaźników chorób. Hipoteza pełnego zdrowia nie jest potwierdzona." },
    { text:"Schizofrenia jest silnie powiązana z twórczością — twórcy wybitni niemal zawsze mają cechy schizofrenii; psychoza jest źródłem oryginalenych idei", correct:false,
      fb:"❌ Schizofrenia dezorganizuje myślenie i zwykle obniża twórczość w fazie aktywnej psychozy. Ludwig (1995): wybitni twórcy w sztuce ≠ schizofrenia. Łagodna schizotypia (cechy myślenia magicznego bez pełnej psychozy) koreluje z dywergencyjnym myśleniem. Pełna schizofrenia — nie sprzyja twórczości." },
    { text:"Kreacja i psychopatologia są niezależne — statystyki dotyczące zaburzeń u twórców wynikają z błędu selekcji (do historii trafiają biografie dramatyczne), nie z realnego związku", correct:false,
      fb:"❌ Argument błędu selekcji jest częściowo zasadny (tautologia ocalałych), ale badania prospektywne i na żywych twórcach (Andreasen, Jamison) kontrolują ten błąd i wciąż wykazują wyższe wskaźniki ChAD wśród artystów. Całkowite odrzucenie związku nie jest uzasadnione empirycznie." }
  ],
  hint:"ChAD (dwubiegunowe) i depresja = częstsze u twórców (Andreasen, Jamison); łagodna hipomnia sprzyja, ciężka psychoza dezorganizuje.",
  lesson:"Psychopatologia a twórczość — dane empiryczne: Andreasen (1987): pisarze w Iowa Writers Workshop — 80% z zaburzeniami nastroju (depresja, ChAD) vs 30% kontrole. Jamison (1993, 'Touched with Fire'): poeci romantyczni — wielokrotnie wyższy wskaźnik ChAD i samobójstw. Ludwig (1995, 'The Price of Greatness'): 1000+ wybitnych osób — najwyższe wskaźniki zaburzeń w grupie artystów i pisarzy, niższe u naukowców i przywódców politycznych. Interpretacja: (1) Łagodna hipomnia (ChAD II) = energia, zmniejszona potrzeba snu, przyspieszone myślenie = korzystne dla twórczości. (2) Pełna mania = dezorganizacja. (3) Depresja = introspekcja, głębia emocjonalna. (4) Schizotypia (sub-kliniczna) koreluje z myśleniem dywergencyjnym. Wspólny czynnik: otwartość na doświadczenia (O z Big Five) łączy twórczość i podatność na zaburzenia afektywne." },

{ id:813, block:8, source:"cwiczenia", level:3, topic:"Modele twórczości — komponentowy (Amabile)",
  question:"Co zakłada komponentowy model twórczości Amabile (1983) i jaką rolę przypisuje motywacji?",
  answers:[
    { text:"Amabile: twórczość wymaga trzech komponentów: (1) wiedzy dziedzinowej, (2) umiejętności twórczego myślenia (DT, styl poznawczy), (3) motywacji wewnętrznej (intrinsic). Motywacja zewnętrzna (nagrody, nadzór) osłabia twórczość — 'efekt nadmiernego uzasadnienia'", correct:true,
      fb:"✅ Klasyczne badania Amabile: dzieci rysujące 'żeby dostać nagrodę' tworzyły mniej oryginalne prace niż rysujące dla przyjemności. Wniosek: nagrody kontrolujące (expected, contingent) niszczą motywację wewnętrzną = obniżają twórczość. Nagrody informacyjne (feedback) mogą nie szkodzić." },
    { text:"Amabile twierdzi, że motywacja zewnętrzna (nagrody finansowe, prestiż) jest głównym motorem twórczości; twórcy produkują więcej i lepiej, gdy są wynagradzani", correct:false,
      fb:"❌ Amabile to autorka HIPOTEZY WEWNĘTRZNEJ MOTYWACJI twórczości. Jej badania pokazują, że motywacja zewnętrzna (kontrolująca) obniża oryginalność. To jeden z kluczowych wkładów psychologii twórczości. Nagrody finansowe mogą zwiększać produktywność, ale nie oryginalność." },
    { text:"Model Amabile zakłada, że wiedza dziedzinowa jest zbędna — nadmiar wiedzy tworzy 'funkcjonalne utrwalenie' i blokuje twórcze myślenie; najtwórcze są osoby bez specjalistycznej wiedzy", correct:false,
      fb:"❌ Amabile włącza wiedzę dziedzinową (domain-relevant skills) jako KONIECZNY komponent twórczości. Bez wiedzy nie ma twórczości — nawet wyobraźnia potrzebuje surowca. Funkcjonalne utrwalenie to efekt uboczny wiedzy, ale nie argument za jej eliminacją. Ekspertyza z elastycznością = optymum." },
    { text:"Model Amabile opisuje wyłącznie twórczość organizacyjną (innowacje w firmach); nie nadaje się do opisu twórczości artystycznej, bo ta nie wymaga motywacji zewnętrznej", correct:false,
      fb:"❌ Model Amabile opisuje twórczość w różnych dziedzinach — badała i artystów (rysowanie u dzieci) i organizacje. Hipoteza motywacji wewnętrznej jest ogólna, nie ograniczona do firm. Amabile rozwinęła model dla organizacji (KEYS), ale jego podstawy dotyczą twórczości w ogóle." }
  ],
  hint:"Amabile: 3 komponenty = wiedza + DT + motywacja wewnętrzna. Zewnętrzna (kontrolująca) = obniża oryginalność.",
  lesson:"Komponentowy model twórczości Amabile (1983): trzy niezbędne komponenty: (1) Wiedza dziedzinowa (domain-relevant skills): fakty, zasady, techniki — substrat twórczości. (2) Umiejętności twórczego myślenia (creativity-relevant skills): style poznawcze (tolerancja wieloznaczności, ryzyko), heurystyki (np. odroczona ocena w burzy mózgów). (3) Motywacja wewnętrzna (intrinsic motivation): zaangażowanie w zadanie dla jego własnej wartości — kluczowy element. Hipoteza wewnętrznej motywacji (Amabile, 1985): motywacja zewnętrzna kontrolująca (nagrody oczekiwane i warunkowe) osłabia twórczość przez 'efekt nadmiernego uzasadnienia' (Lepper, Deci). Wyjątek: nagrody informacyjne (kompetencyjny feedback) i synergistyczna motywacja zewnętrzna (inspirujące zasoby) mogą współdziałać z motywacją wewnętrzną. Zastosowania: KEYS (Keys to Creativity) — narzędzie do oceny klimatu twórczego w organizacjach." },

{ id:814, block:8, source:"cwiczenia", level:2, topic:"Twórczość a środowisko — model systemowy Csikszentmihalyi",
  question:"Na czym polega systemowy (trójczynnikowy) model twórczości Csikszentmihalyi?",
  answers:[
    { text:"Csikszentmihalyi: twórczość to wynik interakcji trzech systemów: (1) Dziedzina (domain) — symboliczny system wiedzy i reguł, (2) Pole (field) — eksperci i instytucje oceniające, (3) Osoba twórcza — która internalizuje dziedzinę i wprowadza nowość ocenianą przez pole. Twórczość = nowość zaakceptowana przez pole", correct:true,
      fb:"✅ Przykład: Van Gogh malował (Osoba) w ramach tradycji malarstwa (Dziedzina), ale za życia Pole (krytycy, galerie) nie zaakceptowało jego prac = nie był 'twórczy' za życia w rozumieniu systemowym. Dopiero po jego śmierci Pole zmieniło ocenę. Model uwypukla kulturowy i społeczny wymiar twórczości." },
    { text:"Csikszentmihalyi opisuje twórczość jako indywidualny stan przepływu (flow) — twórczość = doświadczenie flow. Nie uwzględnia roli środowiska ani oceniających", correct:false,
      fb:"❌ Csikszentmihalyi jest znany zarówno z teorii FLOW, jak i z systemowego modelu twórczości — to dwa odrębne wkłady. Model systemowy wyraźnie uwzględnia środowisko: Dziedzinę, Pole i Osobę. Flow opisuje subiektywne doświadczenie podczas procesu, nie kryteria twórczości." },
    { text:"Model Csikszentmihalyi to inaczej model 4P Rhodes'a — obaj autorzy używają tych samych pojęć, różnią się jedynie terminologią", correct:false,
      fb:"❌ To różne modele. 4P Rhodes'a (product, process, person, press) koncentruje się na opisie komponentów twórczości w osobie i jej otoczeniu. Model systemowy Csikszentmihalyi'ego podkreśla dynamikę między Dziedziną (wiedzą), Polem (instytucjami) a Osobą — czyniąc twórczość zjawiskiem systemowym." },
    { text:"W modelu Csikszentmihalyi'ego twórczość zależy wyłącznie od 'Pola' (ekspertów) — osoba twórcza i dziedzina są nieistotne; twórczy jest tylko ten, kogo uznają sędziowie", correct:false,
      fb:"❌ Model jest trójczynnikowy — wszystkie trzy systemy są niezbędne. Sama ocena Pola bez działania Osoby i bez Dziedziny nie tworzy twórczości. Osoba musi zinternalizować Dziedzinę i wprowadzić nowość — dopiero Pole ją ocenia. Redukcja do samego Pola jest błędna." }
  ],
  hint:"Csikszentmihalyi: Dziedzina (wiedza) × Pole (eksperci) × Osoba = twórczość = nowość zaakceptowana przez Pole.",
  lesson:"Systemowy model twórczości (Csikszentmihalyi, 1988, 1996): twórczość jako zjawisko systemowe, nie wyłącznie psychologiczne. Trzy systemy: (1) Dziedzina (Domain): symboliczny system reguł, technik i wiedzy — malarstwo, matematyka, muzyka. (2) Pole (Field): eksperci, krytycy, instytucje (galerie, redakcje) oceniające nowości w dziedzinie. (3) Osoba twórcza: internalizuje dziedzinę, tworzy nowość, poddaje ją ocenie pola. Twórcze odkrycie = nowość zaakceptowana przez pole i włączona do dziedziny. Implikacje: (1) Twórczość jest zrelatywizowana historycznie i kulturowo. (2) Zmiana pola (rewolucja w estetyce) zmienia to, co uważamy za twórcze. (3) Osoba musi znać 'zasady gry' dziedziny (ekspertyza) by je sensownie przekroczyć. Model uzupełnia psychologiczne teorie 4P i komponentowe." },

{ id:815, block:8, source:"cwiczenia", level:3, topic:"Myślenie dywergencyjne vs konwergencyjne",
  question:"Jak Guilford definiuje myślenie dywergencyjne i konwergencyjne i w jakich sytuacjach każde z nich jest adaptacyjne?",
  answers:[
    { text:"Konwergencyjne (KM): dąży do jednego poprawnego rozwiązania (typowe dla testów IQ). Dywergencyjne (DM): generuje wiele różnych rozwiązań z jednego punktu wyjścia (typowe dla problemów otwartych). KM adaptacyjne w dobrze ustrukturowanych problemach; DM — w problemach twórczych, nieokreślonych", correct:true,
      fb:"✅ Guilford (1950): KM = wymagane w testach tradycyjnych (jedna odpowiedź). DM = fluencja, giętkość, oryginalność. Kreatywność wymaga DM, ale konwergencja jest potrzebna do finalnego wyboru i realizacji pomysłu. Efektywna twórczość = oscylacja między DM i KM." },
    { text:"Myślenie dywergencyjne = myślenie lateralne (de Bono) — oba terminy są synonimami wprowadzonymi przez Guilforda i de Bono jednocześnie", correct:false,
      fb:"❌ Myślenie dywergencyjne (Guilford, 1950) i myślenie lateralne (de Bono, 1967) to podobne, ale różne koncepcje. Guilford opisywał strukturę intelektu i mierzył DM testami; de Bono rozwijał techniki heurystyczne (np. 'kapelusz niebieski') jako praktyczne narzędzia. Guillford jest wcześniejszy i stricte naukowy." },
    { text:"Myślenie dywergencyjne jest zawsze lepsze od konwergencyjnego — twórcze osoby nigdy nie korzystają z myślenia konwergentnego, bo blokuje ono oryginalność", correct:false,
      fb:"❌ Efektywna twórczość wymaga OBYDWU trybów. DM = generowanie pomysłów (szerokość). KM = selekcja, ocena, realizacja (głębokość). Bez konwergencji twórca zostaje z chaosem pomysłów bez finalizacji. Guilford sam mierzył oba typy myślenia jako odrębne, ale komplementarne zdolności." },
    { text:"Myślenie dywergencyjne i konwergencyjne są tożsame z myśleniem indukcyjnym i dedukcyjnym — Guilford zmienił jedynie nazwy klasycznych kategorii logiki", correct:false,
      fb:"❌ Indukcja/dedukcja to pojęcia z logiki i epistemologii (od szczegółu do ogółu i odwrotnie). DM/KM to pojęcia z psychologii poznawczej dotyczące liczby generowanych rozwiązań. Guilford opisywał strukturę intelektu (SOI), nie przepisywał logiki klasycznej pod nowe nazwy." }
  ],
  hint:"KM=jedno rozwiązanie (IQ); DM=wiele rozwiązań (twórczość). Oba potrzebne — DM generuje, KM wybiera.",
  lesson:"Myślenie dywergencyjne i konwergencyjne (Guilford, 1950, 1967). Myślenie konwergencyjne (KM): poszukiwanie jednej poprawnej odpowiedzi z danych przesłanek. Mierzone klasycznymi testami IQ (Matryce Ravena, Wechsler). Adaptacyjne przy dobrze ustrukturowanych problemach. Myślenie dywergencyjne (DM): generowanie wielu różnorodnych odpowiedzi z jednego punktu wyjścia. Mierzone testami DT (Guilford, TTCT Torrance'a). Cztery wskaźniki: fluencja (ilość), giętkość (kategorie), oryginalność (rzadkość), elaboracja (szczegółowość). Adaptacyjne przy otwartych, słabo ustrukturowanych problemach. Twórczy proces wymaga obu: DM w fazie generowania pomysłów (inkubacja → olśnienie) + KM w fazie weryfikacji i realizacji (Wallas: elaboracja + weryfikacja). Korelacja DM–IQ: umiarkowana (r≈0,3–0,4) — czyli twórczość i inteligencja powiązane, ale rozłączne." },

{ id:816, block:8, source:"cwiczenia", level:2, topic:"Proces twórczy — model Wallasa",
  question:"Jakie cztery etapy procesu twórczego wyróżnił Wallas (1926) i co charakteryzuje każdy z nich?",
  answers:[
    { text:"(1) Preparacja: świadome zbieranie informacji i definiowanie problemu. (2) Inkubacja: nieświadome przetwarzanie — problem 'odłożony na bok', ale mózg pracuje. (3) Olśnienie (iluminacja): nagłe pojawienie się rozwiązania w świadomości ('aha!'). (4) Weryfikacja: sprawdzenie i dopracowanie rozwiązania", correct:true,
      fb:"✅ Model Wallasa (1926) jest najstarszym i najbardziej cytowanym modelem procesu twórczego. Inkubacja jest kluczowym etapem — wyjaśnia, dlaczego rozwiązania przychodzą 'pod prysznicem' (rozluźnienie → ustępuje blokada funkcjonalna). Weryfikacja = myślenie konwergencyjne (KM)." },
    { text:"(1) Inspiracja: zewnętrzny bodziec wyzwala twórcze myślenie. (2) Elaboracja: rozwijanie pomysłu w szczegóły. (3) Ewaluacja: ocena przez ekspertów. (4) Implementacja: wdrożenie rozwiązania w praktyce", correct:false,
      fb:"❌ To nie model Wallasa. Wallas (1926): Preparacja → Inkubacja → Iluminacja → Weryfikacja. Podany zestaw przypomina model innowacji organizacyjnych, nie klasyczny model procesu twórczego. Inkubacja (nieświadome przetwarzanie) jest specyficznym wkładem Wallasa." },
    { text:"Wallas wyróżnił dwa etapy: dywergencję (generowanie pomysłów) i konwergencję (wybór najlepszego). Czterostopniowy model opracował Guilford w 1967", correct:false,
      fb:"❌ Model dwufazowy (dywergencja/konwergencja) to Guilford i de Bono, nie Wallas. Wallas (1926, 'The Art of Thought') opisał cztery etapy: Preparacja, Inkubacja, Iluminacja, Weryfikacja. Model Wallasa poprzedza Guilforda o ponad 20 lat." },
    { text:"Wallas twierdził, że wszystkie etapy są świadome i kontrolowane przez wolę. Inkubacja to celowa przerwa stosowana jako technika twórcza, nie nieświadome przetwarzanie", correct:false,
      fb:"❌ Wallas podkreślał nieświadomy charakter inkubacji — to właśnie odróżniało jego model od czysto racjonalnych opisów twórczości. Inkubacja jest NIEŚWIADOMA i MIMOWOLNA — twórca 'odkłada' problem, a mózg sam pracuje bez świadomego zaangażowania." }
  ],
  hint:"Wallas 1926: Preparacja → Inkubacja (nieświadoma) → Iluminacja (aha!) → Weryfikacja.",
  lesson:"Model procesu twórczego Wallasa (1926, 'The Art of Thought'): (1) Preparacja (Preparation): świadome zbieranie informacji, definiowanie problemu, aktywne poszukiwanie rozwiązań. Konwergentne i dywergentne. (2) Inkubacja (Incubation): świadome odłożenie problemu — nieświadome przetwarzanie trwa. Mechanizm: osłabienie hamowania funkcjonalnego, aktywacja odległych skojarzeń, praca sieci Default Mode Network (DMN). (3) Iluminacja (Illumination): nagłe uświadomienie rozwiązania — 'Eureka!'. Typowo pojawia się podczas relaksu (spacer, kąpiel). (4) Weryfikacja (Verification): sprawdzenie trafności rozwiązania, opracowanie szczegółów, myślenie konwergencyjne. Aktualność: badania neuronaukowe (Beaty et al., Jung et al.) potwierdzają rolę DMN w inkubacji i iluminacji. Model Wallasa jest punktem wyjścia większości współczesnych modeli procesu twórczego." },

{ id:817, block:8, source:"cwiczenia", level:2, topic:"Torrance — TTCT i pomiar twórczości",
  question:"Czym jest TTCT (Test Twórczego Myślenia Torrance'a) i jak różni się od testów Guilforda?",
  answers:[
    { text:"TTCT (Torrance, 1966): bateria zadań figuralnych i werbalnych mierzących DT — np. 'ulepsz zabawkę', 'co by się stało gdyby...', uzupełnianie figur. Różnica od Guilforda: TTCT jest znormalizowany i standaryzowany jako test diagnostyczny; Guilford opracował testy badawcze, nie diagnostyczne", correct:true,
      fb:"✅ TTCT = najpowszechniej stosowany standaryzowany test DT. Wersja figuralna (3 aktywności: Komponowanie Obrazu, Uzupełnianie Figur, Linie) i werbalna (7 aktywności). Wskaźniki: fluencja, giętkość, oryginalność, elaboracja + wskaźnik kreatywności (Creativity Index) w nowszych wersjach." },
    { text:"TTCT mierzy wyłącznie IQ twórcze (Creative Quotient, CQ) — jest skróconą wersją testu IQ z zadaniami otwartymi zamiast zamkniętych", correct:false,
      fb:"❌ TTCT nie mierzy 'IQ twórczego' — koreluje z IQ umiarkowanie (r≈0,3), ale mierzy odrębny konstrukt: zdolności dywergencyjne. Nie jest skróconą wersją testu IQ — zadania są jakościowo różne (otwarte, bez jednej poprawnej odpowiedzi)." },
    { text:"TTCT mierzy twórczość przez ocenę wytworu gotowego (esej, rysunek) przez ekspertów — jest testem twórczości ipsatywnym, nie normatywnym", correct:false,
      fb:"❌ TTCT to test normatywny (wyniki porównywane z normami wiekowymi), nie ipsatywny. Scoring TTCT jest zobiektywizowany — odpowiedzi oceniane według klucza (oryginalność: rzadkość w bazie normatywnej). Eksperci nie oceniają subiektywnie — stosują wystandaryzowane kryteria." },
    { text:"Guilford i Torrance mierzyli dokładnie to samo; TTCT to jedynie przetłumaczona i przemianowana wersja testów Guilforda bez żadnych modyfikacji", correct:false,
      fb:"❌ Torrance rozwinął i rozszerzył podejście Guilforda — dodał wersję figuralną, nowe aktywności, standaryzację dla populacji szkolnej. TTCT ma własne normy i scoring. Torrance inspirował się Guilfordem, ale stworzył odrębny, szeroko stosowany instrument diagnostyczny." }
  ],
  hint:"TTCT: figuralny + werbalny, standaryzowany dla dzieci; fluencja+giętkość+oryginalność+elaboracja.",
  lesson:"TTCT (Torrance Tests of Creative Thinking, Torrance, 1966). Dwie wersje: Figuralna (F) i Werbalna (V). Wersja figuralna — 3 aktywności: (1) Komponowanie obrazu (z naszkicowanej figury stwórz rysunek). (2) Uzupełnianie figur (10 figur do rozwinięcia w rysunki). (3) Linie (30 par linii do rozwinięcia). Wersja werbalna — 7 aktywności m.in.: 'Zadawanie pytań', 'Odgadywanie przyczyn', 'Odgadywanie konsekwencji', 'Ulepszenie produktu'. Wskaźniki: fluencja (liczba odpowiedzi), giętkość (liczba kategorii — tylko V), oryginalność (rzadkość statystyczna), elaboracja (bogactwo szczegółów). Nowsze wersje (TTCT, 1998): Creativity Index — kombinacja wskaźników. Trafność predykcyjna: badania podłużne Torrance'a (Follow-up 1980, 2000): TTCT w dzieciństwie przewiduje twórcze osiągnięcia w dorosłości niezależnie od IQ." },

{ id:818, block:8, source:"cwiczenia", level:3, topic:"Osobowość twórcza — profil cech",
  question:"Jaki profil cech charakteryzuje wybitnie twórcze osoby według badań IPAR (MacKinnon) i meta-analiz?",
  answers:[
    { text:"Wysoka otwartość na doświadczenia (O), tolerancja wieloznaczności, introwekcja (w typologii Junga), niezależność od pola (NNP), preferencja złożoności i asymetrii (Welsh FPT), wysoka motywacja wewnętrzna, samosterowność, gotowość do ryzyka", correct:true,
      fb:"✅ MacKinnon (IPAR): twórczy architekci vs mniej twórczy — wyższe O, niezależność od pola, preferencja asymetrycznych figur Welscha. Meta-analiza Feist (1998): otwartość, nonkonformizm, impulsywność (tylko w sztuce), motywacja wewnętrzna — najsilniejsze korelaty twórczości." },
    { text:"Wysoka ekstrawersja, sumienność i stabilność emocjonalna (niska N) — twórcy to osoby zorganizowane i odporne na stres, zdolne do długotrwałej systematycznej pracy", correct:false,
      fb:"❌ Badania wskazują na mieszany profil: twórcy naukowi są często introwertyczni i sumienni, ale twórcy artystyczni — bardziej impulsywni i neurotyczni. Ogólnie O (otwartość) jest silniejszym korelatem twórczości niż E, C czy N. Niska sumienność w fazie generowania pomysłów może sprzyjać twórczości." },
    { text:"Twórcy mają przeciętny profil Big Five — twórczość nie koreluje z cechami osobowości, lecz wyłącznie ze zdolnościami dywergencyjnymi (DT) i IQ", correct:false,
      fb:"❌ Meta-analiza Feist (1998): O koreluje z twórczością r≈0,4; niska A i C (u artystów) r≈0,2–0,3. Twórczość NIE jest wyłącznie zdolnościowa — osobowość wyjaśnia dodatkową wariancję ponad DT i IQ. Profil Big Five twórców różni się od populacji ogólnej." },
    { text:"Twórcy charakteryzują się wysokim psychotyzmem (P) w skali Eysencka — psychotyzm mierzy dosłownie predyspozycję do psychozy, co potwierdza związek twórczości z patologią", correct:false,
      fb:"❌ Eysenck (1995) twierdził, że wysoki P koreluje z DT, ale P w skali Eysencka mierzy nonkonformizm, impulsywność, zimny stosunek do innych — nie psychozę kliniczną. Twórczość koreluje z podklinicznymi cechami (schizotypia), nie z kliniczną psychozą." }
  ],
  hint:"Profil twórczy: O↑, tolerancja wieloznaczności, NNP, introwekcja, preferencja złożoności, motywacja wewnętrzna.",
  lesson:"Profil osobowości twórczej — synteza badań. Meta-analiza Feist (1998, 66 badań): najsilniejsze korelaty: otwartość na doświadczenia (O, r≈0,4), niska ugodowość (A↓), autonomia i nonkonformizm, motywacja wewnętrzna, pewność siebie. IPAR (MacKinnon): architekci twórczy — wysoka O, introwekcja Jungowska, NNP, preferencja złożoności (Welsh FPT), tolerancja wieloznaczności, negatywna relacja z ojcem (niezależność). Różnice dziedzinowe: twórcy artystyczni — wyższe N, O, niższe A, C; twórcy naukowi — niższe N, wyższe C i O, bardziej introwertyczni. Wspólny mianownik: O jest jedyną cechą Big Five silnie i konsekwentnie korelującą z twórczością we wszystkich dziedzinach. Mechanizm: O = otwartość na nowe doświadczenia i idee → większa eksploracja → więcej materiału do twórczej rekombinacji." },

{ id:819, block:8, source:"cwiczenia", level:2, topic:"Środowisko twórcze — Press w modelu 4P",
  question:"Na czym polega czwarty 'P' w modelu Rhodes'a — Press (środowisko) — i jakie warunki środowiskowe sprzyjają twórczości?",
  answers:[
    { text:"Press = środowisko zewnętrzne i psychologiczne, w którym odbywa się twórczość. Sprzyjające: autonomia, tolerancja ryzyka i błędów, mentoring, nieformalna komunikacja, brak nadmiernej kontroli zewnętrznej. Hamujące: nadzór kontrolujący, presja czasowa, rywalizacja (Amabile), conformity pressure", correct:true,
      fb:"✅ Amabile: organizacyjny klimat twórczy = autonomia + złożoność zadań + wsparcie organizacji + pozytywna praca zespołowa. KEYS (Amabile): kwestionariusz klimatu twórczego. Badania: 'evaluation apprehension' (lęk przed oceną) hamuje twórczość — stąd zasada odroczonej oceny w burzy mózgów." },
    { text:"Press oznacza wyłącznie presję wyników (performance pressure) — Rhod opisał ją jako negatywny czynnik, który zawsze hamuje twórczość. Środowisko sprzyjające to całkowity brak wymagań", correct:false,
      fb:"❌ Press u Rhodes'a to szerokie pojęcie środowiska — zarówno sprzyjającego, jak i hamującego. Amabile rozróżnia presję kontrolującą (hamuje) od wyzwania (sprzyja). Całkowity brak wymagań (nuda, brak sensu) też nie sprzyja twórczości — umiarkowane wyzwanie jest optymalne." },
    { text:"Press to presja biologiczna (hormony, neuroprzekaźniki) działająca na twórcę — wewnętrzne środowisko biochemiczne organizmu determinujące poziom kreatywności", correct:false,
      fb:"❌ Press u Rhodes'a to środowisko ZEWNĘTRZNE (społeczne, kulturowe, organizacyjne), nie biologiczne. Biologiczne uwarunkowania twórczości to odrębny obszar badań. Model 4P: Product (wytwór), Process (proces), Person (osoba), Press (środowisko zewnętrzne)." },
    { text:"Zgodnie z modelem Rhodes'a Press jest najważniejszym z 4P — bez odpowiedniego środowiska żadna twórczość nie jest możliwa, nawet u osób z wysokim potencjałem twórczym", correct:false,
      fb:"❌ Model Rhodes'a (4P) zakłada interakcję wszystkich czterech komponentów — żaden nie jest 'najważniejszy' w izolacji. Środowisko (Press) jest koniecznym warunkiem, ale bez Osoby (Person) z odpowiednim potencjałem i Procesu nie wystarczy. Podkreślanie jednego P kosztem innych jest niezgodne z duchem modelu." }
  ],
  hint:"Press=środowisko zewnętrzne: autonomia, tolerancja błędów sprzyjają; nadzór kontrolujący, presja oceny hamują.",
  lesson:"Press (środowisko) w modelu 4P Rhodes'a (1961). Elementy sprzyjające twórczości: (1) Autonomia: swoboda wyboru metod i problemów (Amabile: jeden z najsilniejszych korelatów klimatu twórczego). (2) Tolerancja ryzyka i błędów: organizacja/nauczyciel akceptuje niepowodzenia jako część procesu. (3) Wsparcie twórczości: mentoring, dostęp do zasobów. (4) Pozytywne relacje zespołowe: zaufanie, otwartość komunikacji. (5) Złożoność i wyzwanie zadań. Elementy hamujące twórczość (Amabile): (1) Nadzór kontrolujący (surveillance). (2) Nagrody oczekiwane i kontrolujące. (3) Ograniczenia wyboru (brak autonomii). (4) Presja współzawodnictwa (competitive threats). (5) Ograniczenia czasowe (deadline pressure). KEYS — kwestionariusz klimatu twórczego Amabile (1996): mierzy percepcję organizacyjnego środowiska twórczego. Csikszentmihalyi: 'Pole' (eksperci, instytucje) to Press w ujęciu systemowym." },

{ id:820, block:8, source:"cwiczenia", level:3, topic:"Burza mózgów i techniki twórcze",
  question:"Na czym polega burza mózgów (brainstorming) Osborna i jakie są empiryczne ograniczenia tej metody?",
  answers:[
    { text:"Brainstorming (Osborn, 1953): cztery zasady — (1) odroczenie oceny (bez krytyki), (2) swoboda myślenia (nawet absurdalne pomysły), (3) ilość ważna (fluencja), (4) kombinowanie pomysłów. Empiryczne ograniczenie: 'blokowanie produkcji' — grupy generują mniej pomysłów niż ta sama liczba osób pracujących indywidualnie (nominal groups)", correct:true,
      fb:"✅ Taylor et al. (1958) i meta-analiza Mullen et al. (1991): grupy brainstormingowe są mniej wydajne niż 'nominalne' grupy (suma indywidualnych sesji). Przyczyny: social loafing (próżniactwo społeczne), evaluation apprehension (lęk przed oceną mimo zasady), blokowanie produkcji (czekasz, aż inni skończą mówić). Rozwiązanie: brainwriting, elektroniczny brainstorming." },
    { text:"Brainstorming jest najbardziej efektywną techniką twórczą — meta-analizy pokazują, że grupy brainstormingowe generują 3× więcej oryginalnych pomysłów niż praca indywidualna", correct:false,
      fb:"❌ To odwrotność wyników empirycznych. Meta-analiza Mullen et al. (1991): grupy brainstormingowe generują MNIEJ i MNIEJ oryginalne pomysły niż równoważne grupy nominalne. Popularność brainstormingu w biznesie nie jest podparta efektywnością empiryczną." },
    { text:"Brainstorming działa tylko w kulturach kolektywistycznych (Azja); w kulturach indywidualistycznych (Zachód) praca grupowa zawsze obniża twórczość ze względu na silny indywidualizm", correct:false,
      fb:"❌ Blokowanie produkcji i próżniactwo społeczne obserwowano głównie w zachodnich próbach — nie ma dowodów, że kultura kolektywistyczna eliminuje te efekty. Problem brainstormingu jest procesualny (kolejność mówienia), nie kulturowy. Elektroniczny brainstorming działa lepiej niezależnie od kultury." },
    { text:"Zasada 'odroczenia oceny' w brainstormingu jest błędna — badania wykazały, że ocena krytyczna podczas sesji zwiększa oryginalność, bo eliminuje słabe pomysły na bieżąco", correct:false,
      fb:"❌ Badania są mieszane. Nemeth et al. (2004): krytyczna debata może zwiększać liczbę pomysłów, ale głównie przez stymulację poznawczą, nie ocenę wartości. Standardowy brainstorming z odroczeniem oceny nadal jest skuteczny w zapobieganiu lękowi przed oceną (evaluation apprehension), który hamuje dzielenie się oryginalnym pomysłem." }
  ],
  hint:"Osborn: odroczenie oceny, swoboda, ilość, kombinowanie. Słabość: blokowanie produkcji → grupy < nominalne.",
  lesson:"Brainstorming (Osborn, 1953, 'Applied Imagination'): cztery zasady: (1) Odroczenie oceny — brak krytyki podczas sesji. (2) Swoboda myślenia — nawet absurdalne pomysły mile widziane. (3) Ilość ponad jakością — więcej pomysłów = więcej oryginalnych. (4) Budowanie na pomysłach innych (kombinowanie). Empiryczna weryfikacja: Taylor, Berry & Block (1958): grupy brainstormingowe < grupy nominalne (suma indywidualnych sesji). Meta-analiza Mullen et al. (1991): efekt spójny i duży. Trzy mechanizmy blokowania: (1) Blokowanie produkcji: tylko jedna osoba mówi na raz; czekanie = utrata pomysłów. (2) Social loafing (próżniactwo społeczne): zmniejszony wysiłek w grupie. (3) Evaluation apprehension: mimo zasady — lęk przed oceną trwa. Alternatywy: Brainwriting (pisanie, nie mówienie), elektroniczny brainstorming (eliminuje blokowanie), 6-3-5 Methode." },

{ id:821, block:8, source:"cwiczenia", level:2, topic:"Twórczość w cyklu życia — szczytowy okres",
  question:"Kiedy twórcze osiągnięcia osiągają szczyt w ciągu życia i czy jest to zależne od dziedziny?",
  answers:[
    { text:"Lehman (1953) i Simonton (1988): szczyt twórczości w naukach ścisłych i matematyce ok. 30–35 r.ż.; w naukach humanistycznych i filozofii — ok. 40–45 r.ż.; sztuka — między tymi biegunami. Wiek olśnienia zależy od długości okresu przygotowania specjalistycznego", correct:true,
      fb:"✅ Simonton: 'kariery', nie 'wiek' — po osiągnięciu szczytu liczba publikacji/dzieł spada, ale jakość pozostaje względnie stała. Reguła 10 lat (Ericsson): mistrzostwo wymaga ~10 000 godzin treningu → dziedziny o krótszym przygotowaniu mają wcześniejszy szczyt." },
    { text:"Twórcze osiągnięcia rosną stale przez całe życie — im starszy twórca, tym większa mądrość i doświadczenie, tym lepsze dzieła. Szczyt twórczości jest zawsze w starości (po 60. r.ż.)", correct:false,
      fb:"❌ Zarówno Lehman jak i Simonton wykazują krzywą odwróconego U — wzrost do szczytu, potem spadek ilości (choć nie zawsze jakości). Stałe narastanie aż do starości nie jest wsparte danymi. Są twórcy aktywni w starości (Verdi, Titian), ale to wyjątki, nie reguła." },
    { text:"Wszystkie dziedziny mają szczyt twórczości w tym samym wieku (~25 r.ż.) — młodość i energia biologiczna są najważniejszymi czynnikami twórczości", correct:false,
      fb:"❌ Simonton (1988) wyraźnie wykazuje różnice dziedzinowe. Matematycy i fizycy (krótki trening + formalne reguły) osiągają szczyt wcześniej niż historycy czy filozofowie (długi trening, wiedza deklaratywna). Biologiczna energia to jeden czynnik; kompetencja dziedzinowa to drugi — i on przesuwa szczyt w czasie." },
    { text:"Twórcze osiągnięcia są niezależne od wieku — twórczość to wyłącznie cecha osobowości stała przez całe życie; starsi i młodsi twórcy nie różnią się produktywnością twórczą", correct:false,
      fb:"❌ Dane Lehmana i Simontona jednoznacznie wskazują na zależność twórczości od wieku — krzywa odwróconego U jest replikowanym wynikiem. Twórczość ma komponenty zarówno osobowościowe (stałe), jak i zależne od biologii i kompetencji (zmienne z wiekiem)." }
  ],
  hint:"Lehman/Simonton: ścisłe=szczyt ~30–35; humanistyczne=~40–45. Krzywa odwróconego U. Ericsson: 10 000 godzin.",
  lesson:"Twórczość w ciągu życia. Lehman (1953, 'Age and Achievement'): szczyt produktywności twórczej zależy od dziedziny. Nauki ścisłe i matematyka: ok. 30–35 lat (krótki trening, młode umysły przynoszą przełomy — Einstein: SR w wieku 26 lat). Chemia, biologia: ok. 35–40 lat. Nauki humanistyczne i filozofia: ok. 40–45 lat (wymagają szerokiej wiedzy). Literatura: zmienna. Simonton (1988, 'Scientific Genius'): Produktywność (liczba dzieł) = krzywa odwróconego U. Jakość (proporcja arcydzieł) = stała przez całą karierę (hipoteza losowości: każde dzieło ma stałą szansę bycia arcydziełem). Reguła 10 lat (Ericsson 1993): deliberate practice ~10 000 godz. = mistrzostwo. Dziedziny wymagające dłuższego przygotowania → późniejszy szczyt. Wyjątki: twórcy aktywni w starości (Verdi, Titian, Picasso) — wysoka produktywność kompensuje spadek jakości." },

{ id:822, block:8, source:"cwiczenia", level:3, topic:"4P Rhodes'a — integracja modelu",
  question:"Na czym polega model 4P Rhodesa (1961) i jak powiązane są ze sobą cztery komponenty?",
  answers:[
    { text:"Rhodes (1961): twórczość jako integracja 4P — Person (osoba: cechy, motywacja, wiedza), Process (proces: etapy myślenia, Wallas), Product (wytwór: kryteria nowości i wartości), Press (środowisko: fizyczne i społeczne). Powiązania: osoba kształtuje proces → prowadzi do wytworu → ocenianego przez środowisko → które zwrotnie kształtuje osobę", correct:true,
      fb:"✅ Model 4P jest meta-modelem integrującym różne podejścia do twórczości. Rhodes zaproponował go jako framework do organizowania badań, nie teorię predykcyjną. Współcześnie: 6P (dodano Persuasion i Potential) lub 5P (+ Potential). Strelau: model 4P spaja osobowość twórczą z kontekstem społecznym." },
    { text:"Model 4P zakłada, że tylko dwa P są naukowo mierzalne — Person i Product; Process i Press są zbyt subiektywne do operacjonalizacji i pomiaru psychologicznego", correct:false,
      fb:"❌ Wszystkie 4P mają operacjonalizacje: Process (TTCT, protokoły myślenia na głos, neuroimaging), Press (KEYS Amabile, ocena klimatu organizacyjnego), Person (NEO-PI-R, MSCEIT), Product (oceny ekspertów, Consensual Assessment Technique Amabile). Twierdzenie o niemierzalności Procesu i Press jest błędne." },
    { text:"Rhodes twierdził, że Person jest najważniejszym P — bez wybitnej osoby twórczej żadne środowisko, proces ani wytwór nie mają znaczenia. To podejście 'great man theory' w twórczości", correct:false,
      fb:"❌ Rhodes zaproponował model jako opis wielokierunkowych interakcji, nie hierarchię ważności. Żaden z 4P nie jest nadrzędny. Systemowe podejście Csikszentmihalyi'ego (Dziedzina × Pole × Osoba) bezpośrednio kontrastuje z 'great man theory' — twórczość to właściwość systemu, nie jednostki." },
    { text:"4P Rhodes'a to to samo co model KEYS Amabile — oba opisują klimat twórczy w organizacjach za pomocą czterech identycznych komponentów", correct:false,
      fb:"❌ KEYS (Amabile, 1996) to kwestionariusz klimatu twórczego w organizacjach — mierzy sześć wymiarów środowiska pracy (Press). Model 4P Rhodes'a to meta-framework opisujący cztery różne aspekty twórczości (Person, Process, Product, Press). KEYS operacjonalizuje tylko jeden element (Press) z modelu Rhodes'a." }
  ],
  hint:"Rhodes 1961: Person×Process×Product×Press. Pętla zwrotna: środowisko kształtuje osobę, osoba kształtuje wytwór.",
  lesson:"Model 4P Rhodes'a (1961, 'An Analysis of Creativity'): twórczość opisana przez cztery wzajemnie powiązane komponenty. Person (Osoba): cechy osobowości (O, nonkonformizm), zdolności (DT, IQ), wiedza dziedzinowa, motywacja wewnętrzna. Process (Proces): etapy myślenia twórczego (Wallas: preparacja, inkubacja, iluminacja, weryfikacja), myślenie dywergencyjne i konwergencyjne. Product (Wytwór): kryteria nowości (oryginalność) i wartości (użyteczność, piękno) — oceniane przez ekspertów lub społeczność (CAT Amabile). Press (Środowisko): fizyczne (laboratorium, atelier), społeczne (mentor, rodzina, kultura), organizacyjne (klimat twórczy KEYS). Powiązania: osoba (Person) realizuje proces (Process) → tworzy wytwór (Product) → oceniany przez środowisko (Press) → które zwrotnie kształtuje osobę i dostarcza zasobów. Model 4P nie jest teorią predykcyjną — to taksonomia dla organizacji badań i praktyki." },

// ─────────────────────────────────────────────────────────────
// PYTANIA WYKŁADOWE — W1–W3 (Nosal, Eysenck, Cloninger)
// source:"wyklad"
// ─────────────────────────────────────────────────────────────

{ id:901, block:2, source:"wyklad", level:1, topic:"W1 — Paradygmat PRI i podejście nomotetyczne",
  question:"Czym charakteryzuje się paradygmat nomotetyczny stosowany w psychologii różnic indywidualnych (wykład Nosal W1)?",
  answers:[
    { text:"Paradygmat nomotetyczny: poszukiwanie ogólnych praw i wymiarów opisujących całą populację; pomiar cech na skalach ciągłych; analiza statystyczna dużych grup; cel: wykrycie uniwersalnych struktur różnic (np. czynniki Big Five lub cechy temperamentu)", correct:true,
      fb:"✅ Nosal: PRI stosuje podejście nomotetyczne (od gr. nomos = prawo) — szuka prawidłowości obowiązujących dla wszystkich ludzi. Kontrast: podejście idiograficzne (Allport) — każda osoba jest unikalnym wzorcem cech, nieporównywalnym z innymi. Psychometria jest narzędziem paradygmatu nomotetycznego." },
    { text:"Paradygmat nomotetyczny zakłada, że każda osoba jest niepowtarzalna i wymaga indywidualnego opisu niemożliwego do uogólnienia — dlatego PRI stosuje studia przypadku zamiast statystyki", correct:false,
      fb:"❌ To opis podejścia idiograficznego (Allport), nie nomotetycznego. Nomotetyczne = ogólne prawa dla populacji; idiograficzne = opis jednostki w jej unikalności. PRI dominuje w podejściu nomotetycznym, choć niektóre tradycje kliniczne (np. personologia Murray'a) są idiograficzne." },
    { text:"Paradygmat nomotetyczny w PRI opiera się wyłącznie na metodach jakościowych (wywiady, obserwacje) — liczby i statystyki są wykluczone, bo nie uchwyją złożoności indywidualności", correct:false,
      fb:"❌ Paradygmat nomotetyczny w PRI jest ilościowy — korzysta ze statystyki, testów psychometrycznych, analiz czynnikowych. Metody jakościowe to raczej domena podejścia idiograficznego i psychologii humanistycznej." },
    { text:"Paradygmat nomotetyczny jest stosowany wyłącznie w genetyce zachowania, nie w psychometrii osobowości — testy takie jak NEO-PI-R są idiograficzne", correct:false,
      fb:"❌ NEO-PI-R jest nomotetyczny par excellence — normy populacyjne, skale ciągłe, porównanie z grupą odniesienia. Genetyka zachowania też jest nomotetyczna. Oba obszary PRI korzystają z paradygmatu nomotetycznego." }
  ],
  hint:"Nomotetyczny=ogólne prawa dla populacji, skale ciągłe, statystyka. Kontrast: idiograficzny=jednostka unikalna.",
  lesson:"Paradygmat nomotetyczny (Nosal, W1): dominujące podejście w PRI. Założenia: (1) Ludzie różnią się stopniem nasilenia tych samych cech (skale ciągłe), (2) Możliwe jest wykrycie ogólnych wymiarów opisujących wszystkich ludzi, (3) Metody: psychometria, analiza czynnikowa, badania korelacyjne, badania bliźniąt. Kontrast z podejściem idiograficznym (Allport 1937): osobowość jako unikalny wzorzec — 'każdy jest swoją własną teorią'. W praktyce PRI: nomotetyczne narzędzia (NEO-PI-R, FCZ-KT, MSCEIT) dostarczają norm populacyjnych pozwalających porównać jednostkę z grupą. Cel PRI: wyjaśnienie skąd biorą się różnice między ludźmi (genetyka, środowisko, interakcja) i jakie mają konsekwencje." },

{ id:902, block:2, source:"wyklad", level:2, topic:"W1 — Analiza czynnikowa w badaniach osobowości",
  question:"Jak analiza czynnikowa (AC) jest stosowana w konstruowaniu modeli osobowości i jakie są jej ograniczenia?",
  answers:[
    { text:"AC wykrywa ukryte czynniki (latentne) wyjaśniające korelacje między pozycjami testowymi lub przymiotnikami. W PRI: Cattell użył AC do wyodrębnienia 16PF; Eysenck — PEN; Costa i McCrae — Big Five. Ograniczenie: wyniki zależą od decyzji badacza (liczba czynników, rotacja, dobór itemów)", correct:true,
      fb:"✅ AC nie 'odkrywa' struktury — ujawnia strukturę ukrytą w danych wejściowych. Decyzje: rotacja (varimax = ortogonalna, oblimin = skośna), liczba czynników (kryterium Kaisera, scree plot), próba badana. Dlatego różni badacze otrzymywali różną liczbę czynników (3 PEN vs 5 Big Five vs 16 Cattell)." },
    { text:"Analiza czynnikowa jest obiektywną metodą odkrywania 'prawdziwej' struktury osobowości — jej wyniki są niezależne od decyzji badacza i zawsze dają ten sam wynik niezależnie od danych wejściowych", correct:false,
      fb:"❌ AC jest silnie zależna od: (1) doboru itemów wejściowych, (2) liczby badanych, (3) metody ekstrakcji i rotacji, (4) kryterium wyboru liczby czynników. Te same dane mogą dać 3, 5 lub 16 czynników przy różnych decyzjach. AC to narzędzie, nie wyrocznia." },
    { text:"Analiza czynnikowa mierzy bezpośrednio cechy genetyczne — czynniki AC odpowiadają konkretnym genom wpływającym na osobowość (np. czynnik Ekstrawersji = gen DAT1)", correct:false,
      fb:"❌ AC operuje na danych behawioralnych (kwestionariusze, obserwacje) i wykrywa statystyczne skupiska korelacji — nie geny. Pytanie, czy czynniki AC mają podłoże genetyczne, jest badane osobno (badania bliźniąt, GWAS). AC nie jest metodą genetyczną." },
    { text:"Analiza czynnikowa jest stosowana wyłącznie do redukcji liczby zmiennych — jej wyniki nie mają żadnej interpretacji psychologicznej i nie opisują rzeczywistych cech osobowości", correct:false,
      fb:"❌ AC jest metodą zarówno redukcji zmiennych (eksploracyjna EFA), jak i testowania modeli (konfirmacyjna CFA). Czynniki mają interpretację psychologiczną — o ile są rzetelnie i trafnie opisane. Wielka Piątka wyłoniła się z EFA i ma bardzo bogatą interpretację psychologiczną." }
  ],
  hint:"AC: latentne czynniki wyjaśniają korelacje itemów. Zależy od: rotacji, liczby czynników, próby. Cattell=16PF, Eysenck=PEN, Costa/McCrae=Big Five.",
  lesson:"Analiza czynnikowa (AC) w PRI (Nosal, W1). EFA (eksploracyjna): wykrywa strukturę czynnikową bez założeń wstępnych. CFA (konfirmacyjna): testuje, czy dane pasują do założonego modelu. Zastosowania w PRI: Cattell (1943–1950): EFA na przymiotnikach → 16PF. Eysenck (1947): EFA + teoria biologiczna → PEN (3 czynniki). Costa & McCrae (1985, 1992): EFA + CFA → NEO-PI-R (5 czynników). Goldberg (1981): AC na przymiotnikach angielskich → Big Five Labels. Ograniczenia AC: (1) Garbage in, garbage out: jakość czynników = jakość itemów wejściowych. (2) Problem z liczbą czynników: brak obiektywnego kryterium. (3) Rotacja: ortogonalna (varimax) vs skośna (oblimin) dają różne rozwiązania. (4) Replikacja: konieczna na nowych próbach. (5) AC opisuje korelacje — nie wyjaśnia przyczyn różnic." },

{ id:903, block:2, source:"wyklad", level:1, topic:"W1 — 16PF Cattella",
  question:"Ile czynników pierwszego rzędu zawiera model Cattella (16PF) i jakie są czynniki drugiego rzędu?",
  answers:[
    { text:"16PF: 16 czynników pierwszego rzędu (np. Warmth A, Reasoning B, Emotional Stability C, Dominance E…). Czynniki drugiego rzędu: ~5, w tym Ekstrawersja (QI) i Lękowość (QII) — zbliżone do wymiarów Eysencka E i N", correct:true,
      fb:"✅ Cattell wyodrębnił 16 cech metodą AC z przymiotników + dane obserwacyjne (L-data) + kwestionariuszowe (Q-data). Czynniki 2. rzędu z analizy 16 czynników = 5–8 superordynacyjnych — w tym Ekstrawersja i Lękowość. Eysenck krytykował Cattella za nadmierne rozdrobnienie (16 = za dużo czynników)." },
    { text:"16PF zawiera 5 czynników pierwszego rzędu (OCEAN) i 16 subfacetów drugiego rzędu — jest to odwrócona hierarchia NEO-PI-R", correct:false,
      fb:"❌ Hierarchia jest odwrotna do NEO-PI-R. 16PF: 16 czynników pierwszego rzędu → kilka czynników drugiego rzędu (w tym ~5 zbliżone do OCEAN). NEO-PI-R: 5 czynników (Big Five) → 30 subfacetów (6 na czynnik). To odmienne struktury hierarchiczne." },
    { text:"16PF zawiera wyłącznie czynniki temperamentalne (bez zdolności) — czynnik B (Reasoning) nie mierzy inteligencji, lecz cechę temperamentu 'abstrakcyjności myślenia'", correct:false,
      fb:"❌ Czynnik B (Reasoning) w 16PF mierzy rzeczywiście zdolności rozumowania (krótki test inteligencji) — jest to jedyny czynnik zdolnościowy w 16PF. Cattell świadomie włączył zdolności do modelu osobowości. Nie jest to cecha temperamentalna." },
    { text:"16PF jest modelem temperamentu, nie osobowości — Cattell badał wyłącznie fizjologiczne reakcje na bodźce i nigdy nie używał kwestionariuszy samoopisu", correct:false,
      fb:"❌ 16PF to model OSOBOWOŚCI, a Cattell szeroko stosował kwestionariusze (Q-data). Jego podejście trójsegmentowe: L-data (obserwacja życia), Q-data (kwestionariusze), T-data (testy obiektywne). Kwestionariusz 16PF (wersje A–E i 5 edycja, 2002) to klasyczny kwestionariusz samoopisu." }
  ],
  hint:"16PF: 16 czynników I rzędu → 5–8 czynników II rzędu (Ekstrawersja=QI, Lękowość=QII). Cattell: L+Q+T data.",
  lesson:"16PF (Sixteen Personality Factor Questionnaire, Cattell, 1949). Budowa: 16 czynników pierwszego rzędu (A–Q4): A Warmth (chłodny–ciepły), B Reasoning (konkretny–abstrakcyjny), C Emotional Stability (reaktywny emocjonalnie–stabilny), E Dominance (submisywny–dominujący), F Liveliness, G Rule-Consciousness, H Social Boldness, I Sensitivity, L Vigilance, M Abstractedness, N Privateness, O Apprehension, Q1 Openness to Change, Q2 Self-Reliance, Q3 Perfectionism, Q4 Tension. Czynniki II rzędu (5 głównych): QI Ekstrawersja, QII Lękowość (=N Eysencka), QIII Tough-mindedness, QIV Independence, QV Self-Control. Źródła danych Cattella: L-data (life records), Q-data (questionnaires), T-data (objective tests). Krytyka: zbyt dużo czynników (Eysenck), problemy z replikacją wszystkich 16 w nowych próbach." },

{ id:904, block:2, source:"wyklad", level:2, topic:"W1 — Ciemna Triada",
  question:"Czym jest Ciemna Triada (Dark Triad) i jakie trzy cechy ją tworzą?",
  answers:[
    { text:"Ciemna Triada (Paulhus & Williams, 2002): trzy subkliniczne cechy osobowości powiązane ze społecznie szkodliwym zachowaniem: (1) Narcyzm: wyolbrzymione poczucie własnej ważności, potrzeba podziwu, brak empatii; (2) Makiawelizm: manipulacja i instrumentalne traktowanie innych dla własnych celów; (3) Psychopatia subkliniczna: brak empatii, impulsywność, lekkomyślność bez klinicznej psychopatii", correct:true,
      fb:"✅ Paulhus & Williams: wszystkie trzy korelują ze sobą umiarkowanie (r≈0,3–0,5) — wspólny rdzeń: niska empatia i niska ugodowość (A z Big Five). Różnice: narcyzm = potrzeba podziwu (nie tylko chłód). Makiawelizm = strategia długoterminowa. Psychopatia = impulsywność + brak strachu. Mierzone: SD3, NPI, Mach-IV, SRP." },
    { text:"Ciemna Triada to: psychoza, depresja i lęk — trzy najczęstsze zaburzenia psychiczne klasyfikowane w DSM-5 jako Dark Triad", correct:false,
      fb:"❌ Ciemna Triada to nie diagnozy kliniczne z DSM-5 — to subkliniczne cechy osobowości w populacji ogólnej. Psychoza, depresja i lęk to zaburzenia; narcyzm, makiawelizm i psychopatia subkliniczna to wymiary osobowości mieszczące się w normie statystycznej." },
    { text:"Ciemna Triada obejmuje: introwersję, neurotyczność i psychotyzm — trzy wymiary Eysencka o negatywnych konsekwencjach społecznych", correct:false,
      fb:"❌ To trzy wymiary modelu PEN Eysencka, nie Ciemna Triada. Psychotyzm Eysencka (P) koreluje z psychopatią subkliniczną i makiawelizmem, ale nie są tożsame. Paulhus i Williams (2002) wprowadzili termin 'Dark Triad' jako odrębny konstrukt." },
    { text:"Ciemna Triada to: aleksytymia, schizotypia i dysocjacja — trzy cechy utrudniające regulację emocjonalną i kontakt z rzeczywistością", correct:false,
      fb:"❌ Aleksytymia (trudność identyfikowania emocji), schizotypia (magiczne myślenie) i dysocjacja (oddzielenie od doświadczeń) to odrębne konstrukty niezwiązane z definicją Ciemnej Triady. Paulhus i Williams (2002): narcyzm + makiawelizm + psychopatia subkliniczna." }
  ],
  hint:"Dark Triad (Paulhus & Williams 2002): Narcyzm (podziw) + Makiawelizm (manipulacja) + Psychopatia (impulsywność, brak empatii). Wspólne: niska A.",
  lesson:"Ciemna Triada (Dark Triad, Paulhus & Williams, 2002): trzy subkliniczne cechy osobowości tworzące odrębny klaster: (1) Narcyzm subkliniczny: grandiozja, potrzeba podziwu, brak empatii, ekshibicjonizm. Mierzony: NPI (Narcissistic Personality Inventory, Raskin & Hall). (2) Makiawelizm: cynizm, manipulacja, strategiczne traktowanie innych, brak moralności. Mierzony: Mach-IV (Christie & Geis). (3) Psychopatia subkliniczna: beztroska, impulsywność, brak empatii i lęku, zimny afekt. Mierzony: SRP (Self-Report Psychopathy Scale). Wspólny rdzeń: niska A (ugodowość), deficyt empatii. Różnice między cechami: narcyzm wymaga podziwu (pozytywne emocje wobec siebie); makiawelizm = strategiczne, chłodne planowanie; psychopatia = impulsywność + brak strachu. Nowe rozszerzenie: Ciemna Tetrada (+ sadyzm subkliniczny, Buckels et al. 2013). Badania: Dark Triad koreluje z zachowaniami antyspołecznymi, agresją relacyjną, sukcesem w 'krótkoterminowych strategiach reprodukcyjnych'." },

{ id:905, block:2, source:"wyklad", level:2, topic:"W1 — Narcyzm: zdrowy vs patologiczny",
  question:"Na czym polega rozróżnienie między narcyzmem adaptacyjnym (zdrowym) a patologicznym (zaburzeniem osobowości)?",
  answers:[
    { text:"Narcyzm adaptacyjny: umiarkowana samoocena, asertywność, przywództwo, zdolność do związków — pozytywna korelacja z dobrostanem. Narcyzm patologiczny (NPD): grandiozja z kruchością (vulnerability), poczucie uprawnienia, wyzysk innych, niezdolność do bliskich związków — korelacja z niską A i niskim dobrostanem w długim terminie", correct:true,
      fb:"✅ Rozróżnienie grandiozja (jawna) vs bezbronność (ukryta) narcyzmu: grandiozyjny = arogancki, dominujący; wrażliwy = z pozoru pokorny, ale wewnętrznie poczucie wyjątkowości + nadwrażliwość na krytykę. NPI mierzy głównie grandiozję. Narcyzm w Ciemnej Triadzie = grandiozyjny." },
    { text:"Narcyzm zawsze jest patologiczny — każdy poziom narcyzmu, nawet niski, prowadzi do dysfunkcji relacyjnych i psychopatologii. Zdrowa samoocena ≠ narcyzm", correct:false,
      fb:"❌ Narcyzm jest cechą ciągłą (wymiar, nie kategoria). Umiarkowany narcyzm (wysoka samoocena, asertywność, pewność siebie) koreluje z pozytywnym dobrostanem, przywództwem i zdrowiem psychicznym. Patologiczny dopiero skrajny narcyzm z wyzyskiem i grandiozją." },
    { text:"NPD (Narcissistic Personality Disorder) to to samo co psychopatia — oba są wynikiem niedoboru oksytocyny i nie różnią się klinicznie ani strukturą osobowości", correct:false,
      fb:"❌ NPD i psychopatia to odrębne zaburzenia, choć korelują. NPD: grandiozja, potrzeba podziwu, kruchość. Psychopatia: brak empatii + IMPULSYWNOŚĆ + brak strachu + chłód emocjonalny. Psychopatia ma silniejszy komponent antyspołeczny. Niedobór oksytocyny to jedna z hipotez biologicznych, nie wystarczające wyjaśnienie." },
    { text:"Narcyzm w Ciemnej Triadzie to narcyzm wrażliwy (vulnerable), nie grandiozyjny — osoby z CT są skryte i nadwrażliwe, a nie aroganckie i dominujące", correct:false,
      fb:"❌ Ciemna Triada operacjonalizuje narcyzm głównie jako GRANDIOZYJNY (NPI mierzy arogancję, ekshibicjonizm, poczucie uprawnienia). Narcyzm wrażliwy (Pincus, Miller) to odrębny konstrukt, rzadziej uwzględniany w CT. Grandiozja + manipulacja + psychopatia = typowy profil CT." }
  ],
  hint:"Narcyzm adaptacyjny: asertywność, przywództwo. Patologiczny (NPD): grandiozja, wyzysk, kruchość. CT=grandiozyjny narcyzm (NPI).",
  lesson:"Narcyzm: wymiar vs zaburzenie. Narcyzm jako cecha (subkliniczny): NPI (40 itemów, Raskin & Hall, 1979) — mierzy grandiozję, ekshibicjonizm, poczucie uprawnienia, dominację. Koreluje pozytywnie z: E, poczuciem własnej wartości, zdrowiem krótkoterminowym, przywództwem. Narcyzm wrażliwy (vulnerable narcissism): połączenie poczucia wyjątkowości z nadwrażliwością i lękiem — HNS (Hypersensitive Narcissism Scale). NPD (kliniczny, DSM-5): grandiozja + brak empatii + potrzeba podziwu + poczucie uprawnienia + wyzysk + zawiść — trwały wzorzec powodujący cierpienie/dysfunkcję. Dwubiegunowość narcyzmu: grandiozja (jawny) vs wrażliwość (ukryty) — dwa oblicza tego samego konstruktu. Implikacje: umiarkowany narcyzm = zasób. Skrajny = dysfunkcja relacji i kariery w długim terminie." },

{ id:906, block:3, source:"wyklad", level:2, topic:"W2 — Model Clonigera TCI — 7 wymiarów",
  question:"Jakie siedem wymiarów wyróżnia Cloninger w modelu temperamentu i charakteru (TCI) i czym różnią się temperament od charakteru w tym modelu?",
  answers:[
    { text:"TCI (Cloninger, 1994): 4 wymiary TEMPERAMENTU (biologicznie uwarunkowane): NS (Novelty Seeking), HA (Harm Avoidance), RD (Reward Dependence), P (Persistence). 3 wymiary CHARAKTERU (środowiskowo/dojrzałościowo kształtowane): SD (Self-Directedness), C (Cooperativeness), ST (Self-Transcendence)", correct:true,
      fb:"✅ Cloninger: temperament = biologiczny, wczesny, stabilny. Charakter = dojrzewanie przez doświadczenia, wartości, cele. NS ~ BAS (poszukiwanie nagrody, dopamina). HA ~ BIS (unikanie kary, serotonina). RD ~ noradrenalina (zależność od nagród społecznych). Persistence = wytrwałość mimo frustracji." },
    { text:"TCI Clonigera opisuje 5 czynników tożsamych z Wielką Piątką pod innymi nazwami — NS=Ekstrawersja, HA=Neurotyczność, RD=Ugodowość, P=Sumienność, SD=Otwartość", correct:false,
      fb:"❌ TCI i Big Five korelują (NS~E+impulsywność; HA~N; RD~A), ale to odrębne modele z różnymi założeniami. Big Five: czysto opisowy, empiryczny. TCI: biologiczna teoria systemów neurotransmiterowych. Cloninger wywodzi wymiary z neurobiologii, nie z analizy leksykalnej." },
    { text:"TCI opisuje wyłącznie patologię — jest narzędziem diagnostycznym dla zaburzeń osobowości z DSM-5 i nie nadaje się do badań populacyjnych osób zdrowych", correct:false,
      fb:"❌ TCI jest przeznaczony zarówno dla populacji klinicznej, jak i ogólnej. Cloninger: każde zaburzenie osobowości odpowiada specyficznemu profilowi 7 wymiarów TCI. Instrument jest jednak walidowany na zdrowych próbach i stosowany w badaniach podstawowych nad osobowością." },
    { text:"W modelu Clonigera charakter jest ważniejszy niż temperament — charakter wyznacza zdrowie psychiczne, a temperament jest nieistotną biologiczną podstawą bez znaczenia klinicznego", correct:false,
      fb:"❌ Cloninger podkreśla, że oba aspekty (temperament i charakter) są kliniczne istotne. Niski SD (self-directedness) i niska C (cooperativeness) są silnymi predyktorami wszystkich zaburzeń osobowości. Temperament wyznacza biologiczne ryzyko (np. HA → lęk, depresja). Oba poziomy są diagnostycznie ważne." }
  ],
  hint:"TCI: 4 temperamenty (NS, HA, RD, P) + 3 charaktery (SD, C, ST). NS=dopamina, HA=serotonina, RD=noradrenalina.",
  lesson:"Model TCI (Temperament and Character Inventory, Cloninger, 1994). Cztery wymiary temperamentu — biologiczne, wrodzone: (1) NS (Novelty Seeking): poszukiwanie nowości, impulsywność, ekscytabilność → dopamina (D4DR). (2) HA (Harm Avoidance): unikanie kary, lęk, nieśmiałość, pesymizm → serotonina (5-HT). (3) RD (Reward Dependence): wrażliwość na sygnały społeczne, sentymentalność, zależność od aprobaty → noradrenalina. (4) P (Persistence): wytrwałość mimo frustracji, ambicja, perfekcjonizm. Trzy wymiary charakteru — dojrzałościowe: (5) SD (Self-Directedness): autonomia, odpowiedzialność, celowość. (6) C (Cooperativeness): empatia, tolerancja, altruizm. (7) ST (Self-Transcendence): duchowość, jedność z naturą. Kliniczne zastosowanie: niski SD + niska C = rdzeń wszystkich zaburzeń osobowości w modelu Clonigera." },

{ id:907, block:2, source:"wyklad", level:2, topic:"W3 — Model PEN Eysencka",
  question:"Jakie trzy wymiary opisuje model PEN Eysencka i jakie są ich biologiczne podstawy?",
  answers:[
    { text:"PEN: P (Psychotyzm) — tendencja do niekonwencjonalności, agresji, braku empatii; biologicznie: gonady/testosteron, dopamina. E (Ekstrawersja) — towarzyskość, asertywność; biologicznie: korowe pobudzenie (ARAS), optymalny poziom stymulacji. N (Neurotyczność) — emocjonalna reaktywność, lęk, niestabilność; biologicznie: reaktywność układu limbicznego (autonomicznego)", correct:true,
      fb:"✅ Eysenck: E wynika z różnic w pobudliwości korowców ARAS (Ascending Reticular Activating System). Introwertycy=wyższe korowe pobudzenie w spoczynku → szybciej osiągają nadstymulację. N: labilność układu limbicznego → silniejsze reakcje emocjonalne. P: hormonalne (testosteron) i dopaminergiczne." },
    { text:"PEN: P=Psychopatia, E=Emocjonalność, N=Narcyzm. Model PEN to biologicznie zakorzeniona wersja Ciemnej Triady Paulhusa", correct:false,
      fb:"❌ PEN: P=Psychotyzm (nie psychopatia), E=Ekstrawersja, N=Neurotyczność. Psychotyzm Eysencka koreluje z cechami CT (antyspołecznymi), ale to odrębny konstrukt. Ciemna Triada powstała po modelu PEN jako odrębna teoria (Paulhus & Williams, 2002)." },
    { text:"Model PEN jest identyczny z Wielką Piątką — Eysenck opisywał te same pięć wymiarów, ale grupował E i O w jeden czynnik (Ekstrawersja) oraz A i C w jeden (Psychotyzm)", correct:false,
      fb:"❌ Model PEN i Big Five to różne modele. Eysenck: 3 wymiary na poziomie supertypów. Big Five: 5 wymiarów. Eysenck twierdził, że A i C są subfacetami P (Psychotyzmu) — Costa i McCrae odrzucali tę interpretację. Spór Eysenck vs McCrae/Costa był prominentny w latach 80.–90." },
    { text:"Biologiczną podstawą Ekstrawersji u Eysencka jest układ limbiczny — introwertycy mają silniejszy układ limbiczny, co powoduje ich wyciszenie i unikanie stymulacji społecznej", correct:false,
      fb:"❌ Podstawą E jest ARAS (układ siatkowaty aktywujący wstępujący) i kora mózgowa. Introwertycy: wyższy poziom korowego pobudzenia w spoczynku → szybciej osiągają optymalny poziom → unikają dodatkowej stymulacji. Układ limbiczny (reaktywność emocjonalna) leży u podstaw Neurotyczności (N), nie E." }
  ],
  hint:"PEN: P=Psychotyzm (agresja, antyspołeczność), E=Ekstrawersja (ARAS, korowe pobudzenie), N=Neurotyczność (układ limbiczny).",
  lesson:"Model PEN (Psychoticism–Extraversion–Neuroticism, Eysenck, 1947–1991). Trzy wymiary na poziomie supertypów: Ekstrawersja (E): biologicznie — ARAS (Ascending Reticular Activating System). Introwertycy mają wyższe spoczynkowe korowe pobudzenie → szybciej osiągają optimum stymulacji → unikają nadmiaru bodźców. Ekstrawertycy: niższe pobudzenie bazalne → poszukują stymulacji. Koreluje z: towarzyskością, optymizmem, aktywnością, asertywością. Neurotyczność (N): biologicznie — reaktywność układu limbicznego (ciało migdałowate, podwzgórze) i autonomicznego (ANS). Wysoka N: szybkie, silne, długotrwałe reakcje emocjonalne. Koreluje z: lękiem, depresją, niepokojem, drażliwością. Psychotyzm (P): biologicznie — androgeny (testosteron), dopamina. Wysokie P: agresja, impulsywność, chłód emocjonalny, kreatywność (kontrowersyjna). Krytyka P: słaba rzetelność, nakładanie się z antyspołecznymi cechami. Pomiar: EPQ/EPQ-R (Eysenck Personality Questionnaire)." },

{ id:908, block:2, source:"wyklad", level:3, topic:"W3 — PEN vs OCEAN — spór Eysencka z McCrae/Costą",
  question:"Jaka była istota sporu między Eysenkiem a McCrae i Costą o liczbę podstawowych czynników osobowości?",
  answers:[
    { text:"Eysenck: 3 supertypy (PEN) wystarczają — Big Five to zbyt szczegółowy poziom analizy; A i C są składnikami P. McCrae i Costa: 5 czynników jest optymalnych — P zbyt heterogeniczny (miesza antyspołeczność z kreatywnością); O (Otwartość) jest niezredukowana do PEN. Spór nierozstrzygnięty — kwestia poziomu opisu", correct:true,
      fb:"✅ Kluczowe: Eysenck traktował Wielką Piątkę jako poziom subordynacyjny wobec PEN. McCrae/Costa: O jest niezależna od E, N, P — to empirycznie odrębny czynnik. Spór dotyczył też kryterium 'optymalnej' liczby czynników — które nie istnieje obiektywnie; zależy od celu opisu." },
    { text:"Spór był wyłącznie terminologiczny — Eysenck i McCrae/Costa zgadzali się, że istnieje pięć czynników, różnili się jedynie nazewnictwem (np. P vs odwrócona suma A+C)", correct:false,
      fb:"❌ Spór był merytoryczny: (1) Eysenck twierdził, że 3 czynniki wystarczają (A i C = komponenty P). (2) McCrae/Costa twierdzili, że O jest nowym, biologicznie i psychologicznie odrębnym wymiarem. (3) Spierali się o status P — Eysenck uważał go za superordynacyjny, krytycy za heterogeniczny." },
    { text:"McCrae i Costa odrzucili biologiczne teorie Eysencka i twierdzili, że osobowość jest wyłącznie środowiskowo kształtowana — to był główny punkt sporu z Eysenkiem", correct:false,
      fb:"❌ McCrae i Costa (1997, 'Personality in Adulthood') twierdzili, że Big Five ma silne uwarunkowanie biologiczne i genetyczne — zgadzali się z Eysenkiem co do biologicznych podstaw. Spór dotyczył liczby czynników i ich struktury, nie biologizmu vs środowiskowizmu." },
    { text:"Eysenck wygrał spór empirycznie — meta-analizy wykazały, że model PEN ma wyższą trafność predykcyjną niż Big Five we wszystkich obszarach zachowania", correct:false,
      fb:"❌ Meta-analizy nie dają jednoznacznego rozstrzygnięcia na korzyść PEN. W większości obszarów Big Five ma wyższą trafność predykcyjną dzięki większej szczegółowości (5 vs 3 czynniki). Jednak dla niektórych kryteriów (psychopatologia) PEN jest konkurencyjny. Spór nie ma prostego empirycznego rozstrzygnięcia." }
  ],
  hint:"Eysenck: 3 supertypy (A+C=część P). McCrae/Costa: 5 czynników optymalnych (O niezredukowana do PEN). Kwestia poziomu opisu.",
  lesson:"Spór PEN vs Big Five (lata 80.–90. XX w.). Eysenck: (1) 3 wymiary na poziomie supertypów to optymalny opis. (2) A i C to komponenty niskiego P (Psychotyzmu). (3) O to w dużej mierze element E (introwersja~otwartość). (4) Kryterium: czynniki biologicznie zakorzenione i replikowane ewolucyjnie. McCrae & Costa: (1) 5 czynników — O jest empirycznie odrębna od E i nie redukuje się do P. (2) A i C to niezależne czynniki z odmiennymi biologicznymi i środowiskowymi korelatami. (3) Kryterium: trafność predykcyjna i replikacja cross-kulturowa. Wynik: Big Five zdominował badania empiryczne ze względu na wyższą trafność predykcyjną i lepszą operacjonalizację (NEO-PI-R). Model PEN jest nadal stosowany w kontekście biologicznym i klinicznym (EPQ-R). Poziom opisu: hierarchia cech: Big Five (poziom 3/4) > PEN (poziom 2) > typy (poziom 1)." },

{ id:909, block:3, source:"wyklad", level:2, topic:"W2 — Ekstrawersja a optymalna stymulacja",
  question:"Jak teoria optymalnego poziomu stymulacji Eysencka wyjaśnia różnice w zachowaniu introwertyków i ekstrawertyków?",
  answers:[
    { text:"Ekstrawertycy: niższe spoczynkowe korowe pobudzenie (ARAS) → potrzebują zewnętrznej stymulacji, żeby osiągnąć optimum. Introwertycy: wyższe bazalne pobudzenie → łatwiej osiągają optimum, nadmiar stymulacji = dyskomfort. Stąd: E poszukuje towarzystwa, głośnych miejsc, ryzyka; I preferuje ciszę, samotność, skupienie", correct:true,
      fb:"✅ Teoria Eysencka (1967): ARAS filtruje sygnały sensoryczne do kory. Introwertycy: wrota ARAS bardziej otwarte → wyższa transmisja → wyższe korowe pobudzenie. Stąd introwertycy lepiej uczą się warunkowo (wyższe pobudzenie = lepsza konsolidacja śladów). E/I wyjaśnia: preferencje muzyczne, tolerancja bólu, optymalna ilość kawy, efektywność uczenia." },
    { text:"Introwertycy mają niższe korowe pobudzenie niż ekstrawertycy — dlatego są spokojniejsi i mniej pobudzeni emocjonalnie. Szukają stymulacji z otoczenia tak samo jak ekstrawertycy", correct:false,
      fb:"❌ Odwrotnie: introwertycy mają WYŻSZE spoczynkowe korowe pobudzenie. Dlatego dodatkowa stymulacja szybciej ich przeciąża. Ekstrawertycy mają NIŻSZE bazalne pobudzenie → potrzebują stymulacji z zewnątrz do osiągnięcia optimum. To nieintuicyjna, ale empirycznie potwierdzona teza Eysencka." },
    { text:"Teoria optymalnej stymulacji Eysencka jest tożsama z koncepcją OPA Hebba (Optymalny Poziom Aktywacji) — oba konstrukty opisują dokładnie ten sam mechanizm i mają identyczne predykcje behawioralne", correct:false,
      fb:"❌ OPA Hebba (1955) opisuje krzywą odwróconego U dla pobudzenia i wydajności — jest ogólna dla wszystkich organizmów. Eysenck zastosował tę logikę do różnic indywidualnych: introwertycy i ekstrawertycy mają RÓŻNE punkty OPA (introwertycy niższy, ekstrawertycy wyższy). To osobna aplikacja ogólnej zasady Hebba." },
    { text:"Teoria optymalnej stymulacji przewiduje, że introwertycy są inteligentniejsi od ekstrawertyków — wyższe korowe pobudzenie = lepsza praca mózgu = wyższy IQ", correct:false,
      fb:"❌ Teoria Eysencka nie przewiduje wyższego IQ u introwertyków. Korelacja E–IQ jest bliska zeru w populacji ogólnej. Introwertycy mogą osiągać lepsze wyniki w zadaniach wymagających koncentracji (ciche warunki), ale ekstrawertycy lepiej w hałaśliwych. Różnica środowiskowa, nie zdolnościowa." }
  ],
  hint:"E: niższe bazalne pobudzenie ARAS → szuka stymulacji. I: wyższe bazalne pobudzenie → unika nadmiaru. Krzywa odwróconego U.",
  lesson:"Teoria optymalnego poziomu stymulacji (Eysenck, 1967): obie podstawy w neurofizjologii. ARAS (Ascending Reticular Activating System): filtruje i wzmacnia sygnały sensoryczne do kory mózgowej. Introwertycy (I): ARAS silniej transmituje bodźce → wyższe spoczynkowe korowe pobudzenie. Przy dodatkowej stymulacji: szybciej osiągają optimum, nadmiar = dyskomfort, unikanie. Ekstrawertycy (E): ARAS słabiej transmituje → niższe bazalne pobudzenie. Potrzebują zewnętrznej stymulacji → poszukiwanie towarzystwa, muzyki, ryzyka. Krzywa odwróconego U: wydajność optymalna przy umiarkowanym pobudzeniu. I: OPA przy niższej stymulacji. E: OPA przy wyższej stymulacji. Predykcje empiryczne: I lepiej uczą się w ciszy; E — przy muzyce. I kondycjonują szybciej (Eysenck: introwersja + socjalizacja = sumienność moralna). I: wyższa tolerancja bólu w warunkach stymulacji. E: lepsza wydajność w hałasie." },

{ id:910, block:2, source:"wyklad", level:2, topic:"W3 — OCEAN a przewidywanie zachowania i zdrowia",
  question:"Jakie są najlepiej udokumentowane predykcje kliniczne i życiowe modelu Big Five (OCEAN)?",
  answers:[
    { text:"N (Neurotyczność) przewiduje: depresję, lęk, zaburzenia somatyczne. C (Sumienność) przewiduje: długość życia, zdrowie, sukces zawodowy, akademicki. E przewiduje: dobrostanu, aktywność społeczną. A przewiduje: jakość relacji. O przewiduje: twórczość, liberalne poglądy, otwartość na terapię", correct:true,
      fb:"✅ Roberts et al. (2007) meta-analiza: Big Five przewiduje edukację (C), zdrowie (C, N), zachowania przestępcze (niska A, niska C), relacje (A, E), dobrostan (E, niska N). N jest najsilniejszym predyktorem psychopatologii internalizacyjnej. C — zdrowego stylu życia i długowieczności (Friedman et al.)." },
    { text:"IQ jest znacznie lepszym predyktorem wszystkich ważnych kryteriów życiowych niż Big Five — cechy osobowości nie wnoszą żadnej przyrostowej trafności ponad inteligencję", correct:false,
      fb:"❌ Big Five ma przyrostową trafność predykcyjną ponad IQ w wielu obszarach: C przewiduje sukces zawodowy niezależnie od IQ (Schmidt & Hunter 1998). N przewiduje zdrowie psychiczne ponad IQ. Osobowość i inteligencja to komplementarne predyktory, nie konkurencyjne." },
    { text:"Wszystkie 5 czynników OCEAN równie silnie przewiduje wszystkie ważne kryteria życiowe — nie ma różnic w trafności predykcyjnej między czynnikami", correct:false,
      fb:"❌ Czynniki Big Five różnią się trafnością predykcyjną dla różnych kryteriów. C jest najsilniejszym predyktorem sukcesu zawodowego. N jest najsilniejszym predyktorem psychopatologii. O koreluje z twórczością. Nie istnieje 'równa' trafność — każdy czynnik ma swój obszar dominacji." },
    { text:"Big Five przewiduje jedynie zachowania obserwowalne, nie stany wewnętrzne (emocje, przekonania, intencje) — dlatego jest użyteczny wyłącznie w kontekście selekcji zawodowej, nie klinicznym", correct:false,
      fb:"❌ Big Five przewiduje zarówno zachowania obserwowalne (absencja w pracy, zachowania ryzykowne), jak i stany wewnętrzne (dobrostan, jakość życia, depresja). Jest stosowany w psychologii klinicznej, zdrowotnej i edukacyjnej — nie tylko w selekcji." }
  ],
  hint:"N→depresja/lęk; C→zdrowie/sukces/długość życia; E→dobrostan; A→relacje; O→twórczość/terapia.",
  lesson:"Trafność predykcyjna Big Five — meta-analizy. Roberts et al. (2007, Psychological Bulletin): Big Five przewiduje: (1) Edukacja: C (r≈0,24), N ujemnie. (2) Praca zawodowa: C (r≈0,22), E (w zawodach menedżerskich). (3) Relacje: A (satysfakcja z małżeństwa), E (liczba relacji). (4) Zdrowie i długowieczność: C (Friedman et al. 1993 — C w dzieciństwie przewiduje długość życia), N ujemnie. (5) Zachowania ryzykowne i przestępcze: niska A, niska C, wysokie N. (6) Dobrostan psychiczny: E, niska N. Schmidt & Hunter (1998): C jest najlepszym predikatorem wydajności zawodowej po IQ. Bogg & Roberts (2004): C koreluje ze zdrowymi zachowaniami (aktywność fizyczna, brak palenia, bezpieczne zachowania seksualne). Podsumowanie: Big Five ma realną trafność predykcyjną dla ważnych kryteriów życiowych — a nie tylko dla innych kwestionariuszy." },


// ─────────────────────────────────────────────────────────────
// BLOK 2 — PYTANIA WYKŁADOWE (cd.) — IDs 911–918
// ─────────────────────────────────────────────────────────────

{ id:911, block:2, source:"wyklad", level:2, topic:"W1 — Otrowertyzm (dr Rami Kaminski)",
  question:"Co oznacza termin 'otrowertyzm' (orthotropy) wprowadzony przez dr. Rami Kaminskiego i czym różni się od introwertyzmu?",
  answers:[
    { text:"Otrowertycy zwracają się 'ku innym' (z hiszp. otro = inny + łac. vertere = zwracać się), ale bez popędu wspólnotowego — ich kontakty motywuje ciekawość i nonkonformizm, nie przynależność", correct:true,
      fb:"✅ Kaminski odróżnia otrowertyków od introwertyków (cenią samotność) i ekstrawertyków (szukają przynależności). Otrowertycy mogą być aktywni społecznie, lecz nie dlatego że przynależność daje im energię — lecz że 'inność' ich fascynuje." },
    { text:"Otrowertyzm to synonim ekstrawersji — oba pojęcia opisują tę samą tendencję do poszukiwania stymulacji w kontaktach społecznych i lubieniu towarzystwa", correct:false,
      fb:"❌ Kaminski explicite odróżnia otrowertyzm od ekstrawersji. Ekstrawertycy szukają energii w grupie i przynależności; otrowertycy interesują się 'innym' z ciekawości, nie dlatego, że kontakt ich ładuje." },
    { text:"Otrowertyzm opisuje skrajnych introwertyków, którzy całkowicie unikają ludzi i preferują długotrwałą izolację społeczną jako stan optymalny", correct:false,
      fb:"❌ Introwertycy preferują samotność i głębsze relacje z nielicznymi osobami. Otrowertycy — contra — aktywnie szukają 'inności' i niekonwencjonalnych kontaktów, lecz nie z potrzeby przynależności." },
    { text:"Otrowertyzm to cecha z modelu HEXACO opisująca honestność-pokorę, powiązana z niskim poziomem manipulacji i makiawelizmu", correct:false,
      fb:"❌ Honestność-pokora to czynnik H w modelu HEXACO (Ashton & Lee). Otrowertyzm (Kaminski) to osobna koncepcja spoza HEXACO, dotycząca orientacji 'ku innemu' bez potrzeby przynależności." }
  ],
  hint:"otro (hiszp. = inny) + vertere (łac. = zwracać się); brak popędu wspólnotowego; 'The Gift of Not Belonging'.",
  lesson:"Dr Rami Kaminski (psycholog izraelski) opisuje otrowertyzm jako trzeci typ obok intro- i ekstrawersji. Etymologia: español 'otro' (inny) + łac. 'vertere' (zwracać się) — dosłownie 'zwracający się ku innemu'. Otrowertycy: (1) fascynują się ludźmi innymi od siebie, (2) nie szukają przynależności ani potwierdzenia, (3) cechuje ich nonkonformizm — 'The Gift of Not Belonging'. Mogą być aktywni towarzysko, ale motywuje ich ciekawość, nie przynależność do grupy. Różnica od ekstrawersji (Big Five): ekstrawersja obejmuje zarówno towarzyskość jak i dominację/poszukiwanie stymulacji. Otrowertyzm opisuje specyficzną orientację motywacyjną — nie poziom stymulacji, lecz jej kierunek: ku 'innemu'." },

{ id:912, block:2, source:"wyklad", level:2, topic:"W1 — Jasna Triada (Paulhus et al. 2019)",
  question:"Czym jest 'Jasna Triada' zaproponowana przez Paulhusa (2019) jako odpowiedź na Ciemną Triadę?",
  answers:[
    { text:"Konstrukt złożony z kantyzmu (działanie zgodne z zasadami moralnymi niezależnie od konsekwencji), humanizmu (wiara w godność człowieka) i wiary w człowieka (optymizm co do ludzkiej natury)", correct:true,
      fb:"✅ Paulhus et al. (2019) zdefiniowali Jasną Triadę jako lustrzane odbicie Ciemnej. Kantyzm ↔ makiawelizm, humanizm ↔ psychopatia, wiara w człowieka ↔ narcyzm. Osoby z wysoką Jasną Triadą działają etycznie nawet bez nagrody i wierzą, że inni też tak robią." },
    { text:"Model osobowości opisujący trzy cechy altruistyczne: empatię, prospołeczność i gotowość do poświęceń — rozwijane jako przeciwwaga dla Ciemnej Triady w terapii", correct:false,
      fb:"❌ Empatia i prospołeczność są powiązane z Jasną Triadą, ale nie są jej składnikami definicyjnymi. Składniki wg Paulhusa: kantyzm, humanizm, wiara w człowieka — kategorie filozoficzne, nie kliniczne." },
    { text:"Trójczynnikowy model osobowości pozytywnej obejmujący: uczciwość, pokorę i skromność — odpowiadający czynnikowi H w modelu HEXACO", correct:false,
      fb:"❌ Czynnik H (uczciwość-pokora) to element HEXACO (Ashton & Lee). Jasna Triada Paulhusa to odrębny konstrukt: kantyzm, humanizm, wiara w człowieka — nie nakłada się wprost na HEXACO." },
    { text:"Zrewidowany model Ciemnej Triady, w którym makiawelizm zastąpiono przywództwem transformacyjnym, psychopatię — odpornością psychiczną, a narcyzm — zdrowymi granicami", correct:false,
      fb:"❌ Jasna Triada to nie modyfikacja Ciemnej Triady, lecz jej antyteza. Paulhus zaproponował trzy odrębne, pozytywne wymiary osobowości: kantyzm (moralność), humanizm (godność) i wiara w człowieka (optymizm)." }
  ],
  hint:"Kantyzm + humanizm + wiara w człowieka; lustrzane odbicie Ciemnej Triady (narcyzm/makiawelizm/psychopatia).",
  lesson:"Ciemna Triada (Paulhus & Williams 2002): makiawelizm, narcyzm, subkliniczna psychopatia — trzy niezwiązane ze sobą tendencje do instrumentalnego traktowania innych. W 2019 r. Paulhus et al. zaproponowali Jasną Triadę jako ich pozytywne odpowiedniki: (1) Kantyzm — postępowanie zgodnie z zasadami moralnymi niezależnie od konsekwencji (nawiązanie do Kanta); (2) Humanizm — wiara w godność i wartość każdego człowieka; (3) Wiara w człowieka — optymistyczne przekonanie, że ludzie są z natury dobrzy. Skala oceniana kwestionariuszem SD3 (Short Dark Triad) i nowszymi narzędziami. Powiązania: Jasna Triada koreluje ujemnie z Ciemną, pozytywnie z Ugodowością (Big Five), C i niskim N. Ważne dla RO: pokazuje, że osobowość ma zarówno 'ciemne' jak i 'jasne' bieguny, i że nie istnieje jeden wymiar 'dobry-zły'." },

{ id:913, block:2, source:"wyklad", level:1, topic:"W1 — Jung: 4 funkcje świadomości",
  question:"Jakie cztery funkcje świadomości wyróżnił Carl Jung i jak je pogrupował?",
  answers:[
    { text:"Dwie funkcje percepcyjne (jak poznajemy): sensoryka (S) i intuicja (N); dwie funkcje oceniające (jak decydujemy): myślenie (T) i uczucia (F) — wzajemnie się wykluczające w parach", correct:true,
      fb:"✅ Jung (1921 'Typy psychologiczne'): S↔N (percepcja: zmysłowa vs. symboliczno-globalna) i T↔F (osądzanie: logika vs. wartości). Każdy człowiek dominuje jedną z każdej pary + nastawienie I/E. MBTI jest operacjonalizacją tego modelu." },
    { text:"Cztery temperamenty humoralne: sangwinik, choleryk, flegmatyk, melancholik — Jung powiązał je z czterema płynami ciała i typami osobowości", correct:false,
      fb:"❌ Cztery humory (sangwis, cholera, phlegma, melancholia) to model starożytny (Hipokrates, Galen). Jung opisał inne cztery funkcje: sensorykę, intuicję, myślenie i uczucia — klasyfikowane jako percepcyjne vs. oceniające." },
    { text:"Cztery archetypy zbiorowej nieświadomości: Persona, Cień, Anima/Animus, Jaźń — składające się na kompletną strukturę psyche", correct:false,
      fb:"❌ Archetypy (Persona, Cień, Anima/Animus, Jaźń) to elementy nieświadomości zbiorowej w innej teorii Junga. Cztery funkcje świadomości to odrębna typologia: sensoryka, intuicja, myślenie, uczucia." },
    { text:"Cztery sposoby przetwarzania informacji w modelu MBTI: percepcja (P), osądzanie (J), introwersja (I), ekstrawersja (E) — wyznaczające 16 typów osobowości", correct:false,
      fb:"❌ I/E, P/J to osie MBTI, lecz nie są funkcjami świadomości wg Junga. Cztery funkcje Junga to: sensoryka (S), intuicja (N), myślenie (T), uczucia (F). MBTI operacjonalizuje teorię Junga, dodając oś J/P." }
  ],
  hint:"S↔N (jak poznajemy) + T↔F (jak oceniamy); 'Typy psychologiczne' (1921); baza MBTI.",
  lesson:"Carl Jung w 'Typy psychologiczne' (1921) zaproponował model dwóch nastawień (introwersja/ekstrawersja) i czterech funkcji. Funkcje percepcyjne (irracjonalne): Sensoryka (S) — świadomość danych zmysłowych, szczegółów, tu i teraz; Intuicja (N) — świadomość wzorców, możliwości, całości. Funkcje oceniające (racjonalne): Myślenie (T) — decyzje na podstawie logiki i zasad; Uczucia (F) — decyzje na podstawie wartości i harmonii. S↔N: w jednej parze dominuje jedna funkcja; podobnie T↔F. Pełny typ Junga: nastawienie (I/E) × dominująca funkcja percepcji × dominująca funkcja oceny. MBTI (Myers & Briggs, 1943) operacjonalizuje ten model, dodając oś J (dominuje ocenianie) vs. P (dominuje percepcja). Krytyka: MBTI ma słabą rzetelność test-retest (~50% zmienia typ po 5 tyg.), ale typologia Junga pozostaje wpływowa w psychologii humanistycznej." },

{ id:914, block:2, source:"wyklad", level:2, topic:"W1 — Kretschmer i Sheldon: morfologia a temperament",
  question:"Jaką tezę postawili Ernst Kretschmer i William Sheldon w odniesieniu do budowy ciała i temperamentu?",
  answers:[
    { text:"Kretschmer (1921): 3 typy konstytucjonalne (leptosomiczny/asteniczn, pykniczny, atletyczny) powiązane z typami chorób psychicznych i temperamentem; Sheldon (1940): somatotypy (ektomorfia/endomorfia/mezomorfia) powiązane z temperamentami (cerebrotonia/wischerotonia/somatotonia)", correct:true,
      fb:"✅ Kretschmer: szczupły leptosomik → skizotymia/schizofreniczne ryzyko; otyły pyknik → cyklotymia/maniakalno-depresyjne. Sheldon próbował te teorie zoperacjonalizować ilościowo przez somatotypy i kwestionariusze temperamentu. Obie teorie mają słabe wsparcie empiryczne." },
    { text:"Stwierdzili, że budowa ciała nie ma żadnego związku z temperamentem i że korelacje między wyglądem a cechami psychicznymi są iluzją statystyczną wynikającą z błędu Barnum", correct:false,
      fb:"❌ Contra — Kretschmer i Sheldon właśnie głosili silny związek między konstytucją ciała a temperamentem. To krytycy (np. Eysenck) pokazali, że ten związek jest słaby i niereplikowany w rygorystycznych badaniach." },
    { text:"Sheldon zaproponował teorię czynnikową osobowości — jako pierwszy zastosował analizę czynnikową do danych somatycznych i wyodrębnił 'Big Three' konstytucjonalne", correct:false,
      fb:"❌ Analiza czynnikowa osobowości → Cattell (16PF) i Eysenck (PEN). Sheldon stosował klasyfikację somatotypów i kwestionariusze, nie był twórcą czynnikowej teorii osobowości." },
    { text:"Kretschmer wyodrębnił pięć typów konstytucjonalnych i powiązał je z pięcioma czynnikami Big Five — co czyni go faktycznym poprzednikiem modelu OCEAN", correct:false,
      fb:"❌ Kretschmer wyodrębnił trzy (nie pięć) typy: leptosomiczny, pykniczny, atletyczny (plus dysplastyczny). Big Five to zupełnie inna tradycja — leksykalna i czynnikowa, nie konstytucjonalna." }
  ],
  hint:"Kretschmer: leptosom/pyknik/atletyk; Sheldon: ektomorfia/endomorfia/mezomorfia; słabe wsparcie empiryczne.",
  lesson:"Ernst Kretschmer ('Körperbau und Charakter', 1921) wyróżnił 3 typy budowy ciała: (1) leptosomiczny (asteniczny) — szczupły, wąski → skizotymia (chłód, sztywność) → ryzyko schizofrenii; (2) pykniczny — otyły, zaokrąglony → cyklotymia (wahania nastroju, towariskość) → ryzyko psychozy maniakalno-depresyjnej; (3) atletyczny — umięśniony → wiskozytymia (lepkość, powolność). William Sheldon ('The Varieties of Temperament', 1942) kwantyfikował: ektomorfia (szczupłość) → cerebrotonia (powściągliwość, lękowość); endomorfia (tuszowość) → wischerotonia (relaks, towariskość, apetyt); mezomorfia (mięśnie) → somatotonia (energia, asertywność, aktywność). Problemy: korelacje somatotyp–temperament (r≈0,4–0,8 u Sheldona) nie replikowały się w niezależnych badaniach. Efekt oceniającego: Sheldon sam oceniał zarówno ciało jak i temperament — problem konfundacji. Teorie te są dziś historycznie interesujące, ale empirycznie odrzucone." },

{ id:915, block:2, source:"wyklad", level:3, topic:"W3 — Superczynniki Digmana i Museka",
  question:"Jakie dwa superczynniki wyodrębnili Digman (1997) i Musek (2007) z modelu Big Five i co zawiera każdy z nich?",
  answers:[
    { text:"Stabilność (lub Alpha): obejmuje [-N, C, A] — regulacja emocjonalna, sumienność i ugodowość; Plastyczność (lub Beta): obejmuje [E, O] — otwartość na doświadczenie i ekstrawersja. Razem mogą tworzyć czynnik G.F.P (Generalny Czynnik Osobowości)", correct:true,
      fb:"✅ Digman (1997) zaproponował dwa meta-czynniki wyżej leżące niż Big Five. Alfa (Stabilność) łączy A, C, -N — dojrzałość, socjalizacja. Beta (Plastyczność) łączy E, O — dynamizm, eksploracja. GFP (Musek 2007) to czynnik jeszcze wyżej — debatowany." },
    { text:"Introspecja i Eksterocepcja — dwa superczynniki opisujące orientację uwagi (wewnętrzna vs. zewnętrzna), z których wywodzą się wszystkie 5 czynników Big Five", correct:false,
      fb:"❌ Introspecja/Eksterocepcja to nie superczynniki Big Five wg Digmana ani Museka. Superczyniki to Stabilność (Alfa = -N, C, A) i Plastyczność (Beta = E, O) — kategorie motywacyjno-regulacyjne, nie percepcyjne." },
    { text:"Czynnik S (Socjalizacja) i czynnik D (Dynamizm) — oba wyprowadzone z leksykalnych danych słownikowych w 20 językach, niezależnie od Big Five", correct:false,
      fb:"❌ Nazwy 'Socjalizacja' i 'Dynamizm' nie są standardową terminologią dla superczyników Big Five. Digman (1997) używał oznaczeń Alfa i Beta (lub Stabilność i Plastyczność), wyodrębniając je z korelacji między samymi czynnikami Big Five." },
    { text:"Neurotyczność i Ekstrawersja jako jedyne dwa niezależne czynniki, z których można odtworzyć całe spektrum osobowości — co czyni je ekwiwalentem dimenzji P i E Eysencka", correct:false,
      fb:"❌ Eysenck wyodrębnił P–E–N (PEN), a N i E są w jego modelu niezależne. Superczynniki Digmana (Alfa, Beta) wyłaniają się z korelacji MIĘDZY pięcioma czynnikami Big Five — N wchodzi w skład Alfa (ze znakiem minus), E wchodzi w skład Beta." }
  ],
  hint:"Digman 1997: Alfa = -N,C,A; Beta = E,O. Musek 2007: GFP = jeden czynnik nad oboma.",
  lesson:"Digman (1997, Journal of Personality and Social Psychology): gdy obliczono korelacje między samymi czynnikami Big Five, wyłoniły się dwa meta-czynniki: Alfa (Stabilność): wysoka A (ugodowość) + wysoka C (sumienność) + niska N (neurotyczność) — interpretowane jako 'socjalizacja' lub dojrzałość emocjonalna; Beta (Plastyczność): wysoka E (ekstrawersja) + wysoka O (otwartość) — interpretowane jako eksploracja, motywacja do wzrostu. Musek (2007): idąc dalej, zaproponował GFP (General Factor of Personality) — jeden czynnik stojący ponad Alfa i Beta. GFP jest kontrowersyjny: jedni interpretują go jako 'desirability bias' (tendencja do społecznie pożądanych odpowiedzi), inni — jako biologicznie realny czynnik nadrzędny. Praktyczne znaczenie: Stabilność (Alfa) koreluje z dobrostanem psychicznym, dojrzałością, zdrowiem. Plastyczność (Beta) koreluje z twórczością, wzrostem, ekspansją." },

{ id:916, block:2, source:"wyklad", level:2, topic:"W3 — Cztery typy osobowości w Big Five (Amarel 2018)",
  question:"Jakie cztery typy osobowości wyodrębnili Amarel i współpracownicy (2018) stosując klasteryzację na danych Big Five?",
  answers:[
    { text:"Przeciętny (Average): wysoka N i E, przeciętne C, A, O; Wzorowy (Role Model): niska N, wysokie C, A, E, O; Wycofany (Reserved): niska O i E, niska N, przeciętne A i C; Egocentryczny (Self-Centered): wysoka E i N, niska A, C, O", correct:true,
      fb:"✅ Amarel et al. (2018, Nature Human Behaviour): klasteryzacja na 1,5 mln osób z 4 próbek. Wzorowy: 'idealny' profil — niska N, wysokie CEAO. Egocentryczny: wysoka E ale niska A i C. Wycofany: emocjonalnie stabilny ale zamknięty. Przeciętny: najczęstszy, umiarkowane wartości." },
    { text:"Neurotyczny, Stabilny, Eksplorujący, Dominujący — cztery klastry wyodrębnione w meta-analizie 200 próbek z 40 krajów, replikowane we wszystkich kulturach", correct:false,
      fb:"❌ Nazwy 'Neurotyczny, Stabilny, Eksplorujący, Dominujący' nie odpowiadają klasterom Amarela et al. (2018). Amarel wyodrębnił: Przeciętny, Wzorowy, Wycofany, Egocentryczny — i to one były replikowane w 4 niezależnych dużych próbkach." },
    { text:"Typ A, Typ B, Typ C i Typ D — historyczne typologie osobowości wywodzące się z badań kardiologicznych i onkologicznych, przetłumaczone na język Big Five", correct:false,
      fb:"❌ Typy A/B (Friedman & Rosenman: kardiopatia) i C/D (Denollet: nowotwory/serce) to odrębna tradycja medyczna. Amarel et al. (2018) nie wywodzili swoich klastrów z typologii medycznych — to niezależna klasteryzacja danych OCEAN." },
    { text:"Introstatyczny, Ekstrastatyczny, Otwarty i Zamknięty — klastry wyodrębnione przez Caspi i Moffita (2020) na bazie badań podłużnych od dzieciństwa do dorosłości", correct:false,
      fb:"❌ Caspi & Moffitt prowadzili podłużne badanie temperamentu (Dunedin Study) — ale nie wyodrębniali tych czterech klastrów. Typy Amarela to: Przeciętny, Wzorowy, Wycofany, Egocentryczny (2018, Nature Human Behaviour)." }
  ],
  hint:"Amarel et al. 2018 (Nature Human Behaviour): Przeciętny / Wzorowy / Wycofany / Egocentryczny; N=1,5 mln.",
  lesson:"Amarel, Soto, John et al. (2018, Nature Human Behaviour) zastosowali klasteryzację k-means na danych od 1,5 mln uczestników z 4 niezależnych próbek globalnych. Cztery replikowalne typy: (1) Przeciętny (Average): najczęstszy w populacji; wysoka N i E, reszta umiarkowana; (2) Wzorowy (Role Model): niska N, wysokie C, A, E, O — 'idealny obywatel'; koreluje z dobrostanem, sukcesem, dobrymi relacjami; (3) Wycofany (Reserved): niska E i O, niska N, przeciętne C i A — stabilny emocjonalnie ale zamknięty; (4) Egocentryczny (Self-Centered): wysoka E i N, niska A, C, O — tendencje do dominacji i niskiej empatii. Klasteryzacja jako metoda typologiczna jest komplementarna do podejścia wymiarowego Big Five. Kontrowersje: czy typy są 'realne' (naturalne rodzaje) czy statystycznym artefaktem klasteryzacji?" },

{ id:917, block:2, source:"wyklad", level:2, topic:"W3 — HEXACO i Wielka Szóstka",
  question:"Co dodaje model HEXACO do Big Five i jak interpretuje czynnik H (Honestność-Pokora)?",
  answers:[
    { text:"HEXACO (Ashton & Lee) dodaje szósty czynnik H (Honestność-Pokora): obejmuje uczciwość, skromność, unikanie zachłanności i manipulacji. H koreluje ujemnie z Ciemną Triadą, koreluje pozytywnie z Jasną Triadą Paulhusa", correct:true,
      fb:"✅ Ashton & Lee (2001, 2007) na podstawie leksykalnych danych z 12 języków wyodrębnili 6, nie 5, czynników. H (Honestność-Pokora) nie jest redukowalny do żadnego z Big Five — kluczowy predyktor zachowań etycznych i braku wyzysku." },
    { text:"HEXACO dodaje szósty czynnik I (Inteligencja) do Big Five — co czyni go modelem integrującym zdolności poznawcze z osobowością w jednej hierarchicznej strukturze", correct:false,
      fb:"❌ HEXACO dodaje czynnik H (Honestność-Pokora), nie I (Inteligencja). Inteligencja i osobowość są tradycyjnie odrębnymi konstruktami — nie miesza ich żaden z głównych modeli osobowości (Big Five, HEXACO, PEN)." },
    { text:"HEXACO reorganizuje Ugodowość i Sumienność Big Five w trzy nowe czynniki: Prosocjalność, Dyscyplinę i Lojalność, zachowując E, N, O bez zmian", correct:false,
      fb:"❌ HEXACO nie 'rozkłada' A i C na trzy nowe czynniki. Model Ashtona & Lee zachowuje odpowiedniki E, A, C, N, O (choć nieco zredefiniowane) i dodaje nowy, szósty czynnik H — który, jak pokazują analizy, nie jest sprowadzalny do kombinacji pozostałych pięciu." },
    { text:"HEXACO to akronim od: Humility (pokora), Extraversion (ekstrawersja), Xenophilia (otwartość), Agreeableness (ugodowość), Conscientiousness (sumienność), Orderliness (porządek) — 6 czynników w kolejności malejącej wariancji", correct:false,
      fb:"❌ HEXACO: H = Honesty-Humility (Honestność-Pokora), E = Emotionality (Emocjonalność), X = Extraversion (Ekstrawersja), A = Agreeableness (Ugodowość), C = Conscientiousness (Sumienność), O = Openness (Otwartość). 'Xenophilia' nie jest elementem HEXACO." }
  ],
  hint:"HEXACO = H (Honestność-Pokora) + E, X, A, C, O; Ashton & Lee 2001; H koreluje z Jasną Triadą, ujemnie z Ciemną.",
  lesson:"Ashton & Lee (2001, 2007) zastosowali analizę leksykalną w 12 językach (angielski, niderlandzki, flamandzki, francuski, włoski, koreański, węgierski, grecki, turecki, rosyjski i inne). W każdym z nich wyłaniały się 6 czynników. Szósty czynnik — Honestność-Pokora (H) — nie był pokrywany przez żaden z Big Five. Składniki H: uczciwość (nie manipuluje), prawość (postępuje fair), unikanie zachłanności (nie wyzyska dla zysku), skromność (nie przechwala się). Porównanie z Big Five: H koreluje słabo ujemnie z N, ale jest od N niezależny; koreluje z A, ale nie jest A. Predykcje: H silnie ujemnie koreluje z makiawelizmem, narcyzmem i psychopatią (Ciemna Triada), pozytywnie z Jasną Triadą Paulhusa. Polska adaptacja: Strus & Cieciuch (2021, UKSW) — prace nad polską normalizacją HEXACO. HEXACO-PI-R: kwestionariusz 100 lub 60 itemów dostępny online." },

{ id:918, block:2, source:"wyklad", level:1, topic:"W1 — Ambiwersja",
  question:"Czym jest ambiwersja i jak Nosal umieszcza ją w kontekście wymiaru E–I?",
  answers:[
    { text:"Ambiwersja to środkowy zakres wymiaru ekstrawersja–introwersja, w którym osoba wykazuje cechy obu biegunów zależnie od kontekstu — nie jest to odrębny typ, lecz środek kontinuum", correct:true,
      fb:"✅ Nosal (W1) explicite wymienia ambiwersję jako 'środek' na osi E–I. Większość populacji mieści się właśnie w tym zakresie. Ambiwersja nie jest 'trzecim typem' biologicznie, lecz statystyczną środkową częścią normalnego rozkładu." },
    { text:"Ambiwersja to zdolność do dowolnego przełączania się między trybem introwertycznym a ekstrawertycznym — wyuczona elastyczność społeczna, nie cecha temperamentalna", correct:false,
      fb:"❌ Ambiwersja w rozumieniu Nosala to nie 'wyuczona elastyczność', lecz opis osób leżących blisko środka wymiaru E–I. Nie jest to celowe 'przełączanie się', lecz stabilna pozycja na kontinuum, wynikająca z poziomu reaktywności układu nerwowego." },
    { text:"Ambiwersja jest biologicznie odrębnym typem ze specyficznym progiem reaktywności CUN — różnym od introwertyków (niski próg) i ekstrawertyków (wysoki próg)", correct:false,
      fb:"❌ Eysenck postulował, że E–I to kontinuum reaktywności CUN. Ambiwersja to środkowy zakres tego kontinuum — nie odrębna kategoria biologiczna z unikalnym mechanizmem. Nie ma badań neuroobrazowych wyodrębniających 'trzeci typ'." },
    { text:"Ambiwersja to termin Junga oznaczający brak wyraźnej dominanty w parze I/E — i stanowi podstawę dla piętnastego, środkowego typu MBTI", correct:false,
      fb:"❌ Jung używał pojęcia I/E jako nastawień, nie wyodrębniał 'ambiwersji' explicite jako kategorii. MBTI ma 16 typów (nie 15) i nie posiada 'środkowego' — każda osoba jest klasyfikowana jako I lub E. Termin 'ambiwersja' upowszechnił raczej popularnonaukowy dyskurs." }
  ],
  hint:"Środek kontinuum E–I; większość populacji; nie trzeci typ biologiczny.",
  lesson:"Wymiar ekstrawersja (E) — introwersja (I) w modelu Eysencka jest kontinuum biologicznie ugruntowanym w reaktywności CUN (układu nerwowego). Introwertycy: niski próg reaktywności ARAS → łatwo przekraczają optimum pobudzenia → preferują cichsze, mniej stymulujące środowiska. Ekstrawertycy: wysoki próg → szukają stymulacji zewnętrznej. Ambiwersja: środkowy zakres wymiaru — osoby z normalną reaktywnością ARAS. W rozkładzie populacyjnym (Bell-shaped curve) większość osób jest ambiwertyczna, a czyste typy I lub E są mniejszością. Nosal (W1) wymienia ambiwersję explicite. Popularne nawiązania: Susan Cain ('Quiet', 2012) spopularyzowała pojęcie introwertyzmu i ambiwersji. Adam Grant ('Think Again') pisze, że ambiwertycy mogą być skuteczniejsi jako sprzedawcy niż czyści ekstrawertycy. Dla psychologii RO: ambiwersja pokazuje, że dychotomiczne etykiety 'introwertyk/ekstrawertyk' są uproszczeniem — wymiar jest ciągły." },

// ─────────────────────────────────────────────────────────────
// BLOK 3 — PYTANIA WYKŁADOWE (cd.) — IDs 919–922
// ─────────────────────────────────────────────────────────────

{ id:919, block:3, source:"wyklad", level:2, topic:"W2 — Zuckerman SSS (Sensation Seeking Scale)",
  question:"Co mierzy Skala Poszukiwania Doznań (SSS) Zuckermana i jakie są jej cztery subskale?",
  answers:[
    { text:"SSS mierzy potrzebę poszukiwania nowych, intensywnych wrażeń i doświadczeń; 4 subskale: (1) poszukiwanie grozy i przygód (TAS), (2) poszukiwanie intensywnych przeżyć (ES), (3) rozhamowanie (Dis), (4) podatność na nudę (BS)", correct:true,
      fb:"✅ Zuckerman (1971, 1979) zbudował SSS na bazie teorii optymalnego poziomu stymulacji. TAS: sporty ekstremalne, ryzyko fizyczne. ES: psychodeliki, muzyka, sztuka. Dis: imprezy, przygody seksualne. BS: awersja do rutyny, powtarzalnych ludzi i zajęć." },
    { text:"SSS mierzy impulsywność i agresję reaktywną; 4 subskale to: agresja słowna, fizyczna, pośrednia i wrogość — będące komponentami temperamentu poszukiwacza stymulacji", correct:false,
      fb:"❌ SSS nie mierzy agresji. Subskale SSS: TAS (grozy i przygód), ES (intensywnych przeżyć), Dis (rozhamowanie), BS (odporność na nudę). Agresja to odrębny konstrukt — mierzony np. Kwestionariuszem Agresji Bussa-Perry'ego." },
    { text:"SSS mierzy subiektywny poziom pobudzenia; 4 subskale odpowiadają czterem układom neuroprzekaźnikowym: dopaminergicznemu, serotoninowemu, noradrenergicznemu i endorfinnemu", correct:false,
      fb:"❌ Chociaż Zuckerman postulował biologiczne podłoże SSS (MAO, gonadale hormony), subskale SSS nie odpowiadają czterem układom neuroprzekaźnikowym. SSS mierzy behawioralne i motywacyjne aspekty poszukiwania doznań — jego składniki to TAS, ES, Dis, BS." },
    { text:"SSS mierzy otwartość na doświadczenie (Big Five) w wersji behawioralnej; 4 subskale to operacjonalizacje czterech facetów czynnika O: estetyka, idee, wartości, uczucia", correct:false,
      fb:"❌ SSS i czynnik O (Otwartość) są powiązane, ale to odrębne konstrukty. Otwartość na doświadczenie mierzy intelektualną i estetyczną ciekawość, SSS — potrzebę fizycznej i sensorycznej stymulacji i ryzyka. Subskale SSS (TAS, ES, Dis, BS) nie są tożsame z facetami O." }
  ],
  hint:"Zuckerman 1971; TAS (grozy/przygód) + ES (intensywnych przeżyć) + Dis (rozhamowanie) + BS (nuda); biologiczne: MAO.",
  lesson:"Marvin Zuckerman (1971) opracował SSS (Sensation Seeking Scale) jako miarę czynnika temperamentu opisanego teorią optymalnego poziomu stymulacji (OLS). Założenie: ludzie różnią się preferowanym poziomem pobudzenia — wysokie SS → szukają intensywniejszych bodźców, niskie SS → unikają nadmiaru. Cztery subskale SSS-V: (1) TAS (Thrill and Adventure Seeking): sporty ekstremalne, ryzyko fizyczne (paralotniarstwo, wspinaczka); (2) ES (Experience Seeking): niekonwencjonalne doświadczenia (muzyka, sztuka, podróże, psychodeliki); (3) Dis (Disinhibition): hedonizm, imprezy, wielość partnerów, alkohol; (4) BS (Boredom Susceptibility): awersja do rutyny i monotonnych ludzi. Biologiczne korelaty: Zuckerman wskazywał na niski poziom MAO (monoaminooksydaza) u osób z wysokim SS — MAO degraduje dopaminę, serotoninę i noradrenalinę. Wysokie SS koreluje z P (psychotyczność) Eysencka, niskim 5-HIAA, wyższym testosteronem. Polska adaptacja: Klonowicz." },

{ id:920, block:3, source:"wyklad", level:2, topic:"W2 — FFS: trzeci system Grey'a",
  question:"Czym jest system FFS (Fight-Flight-Freeze System) w teorii Greya i jak uzupełnia BIS i BAS?",
  answers:[
    { text:"FFS (Fight/Flight/Freeze System, dawniej F/FLS) to system reagowania na bezpośrednie zagrożenie lub ból — aktywuje atak lub ucieczkę. BIS hamuje zachowanie przy sygnałach niebezpieczeństwa i nowości; BAS napędza ku nagrodom. FFS i BIS regulują razem zachowanie w obliczu różnych typów zagrożeń", correct:true,
      fb:"✅ Grey (1970–1982) początkowo opisał dwa systemy: BIS (Behavioral Inhibition System) i BAS (Behavioral Activation System). Później McNaughton & Grey (2000) dodali FFS (Fight-Flight-Freeze): reaguje na bezpośrednie zagrożenie, aktywuje amygdalę, hipokamp wentral." },
    { text:"FFS (Frontal-Frontal System) to system koordynacji między lewą a prawą korą przedczołową — odpowiada za planowanie sekwencyjne zachowań przy jednoczesnym hamowaniu impulsów przez BIS i ich pobudzaniu przez BAS", correct:false,
      fb:"❌ FFS w modelu Greya to Fight-Flight-Freeze System (lub Fight/Flight System), nie 'Frontal-Frontal System'. FFS jest zlokalizowany przede wszystkim w ciałach migdałowatych (amygdala) i mediuje reakcje na bezpośrednie zagrożenie — nie koordynację kory przedczołowej." },
    { text:"FFS to rozwinięcie koncepcji BAS — opisuje specyficzny podukład nagrody działający w warunkach wysokiej niepewności, gdy BAS jest zahamowany przez sygnały kary", correct:false,
      fb:"❌ FFS (Fight/Flight/Freeze) jest niezależnym systemem od BAS. BAS jest wrażliwy na nagrody i sygnały warunkowe nagrody. FFS reaguje na bezpośrednie zagrożenie/ból i mediuje reakcje walki, ucieczki i zastygnięcia — nie jest pochodną BAS." },
    { text:"FFS (Freeze-Fawn-Submit System) odpowiada za reakcje podporządkowania w hierarchiach społecznych — u ssaków naczelnych ewoluował z prymitywnego układu grzbietowo-błędnikowego (DVC) opisanego przez Porgesa", correct:false,
      fb:"❌ Teoria Poliwagalna Porgesa (DVC, SVS, VVC) to odrębna tradycja. FFS Greya/McNaughtona to system walki/ucieczki/zastygnięcia — ewolucyjnie pierwotny, powiązany z amygdalą, nie z DVC Porgesa." }
  ],
  hint:"McNaughton & Grey 2000; Fight/Flight/Freeze; bezpośrednie zagrożenie; amygdala; uzupełnia BIS (sygnały zagrożenia) i BAS (nagroda).",
  lesson:"Jeffrey Grey (1970, 1982) zidentyfikował dwa układy regulacji zachowania. BIS (Behavioral Inhibition System): hamuje zachowanie przy sygnałach nowej kary, nowej braku nagrody, nowości, wrodzonego strachu. Aktywuje czujność i ocenę zagrożenia (hipokamp septo-hipokampalny). BAS (Behavioral Activation/Approach System): aktywuje zachowanie przy sygnałach nagrody warunkowej, ucieczki z kary. Powiązany z dopaminergicznym systemem nagrody. FFS (Fight/Flight System lub Fight-Flight-Freeze System): McNaughton & Grey (2000) wyodrębnili trzeci system reagujący na bezpośrednie zagrożenie i ból (nie sygnały zagrożenia, lecz samo zagrożenie). Substraty: amygdala, podwzgórze. Reakcje: walka (fight), ucieczka (flight) lub zastygnięcie (freeze — pasywna obrona). Powiązania temperamentalne: BIS → lęk/anxiety; BAS → impulsywność, zażywanie substancji; FFS → gniew, agresja defensywna, reakcje paniki (nie 'lęku'). Grey odróżniał lęk (anxiety, BIS) od strachu (fear, FFS). W kontekście Big Five: BIS → N; BAS → E; FFS → N + niska A." },

{ id:921, block:3, source:"wyklad", level:2, topic:"W2 — Pamięć proceduralna (Milner, pacjent HM)",
  question:"Jakie odkrycie dotyczące pamięci proceduralnej wynika z badań Brendy Milner nad pacjentem HM (1955)?",
  answers:[
    { text:"Pacjent HM po obustronnym usunięciu hipokampa (1953) stracił zdolność tworzenia nowych wspomnień deklaratywnych, ale uczył się nowych umiejętności motorycznych (mirror drawing) — co dowiodło, że pamięć proceduralna jest niezależna od hipokampa", correct:true,
      fb:"✅ Henry Molaison (HM) po operacji u Scoville'a (1953) miał ciężką amnezję anterogradalną. Milner (1955–1968) wykazała, że mimo braku pamięci epizodycznej HM uczył się rysowania w lustrze (mirror tracing) — co ujawniło odrębność pamięci jawnej i utajonej." },
    { text:"HM po lobotomii czołowej stracił pamięć proceduralną dla czynności motorycznych, zachowując nietkniętą pamięć deklaratywną semantyczną — co wykazało, że kora czołowa odpowiada za pamięć proceduralną", correct:false,
      fb:"❌ HM miał obustronną hipokampektomię (wycięcie hipokampa, ciała migdałowatego i okolicznych struktur), nie lobotomię czołową. To właśnie stracił pamięć deklaratywną (nowe wspomnienia), a zachował pamięć proceduralną — odwrotnie niż w twierdzeniu." },
    { text:"Milner wykazała, że HM po operacji zapamiętywał nowe fakty semantyczne ('uczył się') normalnie, lecz nie mógł wyuczyć się żadnych nowych umiejętności ruchowych — przez co wyodrębniono rolę hipokampa w pamięci proceduralnej", correct:false,
      fb:"❌ To odwrotnie. HM nie mógł tworzyć nowych wspomnień deklaratywnych (semantycznych i epizodycznych), ale jego pamięć proceduralna (ruchowa, nawykowa) była nienaruszona. Milner właśnie dlatego wyodrębniła hipokamp jako strukturę specyficzną dla pamięci deklaratywnej." },
    { text:"Badania Milner nad HM wykazały, że pamięć proceduralna jest zlokalizowana w korze potylicznej i jest niezależna od hipokampa, móżdżku i jąder podstawy mózgu", correct:false,
      fb:"❌ Pamięć proceduralna (nawyki, umiejętności ruchowe) zależy od jąder podstawy (striatum) i móżdżku — nie kory potylicznej. Odkrycie Milner z HM dotyczyło niezależności pamięci proceduralnej OD hipokampa, nie jej lokalizacji w korze potylicznej." }
  ],
  hint:"HM = Henry Molaison; hipokampektomia 1953; Milner 1955; mirror drawing → pamięć proceduralna ≠ hipokamp.",
  lesson:"Henry Gustav Molaison (HM, 1926–2008): W 1953 r. neurochirurg William Beecher Scoville wykonał obustronną medialną resekcję płata skroniowego (usunął hipokamp, zakręt przyhipokampowy, ciało migdałowate) w celu leczenia ciężkiej padaczki. Skutek: ciężka amnezja anterogradalna (niemożność tworzenia nowych wspomnień) + pewna amnezja retrogradalna. Brenda Milner (McGill University) badała HM od 1955 r. Kluczowe odkrycie: mimo że HM nie pamiętał żadnych nowych faktów i nie rozpoznawał Milner mimo wielu spotkań, z każdą sesją ćwiczenia rysowania w lustrze (mirror tracing) poprawiał wyniki — lecz nie pamiętał, że to już ćwiczył. Implikacja: istnieją co najmniej dwa niezależne systemy pamięci: (1) Pamięć deklaratywna (jawna): epizodyczna + semantyczna — zależna od hipokampa; (2) Pamięć proceduralna (utajona): umiejętności, nawyki, priming — niezależna od hipokampa (zależy od jąder podstawy, móżdżku). Dla RO/temperamentu: różnice indywidualne w pamięci proceduralnej vs. deklaratywnej — biologiczne podłoże różnic w uczeniu się." },

{ id:922, block:3, source:"wyklad", level:3, topic:"W2 — Siła hamowania CUN a odraczanie gratyfikacji",
  question:"Jak Pawłow (i Grey) powiązał siłę hamowania CUN z zdolnością odraczania gratyfikacji?",
  answers:[
    { text:"Siła hamowania (inhibition) CUN umożliwia aktywne hamowanie impulsywnych reakcji na natychmiastową nagrodę — osoby z silnym hamowaniem CUN lepiej odraczają gratyfikację (jak w 'teście marshmallow' Mischela)", correct:true,
      fb:"✅ Pawłow wyodrębnił siłę pobudzenia i siłę hamowania CUN jako dwa odrębne wymiary. Silne hamowanie: zdolność do aktywnego wygaszania odruchów warunkowych, tłumienia odpowiedzi. Powiązanie z hamowaniem behawioralnym (BIS Greya) i kontrolą impulsów." },
    { text:"Siła hamowania CUN to pojęcie opisujące wyłącznie szybkość zaniku odruchów warunkowych — nie ma związku ze zdolnościami kontroli impulsu ani z odraczaniem gratyfikacji", correct:false,
      fb:"❌ Siła hamowania CUN to zdolność układu nerwowego do aktywnej inhibicji procesów pobudzeniowych — obejmuje zarówno wygasanie odruchów, jak i aktywną inhibicję odpowiedzi. Powiązana z BIS (Grey), kontrolą impulsu i odraczaniem gratyfikacji (korelaty temperamentalne)." },
    { text:"Odraczanie gratyfikacji zależy wyłącznie od ruchliwości procesów nerwowych (zdolności do przełączania się między pobudzeniem a hamowaniem) — a nie od siły hamowania", correct:false,
      fb:"❌ Ruchliwość procesów nerwowych (Pawłow) to oddzielny parametr. Siła hamowania determinuje zdolność aktywnej inhibicji odpowiedzi natychmiastowych. Odraczanie gratyfikacji koreluje z siłą hamowania (nie tylko ruchliwością) — i z BIS (Grey) oraz sumiennością Big Five." },
    { text:"Siła hamowania CUN koreluje z ekstrawersją (Eysenck) — ekstrawertycy mają silniejsze hamowanie, co wyjaśnia dlaczego bardziej efektywnie odraczają gratyfikację niż introwertycy", correct:false,
      fb:"❌ Eysenck postulował, że introwertycy mają niższy próg reaktywności ARAS (wyższe pobudzenie korowe) — nie silniejsze hamowanie. W modelu Pawłowa: introwertycy (melancholik/flegmatyk) mają silniejszy BIS → silniejsze hamowanie behawioralne → lepsze odraczanie gratyfikacji. Ekstrawertycy → słabszy BIS → słabsze hamowanie impulsów." }
  ],
  hint:"Pawłow: siła pobudzenia + siła hamowania = dwa odrębne wymiary; hamowanie CUN → odraczanie; BIS Grey'a; Mischel.",
  lesson:"Iwan Pawłow wyodrębnił trzy właściwości CUN: (1) siłę pobudzenia, (2) siłę hamowania, (3) ruchliwość procesów nerwowych. Siła hamowania: zdolność układu nerwowego do aktywnej inhibicji odruchów warunkowych i naturalnych odpowiedzi. Psy z silnym hamowaniem: zdolne do warunkowania różnicującego (S+ vs S-), długotrwałego odraczania odpowiedzi, aktywnego wygaszania. Psy ze słabym hamowaniem: impulsywne, trudne do warunkowania negatywnego. Powiązanie z Grey'em: BIS (Behavioral Inhibition System) jest neurofizjologicznym odpowiednikiem siły hamowania CUN. Wysoki BIS → silna inhibicja behawioralna → skłonność do ostrożności i odraczania. Powiązanie z odraczaniem gratyfikacji: Walter Mischel (test marshmallow, 1972) — dzieci, które potrafiły odraczać (nie zjadały słodycza natychmiast), miały lepsze wyniki akademickie, SAT i dobrostan w dorosłości. Mechanizm: zdolność do inhibicji impulsu = siła hamowania CUN = BIS. Dla temperamentu: lękowość, flegmatyczność i introwersja korelują z silniejszą inhibicją i lepszym odraczaniem." },

// ─────────────────────────────────────────────────────────────
// BLOK 1 — PYTANIA ĆWICZENIOWE (cd.) — IDs 923–926
// ─────────────────────────────────────────────────────────────

{ id:923, block:1, source:"cwiczenia", level:2, topic:"Tryon — selektywna hodowla szczurów (1927–1940)",
  question:"Na czym polegał eksperyment Tryona (1927–1940) i co udowodnił w kontekście genetyki zachowania?",
  answers:[
    { text:"Tryon przez 18 pokoleń selektywnie hodował szczury 'maze-bright' (szybko uczące się labiryntu T) i 'maze-dull' (wolno uczące się) — uzyskując dwie odrębne populacje, co dowiodło, że zdolność uczenia się u szczurów ma podłoże genetyczne", correct:true,
      fb:"✅ Tryon (1927–1940, University of California): krzyżował najlepszych i najgorszych biegaczy labiryntu T przez 18 generacji. Dwie linie przestały się nakładać po ~7 pokoleniach. Dowód: różnice w uczeniu się są częściowo dziedziczne — ale linie różniły się też tempem, nie tylko 'inteligencją'." },
    { text:"Tryon wykazał metodą adopcji, że szczury wychowane przez matki 'maze-bright' (choć urodzone przez 'maze-dull') osiągają lepsze wyniki — dowodząc dominacji środowiska nad genotypem", correct:false,
      fb:"❌ Tryon stosował metodę selektywnej hodowli (nie adopcji). Wykazał efekt genetyczny, nie środowiskowy. Cooper & Zubek (1958) — właśnie PÓŹNIEJSI badacze — użyli modelu Tryona do zbadania interakcji G×E przez środowisko wzbogacone/ubogie." },
    { text:"Eksperyment Tryona: wyhodował szczury 'aktywne' i 'pasywne' używając koła aktywności (running wheel) — pokazując, że aktywność motoryczna ma podłoże genetyczne (odpowiednik badań Rundquista)", correct:false,
      fb:"❌ Koło aktywności i selekcja na aktywność motoryczną to eksperyment Rundquista (1933), nie Tryona. Tryon selekcjonował na podstawie wyników w labiryncie T (liczba błędów), nie aktywności motorycznej." },
    { text:"Tryon selektywnie hodował szczury przez 5 pokoleń i wykazał, że po tym czasie różnice między liniami znikają — co dowodzi, że uczenie się jest cechą środowiskową, nie genetyczną", correct:false,
      fb:"❌ Odwrotnie: Tryon prowadził hodowlę przez 18 pokoleń i różnice między liniami rosły (nie znikały) przez kolejne pokolenia. Po ~7 pokoleniach dwie linie przestały się nakładać. To właśnie dowód na genetyczną podstawę zdolności uczenia się u szczurów." }
  ],
  hint:"Tryon 1927–1940; labirynt T; 18 pokoleń; maze-bright vs. maze-dull; selektywna hodowla = dowód genetyczności uczenia się.",
  lesson:"Robert Choate Tryon (University of California): jedne z pierwszych eksperymentów genetyki zachowania na zwierzętach. Metoda: populacja szczurów szczepowych podzielona na podstawie liczby błędów w labiryncie T (maze). Najlepsze (najmniej błędów) × najlepsze = linia 'maze-bright'. Najgorsze × najgorsze = linia 'maze-dull'. Przez 18 pokoleń (1927–1940): dwie linie genetycznie odrębne. Po ~7 generacji: prawie brak nakładania rozkładów błędów. Wnioski: (1) Zdolność uczenia się labiryntu ma składnik genetyczny. (2) Selektywna hodowla może zmodyfikować zachowanie behawioralne. Zastrzeżenia: linie Tryona różniły się też motywacją i temperamentem (maze-bright były np. bardziej lękliwe, co może pomagać w labiryncie; maze-dull — mniej lękliwe). Późniejsze eksperymenty Coopera & Zubka (1958) wykazały interakcję G×E z tymi liniami." },

{ id:924, block:1, source:"cwiczenia", level:2, topic:"Rundquist — aktywność motoryczna szczurów (1933)",
  question:"Co wykazał Rundquist (1933) w eksperymencie selektywnej hodowli szczurów i jakie narzędzie zastosował?",
  answers:[
    { text:"Rundquist (1933) selektywnie hodował szczury 'aktywne' i 'pasywne' na podstawie dobowej aktywności w kole aktywności (running wheel) — wykazując, że aktywność motoryczna ma podłoże genetyczne", correct:true,
      fb:"✅ Rundquist: linia 'aktywna' vs. 'pasywna' w kole aktywności — analogiczny projekt do Tryona (labirynt), lecz dotyczący aktywności spontanicznej, nie uczenia się. Pokazał, że różnice indywidualne w aktywności mają składnik genetyczny." },
    { text:"Rundquist zastosował test labiryntu T do pomiaru aktywności motorycznej szczurów i wykazał, że po 10 pokoleniach selektywnej hodowli dwie linie różnią się o 3 odchylenia standardowe", correct:false,
      fb:"❌ Labirynt T to metoda Tryona. Rundquist zastosował koło aktywności (running wheel) — mierzące spontaniczną aktywność motoryczną (liczba obrotów na dobę), nie uczenie się zadania. To kluczowa różnica metodologiczna." },
    { text:"Rundquist wykazał metodą bliźniąt u gryzoni (szczury jednokomórkowe o identycznym genotypie), że aktywność motoryczna jest w 100% dziedziczna — bez żadnego wpływu środowiska", correct:false,
      fb:"❌ Rundquist stosował selektywną hodowlę, nie metodę bliźniąt u szczurów. Poza tym: cechy behawioralne nigdy nie mają h²=1,0 — środowisko zawsze wnosi pewien wkład. Metoda Rundquista to hodowla selekcyjna na aktywność w kole." },
    { text:"Eksperyment Rundquista dotyczył selekcji na poziom kortyzolu u szczurów poddanych stresowi — był jednym z pierwszych badań reaktywności osi HPA w kontekście genetyki behawioralnej", correct:false,
      fb:"❌ Kortyzol i oś HPA to nie przedmiot badań Rundquista (1933). Rundquist mierzył spontaniczną aktywność motoryczną w kole aktywności (running wheel) — i selekcjonował na wysoką vs. niską aktywność, nie reaktywność stresową." }
  ],
  hint:"Rundquist 1933; koło aktywności (running wheel); linia aktywna vs. pasywna; aktywność motoryczna = genetyczna.",
  lesson:"Eksperyment Rundquista (1933) jest klasycznym studium w genetyce zachowania zwierząt. Metoda: koło aktywności (running wheel) — szczury mają swobodny dostęp do kółka, a mierzona jest dobowa liczba obrotów jako wskaźnik spontanicznej aktywności motorycznej. Selekcja: przez kolejne pokolenia krzyżowano najaktywniejsze szczury między sobą (linia wysoka) i najpassywniejsze (linia niska). Wyniki: po kilku pokoleniach dwie linie wyraźnie się różnią i przestają nakładać. Implikacje: Aktywność motoryczna jako cecha temperamentalna (odpowiednik 'Aktywności' w RTT Strelaua) ma składnik genetyczny. Podobieństwo do RTT: w Regulacyjnej Teorii Temperamentu Strelaua 'aktywność' to cecha temperamentu opisująca preferowane tempo i intensywność działania — powiązana z zapotrzebowaniem na stymulację. Rundquist uzupełnia Tryona: razem pokazują, że zarówno zdolności (uczenie) jak i aktywność (napęd) mają genetyczne podłoże." },

{ id:925, block:1, source:"cwiczenia", level:3, topic:"Cooper & Zubek — interakcja genotyp × środowisko (1958)",
  question:"Co wykazał eksperyment Coopera i Zubka (1958) z liniami Tryona i trzema typami środowiska?",
  answers:[
    { text:"W środowisku wzbogaconym: linie maze-bright i maze-dull wyrównały się (obie radziły sobie dobrze). W środowisku ubogim: obie linie radziły sobie źle. W normalnym: różnica była widoczna. Wynik: same geny ani samo środowisko nie determinuje zachowania — liczy się interakcja G×E", correct:true,
      fb:"✅ Cooper & Zubek (1958): szczury z linii Tryona wychowane w 3 warunkach. Wzbogacone (drabiny, lustra, koła): obie linie dobre — środowisko 'wyrównuje' genetyczną różnicę. Ubogie (pusta klatka): obie linie słabe. Normalne: maze-bright lepsze. Klasyczna demonstracja G×E." },
    { text:"W środowisku wzbogaconym linia maze-bright radziła sobie znacznie lepiej niż maze-dull — co potwierdziło genetyczny determinizm: korzystne środowisko wzmacnia genetycznie uwarunkowaną przewagę", correct:false,
      fb:"❌ Wynik był odwrotny: w środowisku wzbogaconym różnica między liniami ZANIKAŁA — obie radziły sobie podobnie dobrze. To właśnie jest dowodem na interakcję G×E, nie na determinizm genetyczny. Przewaga maze-bright ujawniała się tylko w środowisku normalnym." },
    { text:"Cooper & Zubek wykazali, że maze-dull w środowisku wzbogaconym osiągały wyniki lepsze od maze-bright w środowisku normalnym — co sugeruje, że środowisko może 'odwrócić' efekty genetyczne", correct:false,
      fb:"❌ Eksperymenty nie wykazały, że maze-dull w wzbogaconym środowisku przebijały maze-bright w normalnym. Wykazały, że w wzbogaconym środowisku maze-dull doganiały maze-bright (obie poziomy dobre) — nie że je przewyższały. Interakcja G×E oznacza wyrównanie, nie odwrócenie hierarchii." },
    { text:"Eksperyment obejmował cztery środowiska: wzbogacone, normalne, ubogie i stresowe — w środowisku stresowym efekty genetyczne były najsilniejsze (heritabilność wzrastała pod wpływem stresu)", correct:false,
      fb:"❌ Cooper & Zubek (1958) stosowali trzy środowiska: wzbogacone, normalne, ubogie — nie cztery. Nie było warunku 'stresowego'. Choć teorię 'zwiększania heritabilności pod stresem' dyskutuje się w epigenetyce, nie jest to wynik eksperymentu Coopera & Zubka." }
  ],
  hint:"Cooper & Zubek 1958; linie Tryona; 3 środowiska (wzbogacone/normalne/ubogie); G×E: wzbogacone wyrównuje, ubogie redukuje.",
  lesson:"Cooper & Zubek (1958) użyli linii szczurów Tryona (maze-bright, MB i maze-dull, MD) w klasycznym eksperymencie G×E. Trzy warunki wychowywania od urodzenia: (1) Środowisko wzbogacone (enriched): drabinki, koła, lustra, różnorodne obiekty. Wynik: MB i MD — porównywalne, dobre wyniki. (2) Środowisko normalne (standard): zwykłe klatki laboratoryjne. Wynik: MB lepsze od MD (efekt Tryona replikowany). (3) Środowisko ubogie (restricted): pusta klatka metalowa. Wynik: MB i MD — porównywalne, słabe wyniki. Interpretacja: Genotyp determinuje zachowanie TYLKO W PEWNYCH WARUNKACH środowiskowych. Wzbogacone środowisko pozwala MD 'nadrobić' genetyczny deficyt. Ubogie środowisko 'przytłumia' genetyczną przewagę MB. To klasyczna interakcja G×E: efekt genotypu zależy od środowiska. Implikacje dla polityki edukacyjnej: wzbogacone środowisko może redukować różnice genetyczne w uczeniu się." },

{ id:926, block:1, source:"cwiczenia", level:3, topic:"QTL — ilościowe loci cech (Plomin 1994)",
  question:"Co to są loci cech ilościowych (QTL) i jakie było znaczenie badań Plomina et al. (1994) dla genetyki zachowania?",
  answers:[
    { text:"QTL (Quantitative Trait Loci) to wiele genów rozmieszczonych w różnych miejscach genomu, każdy wnoszący mały wkład w zmienność cechy. Plomin et al. (1994) powiązali specyficzny allel IGF2R z wyższym IQ — inaugurując erę molekularnej genetyki zachowania", correct:true,
      fb:"✅ Przed erą QTL: badano 'geny' jako całość (heritabilność). QTL odwraca perspektywę: szuka konkretnych chromosomalnych lokalizacji. Plomin 1994: allel IGF2R (insulin-like growth factor 2 receptor) częstszy u osób z IQ >160 niż średnim. Sygnał słaby i niereplicowalny — ale pionierski." },
    { text:"QTL to metoda badań bliźniąt stosująca pomiar ilościowy cech — Plomin (1994) jako pierwszy zastosował ją do pomiaru dziedziczności IQ w próbie 10 000 par bliźniąt", correct:false,
      fb:"❌ QTL (Quantitative Trait Loci) to molekularna metoda lokalizowania genów na chromosomach — nie jest to modyfikacja metody bliźniąt. Plomin (1994) badał allele specyficznych genów (IGF2R) w próbie 'gifted' vs. kontrolna, nie 10 000 par bliźniąt." },
    { text:"QTL to technika sekwencjonowania całego genomu (whole-genome sequencing), którą Plomin zastosował w 1994 r. do identyfikacji wszystkich genów odpowiedzialnych za inteligencję", correct:false,
      fb:"❌ Whole-genome sequencing (WGS) i GWAS to techniki post-genomiczne (po 2000 r.). W 1994 r. Plomin stosował znacznie prymitywniejsze metody analizy sprzężeń chromosomalnych (linkage analysis) dla wybranych kandydatów genowych — nie sekwencjonowanie całego genomu." },
    { text:"QTL to koncepcja mówiąca, że cechy ilościowe zależą od jednego głównego genu (major gene) modyfikowanego przez środowisko — Plomin wykazał, że gen BDNF wyjaśnia 30% wariancji IQ w próbie populacyjnej", correct:false,
      fb:"❌ QTL z definicji zakłada WIELE genów o małych efektach (poligeniczność), nie jeden 'major gene'. Gen BDNF jest powiązany z plastycznością neuronalną, ale nie wyjaśnia 30% wariancji IQ. Współczesne GWAS wskazują na tysiące SNPs, każdy wyjaśniający ułamek procenta wariancji IQ." }
  ],
  hint:"QTL = wiele genów, małe efekty; Plomin 1994: IGF2R + IQ >160; inauguracja molekularnej genetyki zachowania.",
  lesson:"Loci cech ilościowych (QTL, Quantitative Trait Loci): miejsce na chromosomie zawierające allel związany z ciągłą (ilościową) cechą fenotypową. Zasada QTL: cechy ilościowe (IQ, wzrost, temperament) zależą od wielu genów rozmieszczonych na różnych chromosomach, każdy wnoszący mały efekt addytywny lub interakcyjny. Robert Plomin et al. (1994, Science): badanie 'gifted' dzieci z IQ >160 vs. kontrolna próba (IQ ~100). Allel specyficzny genu IGF2R (insulin-like growth factor 2 receptor) był nadreprezentowany w grupie gifted. Znaczenie: pierwszy molekularny 'kandydat' na gen inteligencji. Problem: wynik nie replikował się w niezależnych próbach — typowy problem 'false positive' w genetyce przed erą GWAS. Wkład historyczny: Plomin (1994) otworzył erę molekularnej genetyki zachowania. Współcześnie: Metaanalityczne GWAS (Davies et al., 2016; Sniekers et al., 2017) wskazują na tysiące SNPs (single nucleotide polymorphisms), każdy wyjaśniający <0,1% wariancji IQ — co potwierdza poligeniczność. Allele powiązane z IQ wnoszą łącznie (polygenic score) ok. 20–30% wariancji fenotypowej." },

// ─────────────────────────────────────────────────────────────
// BLOK 4 — PYTANIA WYKŁADOWE — IDs 927–929
// ─────────────────────────────────────────────────────────────

{ id:927, block:4, source:"wyklad", level:3, topic:"W4 — Triarchiczna teoria inteligencji Sternberga",
  question:"Jakie trzy komponenty inteligencji wyróżnia triarchiczna teoria Roberta Sternberga?",
  answers:[
    { text:"Zdolności analityczne (componential): rozwiązywanie problemów, myślenie krytyczne; zdolności twórcze (experiential): znajdowanie nowych rozwiązań, radzenie sobie z nowością; zdolności praktyczne (contextual): 'tacit knowledge', adaptacja do środowiska i jego przekształcanie", correct:true,
      fb:"✅ Sternberg (1985, 'Beyond IQ'): teoria triarchiczna. Analityczne = co mierzy tradycyjny IQ. Twórcze = automatyzacja + nowość. Praktyczne = tacit knowledge (wiedza proceduralna bez formalnego nauczania). Tradycyjne testy mierzą głównie analityczne." },
    { text:"Inteligencja skrystalizowana (Gc), inteligencja płynna (Gf) i inteligencja ogólna (g) — trzy komponenty wyodrębnione przez Sternberga jako uzupełnienie modelu Horna i Cattella", correct:false,
      fb:"❌ Gc, Gf i g to model Horn-Cattell-Carroll (CHC), nie Sternberga. Sternberg wyróżnił: analityczne (componential), twórcze (experiential), praktyczne (contextual) — to odrębna teoria, nie rozwinięcie CHC." },
    { text:"Sternberg wyróżnił: inteligencję interpersonalną (rozumienie innych), intrapersonalną (rozumienie siebie) i logiczno-matematyczną — co czyni jego teorię zbliżoną do inteligencji wielorakich Gardnera", correct:false,
      fb:"❌ Inteligencja interpersonalna i intrapersonalna to Gardner (MI). Sternberg: analityczne, twórcze (experiential/creative), praktyczne (contextual). Obie teorie krytykują narrowness tradycyjnych testów IQ, ale proponują inne rozwiązania." },
    { text:"Triarchiczna teoria Sternberga zakłada, że inteligencja składa się z: metacomponents (planowanie), performance components (wykonanie) i knowledge-acquisition components (uczenie się) — trzy procesy wewnątrz jednej zdolności analitycznej", correct:false,
      fb:"❌ Metacomponents, performance components i knowledge-acquisition components to składniki komponentu ANALITYCZNEGO (componential subtheory) w teorii Sternberga — nie trzy główne rodzaje inteligencji. Triarchia odnosi się do: analitycznej, twórczej i praktycznej." }
  ],
  hint:"Sternberg 1985 'Beyond IQ'; analityczne (componential) + twórcze (experiential) + praktyczne (contextual/tacit knowledge).",
  lesson:"Robert Sternberg ('Beyond IQ: A Triarchic Theory of Human Intelligence', 1985) zaproponował trzy subteorie inteligencji: (1) Subteoria komponentowa (analityczna): metacomponents (planowanie, monitorowanie), performance components (wykonanie zadania), knowledge-acquisition components (uczenie się). To właśnie mierzy tradycyjny IQ — zdolność do abstrakcyjnego rozumowania, dedukcji, analizy logicznej. (2) Subteoria doświadczeniowa (twórcza): zdolność do radzenia sobie z nowością (insight) oraz automatyzacji dobrze znanych procesów. Kreatywność, innowacyjność, znajdowanie niekonwencjonalnych rozwiązań. (3) Subteoria kontekstualna (praktyczna): tacit knowledge (wiedza milcząca) — wiedza proceduralna nabyta przez doświadczenie, nieuczona formalnie; adaptacja do środowiska, jego kształtowanie lub selekcja lepszego środowiska. Praktyczna inteligencja koreluje słabo z Gf — dlatego Sternberg uważa, że tradycyjne testy IQ są niekompletne. Badania empiryczne: mieszane; krytycy twierdzą, że zdolności twórcze i praktyczne Sternberga sprowadzają się do Gf i czynnikow osobowościowych (O, C)." },

{ id:928, block:4, source:"wyklad", level:2, topic:"W4 — Profil inteligencji Wechslera (WAIS/WISC)",
  question:"Jaką strukturę ma skala Wechslera (WAIS/WISC) i co oznacza 'profil inteligencji'?",
  answers:[
    { text:"WAIS/WISC składa się z podtestów pogrupowanych w indeksy (np. Rozumowanie Werbalne, Rozumowanie Percepcyjne, Pamięć Robocza, Szybkość Przetwarzania) — profil inteligencji to wzorzec mocnych i słabych stron w tych indeksach, nie tylko wynik IQ globalny", correct:true,
      fb:"✅ Wechsler (1939, WAIS) odszedł od jednorodnego testu Bineta — zbudował baterię podtestów. Profil: np. wysoka Pamięć Robocza + niska Szybkość Przetwarzania → podejrzenie dysleksji. Profil jest klinicznie cenniejszy niż sam IQ całkowity." },
    { text:"WAIS to jednorodny test mierzący wyłącznie inteligencję płynną (Gf) za pomocą 10 zadań bezsłownych — nie dostarcza żadnego 'profilu', lecz jeden jednorodny wynik IQ", correct:false,
      fb:"❌ WAIS nie jest testem jednowymiarowym. Zawiera zarówno zadania werbalne (Rozumowanie Werbalne, Wiedza) jak i niewerbalne (Mozaiki, Matryce). Daje wyniki dla czterech (WAIS-IV) lub pięciu (WAIS-V) indeksów oraz IQ całkowite." },
    { text:"Profil inteligencji Wechslera to różnica między IQ werbalnym (VIQ) a niewerbalnym (PIQ) — jeśli VIQ–PIQ > 15 pkt, diagnozuje się specyficzne zaburzenie uczenia się (dysleksja, dyskalkulia)", correct:false,
      fb:"❌ Dyskrepancja VIQ–PIQ była używana w starszych wersjach (WAIS-R, WAIS-III) jako wskaźnik kliniczny, ale współczesne WAIS-IV/V nie obliczają już VIQ i PIQ — zamiast nich mamy cztery lub pięć indeksów. Dyskrepancja VIQ–PIQ >15 pkt nie jest sama w sobie diagnozą dyskalkulii ani dysleksji." },
    { text:"Profil Wechslera to zestaw 16 podtestów mierzących wyłącznie g (czynnik ogólny) Spearmana — różnice między podtestami są artefaktem pomiaru, nie odzwierciedlają realnych zróżnicowań zdolności", correct:false,
      fb:"❌ Wechsler świadomie projektował skalę wielowymiarową, nie jednorodny pomiar g. Chociaż wszystkie podtesty ładują się na g, każdy z nich mierzy też specyficzny czynnik (s). Profil (wzorzec wyników w podtestach i indeksach) jest klinicznie i diagnostycznie istotny." }
  ],
  hint:"WAIS/WISC: podtesty → indeksy (VCI, PRI, WMI, PSI); profil = wzorzec mocnych/słabych stron; cenniejszy klinicznie niż IQ globalne.",
  lesson:"David Wechsler (1896–1981) opracował pierwszą skalę w 1939 r. (Wechsler-Bellevue). Zasada: inteligencja jest globalna, ale nie jednorodna — wyraża się przez wiele zdolności. WAIS-IV (2008): 10 podtestów podstawowych + 5 uzupełniających, dających 4 indeksy: VCI (Verbal Comprehension Index — pojęcia, wiedza, podobieństwa), PRI (Perceptual Reasoning Index — mozaiki, matryce), WMI (Working Memory Index — powtarzanie cyfr, arytmetyka), PSI (Processing Speed Index — kodowanie, wyszukiwanie symboli). WAIS-V (2021): 5 indeksów (dodano Fluid Reasoning Index). IQ całkowite (FSIQ): wypadkowa wszystkich indeksów. Profil inteligencji: wzorzec wyników w indeksach. Kliniczna użyteczność: np. ADHD → niski WMI i PSI; dysleksja → niski PSI; TBI → obniżony VCI przy zachowanym PRI; upośledzenie intelektualne → obniżone wszystkie indeksy. Normy: M=100, SD=15. Polska wersja: PL-WAIS (Brzeziński & Hornowska)." },

{ id:929, block:4, source:"wyklad", level:3, topic:"W4 — Ładunki czynnikowe w analizie czynnikowej inteligencji",
  question:"Co oznaczają ładunki czynnikowe w analizie czynnikowej (AC) inteligencji i jakie progi mają znaczenie diagnostyczne?",
  answers:[
    { text:"Ładunek czynnikowy to korelacja zmiennej (podtestu) z czynnikiem ukrytym (np. g). Próg 0,40: minimalna wartość świadcząca o nasyceniu czynnikiem; próg 0,70+: silne nasycenie (czynnik wyjaśnia >49% wariancji zmiennej). Poniżej 0,40 — zmienna słabo związana z czynnikiem", correct:true,
      fb:"✅ Ładunek czynnikowy (factor loading): r między testem a czynnikiem. r²=0.16 dla ładunku 0,40 (wyjaśnia 16% wariancji). r²=0.49 dla ładunku 0,70 (wyjaśnia 49%). Wartość >0,70 oznacza 'silne' powiązanie — test dobrze reprezentuje czynnik." },
    { text:"Ładunek czynnikowy to wartość eigenvalue czynnika — próg 1,0 (kryterium Kaisera) oznacza, że czynnik wyjaśnia więcej wariancji niż jedna zmienna oryginalna, a próg 0,40 to minimum dla retencji czynnika", correct:false,
      fb:"❌ Eigenvalue (wartość własna) to miara siły czynnika (ile wariancji wyjaśnia łącznie). Ładunek czynnikowy to korelacja konkretnej zmiennej z czynnikiem. To różne wartości. Kryterium Kaisera (eigenvalue ≥ 1) dotyczy retencji czynników, nie ładunków poszczególnych zmiennych." },
    { text:"Ładunki czynnikowe w AC inteligencji mierzą korelację między testami w parach (inter-test correlation) — wartość >0,40 oznacza 'nasycenie g' wg definicji Spearmana", correct:false,
      fb:"❌ Korelacje między testami parami to macierz korelacji, nie ładunki czynnikowe. Ładunki czynnikowe wynikają z analizy czynnikowej tej macierzy — to korelacje test×czynnik, nie test×test. Spearman postulował 'nasycenie g' właśnie na podstawie ładunków, nie bezpośrednich korelacji." },
    { text:"Ładunek czynnikowy >0,40 oznacza, że test mierzy wyłącznie czynnik g i nie ma specyficznych zdolności (s) — co uzasadnia użycie wyłącznie wyniku globalnego IQ bez profilu", correct:false,
      fb:"❌ Ładunek czynnikowy >0,40 na g oznacza jedynie nasycenie ogólnym czynnikiem — nie brak czynników specyficznych (s). Każdy test ma zarówno ładunek na g jak i ładunek na s (czynnik specyficzny). Wysoki ładunek na g nie wyklucza obecności s — dlatego profil podtestów wciąż ma wartość diagnostyczną." }
  ],
  hint:"Ładunek czynnikowy = r(test,czynnik); 0,40 = nasycenie minimalne; 0,70+ = silne (wyjaśnia >49% wariancji); eigenvalue to co innego.",
  lesson:"Analiza czynnikowa (AC) w psychometrii inteligencji: Metoda statystyczna redukująca macierz korelacji między testami do mniejszej liczby czynników ukrytych. Ładunek czynnikowy (factor loading): korelacja między testem a czynnikiem ukrytym (np. g). Interpretacja: ładunek = r = korelacja test-czynnik; r² = procent wariancji testu wyjaśniony przez czynnik. Progi (konwencje): <0,30: brak praktycznego znaczenia; 0,30–0,40: marginalne nasycenie; ≥0,40: minimalne nasycenie diagnostyczne; ≥0,70: silne nasycenie (czynnik wyjaśnia ≥49% wariancji). W analizie hierarchicznej g (Spearmana): g wyjaśnia 40–50% wariancji wspólnej testów inteligencji. Testy z ładunkami g>0,70: Matryce Ravena, Skala Podobieństw Wechslera. Testy z g<0,40: testy szybkości percepcyjnej, niektóre testy pamięci. Znaczenie dla RO: różnice indywidualne w g (wyjaśniane przez ładunki) są najlepiej udokumentowanymi różnicami w inteligencji." },

// ─────────────────────────────────────────────────────────────
// RASA I INTELIGENCJA — IDs 930–934
// ─────────────────────────────────────────────────────────────

{ id:930, block:4, source:"wyklad", level:2, topic:"Rasa i IQ — Terman i wczesna historia (1916)",
  question:"Jaką rolę odegrał Lewis Terman (1916) w historii rasistowskich zastosowań testów IQ?",
  answers:[
    { text:"Terman (1916) zaadaptował skalę Bineta na język angielski (Stanford-Binet) i użył wyników do postulowania, że Afroamerykanie, Latynosi i imigranci są 'niezdolni' intelektualnie — co legitymizowało rasową segregację w systemie edukacji USA", correct:true,
      fb:"✅ Terman napisał w manualu Stanford-Binet (1916): 'Przy pracy z dziećmi z niższej klasy latynoskiej i afrykańskiej... potwierdza się teza, że ich ociężałość jest rasowa'. Postulował segregację edukacyjną i przymusową sterylizację. To jeden z najważniejszych przypadków misuse testów IQ." },
    { text:"Terman (1916) jako pierwszy sprzeciwił się rasistowskim interpretacjom testów IQ — wykazując, że różnice w wynikach wynikają z nierówności społeczno-ekonomicznych, nie z dziedzicznych różnic rasowych", correct:false,
      fb:"❌ Odwrotnie. Terman aktywnie propagował rasistowskie interpretacje. W manualu Stanford-Binet pisał wprost o 'rasowej ociężałości' grup mniejszościowych i postulował segregację. Krytyka środowiskowych interpretacji różnic rasowych w IQ pojawiła się znacznie później." },
    { text:"Terman (1916) przeprowadził pierwsze kontrolowane badanie dzieci gifted różnych ras i wykazał, że różnice IQ między grupami rasowymi wynikają wyłącznie z SES (statusu socjoekonomicznego)", correct:false,
      fb:"❌ Badania gifted Termana (Genetic Studies of Genius) koncentrowały się na dzieciach z wysokim IQ (głównie białych, z Kalifornii) — nie były zaprojektowane jako kontrolowane badanie różnic rasowych. Terman nie 'wykazał' roli SES — wręcz ignorował ją w swoich rasistowskich interpretacjach." },
    { text:"Terman wprowadził pojęcie ilorazu inteligencji (IQ = MA/CA × 100), lecz nie stosował go do porównań rasowych — te zostały dodane przez jego następców bez jego wiedzy i zgody", correct:false,
      fb:"❌ Terman rzeczywiście upowszechnił pojęcie IQ (wzór wprowadził Stern, Terman zastosował go w Stanford-Binet). Ale twierdzenie, że nie stosował go do porównań rasowych, jest fałszywe — explicite pisał o rasowych różnicach w inteligencji i ich dziedzicznym charakterze." }
  ],
  hint:"Terman 1916 Stanford-Binet; 'rasowa ociężałość'; segregacja edukacyjna; postulat sterylizacji; misuse testów IQ.",
  lesson:"Lewis Terman (Stanford University) opublikował w 1916 r. Stanford Revision of the Binet-Simon Intelligence Scale (Stanford-Binet). W instrukcji pisał jawnie o rasowych różnicach w inteligencji i ich wrodzonym charakterze. Kluczowy cytat (1916): 'Ci dzieci z niższej klasy, która jest niemal wyłącznie pochodzenia latynoskiego lub afroamerykańskiego... nie są zdolni do abstrakcyjnego myślenia... takie dzieci nie powinny trafiać do normalnych klas.' Konsekwencje: (1) Segregacja edukacyjna — mniejszości kierowane do klas 'specjalnych'. (2) Legalizacja eugeniki — Terman aktywnie wspierał programy przymusowej sterylizacji. (3) Army Alpha i Beta (WWI): masowe testy armii wykazały niższe wyniki czarnych żołnierzy → użyte jako argument za segregacją armii do 1948 r. Kontekst naukowy: Terman ignorował różnice w dostępie do edukacji, jakości szkół, niedożywieniu, stresie rasowym (stereotype threat, Steele 1995). Jego błąd: mylenie korelacji (różnice grupowe w wynikach testów) z przyczynowością dziedziczną." },

{ id:931, block:4, source:"wyklad", level:2, topic:"Rasa i IQ — Shockley i eugenika (Nobel 1956)",
  question:"Kim był William Shockley i dlaczego jest kontrowersyjną postacią w historii dyskusji o rasie i IQ?",
  answers:[
    { text:"Shockley (Nobel 1956 za tranzystor) w latach 60.–70. publicznie propagował 'retrogresję genetyczną' — twierdząc, że Afroamerykanie mają niższe IQ z powodów genetycznych i postulował programy dobrowolnej sterylizacji eugenicznej dla osób z IQ < 100", correct:true,
      fb:"✅ William Shockley — współwynalazca tranzystora (Nobel z fizyki, 1956) — stał się kontrowersyjny przez działalność 'naukową' w genetyce i rasie. Postulował bank nasienia noblistów (Repository for Germinal Choice). Autorytet naukowy w jednej dziedzinie nie przenosi się na inne." },
    { text:"Shockley był psychologiem, który opracował pierwszy standaryzowany test inteligencji dla dzieci afroamerykańskich — wykazując w 1965 r. brak różnic rasowych po kontroli SES i jakości edukacji", correct:false,
      fb:"❌ Shockley był fizykiem (inżynieria półprzewodników), nie psychologiem — i nie opracował żadnego testu inteligencji. Jego kontrowersyjność wynika właśnie z wypowiadania się autorytatywnie o rasie i genetyce poza swoją dziedziną ekspertyzy." },
    { text:"Shockley jako dyrektor APA (Amerykańskiego Towarzystwa Psychologicznego) nadzorował moratorium na badania rasowych różnic IQ w latach 1973–1984 — zabiegając o wstrzymanie eugenicznych badań", correct:false,
      fb:"❌ Shockley nie był ani psychologiem, ani dyrektorem APA. Był fizykiem. Wręcz odwrotnie: to Shockley aktywnie inicjował debatę o genetycznych podstawach różnic rasowych w IQ i postulował eugeniczne interwencje — zamiast je wstrzymywać." },
    { text:"Shockley był pierwszym naukowcem, który wykazał empirycznie, że luka rasowa w IQ (15 punktów) jest wyłącznie artefaktem testu — co doprowadziło do reformy standaryzacji testów w USA w latach 70.", correct:false,
      fb:"❌ Shockley propagował genetyczne wyjaśnienie luki rasowej (15 pkt), nie artefakt testowania. Empiryczne wykazanie, że luka rasowa jest artefaktem testu lub wynikiem nierówności środowiskowych, to wkład późniejszych badaczy (np. Nisbett et al. 2012 meta-analiza)." }
  ],
  hint:"Shockley: Nobel z fizyki 1956 (tranzystor); rasologia; 'retrogresja genetyczna'; bank nasienia noblistów; autorytet dziedzinowy ≠ ogólny.",
  lesson:"William Bradford Shockley (1910–1989): współwynalazca tranzystora (Nobel z fizyki, 1956 — wraz z Bardeenem i Brittainem). W latach 60.–70. zaczął publicznie głosić tezy o genetycznym podłożu różnic rasowych w inteligencji. Kluczowe tezy Shockleeya: (1) 'Retrogresja genetyczna' (dysgenic trend): grupy z niższym IQ reprodukują się szybciej → przeciętny IQ populacji spada. (2) Genetyczne różnice rasowe: Afroamerykanie mają niższe IQ z przyczyn genetycznych. (3) Eugenika: postulował dobrowolne programy płatnej sterylizacji dla osób z IQ < 100. (4) Repository for Germinal Choice (bank nasienia noblistów, 1980): projekt selekcji genetycznej 'elity intelektualnej'. Kontrowersja: Shockley używał autorytetu laureata Nobla z fizyki do legitymizowania tez rasowych — co jest przykładem błędu autorytetu dziedzinowego. Odrzucenie przez środowisko naukowe: genetycy i psychologowie (np. Lewontin, Gould) krytykowali Shockleya za metodologiczne błędy i ideologiczne uprzedzenia." },

{ id:932, block:4, source:"wyklad", level:3, topic:"Rasa i IQ — Bell Curve (Herrnstein & Murray 1994)",
  question:"Jakie kontrowersje wzbudziła książka 'The Bell Curve' (Herrnstein & Murray, 1994) i jakie są główne zarzuty naukowe wobec niej?",
  answers:[
    { text:"'The Bell Curve' twierdziła, że różnice klasowe i rasowe w IQ są częściowo genetyczne i determinują sukces społeczny. Zarzuty naukowe: (1) błędna interpretacja współczynnika dziedziczności (h² w grupie ≠ h² między grupami), (2) ignorowanie danych środowiskowych, (3) selektywny dobór literatury", correct:true,
      fb:"✅ Herrnstein & Murray (1994): IQ jest główną determinantą pozycji społecznej; różnice rasowe (15 pkt w IQ) są częściowo genetyczne. Kluczowy błąd logiczny: h²=0,5–0,8 WEWNĄTRZ ras nie oznacza, że MIĘDZY rasami różnica jest genetyczna (analogia kwiatów Lewontina)." },
    { text:"'The Bell Curve' twierdziła, że IQ nie ma żadnego znaczenia predykcyjnego dla sukcesu zawodowego i akademickiego — co wywołało krytykę psychologów twierdzących, że IQ jest jednym z najsilniejszych predyktorów", correct:false,
      fb:"❌ Odwrotnie: The Bell Curve stawiała tezę, że IQ jest NAJWAŻNIEJSZYM predyktorem sukcesu społecznego, zawodowego i akademickiego. Kontrowersja nie dotyczyła predykcji, lecz interpretacji rasowych różnic w IQ jako (częściowo) genetycznych." },
    { text:"Główna teza 'The Bell Curve' dotyczyła wyłącznie różnic płci w IQ (kobiety vs. mężczyźni) i nie zawierała żadnych twierdzeń o różnicach rasowych — kontrowersje były wynikiem błędnego odczytania przez media", correct:false,
      fb:"❌ 'The Bell Curve' explicite poświęca rozdziały różnicom rasowym w IQ (czarni vs. biali vs. azjatyccy Amerykanie). Twierdzenia o częściowo genetycznym podłożu luki rasowej są centralną, a nie marginalną tezą książki." },
    { text:"Herrnstein & Murray (1994) wykazali empirycznie w podłużnym badaniu, że całkowita luka rasowa w IQ zniknęła po kontroli SES — co uznali za dowód na środowiskowe przyczyny różnic", correct:false,
      fb:"❌ To fałszywy opis stanowiska autorów. Herrnstein & Murray twierdzili, że część luki rasowej w IQ POZOSTAJE nawet po kontroli SES — i interpretowali to jako wskazówkę na genetyczny udział. Wniosek o zaniku luki po kontroli SES byłby sprzeczny z ich tezą." }
  ],
  hint:"Bell Curve 1994; Herrnstein & Murray; błąd h²-wewnątrzgrupowej vs. międzygrupowej; analogia kwiatów Lewontina; 15 pkt luki rasowej.",
  lesson:"Richard J. Herrnstein (Harvard, psycholog) & Charles Murray (politolog, AEI) — 'The Bell Curve: Intelligence and Class Structure in American Life' (1994). Teza: IQ jest głównym predyktorem sukcesu społecznego; klasy wyższe mają wyższe IQ; różnice rasowe w IQ (ok. 15 pkt na korzyść białych nad czarnymi Amerykanami) są częściowo uwarunkowane genetycznie. Krytyka naukowa: (1) Błąd ekologiczny heritabilności: h²=0,7 wewnątrz grupy rasowej NIE OZNACZA, że różnica MIĘDZY grupami jest genetyczna. Klasyczna analogia Lewontina: dwie garście nasion z tej samej paczki, posiane w glebie żyznej vs. jałowej — h² wewnątrz każdej garści może być wysoka, a różnica między grupami — w 100% środowiskowa. (2) Selektywna literatura: ignorowała badania środowiskowych wyjaśnień (adopcja, SES, stereotype threat). (3) Luka rasowa kurczy się: od lat 70. luka zmniejszyła się o 30–50% (Dickens & Flynn 2006) — co wskazuje na środowiskowe czynniki. (4) Metaanaliza Nisbett et al. (2012, American Psychologist): po kontroli środowiskowych czynników luka rasowa maleje lub znika." },

{ id:933, block:4, source:"wyklad", level:2, topic:"Rasa i IQ — Watson i Lynn (kontekst współczesny)",
  question:"Jakie kontrowersje wywołali James Watson (2007) i Richard Lynn w kontekście rasy i IQ?",
  answers:[
    { text:"Watson (2007): publicznie stwierdził, że jest 'ponuro nastawiony' do perspektyw Afryki, bo 'nasza polityka społeczna opiera się na założeniu, że zdolności intelektualne Afrykanów są takie same, jak nasze — lecz testy tego nie pokazują'. Skutek: rezygnacja z Cold Spring Harbor. Lynn: systematyczne zestawianie danych IQ z różnych krajów w celu wykazania hierarchii rasowych", correct:true,
      fb:"✅ Watson (współodkrywca DNA, Nobel 1962) utracił stanowisko w Cold Spring Harbor po oświadczeniu z 2007 r. Richard Lynn (Ulsterski): zbierał dane o IQ w różnych krajach i interpretował różnice jako rasowo-genetyczne — krytykowany za metodologię i dobór próbek." },
    { text:"Watson (2007) przeprowadził pierwsze podwójnie ślepe badanie IQ z losową próbą z 40 krajów afrykańskich — wykazując, że po kontroli infrastruktury edukacyjnej nie ma różnic rasowych w IQ na poziomie populacyjnym", correct:false,
      fb:"❌ Watson nie przeprowadził badania empirycznego — wygłosił opinię publiczną (wywiad dla Sunday Times, 2007). Nie było mowy o losowej próbie, 40 krajach ani kontroli infrastruktury. Watson utracił stanowisko właśnie dlatego, że jego twierdzenia były publicznymi opiniami bez rygorystycznych podstaw." },
    { text:"Richard Lynn jest twórcą teorii Flynn Effect — wykazał, że wzrost IQ w XX w. wynikał z eliminacji szkodliwych czynników środowiskowych, co eliminuje genetyczne wyjaśnienia różnic rasowych", correct:false,
      fb:"❌ Efekt Flynna odkrył James Flynn (Nowa Zelandia) — nie Richard Lynn. Lynn zestawiał dane o IQ z różnych krajów (IQ and the Wealth of Nations, 2002) i interpretował różnice jako częściowo genetyczne. Flynn Effect i Lynn to różne tradycje z przeciwnymi implikacjami." },
    { text:"Watson i Lynn wspólnie opublikowali w 'Nature' (2010) metaanalizę wykazującą, że luka rasowa w IQ jest w 100% genetyczna — praca była potem wycofana przez redakcję po wykryciu błędów w analizie", correct:false,
      fb:"❌ Watson i Lynn nie opublikowali wspólnej pracy w Nature (2010). Kontrowersje Watsona (2007) i Lynna (od lat 70.) są oddzielnymi zdarzeniami. Nie istnieje wycofana metaanaliza Watson-Lynn w Nature." }
  ],
  hint:"Watson 2007: wywiad Sunday Times → rezygnacja z Cold Spring Harbor; Lynn: IQ and the Wealth of Nations; Flynn Effect ≠ Lynn.",
  lesson:"Dwa ważne późne przypadki w debacie o rasie i IQ: James D. Watson (ur. 1928): współodkrywca struktury DNA (Nobel 1962 z Crickiem i Wilkins). W wywiadzie dla The Times Magazine (2007) powiedział, że jest 'ponury co do perspektyw Afryki, bo nasza polityka społeczna opiera się na założeniu, że zdolności intelektualne Afrykanów są takie same jak nasze — ale wszystkie testy twierdzą, że tak nie jest'. Skutki: rezygnacja z funkcji kanclerza Cold Spring Harbor Laboratory, potępienie przez CSHL i środowisko naukowe. W 2019 r. ponownie utracił honorowe tytuły po potwierdzeniu poglądów w filmie dokumentalnym. Richard Lynn (1930–2023, Universytet Ulsterski): publikował systematyczne zestawienia danych o IQ w różnych krajach ('IQ and the Wealth of Nations', Lynn & Vanhanen, 2002; 'The Global Bell Curve', 2008) i interpretował różnice jako częściowo genetyczne. Metodologiczne zarzuty: próby nielosowe, różne testy IQ nieprzystające, ignorowanie różnic w dostępie do edukacji, niedożywienie, efekt Flynna. Obie postaci są przykładem, że autorytet naukowy w jednej dziedzinie nie legitymizuje wypowiedzi w innej." },

{ id:934, block:4, source:"wyklad", level:4, topic:"Rasa i IQ — współczesne stanowisko naukowe (Nisbett et al. 2012)",
  question:"Jakie jest współczesne naukowe stanowisko na temat różnic rasowych w IQ według metaanalizy Nisbett et al. (2012)?",
  answers:[
    { text:"Luka rasowa w IQ skurczyła się o 30–50% od lat 70.; wzrost IQ u dzieci adoptowanych przez rodziny o wyższym SES; efekt Flynna nieproporcjonalnie duży w grupach historycznie deprywowanych — wszystko wskazuje, że większość różnic rasowych w IQ ma środowiskowe przyczyny", correct:true,
      fb:"✅ Nisbett et al. (2012, American Psychologist): po kontroli SES, jakości edukacji i czynników historycznych różnice rasowe w IQ maleją lub zanikają. Stereotype threat (Steele), efekt Flynna w grupach deprywowanych, adopcja transrasowa — wszystkie wskazują na środowisko." },
    { text:"Nisbett et al. (2012) wykazali, że luka rasowa w IQ jest w pełni genetyczna i że środowiskowe interwencje (edukacja, SES) nie zmieniają jej wielkości — co ostatecznie zakończyło debatę na korzyść interpretacji biologicznej", correct:false,
      fb:"❌ Odwrotnie: Nisbett et al. (2012) argumentowali, że środowiskowe wyjaśnienia luki rasowej są bardziej parsymonialne i poparte dowodami. Cytowali kurczącą się lukę od lat 70., adopcję transrasową i efekt Flynna jako dowody na dominującą rolę środowiska." },
    { text:"Nisbett et al. (2012) stwierdzili, że luka rasowa wynosi 30 punktów IQ (a nie 15) po standaryzacji testów — i że 80% tej luki jest genetyczna na podstawie danych bliźniąt transrasowych", correct:false,
      fb:"❌ Nisbett et al. nie twierdzili, że luka wynosi 30 punktów ani że 80% jest genetyczna. Szacunkowa luka (czarni-biali USA) wynosiła ~15 pkt IQ; metaanaliza wskazała na kurczenie się luki i środowiskowe przyczyny." },
    { text:"Nisbett et al. (2012) odmówili zajęcia stanowiska w debacie, stwierdzając, że aktualne dane są niewystarczające do rozróżnienia między hipotezami genetyczną i środowiskową — i zalecili moratorium na badania rasowe w IQ", correct:false,
      fb:"❌ Nisbett et al. zajęli wyraźne stanowisko: dowody wspierają środowiskowe wyjaśnienia różnic rasowych w IQ. Nie było mowy o moratorium. Wymienili konkretne mechanizmy środowiskowe (stereotype threat, SES, jakość edukacji, efekt Flynna) jako wystarczające dla wyjaśnienia obserwowanych różnic." }
  ],
  hint:"Nisbett et al. 2012 Am.Psychol.; luka skurczyła się od lat 70.; adopcja transrasowa; stereotype threat (Steele); efekt Flynna w deprywowanych grupach.",
  lesson:"Richard E. Nisbett, Joshua Aronson, Clancy Blair et al. (2012, 'Intelligence: New Findings and Theoretical Developments', American Psychologist) — autorytatywne podsumowanie stanu wiedzy. Kluczowe wnioski: (1) Luka rasowa (czarni-biali USA, ~15 pkt) skurczyła się o 30–50% od lat 70. (Dickens & Flynn, 2006) — wskazuje na środowiskowe czynniki (desegregetacja, lepsza edukacja). (2) Adopcja transrasowa: dzieci czarne adoptowane przez białe rodziny o wysokim SES mają IQ znacznie wyższe niż średnia grupowa — choć niekoniecznie na poziomie białych dzieci biologicznych tych rodzin (Moore 1986; Scarr & Weinberg). (3) Stereotype threat (Claude Steele, 1995): samo poinformowanie czarnych studentów, że test 'mierzy zdolności intelektualne' obniża wyniki o kilka punktów — bez jakiejkolwiek zmiany zdolności. (4) Efekt Flynna: przyrosty IQ są nieproporcjonalnie duże w grupach historycznie deprywowanych — wskazując, że środowisko ma dużą 'pojemność' dla zmian. (5) Analogia Lewontina: h² wewnątrzgrupowa nie informuje o przyczynach różnic między grupami. Implikacja: aktualne dane naukowe nie wspierają tezy o genetycznym podłożu luki rasowej w IQ." },

// ─────────────────────────────────────────────────────────────
// TEORIA CHAOSU W PRI — ID 935
// ─────────────────────────────────────────────────────────────

{ id:935, block:2, source:"wyklad", level:4, topic:"W1 — Teoria chaosu Lorenza w psychologii różnic indywidualnych",
  question:"Jak Nosal (W1) odnosi teorię chaosu Lorenza do rozumienia psychologii różnic indywidualnych?",
  answers:[
    { text:"Teoria chaosu (Lorenz 1963): małe różnice w warunkach początkowych (genotyp, wczesne środowisko) prowadzą do dramatycznie różnych trajektorii rozwojowych — efekt motyla. PRI: dwie osoby o bardzo podobnym genotypie mogą rozwinąć zupełnie odmienne profile różnic indywidualnych", correct:true,
      fb:"✅ Lorenz (1963) wykazał, że układy nieliniowe (jak atmosfera, jak człowiek) są wrażliwe na warunki początkowe. W PRI: nawet małe różnice w temperamencie lub środowisku wczesnodziecięcym mogą 'bifurkować' i prowadzić do radykalnie różnych dorosłych osobowości." },
    { text:"Teoria chaosu w PRI oznacza, że różnice indywidualne są całkowicie losowe i nieprzewidywalne — co wyklucza jakiekolwiek prawa psychologiczne i czyni badania PRI bezcelowymi metodologicznie", correct:false,
      fb:"❌ Chaos deterministyczny (Lorenz) NIE oznacza losowości — jest deterministyczny (ma prawa), ale nieprzewidywalny w długim horyzoncie. PRI w ramach teorii chaosu: prawa istnieją, lecz wrażliwość na warunki początkowe powoduje wielką różnorodność trajektorii. Badania PRI są nadal sensowne." },
    { text:"Lorenz w teorii chaosu wykazał, że wszystkie cechy psychologiczne podążają cyklicznie powtarzalnymi wzorcami (attraktory) — co oznacza, że różnice indywidualne są iluzją statystyczną, a osobowość powraca zawsze do tego samego stanu podstawowego", correct:false,
      fb:"❌ Attraktory chaosu (strange attractors) są chaotyczne — wykazują złożoną, nieperiodyczną trajektorię, nie prostą cykliczność. W PRI: atraktory opisują zakresy stabilnych stanów, lecz nie oznaczają, że osobowość powraca zawsze do 'punktu wyjścia'. Różnice indywidualne są realne." },
    { text:"Nosal stosuje teorię chaosu wyłącznie metaforycznie, jako literacki ornament — nie ma żadnych modeli matematycznych łączących dynamikę nieliniową z mierzalnymi różnicami indywidualnymi", correct:false,
      fb:"❌ Chociaż Nosal odnosi się do teorii chaosu głównie pojęciowo, istnieją modele matematyczne dynamiki nieliniowej w psychologii (np. dynamiczne systemy w teorii rozwoju, van Geert; nieliniowe modele temperamentu). Teoria chaosu ma realne aplikacje metodologiczne w psychologii, nie tylko metaforyczne." }
  ],
  hint:"Lorenz 1963; efekt motyla; wrażliwość na warunki początkowe; bifurkacja; chaos deterministyczny ≠ losowość; PRI: małe różnice początkowe → duże różnice trajektorii.",
  lesson:"Edward Lorenz (MIT, 1963) badając modele pogodowe odkrył, że układy nieliniowe wykazują wrażliwość na warunki początkowe — małe perturbacje na starcie prowadzą do radykalnie różnych trajektorii (efekt motyla). Nosal (W1) odnosi to do PRI: Człowiek jako układ nieliniowy: genotyp, temperament, wczesnodziecięce środowisko tworzą 'warunki początkowe'. Różnice w tych warunkach (nawet małe!) mogą przez bifurkacje i sprzężenia zwrotne prowadzić do dramatycznie odmiennych trajektorii rozwojowych. Implikacje metodologiczne: (1) Determinizm probabilistyczny: znając genotyp i środowisko, nie możemy precyzyjnie przewidzieć osobowości dorosłej — ale możemy opisać rozkład prawdopodobieństw. (2) Wrażliwość na interwencje: wczesne interwencje środowiskowe (bo wrażliwość jest największa na początku) mogą mieć nieproporcjonalnie duże efekty — nie ma 'za późno' ani 'to nic nie zmieni'. (3) Nieaddytywność: genotyp + środowisko ≠ prosta suma — interakcje (G×E) są nieliniowe. Filozoficznie: chaos deterministyczny łączy determinizm (prawa istnieją) z nieprzewidywalnością (trajektorie dywergują) — co odpowiada intuicji, że ludzie są jednocześnie 'powtarzalni' (typy) i 'unikalni' (trajektorie)." },


// ─────────────────────────────────────────────────────────────
// UZUPEŁNIENIA POKRYCIA — IDs 936–937
// ─────────────────────────────────────────────────────────────

{ id:936, block:2, source:"wyklad", level:3, topic:"W3 — Kołowy model metacech osobowości (Strus & Cieciuch 2021)",
  question:"Na czym polega Kołowy Model Metacech Osobowości (Strus & Cieciuch 2021, UKSW) i jak integruje Wielką Piątkę z HEXACO?",
  answers:[
    { text:"Model cyrkulary (circumplex) umieszcza cechy Big 5 i HEXACO w przestrzeni kołowej, gdzie: oś pionowa = Stabilność (-N, C, A) vs. Plastyczność (E, O); oś pozioma odwzorowuje relacje między ugodowością a dominacją. Pozwala to pokazać, że B5 i B6/HEXACO mierzą nakładające się, ale nie identyczne obszary", correct:true,
      fb:"✅ Strus & Cieciuch (2021, UKSW Warszawa) rozwinęli zrewidowany Kołowy Model Metacech. Struktura cyrkularna pokazuje, które cechy Big 5 i HEXACO leżą blisko siebie (zbliżony konstrukt) a które dalej (odmienne konstrukty). Superczynniki Digmana (Stabilność i Plastyczność) wyznaczają osie tego modelu." },
    { text:"Kołowy model Strusa i Ciecucha zakłada, że Big 5 i HEXACO są identycznymi modelami osobowości — różnią się tylko nazewnictwem, dlatego możliwe jest ich wzajemne tłumaczenie w stosunku 1:1", correct:false,
      fb:"❌ Modele Big 5 i HEXACO NIE są identyczne. Kołowy model Strusa i Ciecucha właśnie pokazuje, jak się nakładają i czym się różnią. Czynnik H (Honestność-Pokora) w HEXACO nie ma bezpośredniego odpowiednika w Big 5 — to jest kluczowa różnica, którą model cyrkulary wizualizuje." },
    { text:"Model Strusa i Ciecucha to sześciowymiarowy model hierarchiczny, w którym każdy czynnik HEXACO jest czynnikiem wyższego rzędu obejmującym dwa czynniki Big 5 — tworząc strukturę drzewiastą, nie kołową", correct:false,
      fb:"❌ Model Strusa i Ciecucha jest KOŁOWY (cyrkulary, circumplex), nie drzewiasty. Struktura cyrkularna pokazuje cechy rozmieszczone wokół okręgu, gdzie bliskość = podobieństwo konstruktów. Nie tworzy hierarchii drzewiastej." },
    { text:"Kołowy model metacech to sześciokąt (hexagon), gdzie każda ze ścian odpowiada jednemu czynnikowi HEXACO — i gdzie naprzeciwległe ściany zawierają cechy ortogonalne (nieskorelowane)", correct:false,
      fb:"❌ Sześciokąt (hexagon) to metafora modelu HEXACO jako acronimu (H-E-X-A-C-O), nie opis struktury kołowej Strusa i Ciecucha. Model cyrkulary Strusa/Ciecucha to przestrzeń dwuwymiarowa, nie sześciokąt — cechy rozmieszczone są wokół okręgu według podobieństwa konstruktów." }
  ],
  hint:"Strus & Cieciuch 2021 UKSW; circumplex/cyrkulary; oś Stabilności i Plastyczności; Big 5 i HEXACO w jednej przestrzeni.",
  lesson:"Wojciech Strus i Jan Cieciuch (UKSW Warszawa, 2021) zaproponowali Zrewidowany Kołowy Model Metacech Osobowości (Revised Circumplex Model of Personality Metatraits). Podstawa: superczynniki Digmana (1997) — Stabilność (Alfa: -N, C, A) i Plastyczność (Beta: E, O) — wyznaczają główne osie przestrzeni. Struktura cyrkularna: cechy Big 5 i HEXACO rozmieszczone są wokół okręgu w zależności od ładunków na Stabilność i Plastyczność. Cechy blisko siebie na okręgu = podobne konstrukty; cechy naprzeciwko = bieguny przeciwne. Integracja B5 i HEXACO: H (Honestność-Pokora) lokuje się między Ugodowością (A) a ujemnym biegunem Ekstrawersji — obszar, gdzie Big 5 nie ma pełnego reprezentanta. M (Emocjonalność HEXACO) pokrywa się częściowo z N (Neurotyczność). Wartość modelu: (1) porównywanie różnych modeli osobowości w jednej przestrzeni; (2) identyfikacja luk — co mierzy HEXACO, czego nie mierzy Big 5; (3) podstawa dla meta-analitycznych porównań konstruktów. Krytyka: model cyrkulary wymaga określonej liczby wymiarów — dodanie 6. czynnika (H) może zakłócić prostą strukturę Alfa-Beta." },

{ id:937, block:4, source:"wyklad", level:2, topic:"W4 — Efekt Flynna: wzrost IQ w XX wieku",
  question:"Na czym polega Efekt Flynna i jakie ma znaczenie dla interpretacji różnic grupowych w IQ?",
  answers:[
    { text:"Efekt Flynna (James Flynn, 1987): w XX w. wyniki testów IQ wzrastały w większości krajów o ~3 punkty na dekadę. Fakt, że IQ może wzrastać o 15–30 pkt w ciągu 3–4 pokoleń (w czasie zbyt krótkim na zmiany genetyczne), dowodzi dominującej roli środowiska w kształtowaniu IQ", correct:true,
      fb:"✅ Flynn (1987, Psychological Bulletin): dane ze 14 krajów wykazały systematyczny wzrost IQ. W USA od 1918 do 1989 wzrost o ~30 pkt! To nie może być genetyczne (za krótko). Przyczyny: lepsza edukacja, odżywianie, redukcja zatrucia ołowiem, zwiększona abstrakcyjność myślenia wymagana w życiu codziennym." },
    { text:"Efekt Flynna polega na systematycznym SPADKU wyników IQ w krajach wysokorozwiniętych od lat 90. — co Flynn (1987) przewidział jako skutek dysgenetycznych trendów demograficznych opisanych przez Shockleya", correct:false,
      fb:"❌ Efekt Flynna to WZROST IQ o ~3 pkt/dekadę w XX w. — zjawisko odwrotne do spadku. Istnieje 'odwrócony efekt Flynna' (reverse Flynn effect) obserwowany w Skandynawii od lat 90., ale nie był to pierwotny opis Flynna. Flynn był krytykiem tez Shockleya, nie ich kontynuatorem." },
    { text:"Efekt Flynna dotyczy wyłącznie inteligencji skrystalizowanej (Gc) — wiedzy i słownictwa — i nie obejmuje inteligencji płynnej (Gf), co pokazuje, że wzrost wynika z akumulacji wiedzy kulturowej, nie z poprawy zdolności biologicznych", correct:false,
      fb:"❌ Efekt Flynna jest szczególnie silny właśnie w zakresie INTELIGENCJI PŁYNNEJ (Gf) — Matryce Ravena wykazują największe przyrosty. Gc (wiedza) rośnie wolniej. To sugeruje, że środowisko oddziałuje na biologicznie uwarunkowane zdolności rozumowania, nie tylko na nabytą wiedzę." },
    { text:"Efekt Flynna wykazano tylko w USA i Europie Zachodniej — w krajach rozwijających się wyniki IQ były stabilne w XX w., co potwierdza, że wzrost IQ jest artefaktem standaryzacji testów zachodnich", correct:false,
      fb:"❌ Efekt Flynna wykazano w co najmniej 30 krajach, w tym w Japonii, Brazylii, Kenii. Flynn (1987) analizował dane z 14 krajów, a późniejsze prace (Dickens & Flynn, 2001; Pietschnig & Voracek, 2015 meta-analiza na 271 próbach) potwierdziły globalny zasięg. Nie jest to artefakt zachodni." }
  ],
  hint:"Flynn 1987; ~3 pkt IQ/dekadę; szczególnie silny w Gf (Matryce Ravena); zbyt szybki wzrost na zmianę genetyczną → dominacja środowiska.",
  lesson:"James Flynn (1987, Psychological Bulletin) — 'Massive IQ gains in 14 nations: What IQ tests really measure'. Odkrycie: w każdym z 14 badanych krajów wyniki testów IQ systematycznie wzrastały w XX w. o około 3 punkty na dekadę. W USA od 1918 do 1989: wzrost o ~30 punktów (prawie 2 odchylenia standardowe). Kluczowe implikacje: (1) Genetyczna niemożliwość: zmiany genetyczne w populacji wymagają setek pokoleń. Wzrost o 30 pkt w ~3 pokoleniach wyklucza genetyczne wyjaśnienie. (2) Dominacja środowiska: za wzrost IQ odpowiadają czynniki środowiskowe — lepsza edukacja (bardziej abstrakcyjna), poprawa odżywiania, redukcja zatrucia ołowiem (związek ołów-IQ wykazany przez Needleman), mniejsze rodziny (efekt kolejności urodzenia — Zajonc), zwiększone zapotrzebowanie na abstrakcyjne myślenie. (3) Silniejszy wzrost Gf niż Gc: Matryce Ravena wykazały największe przyrosty — sugeruje to, że środowisko poprawia biologicznie determinowane zdolności rozumowania. (4) Znaczenie dla różnic rasowych: Nisbett et al. (2012) cytują efekt Flynna jako dowód na to, że środowisko może modyfikować IQ nawet o 15–30 punktów — co pozwala wyjaśnić lukę rasową bez odwoływania się do genetyki. Odwrócony efekt Flynna: od lat 90. w Skandynawii (Norwegia, Dania) zaobserwowano lekki spadek IQ — hipotezy: imigracja, zmiana systemu edukacji, czas spędzany przed ekranami." },

]; // koniec QUESTIONS (Bloki 1–8)

// Alias: blok dodatkowy "Wykłady" ma source:"wyklad" — pytania wykładowe są już wplecione powyżej


// ============================================================
// SILNIK APLIKACJI
// ============================================================

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ─── State ───────────────────────────────────────────────────
const STORAGE_KEY = "pri_v2";
let state = null;

function saveState() {
  if (!state) return;
  const s = { ...state, starred: [...state.starred] };
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch(e) {}
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw);
    s.starred = new Set(s.starred || []);
    return s;
  } catch(e) { return null; }
}

function clearState() {
  try { localStorage.removeItem(STORAGE_KEY); } catch(e) {}
}

// ─── Init ─────────────────────────────────────────────────────
let activeBlocks = new Set(Object.keys(BLOCK_NAMES).map(Number));

window.addEventListener("DOMContentLoaded", () => {
  buildBlockFilter();
  updateCount();

  const saved = loadState();
  if (saved && !saved.done && saved.pos < saved.queue.length) {
    const el = document.getElementById("progress-saved");
    el.style.display = "block";
    document.getElementById("saved-q-num").textContent = saved.pos + 1;
    document.getElementById("btn-continue").onclick = () => {
      state = saved;
      showScreen("question");
      render();
    };
    document.getElementById("btn-discard-saved").onclick = () => {
      clearState();
      el.style.display = "none";
    };
  }

  document.getElementById("btn-start").addEventListener("click", startTest);
  document.getElementById("filter-cwiczenia").addEventListener("change", updateCount);
  document.getElementById("filter-wyklad").addEventListener("change", updateCount);
  document.getElementById("btn-back").addEventListener("click", goBack);
  document.getElementById("btn-next").addEventListener("click", nextQ);
  document.getElementById("btn-starred").addEventListener("click", toggleStarred);
  document.getElementById("btn-hint").addEventListener("click", toggleHint);
  document.getElementById("btn-close-lesson").addEventListener("click", () => {
    document.getElementById("mini-lesson-panel").style.display = "none";
  });
  document.getElementById("btn-review-wrong").addEventListener("click", reviewWrong);
  document.getElementById("btn-review-starred").addEventListener("click", reviewStarred);
  document.getElementById("btn-restart").addEventListener("click", () => {
    clearState();
    showScreen("start");
  });
});

// ─── Block filter ─────────────────────────────────────────────
function buildBlockFilter() {
  const c = document.getElementById("block-buttons");
  c.innerHTML = "";
  Object.entries(BLOCK_NAMES).forEach(([n, name]) => {
    const btn = document.createElement("button");
    btn.className = "block-pill active";
    btn.textContent = `Blok ${n}: ${name}`;
    btn.addEventListener("click", () => {
      const nb = Number(n);
      if (activeBlocks.has(nb)) {
        if (activeBlocks.size > 1) { activeBlocks.delete(nb); btn.classList.remove("active"); }
      } else {
        activeBlocks.add(nb);
        btn.classList.add("active");
      }
      updateCount();
    });
    c.appendChild(btn);
  });
}

function getPool(override) {
  const cw = override ? override.cwiczenia : document.getElementById("filter-cwiczenia").checked;
  const wy = override ? override.wyklad    : document.getElementById("filter-wyklad").checked;
  const bl = override ? new Set(override.blocks) : activeBlocks;
  return QUESTIONS.filter(q =>
    (q.source === "cwiczenia" ? cw : wy) && bl.has(q.block)
  );
}

function updateCount() {
  const n = getPool().length;
  document.getElementById("q-count-info").textContent =
    n > 0 ? `Liczba pytań: ${n}` : "Brak pytań dla wybranych filtrów.";
}

// ─── Start ────────────────────────────────────────────────────
function startTest() {
  const pool = getPool();
  if (!pool.length) { alert("Brak pytań dla wybranych filtrów."); return; }
  const filters = {
    cwiczenia: document.getElementById("filter-cwiczenia").checked,
    wyklad:    document.getElementById("filter-wyklad").checked,
    blocks:    [...activeBlocks]
  };
  state = {
    queue: shuffle(pool).map(q => q.id),
    pos: 0,
    answers: {},
    shuffles: {},
    correct: 0,
    total: 0,
    starred: new Set(),
    filters,
    done: false
  };
  state.queue.forEach(qid => { state.shuffles[qid] = shuffle([0,1,2,3]); });
  saveState();
  showScreen("question");
  render();
}

// ─── Render ───────────────────────────────────────────────────
function render() {
  if (state.pos >= state.queue.length) { showSummary(); return; }

  const qid  = state.queue[state.pos];
  const q    = QUESTIONS.find(x => x.id === qid);
  if (!q) { nextQ(); return; }

  const answered    = state.answers.hasOwnProperty(qid);
  const selectedIdx = answered ? state.answers[qid] : -1;

  // top bar
  const pct = Math.round(state.pos / state.queue.length * 100);
  document.getElementById("progress-bar").style.width = pct + "%";
  document.getElementById("q-number").textContent =
    `${state.pos + 1} / ${state.queue.length} · Blok ${q.block}`;
  document.getElementById("score-correct").textContent = state.correct;
  document.getElementById("score-total").textContent   = state.total;

  // meta tags
  const meta = document.getElementById("question-meta");
  meta.innerHTML =
    `<span class="tag tag-block">Blok ${q.block}: ${BLOCK_NAMES[q.block]||""}</span>` +
    `<span class="tag tag-source">${SRC[q.source]||q.source}</span>` +
    `<span class="tag tag-level">${BLOOM[q.level]||""}</span>`;

  // question
  document.getElementById("question-text").textContent = q.question;

  // answers
  buildAnswerEls(q, state.shuffles[qid]);

  // hint
  const hBtn = document.getElementById("btn-hint");
  const hTxt = document.getElementById("hint-text");
  hTxt.style.display = "none";
  if (q.hint) {
    hBtn.style.display = "inline-flex";
    hTxt.textContent = q.hint;
  } else {
    hBtn.style.display = "none";
  }

  // lesson panel
  document.getElementById("mini-lesson-panel").style.display = "none";

  // back button
  document.getElementById("btn-back").disabled = state.pos === 0;
  document.getElementById("btn-next").disabled = !answered;

  // starred
  updateStarBtn(qid);

  // if already answered, show feedback
  if (answered) {
    revealFeedback(q, state.shuffles[qid], selectedIdx);
    showLesson(q, selectedIdx);
  }
}

function buildAnswerEls(q, order) {
  const c = document.getElementById("answers-container");
  c.innerHTML = "";
  const letters = ["A","B","C","D"];

  order.forEach((origIdx, displayPos) => {
    const ans     = q.answers[origIdx];
    const wrapper = document.createElement("div");
    wrapper.className = "answer-wrapper";

    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.dataset.origIdx = String(origIdx);
    btn.innerHTML =
      `<span class="answer-letter">${letters[displayPos]}</span>` +
      `<span class="answer-text">${ans.text}</span>`;
    btn.addEventListener("click", () => selectAnswer(origIdx, q.id));

    const fb = document.createElement("div");
    fb.className = "answer-feedback";
    fb.dataset.origIdx = String(origIdx);

    wrapper.appendChild(btn);
    wrapper.appendChild(fb);
    c.appendChild(wrapper);
  });
}

function revealFeedback(q, order, selectedOrigIdx) {
  const wrappers = document.querySelectorAll("#answers-container .answer-wrapper");
  wrappers.forEach(w => {
    const btn     = w.querySelector(".answer-btn");
    const fb      = w.querySelector(".answer-feedback");
    const origIdx = parseInt(btn.dataset.origIdx);
    const ans     = q.answers[origIdx];

    btn.disabled = true;

    if (ans.correct) {
      btn.classList.add("state-correct", "has-feedback");
      fb.className = "answer-feedback fb-correct";
      fb.innerHTML = ans.fb || "Poprawna odpowiedź.";
    } else if (origIdx === selectedOrigIdx) {
      btn.classList.add("state-wrong", "has-feedback");
      fb.className = "answer-feedback fb-wrong";
      fb.innerHTML = ans.fb || "Błędna odpowiedź.";
    } else {
      btn.classList.add("has-feedback");
      fb.className = "answer-feedback fb-other";
      fb.innerHTML = ans.fb || "";
    }

    fb.style.display = "block";
  });
}

function showLesson(q, selectedOrigIdx) {
  const panel   = document.getElementById("mini-lesson-panel");
  const content = document.getElementById("mini-lesson-content");

  const wasCorrect  = q.answers[selectedOrigIdx] && q.answers[selectedOrigIdx].correct;
  const correctAns  = q.answers.find(a => a.correct);
  const icon        = wasCorrect ? "✅" : "❌";

  let html = "";
  if (wasCorrect) {
    html += `<strong>${icon} Doskonale!</strong><br><br>`;
  } else {
    html += `<strong>${icon} Prawidłowa odpowiedź:</strong> ${correctAns ? correctAns.text : ""}<br><br>`;
  }
  if (q.lesson) html += q.lesson;

  content.innerHTML = html;
  panel.style.display = "block";
}

// ─── Select answer ────────────────────────────────────────────
function selectAnswer(origIdx, qid) {
  if (state.answers.hasOwnProperty(qid)) return;

  const q = QUESTIONS.find(x => x.id === qid);
  const correct = q.answers[origIdx].correct;

  state.answers[qid] = origIdx;
  state.total++;
  if (correct) state.correct++;

  document.getElementById("btn-next").disabled = false;
  revealFeedback(q, state.shuffles[qid], origIdx);
  showLesson(q, origIdx);
  saveState();
}

// ─── Hint ─────────────────────────────────────────────────────
function toggleHint() {
  const el = document.getElementById("hint-text");
  el.style.display = el.style.display === "none" ? "block" : "none";
}

// ─── Navigation ───────────────────────────────────────────────
function nextQ() {
  state.pos++;
  saveState();
  render();
  window.scrollTo(0, 0);
}

function goBack() {
  if (state.pos === 0) return;
  state.pos--;
  saveState();
  render();
  window.scrollTo(0, 0);
}

// ─── Starred ──────────────────────────────────────────────────
function toggleStarred() {
  if (!state) return;
  const qid = state.queue[state.pos];
  if (state.starred.has(qid)) state.starred.delete(qid);
  else state.starred.add(qid);
  updateStarBtn(qid);
  saveState();
}

function updateStarBtn(qid) {
  const btn = document.getElementById("btn-starred");
  const is  = state && state.starred.has(qid);
  btn.textContent = is ? "⭐ Powtórka" : "☆ Powtórka";
  btn.classList.toggle("is-starred", !!is);
}

// ─── Summary ──────────────────────────────────────────────────
function showSummary() {
  state.done = true;
  saveState();
  showScreen("summary");

  const pct = state.total > 0 ? Math.round(state.correct / state.total * 100) : 0;
  document.getElementById("summary-score").textContent   = `${state.correct} / ${state.total}`;
  document.getElementById("summary-percent").textContent = `${pct}% poprawnych`;

  const m = pct >= 90 ? "🏆" : pct >= 75 ? "🥇" : pct >= 60 ? "🥈" : "🥉";
  document.getElementById("summary-medal").textContent = m;

  const stats = {};
  state.queue.forEach(qid => {
    const q = QUESTIONS.find(x => x.id === qid);
    if (!q || !state.answers.hasOwnProperty(qid)) return;
    if (!stats[q.block]) stats[q.block] = { c: 0, t: 0 };
    stats[q.block].t++;
    if (q.answers[state.answers[qid]] && q.answers[state.answers[qid]].correct)
      stats[q.block].c++;
  });

  const sb = document.getElementById("summary-blocks");
  sb.innerHTML = "<h3>Wyniki wg bloków</h3>";
  Object.entries(stats).sort((a,b) => +a[0] - +b[0]).forEach(([b, s]) => {
    const p   = Math.round(s.c / s.t * 100);
    const col = p >= 80 ? "var(--green)" : p >= 60 ? "#f57c00" : "var(--red)";
    sb.innerHTML +=
      `<div class="summary-block-row">` +
      `<span>Blok ${b}: ${BLOCK_NAMES[b] || ""}</span>` +
      `<span class="summary-block-pct" style="color:${col}">${s.c}/${s.t} (${p}%)</span>` +
      `</div>`;
  });
}

function reviewWrong() {
  const ids = state.queue.filter(qid => {
    if (!state.answers.hasOwnProperty(qid)) return false;
    const q = QUESTIONS.find(x => x.id === qid);
    return q && !q.answers[state.answers[qid]].correct;
  });
  if (!ids.length) { alert("Nie masz błędnych odpowiedzi!"); return; }
  startPool(ids);
}

function reviewStarred() {
  const ids = [...(state.starred || [])];
  if (!ids.length) { alert("Brak pytań z gwiazdką."); return; }
  startPool(ids);
}

function startPool(ids) {
  const newState = {
    queue: shuffle(ids),
    pos: 0, answers: {}, shuffles: {},
    correct: 0, total: 0,
    starred: state.starred || new Set(),
    filters: state.filters, done: false
  };
  newState.queue.forEach(qid => { newState.shuffles[qid] = shuffle([0,1,2,3]); });
  state = newState;
  saveState();
  showScreen("question");
  render();
}

// ─── Screen switching ─────────────────────────────────────────
function showScreen(name) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById("screen-" + name).classList.add("active");
  window.scrollTo(0, 0);
}
