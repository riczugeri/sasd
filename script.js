const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbz3wyV1CiVeEC1_DS-6WolQ9azSmRvOTUqRTrsSpaOWO88ruywVEAaiw9phQCX9N552qw/exec"; // Ide jön majd a Google Apps Script Web App URL.
const PERSONAL_WEBSITE_URL = "https://riczu.wasmer.app/#home"; // Ezt írd át a saját weboldalad linkjére.

const html = document.documentElement;
const themeToggle = document.querySelector("#themeToggle");
const moduleCards = document.querySelectorAll(".module-card");
const sections = document.querySelectorAll(".content-section");
const customSelects = document.querySelectorAll(".custom-select-field");
const bugButton = document.querySelector("#bugButton");
const bugModal = document.querySelector("#bugModal");
const closeBugModal = document.querySelector("#closeBugModal");
const toast = document.querySelector("#toast");
const watermarkBtn = document.querySelector(".watermark-btn");
const workbench = document.querySelector(".workbench");
const dataModules = document.querySelector("#dataModules");
const menuButton = document.querySelector("#menuButton");
const closeMenuButton = document.querySelector("#closeMenuButton");
const sideMenu = document.querySelector("#sideMenu");
const drawerBackdrop = document.querySelector("#drawerBackdrop");
const drawerTabs = document.querySelectorAll(".drawer-tab");
const drawerPanels = document.querySelectorAll(".drawer-panel");
const fleetSearch = document.querySelector("#fleetSearch");
const fleetTableBody = document.querySelector("#fleetTableBody");
const fleetCount = document.querySelector("#fleetCount");
const rulesTabs = document.querySelectorAll(".rules-tab");
const rulesPanels = document.querySelectorAll(".rules-panel");
const importantBoardImage = document.querySelector("#importantBoardImage");
const importantImageFrame = document.querySelector("#importantImageFrame");

const penalSearch = document.querySelector("#penalSearch");
const penalList = document.querySelector("#penalList");
const penalCount = document.querySelector("#penalCount");
const levelOneToggle = document.querySelector("#levelOneToggle");
const clearPenalSelection = document.querySelector("#clearPenalSelection");
const penalMinFine = document.querySelector("#penalMinFine");
const penalMaxFine = document.querySelector("#penalMaxFine");
const penalJail = document.querySelector("#penalJail");
const penalCapped = document.querySelector("#penalCapped");
const penalCodeOutput = document.querySelector("#penalCodeOutput");
const copyPenalCodes = document.querySelector("#copyPenalCodes");
const penalWarning = document.querySelector("#penalWarning");
const selectedPenalList = document.querySelector("#selectedPenalList");

const fleetVehicles = [
  { group: "JULIET", unit: "JULIET-01", vehicle: "BMW M3 G80", chassis: "18037", plate: "AMM-37" },
  { group: "JULIET", unit: "JULIET-02", vehicle: "BMW M3 G80", chassis: "18038", plate: "AMM-38" },
  { group: "JULIET", unit: "JULIET-03", vehicle: "Alfa Romeo Giulia Quadrifoglio", chassis: "18201", plate: "ANA-01" },
  { group: "JULIET", unit: "JULIET-04", vehicle: "Alfa Romeo Giulia Quadrifoglio", chassis: "18202", plate: "ANA-02" },

  { group: "BRAVO / ALPHA", unit: "BRAVO-200 | ALPHA-200", vehicle: "Ford Crown Victoria", chassis: "17780", plate: "SASD-200" },
  { group: "BRAVO / ALPHA", unit: "BRAVO-201 | ALPHA-201", vehicle: "Ford Crown Victoria", chassis: "17782", plate: "SASD-201" },
  { group: "BRAVO / ALPHA", unit: "BRAVO-202 | ALPHA-202", vehicle: "Ford Crown Victoria", chassis: "17775", plate: "SASD-202" },
  { group: "BRAVO / ALPHA", unit: "BRAVO-203 | ALPHA-203", vehicle: "Ford Crown Victoria", chassis: "17783", plate: "SASD-203" },
  { group: "BRAVO / ALPHA", unit: "BRAVO-204 | ALPHA-204", vehicle: "Ford Crown Victoria", chassis: "17781", plate: "SASD-204" },
  { group: "BRAVO / ALPHA", unit: "BRAVO-205 | ALPHA-205", vehicle: "Ford Crown Victoria", chassis: "17779", plate: "SASD-205" },
  { group: "BRAVO / ALPHA", unit: "BRAVO-206 | ALPHA-206", vehicle: "Ford Crown Victoria", chassis: "17777", plate: "SASD-206" },
  { group: "BRAVO / ALPHA", unit: "BRAVO-207 | ALPHA-207", vehicle: "Ford Crown Victoria", chassis: "17776", plate: "SASD-207" },
  { group: "BRAVO / ALPHA", unit: "BRAVO-208 | ALPHA-208", vehicle: "Ford Crown Victoria", chassis: "17778", plate: "SASD-208" },

  { group: "DELTA", unit: "DELTA-100", vehicle: "Dodge Charger Police", chassis: "16348", plate: "SASD-100" },
  { group: "DELTA", unit: "DELTA-101", vehicle: "Dodge Charger Police", chassis: "16349", plate: "SASD-101" },
  { group: "DELTA", unit: "DELTA-102", vehicle: "Dodge Charger Police", chassis: "16350", plate: "SASD-102" },
  { group: "DELTA", unit: "DELTA-103", vehicle: "Dodge Charger Police", chassis: "16351", plate: "SASD-103" },
  { group: "DELTA", unit: "DELTA-104", vehicle: "Dodge Charger Police", chassis: "16347", plate: "SASD-104" },
  { group: "DELTA", unit: "DELTA-105", vehicle: "Dodge Charger Police", chassis: "16345", plate: "SASD-105" },
  { group: "DELTA", unit: "DELTA-106", vehicle: "Dodge Charger Police", chassis: "16497", plate: "SASD-106" },
  { group: "DELTA", unit: "DELTA-107", vehicle: "Dodge Charger Police", chassis: "16499", plate: "SASD-107" },
  { group: "DELTA", unit: "DELTA-108", vehicle: "Dodge Charger Police", chassis: "16671", plate: "SASD-108" },
  { group: "DELTA", unit: "DELTA-109", vehicle: "Dodge Charger Police", chassis: "16670", plate: "SASD-109" },
  { group: "DELTA", unit: "DELTA-110", vehicle: "Dodge Charger Police", chassis: "16669", plate: "SASD-110" },
  { group: "DELTA", unit: "DELTA-111", vehicle: "Dodge Charger Police", chassis: "16668", plate: "SASD-111" },

  { group: "BRAVO FPIU", unit: "BRAVO-209 | ALPHA-209", vehicle: "Ford Explorer FPIU", chassis: "18020", plate: "SASD-209" },
  { group: "BRAVO FPIU", unit: "BRAVO-210 | ALPHA-210", vehicle: "Ford Explorer FPIU", chassis: "18022", plate: "SASD-210" },
  { group: "BRAVO FPIU", unit: "BRAVO-211 | ALPHA-211", vehicle: "Ford Explorer FPIU", chassis: "18023", plate: "SASD-211" },
  { group: "BRAVO FPIU", unit: "BRAVO-212 | ALPHA-212", vehicle: "Ford Explorer FPIU", chassis: "18024", plate: "SASD-212" },
  { group: "BRAVO FPIU", unit: "BRAVO-213 | ALPHA-213", vehicle: "Ford Explorer FPIU", chassis: "18025", plate: "SASD-213" },
  { group: "BRAVO FPIU", unit: "BRAVO-214 | ALPHA-214", vehicle: "Ford Explorer FPIU", chassis: "18026", plate: "SASD-214" },
  { group: "BRAVO FPIU", unit: "BRAVO-215 | ALPHA-215", vehicle: "Ford Explorer FPIU", chassis: "18028", plate: "SASD-215" },
  { group: "BRAVO FPIU", unit: "BRAVO-216 | ALPHA-216", vehicle: "Ford Explorer FPIU", chassis: "18021", plate: "SASD-216" },
  { group: "BRAVO FPIU", unit: "BRAVO-217 | ALPHA-217", vehicle: "Ford Explorer FPIU", chassis: "18027", plate: "SASD-217" },
  { group: "BRAVO FPIU", unit: "BRAVO-218 | ALPHA-218", vehicle: "Ford Explorer FPIU", chassis: "18029", plate: "SASD-218" },

  { group: "SIERRA", unit: "SIERRA-01", vehicle: "Dodge Charger Police (unmarked)", chassis: "16677", plate: "ALM-77" },
  { group: "SIERRA", unit: "SIERRA-02", vehicle: "Ford Explorer FPIU (unmarked)", chassis: "16676", plate: "ALM-76" },
  { group: "SIERRA", unit: "JULIET-01", vehicle: "Ford Crown Victoria (unmarked)", chassis: "16343", plate: "ALJ-43" },
  { group: "SIERRA", unit: "JULIET-02", vehicle: "Dodge Charger Police (unmarked)", chassis: "16667", plate: "ALM-67" },

  { group: "ROMEO", unit: "ROMEO-01", vehicle: "Chevrolet Suburban", chassis: "16346", plate: "ALJ-46" },
  { group: "ROMEO", unit: "ROMEO-02", vehicle: "Chevrolet Suburban", chassis: "16357", plate: "ALJ-57" },

  { group: "XRAY", unit: "XRAY-01", vehicle: "Raindance", chassis: "16358", plate: "XRAY-01" },
  { group: "XRAY", unit: "XRAY-02", vehicle: "Raindance", chassis: "16359", plate: "XRAY-02" },
  { group: "XRAY", unit: "XRAY-03", vehicle: "Police Maverick", chassis: "18034", plate: "XRAY-03" },
  { group: "XRAY", unit: "XRAY-04", vehicle: "Police Maverick", chassis: "18035", plate: "XRAY-04" },
  { group: "XRAY", unit: "XRAY-05", vehicle: "Police Maverick", chassis: "16360", plate: "XRAY-05" },
  { group: "XRAY", unit: "XRAY-06", vehicle: "Police Maverick", chassis: "16361", plate: "XRAY-06" },

  { group: "OSCAR", unit: "OSCAR-01", vehicle: "Jeep Grand Cherokee SRT8", chassis: "16679", plate: "ALM-79" },
  { group: "OSCAR", unit: "OSCAR-02", vehicle: "Jeep Grand Cherokee SRT8", chassis: "16680", plate: "ALM-80" },
  { group: "OSCAR", unit: "OSCAR-03", vehicle: "BMW M5 E60", chassis: "16681", plate: "ALM-81" },
  { group: "OSCAR", unit: "OSCAR-04", vehicle: "BMW M5 F10", chassis: "16683", plate: "ALM-83" },
  { group: "OSCAR", unit: "OSCAR-05", vehicle: "Dodge Demon SRT", chassis: "16680", plate: "AMM-36" },
  { group: "OSCAR", unit: "OSCAR-06", vehicle: "Nissan Altima", chassis: "16678", plate: "ALM-78" },
  { group: "OSCAR", unit: "OSCAR-07", vehicle: "Audi RS7", chassis: "18039", plate: "AMM-39" },
  { group: "OSCAR", unit: "OSCAR-08", vehicle: "Mercedes Benz C63 AMG", chassis: "18040", plate: "ALM-40" },

  { group: "MEDIC", unit: "MEDIC-01", vehicle: "Ambulance", chassis: "16659", plate: "ALM-59" },
  { group: "MEDIC", unit: "MEDIC-02", vehicle: "Ambulance", chassis: "16660", plate: "ALM-60" },

  { group: "UNIFORM", unit: "UNIFORM-01", vehicle: "Chevrolet Silverado Vontató", chassis: "16362", plate: "ALJ-62" },
  { group: "UNIFORM", unit: "UNIFORM-02", vehicle: "Chevrolet Silverado Vontató", chassis: "16363", plate: "ALJ-63" }
];


