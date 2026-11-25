// Maandishi ya Kiswahili. Muundo lazima ufanane na en.ts (TypeScript itakagua).
import type { Dictionary } from "./en";

export const sw: Dictionary = {
  meta: {
    title: "MORIVA GROUP LIMITED | Tunajenga Thamani Kutoka Rasilimali Hadi Sokoni",
    description:
      "Kampuni ya Kitanzania ya uwekezaji na maendeleo inayounganisha teknolojia, maliasili, kilimo, viwanda, usafirishaji, nishati na uwekezaji.",
  },

  nav: {
    home: "Nyumbani",
    about: "Kuhusu Sisi",
    sectors: "Sekta Zetu",
    tesfos: "Miradi & TESFOS",
    investment: "Uwekezaji",
    governance: "Utawala",
    contact: "Mawasiliano",
    menu: "Menyu",
  },

  footer: {
    about:
      "Kampuni ya Kitanzania inayoendeleza fursa katika teknolojia, maliasili, kilimo, viwanda, usafirishaji, nishati na uwekezaji kupitia miradi na ubia unaowajibika.",
    companyTitle: "Kampuni",
    company: {
      about: "Kuhusu Sisi",
      leadership: "Uongozi",
      governance: "Utawala na Uendelevu",
      careers: "Ajira",
    },
    workTitle: "Kazi Zetu",
    work: {
      sectors: "Sekta Zetu",
      projects: "Miradi",
      tesfos: "TESFOS DAFTARI-JANJA",
      investment: "Uwekezaji na Ubia",
    },
    contactTitle: "Mawasiliano",
    rights: "© 2026 MORIVA GROUP LIMITED. Haki zote zimehifadhiwa.",
    legal: ["Sera ya Faragha", "Sera ya Vidakuzi", "Vigezo na Masharti", "Ufikivu"],
    disclaimer:
      "MORIVA GROUP LIMITED ni kampuni mpya inayojenga uwezo wake hatua kwa hatua. Sekta zilizoelezwa ni maeneo ya kimkakati ya kipaumbele; kila shughuli itaanza tu baada ya kupata leseni, vibali, idhini na ufadhili unaohitajika.",
  },

  home: {
    hero: {
      eyebrow: "Kampuni ya Kitanzania ya Uwekezaji na Maendeleo",
      titleStart: "Tunajenga Thamani Kutoka ",
      titleHighlight: "Rasilimali Hadi Sokoni",
      body: "Tanzania ina kile ambacho dunia inakitafuta: ardhi yenye rutuba, madini ya thamani, vijana wenye ari na masoko yanayokua. MORIVA GROUP LIMITED ipo kuunganisha utajiri huu na sayansi, teknolojia na ubia wa kweli, ili rasilimali za taifa zisiishie kuwa malighafi, bali ziwe bidhaa, ajira na fahari ya taifa.",
      primaryCta: "Shirikiana na MORIVA",
      secondaryCta: "Gundua Sekta Zetu",
      logoAlt: "Nembo ya MORIVA GROUP LIMITED",
    },
    stats: [
      { value: "Tanzania", label: "Makao Makuu: Dar es Salaam" },
      { value: "Sekta 7", label: "Za kimkakati na zinazounganika" },
      { value: "TESFOS DAFTARI-JANJA", label: "Mradi wetu wa kwanza" },
      { value: "2026", label: "Mwaka wa kuanzishwa" },
    ],
    who: {
      eyebrow: "Sisi ni Nani",
      title: "Kampuni ya Kitanzania Iliyojengwa Kuzalisha Thamani",
      body: "MORIVA GROUP LIMITED ni kampuni ya Kitanzania inayounganisha sayansi, teknolojia na ubunifu na utajiri wa asili wa nchi yetu. Hatuchagui shughuli moja tu. Tunafuata safari nzima ya bidhaa: kuanzia utafiti na uzalishaji wa malighafi, kupitia uchakataji na viwanda, hadi usafirishaji na masoko ya ndani na ya kimataifa.",
      subtitle: "Thamani isiondoke pamoja na malighafi",
      body2Start:
        "Kila mwaka, sehemu kubwa ya malighafi za Tanzania huondoka nchini bila kuchakatwa. Pamoja nazo huondoka ajira, ujuzi na kipato ambavyo vingebaki nyumbani. MORIVA ilianzishwa kujibu changamoto hii: kuongeza thamani hapa hapa nyumbani, kutengeneza ajira, na kuwawezesha vijana na wakulima wadogo kushiriki kama ",
      body2Strong: "wabia, si watazamaji",
      body2End: ".",
      imageAlt: "Jiwe la Tanzanite",
      imageCaption: "Tanzanite, kito cha kipekee cha Tanzania",
    },
    sectors: {
      eyebrow: "Sekta Zetu za Kimkakati",
      title: "Maeneo Saba Yanayounganika, Dira Moja",
      subtitle: "Yamejengwa juu ya tija, uongezaji thamani na ukuaji endelevu.",
      items: [
        { title: "Sayansi, Teknolojia na Ubunifu", text: "Programu za kompyuta, akili bandia (AI), data, maabara na vituo vya ubunifu." },
        { title: "Madini na Maliasili", text: "Utafutaji, uchimbaji, uchakataji na biashara halali ya madini na vito." },
        { title: "Kilimo na Uchakataji", text: "Umwagiliaji, kilimo cha bustani, mazao ya kimkakati, mifugo na uchakataji." },
        { title: "Viwanda na Uzalishaji", text: "Kubadilisha malighafi kuwa bidhaa zenye thamani kubwa." },
        { title: "Usafirishaji, Biashara na Miundombinu", text: "Mnyororo wa ugavi, maghala, ununuzi na biashara ya ndani, kikanda na kimataifa." },
        { title: "Nishati, Mazingira na Uendelevu", text: "Nishati safi, usimamizi wa mazingira na urejeshaji wa ardhi." },
        { title: "Uwekezaji na Uendelezaji wa Miradi", text: "Upembuzi yakinifu, upangaji wa miradi, ubia na uwekezaji wa kimkakati." },
      ],
      cardTitle: "Gundua sekta zote saba",
      cardText: "Ona jinsi kila sekta inavyoungana katika mnyororo mmoja wa thamani.",
      cardCta: "Gundua Sekta",
    },
    journey: {
      eyebrow: "Safari ya Thamani",
      title: "Kutoka Rasilimali Hadi Sokoni",
      steps: [
        { title: "Utafiti na Utafutaji", text: "Tunaielewa ardhi, madini, soko na teknolojia kabla ya kuwekeza." },
        { title: "Uzalishaji na Uchimbaji", text: "Kutoka shambani na ardhini, kwa kufuata sheria na kulinda mazingira." },
        { title: "Uchakataji na Uongezaji Thamani", text: "Thamani inabaki nyumbani: uchakataji, usafishaji na ufungashaji." },
        { title: "Usafirishaji na Ugavi", text: "Maghala, usafirishaji na ununuzi wa kitaalamu hadi kwa mnunuzi." },
        { title: "Masoko ya Ndani na Kimataifa", text: "Tanzania, Afrika Mashariki na dunia." },
      ],
    },
    tesfos: {
      eyebrow: "Mradi Wetu wa Kwanza",
      title: "TESFOS DAFTARI-JANJA",
      badge: "Umekamilika",
      tagline: "Simply Work, Amplify Business.",
      body: "Tulianza na kitu ambacho kila mfanyabiashara anakihitaji: kumbukumbu sahihi. TESFOS DAFTARI-JANJA ni mfumo wa lugha ya Kiswahili unaomsaidia mfanyabiashara kufuatilia mauzo, manunuzi, stock, fedha taslimu, madeni, matumizi, wafanyakazi, kodi na ripoti, kwa urahisi, usalama na uwezo wa kufanya kazi hata bila intaneti.",
      cta: "Gundua TESFOS",
    },
    quote: {
      text: "Uwazi, uadilifu na nidhamu ya kifedha ndio msingi wa kuaminika.",
      name: "John Eustice Gunga",
      role: "CPA, Mkurugenzi Mtendaji, MORIVA GROUP LIMITED",
    },
    cta: {
      title: "Una mradi, fursa au wazo la ubia?",
      text: "Tunawakaribisha wawekezaji, taasisi, wabia wa kiufundi, wakulima na wasambazaji.",
      button: "Anzisha Mazungumzo",
    },
  },

  common: {
    previous: "Iliyotangulia",
    next: "Inayofuata",
    backToTop: "Rudi juu",
    inPreparation: "Katika Maandalizi",
    firstPhase: "Kipaumbele cha Awamu ya Kwanza",
    priority: "Kipaumbele",
    illustrative: "Picha ya mfano",
    selectPlaceholder: "Chagua...",
    mailNote: "Ukibonyeza tuma, email app yako itafunguka ikiwa na ujumbe tayari kutumwa kwenda morivagroup@gmail.com.",
  },

  about: {
    hero: {
      eyebrow: "Kuhusu Sisi",
      titleStart: "Kampuni ya Kitanzania Inayojenga ",
      titleHighlight: "Thamani ya Kudumu",
      text: "Kampuni inayojenga biashara na miradi endelevu kupitia teknolojia, maliasili, viwanda na ubia wa kimkakati.",
    },
    story: {
      eyebrow: "Historia Yetu",
      title: "Kutoka Wazo Hadi Dira ya Taifa",
      paragraphs: [
        "Tanzania ina ardhi yenye rutuba, madini ya thamani, nguvu kazi ya vijana na masoko yanayokua. Hata hivyo, thamani hupotea pale malighafi zinapouzwa bila kuchakatwa vya kutosha. MORIVA ilianzishwa kwa lengo la muda mrefu: kusaidia kujenga mnyororo imara wa thamani wa ndani unaounganisha rasilimali na ujuzi, teknolojia, uchakataji, biashara na masoko.",
        "Tarehe 7 Oktoba 2026, MORIVA GROUP LIMITED ilisajiliwa rasmi jijini Dar es Salaam na kazi ikaanza. Sisi ni kampuni changa, na tunajivunia hilo, kwa sababu tunaweka msingi sahihi tangu siku ya kwanza: utawala bora, mifumo imara ya fedha, uchambuzi makini wa fursa halisi na wabia wenye uwezo. Mradi wetu wa kwanza, TESFOS DAFTARI-JANJA, umekamilika.",
      ],
      emblemTitle: "Nembo yetu",
      emblem: [
        { strong: "Tai", start: "", end: " anawakilisha maono na nguvu." },
        { strong: "Mlima wenye mishipa ya dhahabu", start: "", end: " unawakilisha maliasili za taifa." },
        { strong: "Mtandao wa dunia", start: "", end: " unawakilisha teknolojia na masoko ya kimataifa." },
      ],
      emblemAlt: "Nembo ya MORIVA GROUP LIMITED",
    },
    vision: {
      label: "Dira Yetu",
      text: "Kuwa kundi la makampuni la Kitanzania linaloongoza katika kuunganisha teknolojia, maliasili na viwanda ili kujenga uchumi imara na endelevu.",
    },
    mission: {
      label: "Dhamira Yetu",
      text: "Kuanzisha, kuwekeza na kusimamia miradi yenye tija na endelevu, kutoka rasilimali hadi bidhaa kamili, kwa kuzingatia sheria, ubora, usalama na manufaa kwa jamii.",
    },
    values: {
      eyebrow: "Maadili Yetu",
      title: "Misingi Inayotuongoza",
      items: [
        { title: "Uadilifu", text: "Tunatenda kwa uaminifu na kuzingatia maadili katika maamuzi yetu." },
        { title: "Uwazi", text: "Tunakuza ukweli, upatikanaji wa taarifa na mawasiliano yanayowajibika." },
        { title: "Uwajibikaji", text: "Tunawajibika kwa maamuzi, utendaji na majukumu yetu." },
        { title: "Ubora na Weledi", text: "Tunafuata viwango vinavyotambulika na kutoa kazi ya kuaminika." },
        { title: "Ubunifu", text: "Tunatumia utafiti, teknolojia na mawazo mapya kuongeza tija." },
        { title: "Uendelevu", text: "Tunatumia rasilimali kwa uwajibikaji na kulinda mazingira." },
        { title: "Jamii na Ujuzi", text: "Tunathamini wenyeji, mafunzo na uhamishaji wa teknolojia." },
        { title: "Usalama", text: "Afya na usalama kazini ni kiini cha shughuli zetu." },
      ],
    },
    leadership: {
      eyebrow: "Uongozi",
      title: "Viongozi wa MORIVA",
      ceo: {
        name: "John Eustice Gunga",
        role: "Mkurugenzi Mtendaji (CEO)",
        bio: "CPA mwenye Shahada ya Uzamili katika Accounting and Finance. Ana uzoefu wa zaidi ya miaka 20 kwenye miradi ya USAID kama Accountant na Chief Accountant, akisimamia fedha za miradi inayofadhiliwa na wahisani.",
        quote:
          "Kama wahasibu wa kitaaluma, tunaamini kwamba uwazi, uadilifu na nidhamu ya kifedha ndio msingi wa kuaminika. Tunazikaribisha taasisi, wawekezaji na wabia wanaoshiriki dira hii, ili kwa pamoja tugeuze fursa kuwa miradi yenye tija na thamani ya kudumu.",
      },
      others: [
        {
          name: "Augustino Frank Safe",
          role: "Mkurugenzi na Katibu wa Kampuni",
          bio: "Ana Stashahada ya Government Accountancy. Ni mwalimu kwa historia na uzoefu, na mhasibu kwa taaluma. Anasimamia masuala ya kisheria na kiutawala ya kampuni.",
        },
        {
          name: "Nelly Bandawe Gunga",
          role: "Mwanahisa",
          bio: "CPA na Accountant. Aliwahi kuwa Accountant katika NSSF kwa miaka kadhaa; ana uzoefu katika taasisi za umma na za kimataifa, na kwa sasa ni Project Accountant kwenye mradi wa USAID.",
        },
      ],
    },
    info: {
      eyebrow: "Taarifa za Kampuni",
      title: "MORIVA GROUP LIMITED kwa Ufupi",
      items: [
        { label: "Aina", value: "Kampuni binafsi yenye dhima ya kikomo" },
        { label: "Usajili", value: "7 Oktoba 2026, BRELA Na. 211138467" },
        { label: "TIN", value: "211-138-467" },
        { label: "Mtaji Ulioidhinishwa", value: "TZS 5,000,000" },
        { label: "Makao Makuu", value: "Raha Street, Mivumoni, Wazo, Tegeta, Dar es Salaam" },
        { label: "Anwani ya Posta", value: "S.L.P. 16161, Dar es Salaam" },
        { label: "Masoko", value: "Tanzania, Afrika Mashariki na kimataifa" },
        { label: "Barua Pepe", value: "morivagroup@gmail.com" },
      ],
    },
  },

  sectorsPage: {
    hero: {
      eyebrow: "Sekta Zetu",
      titleStart: "Sekta Saba. ",
      titleHighlight: "Dira Moja Iliyounganika.",
      text: "MORIVA inajikita katika sekta saba zinazounganika ambazo zinaweza kuchangia tija, uongezaji thamani na maendeleo endelevu ya kiuchumi. Mbinu yetu ni ya awamu kwa awamu na inaongozwa na ubia.",
    },
    items: [
      {
        title: "Sayansi, Teknolojia na Ubunifu",
        priority: false,
        tagline: "Teknolojia kama injini ya ukuaji",
        text: "Tunaamini sayansi na teknolojia ni injini ya tija katika kila sekta, kuanzia shambani hadi kiwandani. Tunatafiti, kubuni na kutengeneza suluhisho za kidijitali zinazoboresha ufanisi, usalama na uendelevu. TESFOS DAFTARI-JANJA ni mfano wetu wa kwanza.",
        tags: ["Programu za kompyuta na TEHAMA", "Akili bandia (AI) na data", "Usalama wa mtandao na blockchain", "Roboti na otomatiki", "Maabara na utafiti", "Vituo vya ubunifu", "Elimu ya STEM"],
      },
      {
        title: "Madini na Maliasili",
        priority: false,
        tagline: "Utajiri chini ya ardhi, thamani juu yake",
        text: "Tanzania imebarikiwa kuwa na madini ya aina nyingi, kuanzia dhahabu na tanzanite hadi graphite na rare earths kwa ajili ya nishati safi. Tunakusudia kushiriki katika mnyororo mzima: utafutaji, uchimbaji, uchakataji, usafishaji, usafirishaji na biashara halali, kupitia ubia na wabia wenye uzoefu.",
        tags: ["Madini ya thamani", "Vito", "Madini ya viwandani", "Madini muhimu (graphite, nickel, lithium, cobalt)", "Mafuta na gesi"],
      },
      {
        title: "Kilimo na Uchakataji",
        priority: true,
        tagline: "Kutoka ardhini hadi mavuno, kutoka mavuno hadi sokoni",
        text: "Ni sehemu ndogo tu ya ardhi ya kilimo ya Tanzania inayolimwa. Tunalenga kufanya kazi na wakulima, hasa vijana, kupitia hatua tano: mafunzo, pembejeo na mashine, umwagiliaji, uchakataji na soko, kwa mgawanyo wa haki wa faida baada ya gharama zilizokubaliwa.",
        tags: ["Umwagiliaji", "Kilimo cha bustani", "Mkonge, kahawa, korosho", "Mifugo na uvuvi", "Uchakataji na uhifadhi"],
      },
      {
        title: "Viwanda na Uzalishaji",
        priority: false,
        tagline: "Malighafi za Tanzania, bidhaa za dunia",
        text: "Tunataka kubadilisha malighafi za Tanzania kuwa bidhaa zenye thamani kubwa zaidi: uzalishaji, uchakataji, ufungashaji na urejelezaji. Kila tani inayochakatwa hapa nyumbani inamaanisha ajira, ujuzi na kipato vinavyobaki nchini.",
        tags: ["Uzalishaji viwandani", "Uchakataji", "Vifaa vya ujenzi", "Vyakula na vinywaji", "Karakana na maghala"],
      },
      {
        title: "Usafirishaji, Biashara na Miundombinu",
        priority: true,
        tagline: "Daraja kati ya uzalishaji na soko",
        text: "Biashara na usafirishaji huunganisha uzalishaji na soko. Tunalenga kutoa huduma za mnyororo wa ugavi, uhifadhi, ununuzi na biashara ya bidhaa, na kujenga miundombinu inayorahisisha mtiririko wa bidhaa ndani ya nchi, katika kanda na kimataifa.",
        tags: ["Usafirishaji wa mizigo", "Maghala na uhifadhi", "Ununuzi", "Biashara ya bidhaa", "Vituo vya usambazaji"],
      },
      {
        title: "Nishati, Mazingira na Uendelevu",
        priority: false,
        tagline: "Nishati safi, kesho endelevu",
        text: "Nishati safi na utunzaji wa mazingira ni msingi wa ukuaji wa muda mrefu. Tunalenga miradi ya nishati jadidifu, umeme vijijini, usimamizi wa mazingira na urejeshaji wa ardhi, kwa kuzingatia sheria na viwango vinavyotambulika.",
        tags: ["Jua, upepo na maji", "Biogesi na nishati safi ya kupikia", "Umeme vijijini", "Usimamizi wa taka", "Upandaji miti"],
      },
      {
        title: "Uwekezaji na Uendelezaji wa Miradi",
        priority: false,
        tagline: "Kutoka wazo hadi utekelezaji",
        text: "Tunabaini, kutathmini na kuendeleza fursa za kibiashara kupitia upembuzi yakinifu, upangaji wa miradi, ufadhili na ubia, tukishirikiana na wabia na wawekezaji. MORIVA haitatoa huduma za kifedha zinazodhibitiwa bila kuwa na leseni zote zinazohitajika.",
        tags: ["Upembuzi yakinifu", "Upangaji na ufadhili", "Ubia na kampuni maalum za mradi (SPVs)", "Kampuni tanzu", "Ujasiriamali wa ndani"],
      },
    ],
    cta: {
      title: "Una uzoefu au fursa katika mojawapo ya sekta hizi?",
      text: "Tuchunguze pamoja ubia unaowajibika.",
      button: "Jadili Ubia",
    },
  },

  tesfosPage: {
    hero: {
      eyebrow: "Mradi Wetu wa Kwanza",
      title: "TESFOS DAFTARI-JANJA",
      subtitle: "Biashara Yako. Kumbukumbu Zako. Mafanikio Yako.",
      badge: "Umekamilika",
      tagline: "Simply Work, Amplify Business.",
      text: "Mfumo wa lugha ya Kiswahili unaomsaidia mfanyabiashara kupanga taarifa zake muhimu, kwa urahisi, usalama na uwezo wa kufanya kazi hata bila intaneti. Umejengwa kwa watumiaji wenye uzoefu mdogo na pia kwa wahasibu na mameneja wanaohitaji ripoti za kitaalamu.",
      demo: "Omba Demo",
      presentation: "Omba Wasilisho",
      imageAlt: "TESFOS DAFTARI-JANJA",
    },
    records: {
      eyebrow: "Unachoweza Kurekodi",
      title: "Kila Kitu Kuhusu Biashara Yako, Mahali Pamoja",
      items: [
        { title: "Mauzo", text: "Rekodi mauzo na maelezo ya miamala." },
        { title: "Manunuzi", text: "Rekodi manunuzi na taarifa za wasambazaji." },
        { title: "Stock", text: "Fuatilia bidhaa na mienendo ya stock." },
        { title: "Fedha Taslimu", text: "Kumbukumbu za fedha taslimu na miamala ya biashara." },
        { title: "Madeni", text: "Fuatilia madeni na malipo." },
        { title: "Matumizi", text: "Rekodi matumizi ya biashara." },
        { title: "Wafanyakazi", text: "Watumiaji na majukumu kulingana na ruhusa." },
        { title: "Kodi", text: "Hifadhi kumbukumbu zinazohusu kodi." },
        { title: "Ripoti", text: "Ripoti za biashara kutokana na taarifa zilizorekodiwa." },
      ],
    },
    features: {
      eyebrow: "Sifa Kuu",
      title: "Umejengwa kwa Biashara za Kitanzania",
      items: [
        { title: "Rahisi kwa wanaoanza", text: "Muonekano ulio wazi na rahisi kujifunza." },
        { title: "Wa kitaalamu", text: "Kwa wahasibu na mameneja." },
        { title: "Unafanya kazi bila mtandao", text: "Matumizi ya msingi hata bila mtandao." },
        { title: "Matawi mengi", text: "Kwa biashara zenye tawi zaidi ya moja." },
        { title: "Kiswahili na Kiingereza", text: "Lugha mbili kwa watumiaji." },
        { title: "Mazingira ya Kitanzania", text: "Umeundwa kwa kuzingatia taratibu za kodi na malipo za Tanzania." },
        { title: "Ruhusa kulingana na jukumu", text: "Kila mtumiaji anaona kile tu anachoruhusiwa." },
        { title: "Ripoti zilizo wazi", text: "Kusaidia ufuatiliaji na maamuzi." },
        { title: "Salama", text: "Ulinzi na audit trails." },
        { title: "Unakua nawe", text: "Unakua pamoja na biashara yako." },
      ],
      note: "Mipangilio na hesabu zinazohusu kodi zimeundwa ili ziweze kurekebishwa na ziwe na matoleo (versions). Kanuni zinazotumika, zikiwemo VAT, fiscalisation, PAYE, SDL, WCF na NSSF, lazima zihakikiwe kutoka vyanzo rasmi kabla ya matumizi halisi. Watumiaji wanabaki na wajibu wa kutimiza majukumu yao ya kisheria na wanashauriwa kuwasiliana na mamlaka husika au wataalamu waliohitimu.",
    },
    priorities: {
      eyebrow: "Vipaumbele vya Awamu ya Kwanza",
      title: "Tunaanza Pale Tunapoweza Kutekeleza",
      items: [
        { title: "Kilimo na Uchakataji", priority: true, text: "Maandalizi na uendelezaji wa mradi wa awali." },
        { title: "Biashara na Usafirishaji", priority: true, text: "Shughuli za awali za kibiashara na uendelezaji." },
        { title: "Madini na Teknolojia", priority: false, text: "Tathmini ya fursa na ubia." },
      ],
    },
    roadmap: {
      eyebrow: "Ramani ya Njia",
      title: "Mwelekeo wa Kimkakati, Hatua kwa Hatua",
      phases: [
        {
          phase: "Awamu ya 1",
          years: "2026 – 2027",
          name: "Msingi",
          text: "Kukamilisha leseni na usajili unaohitajika; kujenga timu, mifumo ya fedha na ya utawala; upembuzi yakinifu wa kilimo, uchakataji na madini; biashara na usafirishaji kwa kiwango kidogo; kupata wabia na ufadhili.",
        },
        {
          phase: "Awamu ya 2",
          years: "2028 – 2029",
          name: "Ukuaji",
          text: "Kilimo cha umwagiliaji na cha bustani; uchakataji wa mazao ya kimkakati; madini muhimu kupitia ubia; miradi ya teknolojia na nishati jadidifu; kupanua masoko ya ndani na ya Afrika Mashariki.",
        },
        {
          phase: "Awamu ya 3",
          years: "2030 na kuendelea",
          name: "Upanuzi",
          text: "Viwanda vikubwa vya uzalishaji na uongezaji thamani; ubia wa uchakataji wa madini; miundombinu ya maghala na usafirishaji; mauzo ya nje ya nchi; kuchunguza ufadhili kupitia masoko ya mitaji.",
        },
      ],
      note: "Ramani hii ni mwelekeo wa awali wa kimkakati na itapitiwa upya na Bodi na wanahisa kadiri hali ya soko, leseni, ufadhili na ubia zinavyobadilika. Si ahadi ya tarehe maalum, ukamilishaji wa miradi au viwango vya mapato.",
    },
    cta: {
      title: "Ona jinsi TESFOS inavyoweza kupanga kumbukumbu za biashara yako.",
      text: "Omba demo au taarifa za bidhaa kutoka kwa timu yetu.",
      button: "Omba Demo",
    },
  },

  investment: {
    hero: {
      eyebrow: "Uwekezaji na Ubia",
      titleStart: "Tujenge Ubia. ",
      titleHighlight: "Tuendeleze Fursa.",
      text: "MORIVA inakaribisha mazungumzo na wawekezaji, taasisi, wabia wa kiufundi, wasambazaji, vyama vya wakulima na wabia wa maendeleo wanaopenda miradi ya muda mrefu inayowajibika.",
    },
    why: {
      eyebrow: "Kwa Nini MORIVA",
      title: "Sababu Sita za Kushirikiana Nasi",
      items: [
        { title: "Sekta saba zinazounganika", text: "Maeneo saba ya kimkakati chini ya kundi moja." },
        { title: "Uongozi wa kitaalamu", text: "Uzoefu katika uhasibu, fedha, utawala na usimamizi." },
        { title: "Dira ya mnyororo kamili wa thamani", text: "Kuanzia utafiti na uzalishaji hadi uchakataji na masoko." },
        { title: "Mtazamo wa muda mrefu", text: "Miradi inaendelezwa kwa awamu." },
        { title: "Teknolojia na ubunifu", text: "Matumizi ya vitendo ya utafiti na mifumo ya kisasa." },
        { title: "Utiifu wa sheria na uendelevu", text: "Sheria, leseni, vibali na utendaji unaowajibika." },
      ],
    },
    tanzania: {
      eyebrow: "Kwa Nini Tanzania",
      title: "Nchi Iliyojaa Fursa",
      items: [
        "Ardhi na hali ya hewa inayofaa kwa kilimo",
        "Rasilimali muhimu za madini",
        "Bandari na mtangamano wa kikanda (EAC, SADC)",
        "Idadi kubwa ya vijana na soko linalokua",
      ],
    },
    models: {
      eyebrow: "Mifumo ya Ubia",
      title: "Njia Tano za Kufanya Kazi Pamoja",
      items: [
        { title: "Ubia (Joint Ventures)", text: "Kushirikiana na taasisi yenye uzoefu, uwezo wa kiufundi au mtaji katika mradi maalum." },
        { title: "Ubia wa kimkakati", text: "Ubia wa kibiashara, kiufundi, kitaasisi au wa maendeleo wenye malengo yaliyobainishwa." },
        { title: "Kampuni maalum za mradi (SPVs)", text: "Kila mradi mkubwa katika kampuni yake, pale inapofaa kisheria na kibiashara." },
        { title: "Ubia wa teknolojia", text: "Uhamishaji wa teknolojia, ujuzi, mifumo, mafunzo na ubunifu." },
        { title: "Ubia na wakulima na jamii", text: "Makubaliano yaliyo wazi na ushiriki wa wakulima, vijana na jamii katika maeneo ya miradi." },
      ],
    },
    steps: {
      eyebrow: "Jinsi Tunavyoendeleza Mradi",
      title: "Hatua Nane, Kila Moja Inapitiwa kwa Makini",
      items: ["Kubaini", "Kutathmini", "Kupanga muundo", "Kupata idhini na wabia", "Kufadhili", "Kutekeleza", "Kuendesha", "Kupanua au kujiondoa"],
    },
    enquiry: {
      eyebrow: "Ombi la Ubia",
      title: "Tueleze Kuhusu Taasisi Yako na Fursa Unayotaka Kuchunguza",
      intro: "Kuwasilisha ombi hakumaanishi ofa, mwaliko, ahadi wala dhamana ya uwekezaji. Muamala wowote utategemea due diligence, mikataba rasmi, idhini za kampuni na sheria zinazohusika.",
      disclaimer:
        "MORIVA GROUP LIMITED haitoi huduma za kibenki, bima, upokeaji wa amana, udalali wa dhamana, usimamizi wa rasilimali, huduma za malipo, mikopo au huduma nyingine za kifedha zinazodhibitiwa hadi itakapopata leseni na idhini zinazohitajika.",
      fields: {
        name: "Jina kamili",
        institution: "Taasisi",
        email: "Barua pepe",
        phone: "Simu",
        sector: "Sekta unayoipenda",
        type: "Aina ya ubia",
        idea: "Wazo au fursa kwa ufupi",
      },
      subject: "Ombi la ubia",
      submit: "Tuma Ombi la Ubia",
    },
  },

  governance: {
    hero: {
      eyebrow: "Utawala na Uendelevu",
      titleStart: "Uaminifu Hujengwa ",
      titleHighlight: "Kabla ya Mradi wa Kwanza.",
      text: "Tunajenga kampuni inayoongozwa kwa uwazi na uwajibikaji. Muundo wetu wa utawala unatenganisha majukumu ya wanahisa, Bodi na menejimenti, ili maamuzi yawe ya kitaalamu na yaweze kupitiwa.",
    },
    structure: {
      eyebrow: "Muundo wa Utawala",
      title: "Majukumu Yaliyotenganishwa, Maamuzi Yanayopitiwa",
      levels: ["Wanahisa", "Bodi ya Wakurugenzi", "Mkurugenzi Mtendaji (CEO)"],
      departments: ["Fedha na Uhasibu", "Sheria, Utawala na Utiifu", "Miradi na Uendeshaji", "Biashara na Masoko", "TEHAMA na Ubunifu"],
      note: "Muundo huu utakamilishwa hatua kwa hatua kadiri kampuni inavyokua.",
    },
    foundations: {
      eyebrow: "Utiifu wa Sheria na Udhibiti wa Hatari",
      title: "Misingi Sita ya Kuaminika",
      items: [
        { title: "Leseni na vibali", text: "Kila sekta inaanza tu baada ya kupata leseni, vibali na idhini zote." },
        { title: "Uhasibu na audit", text: "Vitabu sahihi vya hesabu, financial reports zilizo wazi na independent audit pale inapohitajika." },
        { title: "Maadili na kupinga rushwa", text: "Kanuni za maadili ya biashara, kuepuka mgongano wa maslahi na kutovumilia rushwa kabisa." },
        { title: "Kupambana na utakatishaji fedha (AML/KYC)", text: "Kuwatambua wabia na wateja na kuzingatia sheria zinazohusika." },
        { title: "Usimamizi wa hatari", text: "Kubaini, kutathmini na kufuatilia hatari za kifedha, kiutendaji, kisheria na kimazingira." },
        { title: "Ulinzi wa taarifa na usiri", text: "Kulinda taarifa za wabia, wateja na kampuni kwa mujibu wa sheria." },
      ],
    },
    esg: {
      eyebrow: "Mfumo wa ESG",
      title: "Mazingira, Jamii na Utawala",
      text: "Wawekezaji wa kisasa wanaangalia mazingira, jamii na utawala pamoja na faida. Tunaijenga MORIVA juu ya misingi hii tangu mwanzo.",
      items: [
        {
          letter: "E",
          title: "Mazingira",
          text: "Tathmini ya athari kwa mazingira kabla ya miradi; matumizi bora ya maji na nishati; urejeshaji wa ardhi na upandaji miti; usimamizi wa taka na kuzuia uchafuzi.",
        },
        {
          letter: "S",
          title: "Jamii",
          text: "Afya na usalama kazini; ajira na mafunzo kwa vijana; ushiriki wa jamii za wenyeji na wakulima wadogo; kuheshimu haki za jamii na za ardhi.",
        },
        {
          letter: "G",
          title: "Utawala",
          text: "Financial reporting iliyo wazi; usimamizi wa Bodi, audit na internal controls; maadili ya biashara; kupinga rushwa na kusimamia mgongano wa maslahi.",
        },
      ],
    },
    powers: {
      eyebrow: "Mamlaka ya Kisheria ya Kampuni",
      title: "Tunafanya Kazi Ndani ya Sheria",
      items: [
        { title: "Mali na rasilimali", text: "Kupata, kukodisha, kuendeleza na kuuza ardhi, majengo, miundombinu, magari, mashine na teknolojia." },
        { title: "Mikataba na ubia", text: "Kuingia mikataba, ubia, ushirikiano, uwakala na mikataba ya usimamizi." },
        { title: "Fedha na dhamana", text: "Kukopa na kutafuta ufadhili, kutoa dhamana halali na kuendesha akaunti za benki za kampuni." },
        { title: "Rasilimali watu", text: "Kuajiri, kufunza na kulipa maafisa, wafanyakazi, washauri na wakandarasi." },
        { title: "Upanuzi wa biashara", text: "Kuanzisha matawi, ofisi, kampuni tanzu na ubia ndani na nje ya Tanzania." },
        { title: "Miliki bunifu", text: "Kusajili na kulinda hataza, alama za biashara, hakimiliki na siri za biashara." },
        { title: "Uwekezaji", text: "Kuwekeza na kumiliki hisa, hatifungani na maslahi mengine halali." },
        { title: "Utafiti na jamii", text: "Utafiti, ubunifu, mafunzo, uhamishaji wa teknolojia na maendeleo ya jamii." },
        { title: "Masuala ya kisheria", text: "Kufungua, kujitetea na kumaliza mashauri, usuluhishi na michakato ya kiudhibiti." },
      ],
    },
    cta: {
      title: "Kuwa kampuni inayoaminika kwa uwazi, nidhamu ya kifedha na utiifu wa sheria.",
      text: "Jadili utawala, ubia au maswali yako na timu yetu.",
      button: "Wasiliana Nasi",
    },
  },

  contact: {
    hero: {
      eyebrow: "Wasiliana Nasi",
      titleStart: "Tuanzishe ",
      titleHighlight: "Mazungumzo.",
      text: "Iwe wewe ni mwekezaji, mbia wa kiufundi, taasisi, msambazaji, chama cha wakulima au mteja mtarajiwa, tunakukaribisha kutuandikia.",
    },
    info: {
      title: "Taarifa za Mawasiliano",
      office: "Mahali Ofisi Ilipo",
      officeValue: "Raha Street, Mivumoni, Wazo, Tegeta, Dar es Salaam, Tanzania",
      postal: "Anwani ya Posta",
      postalValue: "S.L.P. 16161, Dar es Salaam, Tanzania",
      phone: "Simu",
      email: "Barua Pepe",
      mapTitle: "Ramani ya mahali ofisi ilipo",
    },
    form: {
      title: "Tutumie Ujumbe",
      fields: {
        name: "Jina kamili",
        institution: "Taasisi (si lazima)",
        phone: "Simu",
        email: "Barua pepe",
        subject: "Kichwa cha ujumbe",
        area: "Eneo la maslahi",
        message: "Ujumbe",
      },
      areas: ["Uwekezaji na ubia", "Sekta zetu", "TESFOS DAFTARI-JANJA", "Msambazaji", "Ajira", "Mengineyo"],
      consent: "Ninakubali Sera ya Faragha",
      mailSubject: "Ujumbe kutoka kwenye website",
      submit: "Tuma Ujumbe",
    },
    careers: {
      eyebrow: "Fanya Kazi Nasi",
      title: "Jenga Ujuzi. Zalisha Thamani. Kua Pamoja Nasi.",
      text: "MORIVA GROUP LIMITED inathamini watu wenye uadilifu, weledi, udadisi na kujitoa kwa maendeleo yanayowajibika. Kadiri kampuni inavyoendeleza miradi yake na uwezo wa kiutendaji, nafasi zinaweza kujitokeza katika fedha, utawala, teknolojia, kilimo, uhandisi, usafirishaji, uendeshaji, utiifu wa sheria na uendelezaji wa miradi.",
      note: "Tuma CV yako ili tuihifadhi kwa nafasi zijazo. Kutuma CV hakumaanishi kuwa umeajiriwa au umechaguliwa.",
      button: "Tuma CV Yako",
      cvSubject: "CV kwa nafasi zijazo",
    },
    downloads: {
      eyebrow: "Vipakuliwa",
      title: "Wasifu wa Kampuni 2026",
      text: "Wasifu kamili wa MORIVA GROUP LIMITED: dira, sekta, uongozi na ramani ya njia (PDF, kurasa 22).",
      button: "Pakua PDF",
    },
    faq: {
      eyebrow: "Maswali Yanayoulizwa Mara kwa Mara",
      title: "Majibu ya Haraka",
      items: [
        { q: "MORIVA GROUP LIMITED ni nini?", a: "Ni kampuni ya Kitanzania inayojenga kundi la biashara na miradi katika sekta saba za kimkakati: teknolojia, madini, kilimo, viwanda, usafirishaji na biashara, nishati, na uwekezaji." },
        { q: "Kampuni ilianzishwa lini na iko wapi?", a: "Ilisajiliwa tarehe 7 Oktoba 2026 jijini Dar es Salaam. Ofisi iko Raha Street, Mivumoni, Wazo, Tegeta." },
        { q: "Je, sekta zote saba zimeanza?", a: "Hapana. Tunajenga hatua kwa hatua. Vipaumbele vya awamu ya kwanza ni Kilimo na Uchakataji, pamoja na Biashara na Usafirishaji. Kila shughuli inaanza baada ya kupata leseni na vibali vinavyohitajika." },
        { q: "TESFOS DAFTARI-JANJA ni nini?", a: "Ni mfumo wa lugha ya Kiswahili wa kutunza kumbukumbu za biashara, mradi wetu wa kwanza uliokamilika. Unaweza kuomba demo kupitia ukurasa wa Miradi na TESFOS." },
        { q: "Je, MORIVA inatoa huduma za kibenki, bima au mikopo?", a: "Hapana. Hatutatoa huduma yoyote ya kifedha inayodhibitiwa hadi tupate leseni na idhini zote zinazohitajika." },
        { q: "Ninawezaje kushirikiana na MORIVA?", a: "Tuma ombi la ubia kupitia ukurasa wa Uwekezaji na Ubia. Mazungumzo yote yanaongozwa na due diligence, mikataba rasmi na sheria zinazohusika." },
        { q: "MORIVA inafanyaje kazi na wakulima?", a: "Kupitia hatua tano: mafunzo, pembejeo na mashine, umwagiliaji, uchakataji na soko, chini ya makubaliano yaliyo wazi. Hatuahidi faida wala bei zilizohakikishwa." },
        { q: "Taarifa zangu zinalindwaje?", a: "Tunakusanya tu taarifa unazotupa kupitia forms zetu, kwa madhumuni uliyokusudia, na tunazilinda kwa hatua stahiki za usalama. Tafadhali soma Sera ya Faragha iliyo chini ya ukurasa." },
      ],
    },
  },
};