const penalCodes = [
  {
    "category": "KÖZLEKEDÉSI SZABÁLYSÉRTÉS",
    "name": "Forgalom Feltartása",
    "minFine": 25000,
    "maxFine": 40000,
    "jail": 0,
    "jailText": "-",
    "code": "1(01)",
    "description": "Tilos a gépjárművel indokolatlanul olyan lassan haladni, vagy közúton megállni úgy, hogy az a forgalmat akadályozza."
  },
  {
    "category": "KÖZLEKEDÉSI SZABÁLYSÉRTÉS",
    "name": "Gondatlan Vezetés / Közúti Veszélyeztetés",
    "minFine": 30000,
    "maxFine": 48000,
    "jail": 0,
    "jailText": "-",
    "code": "1(02)",
    "description": "Tilos a közúti közlekedés szabályainak megszegésével közúton, vagy magánúton más személy testiépségének veszélyeztetésével közlekedni."
  },
  {
    "category": "KÖZLEKEDÉSI SZABÁLYSÉRTÉS",
    "name": "Kanyarodási Szabályzat Megszegése",
    "minFine": 10000,
    "maxFine": 16000,
    "jail": 0,
    "jailText": "-",
    "code": "1(03)",
    "description": "Tilos úgy bekanyarodni egy útra, hogy nem használ az illető indexet (Ez csak egy példa, minden ide tartozik , mely a kanyarodás fogalom alá vonatkoztatható)."
  },
  {
    "category": "KÖZLEKEDÉSI SZABÁLYSÉRTÉS",
    "name": "Tilos Jelzésen Való Áthaladás",
    "minFine": 20000,
    "maxFine": 32000,
    "jail": 0,
    "jailText": "-",
    "code": "1(04)",
    "description": ""
  },
  {
    "category": "KÖZLEKEDÉSI SZABÁLYSÉRTÉS",
    "name": "Forgalmi Engedély Hiánya",
    "minFine": 24500,
    "maxFine": 39200,
    "jail": 0,
    "jailText": "-",
    "code": "1(05)",
    "description": "Tilos olyan gépjárművel közúton közlekedni, amelynek hiányoznak a hatósági engedélyei. (Forgalmi engedély, etc.)"
  },
  {
    "category": "KÖZLEKEDÉSI SZABÁLYSÉRTÉS",
    "name": "Kötelező Felszerelés Hiánya",
    "minFine": 10000,
    "maxFine": 16000,
    "jail": 0,
    "jailText": "-",
    "code": "1(06)",
    "description": "Tilos olyan gépjárművel közúton közlekedni, amelynek hiányoznak a kötelező felszerelései. (EÜ. doboz, kötszer)"
  },
  {
    "category": "KÖZLEKEDÉSI SZABÁLYSÉRTÉS",
    "name": "Tilosban Parkolás",
    "minFine": 10000,
    "maxFine": 16000,
    "jail": 0,
    "jailText": "-",
    "code": "1(08)",
    "description": "Tilos olyan helyen megállni és/vagy várakozni, mely TILOS tábla hatálya alatt áll."
  },
  {
    "category": "KÖZLEKEDÉSI SZABÁLYSÉRTÉS",
    "name": "Bukósisak Hiánya",
    "minFine": 20000,
    "maxFine": 32000,
    "jail": 0,
    "jailText": "-",
    "code": "1(09)",
    "description": ""
  },
  {
    "category": "KÖZLEKEDÉSI SZABÁLYSÉRTÉS",
    "name": "Engedély Nélküli Vezetés",
    "minFine": 30000,
    "maxFine": 48000,
    "jail": 0,
    "jailText": "-",
    "code": "1(10)",
    "description": "Tilos olyan személynek közúton gépjárművet vezetni, akinek vezetőiengedélye lejárt, nem tudja felmutatni és/vagy nem létezik."
  },
  {
    "category": "KÖZLEKEDÉSI SZABÁLYSÉRTÉS",
    "name": "Neoncső",
    "minFine": 5000,
    "maxFine": 8000,
    "jail": 0,
    "jailText": "-",
    "code": "2(01)",
    "description": ""
  },
  {
    "category": "KÖZLEKEDÉSI SZABÁLYSÉRTÉS",
    "name": "Színesitett Tompított Fényszóró",
    "minFine": 5000,
    "maxFine": 8000,
    "jail": 0,
    "jailText": "-",
    "code": "2(02)",
    "description": ""
  },
  {
    "category": "KÖZLEKEDÉSI SZABÁLYSÉRTÉS",
    "name": "Nitro",
    "minFine": 7500,
    "maxFine": 12000,
    "jail": 0,
    "jailText": "-",
    "code": "2(03)",
    "description": ""
  },
  {
    "category": "KÖZLEKEDÉSI SZABÁLYSÉRTÉS",
    "name": "Első szélvédő sérülése",
    "minFine": 15000,
    "maxFine": 24000,
    "jail": 0,
    "jailText": "-",
    "code": "3(01)",
    "description": ""
  },
  {
    "category": "KÖZLEKEDÉSI SZABÁLYSÉRTÉS",
    "name": "Hátsó szélvédő sérülése",
    "minFine": 15000,
    "maxFine": 24000,
    "jail": 0,
    "jailText": "-",
    "code": "3(02)",
    "description": ""
  },
  {
    "category": "KÖZLEKEDÉSI SZABÁLYSÉRTÉS",
    "name": "Karosszériaelemek sérülése",
    "minFine": 5000,
    "maxFine": 8000,
    "jail": 0,
    "jailText": "-",
    "code": "3(03)",
    "description": ""
  },
  {
    "category": "KÖZLEKEDÉSI SZABÁLYSÉRTÉS",
    "name": "Működésképtelen izzó",
    "minFine": 7500,
    "maxFine": 12000,
    "jail": 0,
    "jailText": "-",
    "code": "3(04)",
    "description": ""
  },
  {
    "category": "MEGENGEDETT SEBESSÉG TÚLLÉPÉSE",
    "name": "20% --> 60 km/h",
    "minFine": 10000,
    "maxFine": 16000,
    "jail": 0,
    "jailText": "-",
    "code": "4(01-50)",
    "description": ""
  },
  {
    "category": "MEGENGEDETT SEBESSÉG TÚLLÉPÉSE",
    "name": "100% --> 100 km/h",
    "minFine": 15000,
    "maxFine": 24000,
    "jail": 0,
    "jailText": "-",
    "code": "4(02-50)",
    "description": ""
  },
  {
    "category": "MEGENGEDETT SEBESSÉG TÚLLÉPÉSE",
    "name": "200% --> 150 km/h",
    "minFine": 15000,
    "maxFine": 24000,
    "jail": 30,
    "jailText": "30 nap",
    "code": "4(03-50)",
    "description": "Börtön opciónális."
  },
  {
    "category": "MEGENGEDETT SEBESSÉG TÚLLÉPÉSE",
    "name": "300% vagy több --> 200 km/h // 200+",
    "minFine": 40000,
    "maxFine": 64000,
    "jail": 45,
    "jailText": "45 nap",
    "code": "4(04-50)",
    "description": "Börtön opciónális."
  },
  {
    "category": "MEGENGEDETT SEBESSÉG TÚLLÉPÉSE",
    "name": "20% --> 84 km/h",
    "minFine": 10000,
    "maxFine": 16000,
    "jail": 0,
    "jailText": "-",
    "code": "4(05-70)",
    "description": ""
  },
  {
    "category": "MEGENGEDETT SEBESSÉG TÚLLÉPÉSE",
    "name": "100% --> 140 km/h",
    "minFine": 12000,
    "maxFine": 19200,
    "jail": 0,
    "jailText": "-",
    "code": "4(06-70)",
    "description": ""
  },
  {
    "category": "MEGENGEDETT SEBESSÉG TÚLLÉPÉSE",
    "name": "200% --> 210 km/h",
    "minFine": 20000,
    "maxFine": 32000,
    "jail": 0,
    "jailText": "-",
    "code": "4(07-70)",
    "description": ""
  },
  {
    "category": "MEGENGEDETT SEBESSÉG TÚLLÉPÉSE",
    "name": "300% vagy több --> 280 km/h // 280+",
    "minFine": 35000,
    "maxFine": 56000,
    "jail": 30,
    "jailText": "30 nap",
    "code": "4(08-70)",
    "description": "Börtön opciónális."
  },
  {
    "category": "MEGENGEDETT SEBESSÉG TÚLLÉPÉSE",
    "name": "10% --> 99 km/h",
    "minFine": 15000,
    "maxFine": 24000,
    "jail": 0,
    "jailText": "-",
    "code": "4(09-90)",
    "description": ""
  },
  {
    "category": "MEGENGEDETT SEBESSÉG TÚLLÉPÉSE",
    "name": "50% -->135 km/h",
    "minFine": 10000,
    "maxFine": 16000,
    "jail": 0,
    "jailText": "-",
    "code": "4(10-90)",
    "description": ""
  },
  {
    "category": "MEGENGEDETT SEBESSÉG TÚLLÉPÉSE",
    "name": "100% --> 180 km/h",
    "minFine": 15000,
    "maxFine": 24000,
    "jail": 0,
    "jailText": "-",
    "code": "4(11-90)",
    "description": ""
  },
  {
    "category": "MEGENGEDETT SEBESSÉG TÚLLÉPÉSE",
    "name": "150% --> 225 km/h",
    "minFine": 35000,
    "maxFine": 56000,
    "jail": 30,
    "jailText": "30 nap",
    "code": "4(12-90)",
    "description": "Börtön opciónális."
  },
  {
    "category": "MEGENGEDETT SEBESSÉG TÚLLÉPÉSE",
    "name": "10% --> 143 km/h",
    "minFine": 20000,
    "maxFine": 32000,
    "jail": 0,
    "jailText": "-",
    "code": "4(13-130)",
    "description": ""
  },
  {
    "category": "MEGENGEDETT SEBESSÉG TÚLLÉPÉSE",
    "name": "50% --> 195 km/h",
    "minFine": 35000,
    "maxFine": 56000,
    "jail": 0,
    "jailText": "-",
    "code": "4(14-130)",
    "description": ""
  },
  {
    "category": "MEGENGEDETT SEBESSÉG TÚLLÉPÉSE",
    "name": "100% --> 260 km/h",
    "minFine": 45000,
    "maxFine": 72000,
    "jail": 0,
    "jailText": "-",
    "code": "4(15-130)",
    "description": ""
  },
  {
    "category": "MEGENGEDETT SEBESSÉG TÚLLÉPÉSE",
    "name": "150% --> 325 km/h",
    "minFine": 55000,
    "maxFine": 88000,
    "jail": 0,
    "jailText": "-",
    "code": "4(16-130)",
    "description": ""
  },
  {
    "category": "ENYHE SZABÁLYSÉRTÉSEK",
    "name": "Személyi Igazolvány Hiánya",
    "minFine": 10000,
    "maxFine": 16000,
    "jail": 0,
    "jailText": "-",
    "code": "5(01)",
    "description": ""
  },
  {
    "category": "ENYHE SZABÁLYSÉRTÉSEK",
    "name": "Jogosítvány Hiánya",
    "minFine": 20000,
    "maxFine": 32000,
    "jail": 0,
    "jailText": "-",
    "code": "5(02)",
    "description": ""
  },
  {
    "category": "ENYHE SZABÁLYSÉRTÉSEK",
    "name": "Állami Szerv Indokolatlan Riasztása",
    "minFine": 25000,
    "maxFine": 40000,
    "jail": 0,
    "jailText": "-",
    "code": "5(03)",
    "description": "Tilos állami szervezetet indokolatlanul riasztani."
  },
  {
    "category": "ENYHE SZABÁLYSÉRTÉSEK",
    "name": "Közrend Megzavarása",
    "minFine": 15000,
    "maxFine": 24000,
    "jail": 0,
    "jailText": "-",
    "code": "5(04)",
    "description": "Aki közterületen az alapvető viselkedési normákat nem tartja be. | Nem osztható együtt a \"Garázdaság\" tétellel."
  },
  {
    "category": "VÉTSÉGEK",
    "name": "Közúti Baleset Okozása - SÉRÜLÉS ESETÉN",
    "minFine": 40000,
    "maxFine": 64000,
    "jail": 0,
    "jailText": "-",
    "code": "6(01)",
    "description": ""
  },
  {
    "category": "VÉTSÉGEK",
    "name": "Közúti Baleset Okozása -SÉRÜLÉS NÉLKÜL",
    "minFine": 25000,
    "maxFine": 40000,
    "jail": 0,
    "jailText": "-",
    "code": "6(02)",
    "description": ""
  },
  {
    "category": "VÉTSÉGEK",
    "name": "Közúti Baleset Okozása  - HALÁL ESETÉN",
    "minFine": 55000,
    "maxFine": 88000,
    "jail": 90,
    "jailText": "90 nap",
    "code": "6(03)",
    "description": ""
  },
  {
    "category": "VÉTSÉGEK",
    "name": "Járművezetés Ittas Állapotban",
    "minFine": 15000,
    "maxFine": 24000,
    "jail": 30,
    "jailText": "30 nap",
    "code": "6(04)",
    "description": "Tilos közúti közlekedésben részt venni amennyiben a sofőr véralkoholszintje eléri a 0.08%-t."
  },
  {
    "category": "VÉTSÉGEK",
    "name": "Garázdaság MAGÁNYOSAN",
    "minFine": 40000,
    "maxFine": 64000,
    "jail": 0,
    "jailText": "-",
    "code": "6(05)",
    "description": ""
  },
  {
    "category": "VÉTSÉGEK",
    "name": "Garázdaság CSOPORTOSAN",
    "minFine": 65000,
    "maxFine": 104000,
    "jail": 0,
    "jailText": "-",
    "code": "6(06)",
    "description": ""
  },
  {
    "category": "VÉTSÉGEK",
    "name": "Garázdaság FEGYVERESEN",
    "minFine": 75000,
    "maxFine": 120000,
    "jail": 30,
    "jailText": "30 nap",
    "code": "6(07)",
    "description": ""
  },
  {
    "category": "VÉTSÉGEK",
    "name": "Hatóság Félrevezetése",
    "minFine": 50000,
    "maxFine": 80000,
    "jail": 30,
    "jailText": "30 nap",
    "code": "6(08)",
    "description": ""
  },
  {
    "category": "VÉTSÉGEK",
    "name": "Rendőr Előli Menekülés",
    "minFine": 75000,
    "maxFine": 120000,
    "jail": 45,
    "jailText": "45 nap",
    "code": "6(09)",
    "description": "Tilos a hatósági utasítás ellenére tovább haladni és/vagy megpróbálni kibújni az intézkedés elől."
  },
  {
    "category": "VÉTSÉGEK",
    "name": "Rendőr Utasítás Megszegése",
    "minFine": 75000,
    "maxFine": 120000,
    "jail": 45,
    "jailText": "45 nap",
    "code": "6(10)",
    "description": "Tilos a közúti közlekedés során a felszólítást követően a rendfenntartó parancsának ellent mondani/megszegni azt."
  },
  {
    "category": "VÉTSÉGEK",
    "name": "Hivatali Személy Elleni Erőszak",
    "minFine": 75000,
    "maxFine": 120000,
    "jail": 90,
    "jailText": "90 nap",
    "code": "6(11)",
    "description": "Tilos bármely hivatali személlyel szemben erőszakosan fellépni."
  },
  {
    "category": "VÉTSÉGEK",
    "name": "KÖNNYŰ Testi Sértés",
    "minFine": 25000,
    "maxFine": 40000,
    "jail": 0,
    "jailText": "-",
    "code": "6(12)",
    "description": ""
  },
  {
    "category": "VÉTSÉGEK",
    "name": "FOKOZOTT Testi Sértés",
    "minFine": 30000,
    "maxFine": 48000,
    "jail": 0,
    "jailText": "-",
    "code": "6(13)",
    "description": ""
  },
  {
    "category": "VÉTSÉGEK",
    "name": "SÚLYOS Testi Sértés",
    "minFine": 45000,
    "maxFine": 72000,
    "jail": 30,
    "jailText": "30 nap",
    "code": "6(14)",
    "description": ""
  },
  {
    "category": "VÉTSÉGEK",
    "name": "Segítségnyújtás elmulasztása",
    "minFine": 10000,
    "maxFine": 16000,
    "jail": 0,
    "jailText": "-",
    "code": "6(15)",
    "description": ""
  },
  {
    "category": "VÉTSÉGEK",
    "name": "Zaklatás",
    "minFine": 15000,
    "maxFine": 24000,
    "jail": 0,
    "jailText": "-",
    "code": "6(16)",
    "description": "Tilos abból a célból, hogy mást megfélemlítsen, v. más magánéletébe beférkőzzön fenyegetőüzeneteket, hívásokat címezni."
  },
  {
    "category": "VÉTSÉGEK",
    "name": "Rongálás",
    "minFine": 20000,
    "maxFine": 32000,
    "jail": 0,
    "jailText": "-",
    "code": "6(17)",
    "description": ""
  },
  {
    "category": "VÉTSÉGEK",
    "name": "Veszélyeztetés",
    "minFine": 35000,
    "maxFine": 56000,
    "jail": 0,
    "jailText": "-",
    "code": "6(18)",
    "description": ""
  },
  {
    "category": "VÉTSÉGEK",
    "name": "Hamis Vádaskodás",
    "minFine": 15000,
    "maxFine": 24000,
    "jail": 30,
    "jailText": "30 nap",
    "code": "6(19)",
    "description": "Tilos más személyt a hatóságok előtt vétség vagy bűncselekmény elkövetésével hamisan vádolni."
  },
  {
    "category": "VÉTSÉGEK",
    "name": "Hatósági Eljárás Megzavarása",
    "minFine": 30000,
    "maxFine": 48000,
    "jail": 30,
    "jailText": "30 nap",
    "code": "6(20)",
    "description": "Tilos olyan erőszakos, kihívó magatartást tanúsítani hatósági eljárás során, amely akadályozhatja annak menetét."
  },
  {
    "category": "VÉTSÉGEK",
    "name": "Illegális Anyagok Gyártásának Előkészülete",
    "minFine": 45000,
    "maxFine": 72000,
    "jail": 45,
    "jailText": "45 nap",
    "code": "6(21)",
    "description": "Tilos olyan anyagok gyártására előkészületeket tenni, melyeket a törvény tilt és/vagy engedélyköteles anyag. (Gyógyszerek, kábítószer, etc.)"
  },
  {
    "category": "VÉTSÉGEK",
    "name": "Autó Lopás",
    "minFine": 20000,
    "maxFine": 32000,
    "jail": 0,
    "jailText": "-",
    "code": "6(22)",
    "description": ""
  },
  {
    "category": "VÉTSÉGEK",
    "name": "Kis Értékben Elkövetett Lopás",
    "minFine": 30000,
    "maxFine": 48000,
    "jail": 0,
    "jailText": "-",
    "code": "6(23)",
    "description": ""
  },
  {
    "category": "VÉTSÉGEK",
    "name": "Nagy Értékben Elkövetett Lopás",
    "minFine": 40000,
    "maxFine": 64000,
    "jail": 0,
    "jailText": "-",
    "code": "6(25)",
    "description": ""
  },
  {
    "category": "VÉTSÉGEK",
    "name": "Okirattal Visszaélés",
    "minFine": 45000,
    "maxFine": 72000,
    "jail": 60,
    "jailText": "60 nap",
    "code": "6(26)",
    "description": "Tilos egy vagy több közokiratot amely nem sajátja megszerezni, megsemmisíteni vagy megrongálni."
  },
  {
    "category": "VÉTSÉGEK",
    "name": "Hatósági Rendelkezés Akadályozása",
    "minFine": 45000,
    "maxFine": 72000,
    "jail": 45,
    "jailText": "45 nap",
    "code": "6(27)",
    "description": "Tilos olyan erőszakos, kihívó magatartást tanúsítani hatósági rendelkezés végrehajtása során amely akadályozhatja annak menetét."
  },
  {
    "category": "VÉTSÉGEK",
    "name": "Hatósági Rendelkezés Elleni Uszítás",
    "minFine": 57500,
    "maxFine": 92000,
    "jail": 60,
    "jailText": "60 nap",
    "code": "6(28)",
    "description": "Tilos az elrendelt hatósági rendelkezés elleni uszítás, a Department of Justice-t becsmérlő beszéd."
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Hivatali Területre Való Behatolás",
    "minFine": 15000,
    "maxFine": 24000,
    "jail": 30,
    "jailText": "30 nap",
    "code": "7(01)",
    "description": "Börtön opciónális."
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Nyomozás Hátráltatása/Akadályozása",
    "minFine": 60000,
    "maxFine": 96000,
    "jail": 60,
    "jailText": "60 nap",
    "code": "7(02)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Bűnszövetkezetben Való Részvétel",
    "minFine": 70000,
    "maxFine": 112000,
    "jail": 240,
    "jailText": "240 nap",
    "code": "7(03)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Hivatal Személy Megvesztegetése",
    "minFine": 35000,
    "maxFine": 56000,
    "jail": 45,
    "jailText": "45 nap",
    "code": "7(04)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "-",
    "minFine": 10000,
    "maxFine": 16000,
    "jail": 0,
    "jailText": "-",
    "code": "7(05)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Terrorcselekmény",
    "minFine": 50000,
    "maxFine": 80000,
    "jail": 240,
    "jailText": "240 nap",
    "code": "7(06)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Okirathamisítás",
    "minFine": 35000,
    "maxFine": 56000,
    "jail": 30,
    "jailText": "30 nap",
    "code": "7(07)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Cserbenhagyás",
    "minFine": 30000,
    "maxFine": 48000,
    "jail": 60,
    "jailText": "30-60 nap",
    "code": "7(08)",
    "description": "Tilos a közlekedési balesetben érintett felet segítségnyújtás nélkül cserbenhagyni, köteles a sofőr segítséget nyújtani a sérültnek."
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Engedélyköteles Lőfegyver(ek)",
    "minFine": 15500,
    "maxFine": 24800,
    "jail": 30,
    "jailText": "30 nap",
    "code": "7(09)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Egyéb Lőfegyver(ek)",
    "minFine": 40000,
    "maxFine": 64000,
    "jail": 75,
    "jailText": "75 nap",
    "code": "7(10)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Kézifegyver(ek)",
    "minFine": 25000,
    "maxFine": 40000,
    "jail": 60,
    "jailText": "60 nap",
    "code": "7(11)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Egyéb Lőfegyver(ek)",
    "minFine": 40000,
    "maxFine": 64000,
    "jail": 120,
    "jailText": "120 nap",
    "code": "7(12)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Illegális Alkotóelemek Birtoklása",
    "minFine": 12750,
    "maxFine": 20400,
    "jail": 30,
    "jailText": "30 nap",
    "code": "7(13)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Illegális Alkotóelemek Árusítása",
    "minFine": 13550,
    "maxFine": 21680,
    "jail": 60,
    "jailText": "60 nap",
    "code": "7(14)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Lőfegyver Gyártása",
    "minFine": 20000,
    "maxFine": 32000,
    "jail": 60,
    "jailText": "60 nap",
    "code": "7(15)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Kábítószer Gyártása",
    "minFine": 15000,
    "maxFine": 24000,
    "jail": 45,
    "jailText": "45 nap",
    "code": "7(16)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Kábítószer Birtolás Kis Tételben (15-20 darab)",
    "minFine": 15750,
    "maxFine": 25200,
    "jail": 45,
    "jailText": "45 nap",
    "code": "7(17)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Kábítószer Birtoklás Nagy Tételben (20 + darab)",
    "minFine": 25000,
    "maxFine": 40000,
    "jail": 60,
    "jailText": "60 nap",
    "code": "7(18)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Emberrablás Magányosan",
    "minFine": 30000,
    "maxFine": 48000,
    "jail": 60,
    "jailText": "60 nap",
    "code": "7(19)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Emberrablás Bűnszerveztben",
    "minFine": 50000,
    "maxFine": 80000,
    "jail": 60,
    "jailText": "60 nap",
    "code": "7(20)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Emberrablás Fegyverrel",
    "minFine": 15000,
    "maxFine": 24000,
    "jail": 60,
    "jailText": "60 nap",
    "code": "7(21)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Emberrablás Hivatali Személlyel Szemben",
    "minFine": 60000,
    "maxFine": 96000,
    "jail": 90,
    "jailText": "90 nap",
    "code": "7(22)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Rablás MAGÁNYOSAN",
    "minFine": 15750,
    "maxFine": 25200,
    "jail": 60,
    "jailText": "60 nap",
    "code": "7(23)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Rablás Fegyverrel és BŰNSZERVEZTBEN",
    "minFine": 60000,
    "maxFine": 96000,
    "jail": 90,
    "jailText": "90 nap",
    "code": "7(24)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Rablás FGYVERREL",
    "minFine": 45000,
    "maxFine": 72000,
    "jail": 90,
    "jailText": "90 nap",
    "code": "7(25)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Rablás HIVATALI SZEMÉLYT",
    "minFine": 45000,
    "maxFine": 72000,
    "jail": 90,
    "jailText": "90 nap",
    "code": "7(26)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "ATM rablás",
    "minFine": 35000,
    "maxFine": 56000,
    "jail": 90,
    "jailText": "90 nap",
    "code": "7(27)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Kifosztás MAGÁNYOSAN",
    "minFine": 35000,
    "maxFine": 56000,
    "jail": 60,
    "jailText": "60 nap",
    "code": "7(28)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Kifosztás BŰNSZERVEZTBEN",
    "minFine": 40000,
    "maxFine": 64000,
    "jail": 90,
    "jailText": "90 nap",
    "code": "7(29)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Hivatalos Személynek Való Kiadás",
    "minFine": 40000,
    "maxFine": 64000,
    "jail": 30,
    "jailText": "30 nap",
    "code": "7(30)",
    "description": "Tilos hivatalos személy személyazanosságát eltulajdonítani."
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Gyilkosság Kísérlet",
    "minFine": 60000,
    "maxFine": 96000,
    "jail": 30,
    "jailText": "30 nap",
    "code": "7(31)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Gyilkossági Kísérlet Hivatali Személlyel Szemben",
    "minFine": 75000,
    "maxFine": 120000,
    "jail": 90,
    "jailText": "90 nap",
    "code": "7(32)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Hivatali Személy Meggyilkolása",
    "minFine": 155000,
    "maxFine": 248000,
    "jail": 240,
    "jailText": "240 nap",
    "code": "7(33)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Terrorcselekmény",
    "minFine": 155000,
    "maxFine": 248000,
    "jail": 120,
    "jailText": "120 nap",
    "code": "7(34)",
    "description": "Tilos állami vagy nemzetközi szervezetet arra kényszeríteni, hogy valamit tegyen, ne tegyen vagy eltűrjön, ill. a lakosságot megfélemlíteni."
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Vesztegetés KÍNÁLÁSA",
    "minFine": 15500,
    "maxFine": 24800,
    "jail": 45,
    "jailText": "45 nap",
    "code": "7(35)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Vesztegetés ELFOGADÁSA",
    "minFine": 30000,
    "maxFine": 48000,
    "jail": 45,
    "jailText": "45 nap",
    "code": "7(36)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Prostitúció ÖNMAGÁBAN",
    "minFine": 7500,
    "maxFine": 12000,
    "jail": 30,
    "jailText": "30 nap",
    "code": "7(37)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Prostitúció MÁS SZEMÉLYRE KÉNYSZERÍTÉSE",
    "minFine": 12500,
    "maxFine": 20000,
    "jail": 60,
    "jailText": "60 nap",
    "code": "7(38)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Illegális Rendezvények SZERVEZÉSE",
    "minFine": 15000,
    "maxFine": 24000,
    "jail": 45,
    "jailText": "45 nap",
    "code": "7(39)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Határzár Tiltott Átlépése",
    "minFine": 60000,
    "maxFine": 96000,
    "jail": 60,
    "jailText": "60 nap",
    "code": "7(40)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Egyéb Csalás(ok)",
    "minFine": 18000,
    "maxFine": 28800,
    "jail": 30,
    "jailText": "30 nap",
    "code": "7(41)",
    "description": ""
  },
  {
    "category": "BŰNCSELEKMÉNYEK",
    "name": "Járműlopás",
    "minFine": 60000,
    "maxFine": 96000,
    "jail": 60,
    "jailText": "60 nap",
    "code": "7(42)",
    "description": ""
  },
  {
    "category": "RENDÉSZETI TAGOKRA VONATKOZÓ SZABÁLYSÉRTÉSEK",
    "name": "Szolgálati Kellékkel Való Visszaélés",
    "minFine": 32000,
    "maxFine": 51200,
    "jail": 60,
    "jailText": "60 Nap",
    "code": "8(01)",
    "description": ""
  },
  {
    "category": "RENDÉSZETI TAGOKRA VONATKOZÓ SZABÁLYSÉRTÉSEK",
    "name": "Korrupció",
    "minFine": 60000,
    "maxFine": 96000,
    "jail": 240,
    "jailText": "240 Nap",
    "code": "8(02)",
    "description": ""
  },
  {
    "category": "RENDÉSZETI TAGOKRA VONATKOZÓ SZABÁLYSÉRTÉSEK",
    "name": "Nyomozás Szándékos Félrevezetése",
    "minFine": 37750,
    "maxFine": 60400,
    "jail": 240,
    "jailText": "240 Nap",
    "code": "8(03)",
    "description": ""
  },
  {
    "category": "RENDÉSZETI TAGOKRA VONATKOZÓ SZABÁLYSÉRTÉSEK",
    "name": "Vesztegetés Elfogadása",
    "minFine": 24500,
    "maxFine": 39200,
    "jail": 120,
    "jailText": "120 Nap",
    "code": "8(04)",
    "description": ""
  },
  {
    "category": "RENDÉSZETI TAGOKRA VONATKOZÓ SZABÁLYSÉRTÉSEK",
    "name": "Lakosság Biztonságát Veszélyeztető Magatartás",
    "minFine": 45750,
    "maxFine": 73200,
    "jail": 60,
    "jailText": "60 Nap",
    "code": "8(05)",
    "description": ""
  },
  {
    "category": "RENDÉSZETI TAGOKRA VONATKOZÓ SZABÁLYSÉRTÉSEK",
    "name": "Szakmai Normáink Megsértése",
    "minFine": 35250,
    "maxFine": 56400,
    "jail": 30,
    "jailText": "30 Nap",
    "code": "8(06)",
    "description": ""
  },
  {
    "category": "RENDÉSZETI TAGOKRA VONATKOZÓ SZABÁLYSÉRTÉSEK",
    "name": "Hivatali Visszaélés",
    "minFine": 60000,
    "maxFine": 96000,
    "jail": 120,
    "jailText": "120 Nap",
    "code": "8(07)",
    "description": ""
  },
  {
    "category": "KÖZIGAZGATÁSA RENDJE ELLENI BŰNCSELEKMÉNYEK",
    "name": "Határzár Megrongálása",
    "minFine": 12500,
    "maxFine": 20000,
    "jail": 15,
    "jailText": "15 nap",
    "code": "9(01)",
    "description": ""
  },
  {
    "category": "KÖZIGAZGATÁSA RENDJE ELLENI BŰNCSELEKMÉNYEK",
    "name": "Embercsempészés",
    "minFine": 25500,
    "maxFine": 40800,
    "jail": 30,
    "jailText": "30 nap",
    "code": "9(02)",
    "description": ""
  },
  {
    "category": "KÖZIGAZGATÁSA RENDJE ELLENI BŰNCSELEKMÉNYEK",
    "name": "Adásvételi Esetén",
    "minFine": 50000,
    "maxFine": 80000,
    "jail": 60,
    "jailText": "60 Nap",
    "code": "9(03)",
    "description": ""
  },
  {
    "category": "KÖZIGAZGATÁSA RENDJE ELLENI BŰNCSELEKMÉNYEK",
    "name": "Cégek Esetén",
    "minFine": 50000,
    "maxFine": 80000,
    "jail": 60,
    "jailText": "60 Nap",
    "code": "9(04)",
    "description": ""
  }
];

const savedTheme = localStorage.getItem("westmta-theme") || "dark";
html.setAttribute("data-theme", savedTheme);
if (watermarkBtn) watermarkBtn.href = PERSONAL_WEBSITE_URL;

const currentPage = document.body?.dataset.page || "home";
document.querySelectorAll("[data-nav-page]").forEach((item) => {
  const isActive = item.dataset.navPage === currentPage;
  item.classList.toggle("active", isActive);
  if (isActive) item.setAttribute("aria-current", "page");
});

if (importantBoardImage && importantImageFrame) {
  importantBoardImage.addEventListener("load", () => importantImageFrame.classList.add("is-loaded"));
  importantBoardImage.addEventListener("error", () => importantImageFrame.classList.remove("is-loaded"));
  if (importantBoardImage.complete && importantBoardImage.naturalWidth > 0) importantImageFrame.classList.add("is-loaded");
}

function showToast(message, type = "success") {
  if (!toast) return;
  toast.textContent = message;
  toast.className = `toast ${type} show`;

  clearTimeout(showToast.timeoutId);
  showToast.timeoutId = setTimeout(() => {
    toast.className = "toast";
  }, 3200);
}

function setTheme(nextTheme, animate = true) {
  if (animate) {
    document.body.classList.remove("theme-switching");
    void document.body.offsetWidth;
    document.body.classList.add("theme-switching");

    clearTimeout(setTheme.animationTimeout);
    setTheme.animationTimeout = setTimeout(() => {
      document.body.classList.remove("theme-switching");
    }, 840);
  }

  html.setAttribute("data-theme", nextTheme);
  localStorage.setItem("westmta-theme", nextTheme);
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const currentTheme = html.getAttribute("data-theme");
    setTheme(currentTheme === "dark" ? "light" : "dark", true);
  });
}

function switchMainModule(targetId, shouldScroll = true) {
  const targetSection = document.getElementById(targetId);
  if (!targetSection) return;

  moduleCards.forEach((item) => item.classList.toggle("active", item.dataset.target === targetId));
  sections.forEach((section) => section.classList.toggle("active-section", section.id === targetId));

  if (workbench && shouldScroll) {
    setTimeout(() => workbench.scrollIntoView({ behavior: "smooth", block: "start" }), 90);
  }
}

moduleCards.forEach((card) => {
  card.addEventListener("click", () => {
    if (card.classList.contains("active")) return;
    switchMainModule(card.dataset.target);
  });
});

customSelects.forEach((select) => {
  const trigger = select.querySelector(".select-trigger");
  const valueLabel = select.querySelector(".select-value");
  const hiddenInput = select.querySelector("input[type='hidden']");
  const options = select.querySelectorAll(".select-options button");

  if (!trigger || !valueLabel || !hiddenInput) return;

  trigger.addEventListener("click", () => {
    const isOpen = select.classList.toggle("open");
    trigger.setAttribute("aria-expanded", String(isOpen));
  });

  options.forEach((option) => {
    option.addEventListener("click", () => {
      options.forEach((item) => item.classList.remove("selected"));
      option.classList.add("selected");
      hiddenInput.value = option.dataset.value;
      valueLabel.textContent = option.querySelector("strong")?.textContent || option.textContent.trim();
      select.classList.remove("open", "invalid");
      trigger.setAttribute("aria-expanded", "false");
    });
  });
});

document.addEventListener("click", (event) => {
  customSelects.forEach((select) => {
    if (!select.contains(event.target)) {
      select.classList.remove("open");
      select.querySelector(".select-trigger")?.setAttribute("aria-expanded", "false");
    }
  });
});

function markInvalid(inputOrWrapper, isInvalid) {
  const field = inputOrWrapper.closest(".field") || inputOrWrapper.closest(".custom-select-field");
  if (!field) return;
  field.classList.toggle("invalid", isInvalid);
}

function isValidUrl(value) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol);
  } catch {
    return false;
  }
}

function validateForm(form) {
  let isValid = true;
  const inputs = form.querySelectorAll("input[required]");

  inputs.forEach((input) => {
    let invalid = false;
    const value = String(input.value).trim();

    if (!value) invalid = true;
    if (input.type === "url" && !isValidUrl(value)) invalid = true;
    if (input.type === "number" && (Number(value) < 0 || Number.isNaN(Number(value)))) invalid = true;

    markInvalid(input, invalid);
    if (invalid) isValid = false;
  });

  const fromDate = form.querySelector("input[name='fromDate']");
  const toDate = form.querySelector("input[name='toDate']");

  if (fromDate && toDate && fromDate.value && toDate.value && toDate.value < fromDate.value) {
    markInvalid(toDate, true);
    isValid = false;
  }

  if (!isValid) {
    form.classList.remove("shake");
    void form.offsetWidth;
    form.classList.add("shake");
  }

  return isValid;
}

function getFormPayload(form, formType) {
  const data = Object.fromEntries(new FormData(form).entries());

  if (formType === "report") {
    return {
      sheet: "Jelentesek",
      type: "report",
      timestamp: new Date().toISOString(),
      officerName: data.officerName.trim(),
      reportType: data.reportType.trim(),
      evidenceUrl: data.evidenceUrl.trim(),
      amount: Number(data.amount),
      currency: "USD"
    };
  }

  return {
    sheet: "Inaktivitas",
    type: "inactivity",
    timestamp: new Date().toISOString(),
    officerName: data.officerName.trim(),
    reason: data.reason.trim(),
    fromDate: data.fromDate,
    toDate: data.toDate
  };
}

async function sendToGoogleSheets(payload) {
  // Addig demó mód fut, amíg nincs beállítva Web App URL.
  if (!GOOGLE_SCRIPT_URL) {
    console.info("Demo payload, Google Sheets URL még nincs beállítva:", payload);
    await new Promise((resolve) => setTimeout(resolve, 680));
    return { ok: true, demo: true };
  }

  await fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  return { ok: true };
}

function clearCustomSelects(form) {
  form.querySelectorAll(".custom-select-field").forEach((select) => {
    select.querySelector("input[type='hidden']").value = "";
    select.querySelector(".select-value").textContent = "Válassz típust";
    select.querySelectorAll(".select-options button").forEach((option) => option.classList.remove("selected"));
    select.classList.remove("invalid", "open");
  });
}

function setupForm(formId, formType, successText) {
  const form = document.querySelector(formId);
  if (!form) return;

  form.addEventListener("input", (event) => markInvalid(event.target, false));

  form.addEventListener("reset", () => {
    setTimeout(() => {
      form.querySelectorAll(".invalid").forEach((field) => field.classList.remove("invalid"));
      clearCustomSelects(form);
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!validateForm(form)) {
      showToast("Hiányzik valami, nézd át a piros mezőket.", "error");
      return;
    }

    const payload = getFormPayload(form, formType);
    const submitButton = form.querySelector("button[type='submit']");
    const originalText = submitButton.querySelector("span").textContent;

    form.classList.add("submitting");
    submitButton.disabled = true;
    submitButton.querySelector("span").textContent = "Küldés...";

    try {
      await sendToGoogleSheets(payload);
      showToast(successText, "success");
      form.reset();
      clearCustomSelects(form);
    } catch (error) {
      console.error(error);
      showToast("Nem ment át a küldés. API URL vagy jogosultság gebasz lesz.", "error");
    } finally {
      form.classList.remove("submitting");
      submitButton.disabled = false;
      submitButton.querySelector("span").textContent = originalText;
    }
  });
}

setupForm("#reportForm", "report", "Jelentés sikeresen előkészítve / elküldve.");
setupForm("#inactivityForm", "inactivity", "Inaktivitás jelentés sikeresen előkészítve / elküldve.");

function openBugModal() {
  if (!bugModal) return;
  bugModal.classList.add("open");
  bugModal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  if (!bugModal) return;
  bugModal.classList.remove("open");
  bugModal.setAttribute("aria-hidden", "true");
}

if (bugButton) bugButton.addEventListener("click", openBugModal);
if (closeBugModal) closeBugModal.addEventListener("click", closeModal);
if (bugModal) {
  bugModal.addEventListener("click", (event) => {
    if (event.target === bugModal) closeModal();
  });
}

function openDrawer() {
  if (!sideMenu || !drawerBackdrop || !menuButton) return;
  sideMenu.classList.add("open");
  drawerBackdrop.classList.add("open");
  sideMenu.setAttribute("aria-hidden", "false");
  drawerBackdrop.setAttribute("aria-hidden", "false");
  menuButton.setAttribute("aria-expanded", "true");
  document.body.classList.add("drawer-open");
  const activeMenuItem = sideMenu.querySelector(".drawer-tab.active") || sideMenu.querySelector(".drawer-tab");
  setTimeout(() => activeMenuItem?.focus(), 260);
}

function closeDrawer() {
  if (!sideMenu || !drawerBackdrop || !menuButton) return;
  sideMenu.classList.remove("open");
  drawerBackdrop.classList.remove("open");
  sideMenu.setAttribute("aria-hidden", "true");
  drawerBackdrop.setAttribute("aria-hidden", "true");
  menuButton.setAttribute("aria-expanded", "false");
  document.body.classList.remove("drawer-open");
}

function normalizeText(value) {
  return String(value).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function vehicleMatches(vehicle, query) {
  const haystack = normalizeText(`${vehicle.group} ${vehicle.unit} ${vehicle.vehicle} ${vehicle.chassis} ${vehicle.plate}`);
  return haystack.includes(normalizeText(query));
}

function createCell(text, className = "") {
  const cell = document.createElement("td");
  if (className) cell.className = className;
  cell.textContent = text;
  return cell;
}

function renderFleet(query = "") {
  if (!fleetTableBody) return;
  fleetTableBody.innerHTML = "";

  const trimmedQuery = query.trim();
  const filtered = trimmedQuery
    ? fleetVehicles.filter((vehicle) => vehicleMatches(vehicle, trimmedQuery))
    : fleetVehicles;

  if (fleetCount) {
    fleetCount.textContent = `${filtered.length} / ${fleetVehicles.length} jármű`;
  }

  if (!filtered.length) {
    const row = document.createElement("tr");
    row.className = "fleet-empty-row";
    const cell = document.createElement("td");
    cell.colSpan = 4;
    cell.textContent = "Nincs találat erre a keresésre.";
    row.append(cell);
    fleetTableBody.append(row);
    return;
  }

  let currentGroup = "";
  filtered.forEach((vehicle, index) => {
    if (!trimmedQuery && vehicle.group !== currentGroup) {
      currentGroup = vehicle.group;
      const groupRow = document.createElement("tr");
      groupRow.className = "fleet-group-row";
      const groupCell = document.createElement("td");
      groupCell.colSpan = 4;
      groupCell.textContent = currentGroup;
      groupRow.append(groupCell);
      fleetTableBody.append(groupRow);
    }

    const row = document.createElement("tr");
    row.style.setProperty("--row-delay", `${Math.min(index, 16) * 18}ms`);
    row.append(
      createCell(vehicle.unit, "fleet-unit"),
      createCell(vehicle.vehicle),
      createCell(vehicle.chassis, "fleet-code"),
      createCell(vehicle.plate, "fleet-plate")
    );
    fleetTableBody.append(row);
  });
}


function switchDrawerPanel(targetId) {
  const targetPanel = document.getElementById(targetId);
  if (!targetPanel) return;

  drawerTabs.forEach((tab) => {
    const isActive = tab.dataset.drawerTarget === targetId;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });

  drawerPanels.forEach((panel) => panel.classList.toggle("active", panel.id === targetId));

  closeDrawer();

  if (dataModules) {
    setTimeout(() => dataModules.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  }

  if (targetId === "drawerFleet") {
    setTimeout(() => fleetSearch?.focus({ preventScroll: true }), 620);
  }
}

drawerTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    if (tab.dataset.drawerTarget) switchDrawerPanel(tab.dataset.drawerTarget);
  });
});

if (menuButton) menuButton.addEventListener("click", openDrawer);
if (closeMenuButton) closeMenuButton.addEventListener("click", closeDrawer);
if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeDrawer);
if (fleetSearch) {
  fleetSearch.addEventListener("input", () => renderFleet(fleetSearch.value));
}
renderFleet();


const selectedPenalCodes = new Set();

function formatMoney(value) {
  return `$${Number(value || 0).toLocaleString("hu-HU")}`;
}

function formatJail(value) {
  const numericValue = Number(value || 0);
  return `${numericValue.toLocaleString("hu-HU")} perc`;
}

function penalMatches(item, query) {
  const haystack = normalizeText(`${item.category} ${item.name} ${item.code} ${item.description}`);
  return haystack.includes(normalizeText(query));
}

function renderPenalList(query = "") {
  if (!penalList) return;
  penalList.innerHTML = "";

  const trimmedQuery = query.trim();
  const filtered = trimmedQuery
    ? penalCodes.filter((item) => penalMatches(item, trimmedQuery))
    : penalCodes;

  if (penalCount) penalCount.textContent = `${filtered.length} / ${penalCodes.length} tétel`;

  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "penal-empty";
    empty.textContent = "Nincs találat erre a keresésre.";
    penalList.append(empty);
    return;
  }

  let currentCategory = "";
  filtered.forEach((item, index) => {
    if (!trimmedQuery && item.category !== currentCategory) {
      currentCategory = item.category;
      const group = document.createElement("div");
      group.className = "penal-category-row";
      group.textContent = currentCategory || "Egyéb";
      penalList.append(group);
    }

    const label = document.createElement("label");
    label.className = "penal-row";
    label.style.setProperty("--row-delay", `${Math.min(index, 18) * 16}ms`);
    label.innerHTML = `
      <input type="checkbox" value="${item.code}" ${selectedPenalCodes.has(item.code) ? "checked" : ""} />
      <span class="penal-check-ui" aria-hidden="true"></span>
      <span class="penal-row__main">
        <span class="penal-row__top"><strong>${item.name}</strong><em>${item.code}</em></span>
        <span class="penal-row__category">${item.category || "Egyéb"}</span>
        ${item.description ? `<small>${item.description}</small>` : ""}
      </span>
      <span class="penal-row__numbers">
        <b>${formatMoney(item.minFine)} - ${formatMoney(item.maxFine)}</b>
        <small>${item.jail ? formatJail(item.jail) : "Nincs jail"}</small>
      </span>
    `;

    label.querySelector("input").addEventListener("change", (event) => {
      if (event.target.checked) selectedPenalCodes.add(item.code);
      else selectedPenalCodes.delete(item.code);
      updatePenalSummary();
    });

    penalList.append(label);
  });
}

function updatePenalSummary() {
  if (!penalList) return;

  const selected = penalCodes.filter((item) => selectedPenalCodes.has(item.code));
  const minFine = selected.reduce((sum, item) => sum + Number(item.minFine || 0), 0);
  const maxFine = selected.reduce((sum, item) => sum + Number(item.maxFine || 0), 0);
  const jail = selected.reduce((sum, item) => sum + Number(item.jail || 0), 0);
  const codeText = selected.map((item) => item.code).join(" , ");

  const levelOne = Boolean(levelOneToggle?.checked);
  const fineLimit = levelOne ? 20000 : 250000;
  const jailLimit = levelOne ? 45 : 120;
  const cappedFine = Math.min(maxFine, fineLimit);
  const cappedJail = Math.min(jail, jailLimit);

  if (penalMinFine) penalMinFine.textContent = formatMoney(minFine);
  if (penalMaxFine) penalMaxFine.textContent = formatMoney(maxFine);
  if (penalJail) penalJail.textContent = formatJail(jail);
  if (penalCapped) penalCapped.textContent = `${formatMoney(cappedFine)} · ${formatJail(cappedJail)}`;
  if (penalCodeOutput) penalCodeOutput.value = codeText;

  if (selectedPenalList) {
    selectedPenalList.innerHTML = selected.length
      ? selected.map((item) => `
          <div class="selected-penal-item">
            <strong>${item.code}</strong>
            <span>${item.name}</span>
          </div>
        `).join("")
      : "<p>Nincs kiválasztott tétel.</p>";
  }

  if (penalWarning) {
    const warnings = [];
    if (maxFine > fineLimit) warnings.push(`A maximum bírság átlépi az aktív limitet: ${formatMoney(fineLimit)}.`);
    if (jail > jailLimit) warnings.push(`A jail idő átlépi az aktív limitet: ${formatJail(jailLimit)}.`);
    penalWarning.hidden = !warnings.length;
    penalWarning.innerHTML = warnings.map((warning) => `<span>${warning}</span>`).join("");
  }

  document.querySelectorAll(".penal-row input[type='checkbox']").forEach((checkbox) => {
    checkbox.checked = selectedPenalCodes.has(checkbox.value);
  });
}

if (penalSearch) {
  penalSearch.addEventListener("input", () => renderPenalList(penalSearch.value));
}

if (levelOneToggle) {
  levelOneToggle.addEventListener("change", updatePenalSummary);
}

if (clearPenalSelection) {
  clearPenalSelection.addEventListener("click", () => {
    selectedPenalCodes.clear();
    renderPenalList(penalSearch?.value || "");
    updatePenalSummary();
  });
}

if (copyPenalCodes) {
  copyPenalCodes.addEventListener("click", async () => {
    const value = penalCodeOutput?.value || "";
    if (!value) {
      showToast("Nincs mit kimásolni, előbb pipálj be pár tételt.", "error");
      return;
    }

    try {
      await navigator.clipboard.writeText(value);
      showToast("Penal code kimásolva.", "success");
    } catch {
      penalCodeOutput?.select();
      document.execCommand("copy");
      showToast("Penal code kimásolva.", "success");
    }
  });
}

renderPenalList();
updatePenalSummary();


rulesTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const targetId = tab.dataset.rulesTarget;
    rulesTabs.forEach((item) => {
      const isActive = item === tab;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-selected", String(isActive));
    });
    rulesPanels.forEach((panel) => panel.classList.toggle("active", panel.id === targetId));
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
    closeDrawer();
  }
});
