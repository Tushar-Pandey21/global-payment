/**
 * Corridor visual metadata extracted from reference deployment.
 * Maps country ISO flag code to article, currency name, and landmark photos.
 */
export interface CountryCorridorMeta {
  slug: string;
  name: string;
  the: string;
  currency: string;
  currencyName: string;
  photo1?: string;
  photo2?: string;
  cap1?: string;
  cap2?: string;
}

export const corridorMeta: Record<string, CountryCorridorMeta> = {
  "in": {
    "slug": "india",
    "name": "India",
    "the": "India",
    "currency": "INR",
    "currencyName": "Indian rupee",
    "photo1": "india-1",
    "photo2": "india-2",
    "cap1": "Laxmi Vilas Palace, Vadodara",
    "cap2": "Gateway of India, Mumbai"
  },
  "ae": {
    "slug": "uae",
    "name": "UAE",
    "the": "the UAE",
    "currency": "AED",
    "currencyName": "UAE dirham",
    "photo1": "uae-1",
    "photo2": "uae-2",
    "cap1": "Abras on Dubai Creek",
    "cap2": "Abu Dhabi from the Corniche"
  },
  "sa": {
    "slug": "saudi-arabia",
    "name": "Saudi Arabia",
    "the": "Saudi Arabia",
    "currency": "SAR",
    "currencyName": "Saudi riyal",
    "photo1": "saudi-arabia-1",
    "photo2": "saudi-arabia-2",
    "cap1": "Riyadh at dusk",
    "cap2": "Old Jeddah"
  },
  "qa": {
    "slug": "qatar",
    "name": "Qatar",
    "the": "Qatar",
    "currency": "QAR",
    "currencyName": "Qatari riyal",
    "photo1": "qatar-1",
    "photo2": "qatar-2",
    "cap1": "Dhow harbour, Doha",
    "cap2": "Souq Waqif, Doha"
  },
  "kw": {
    "slug": "kuwait",
    "name": "Kuwait",
    "the": "Kuwait",
    "currency": "KWD",
    "currencyName": "Kuwaiti dinar",
    "photo1": "kuwait-1",
    "photo2": "kuwait-2",
    "cap1": "Kuwait Towers",
    "cap2": "Souq Al-Mubarakiya, Kuwait City"
  },
  "om": {
    "slug": "oman",
    "name": "Oman",
    "the": "Oman",
    "currency": "OMR",
    "currencyName": "Omani rial",
    "photo1": "oman-1",
    "photo2": "oman-2",
    "cap1": "Muttrah Corniche, Muscat",
    "cap2": "Nizwa Fort"
  },
  "bh": {
    "slug": "bahrain",
    "name": "Bahrain",
    "the": "Bahrain",
    "currency": "BHD",
    "currencyName": "Bahraini dinar",
    "photo1": "bahrain-1",
    "photo2": "bahrain-2",
    "cap1": "Manama skyline",
    "cap2": "Bab Al Bahrain, Manama"
  },
  "ph": {
    "slug": "philippines",
    "name": "Philippines",
    "the": "the Philippines",
    "currency": "PHP",
    "currencyName": "Philippine peso",
    "photo1": "philippines-1",
    "photo2": "philippines-2",
    "cap1": "Manila Bay",
    "cap2": "Jeepneys in Manila"
  },
  "th": {
    "slug": "thailand",
    "name": "Thailand",
    "the": "Thailand",
    "currency": "THB",
    "currencyName": "Thai baht",
    "photo1": "thailand-1",
    "photo2": "thailand-1",
    "cap1": "Bangkok, Thailand",
    "cap2": "Bangkok, Thailand"
  },
  "dz": {
    "slug": "algeria",
    "name": "Algeria",
    "the": "Algeria",
    "currency": "DZD",
    "currencyName": "Algerian dinar",
    "photo1": "algeria-1",
    "photo2": "algeria-1",
    "cap1": "Algeria",
    "cap2": "Algeria"
  },
  "ao": {
    "slug": "angola",
    "name": "Angola",
    "the": "Angola",
    "currency": "AOA",
    "currencyName": "Angolan kwanza",
    "photo1": "angola-1",
    "photo2": "angola-1",
    "cap1": "Luanda, Angola",
    "cap2": "Luanda, Angola"
  },
  "bj": {
    "slug": "benin",
    "name": "Benin",
    "the": "Benin",
    "currency": "XOF",
    "currencyName": "West African CFA franc",
    "photo1": "benin-1",
    "photo2": "benin-1",
    "cap1": "Cotonou, Benin",
    "cap2": "Cotonou, Benin"
  },
  "bw": {
    "slug": "botswana",
    "name": "Botswana",
    "the": "Botswana",
    "currency": "BWP",
    "currencyName": "Botswana pula",
    "photo1": "botswana-1",
    "photo2": "botswana-1",
    "cap1": "Gaborone, Botswana",
    "cap2": "Gaborone, Botswana"
  },
  "bf": {
    "slug": "burkina-faso",
    "name": "Burkina Faso",
    "the": "Burkina Faso",
    "currency": "XOF",
    "currencyName": "West African CFA franc",
    "photo1": "burkina-faso-1",
    "photo2": "burkina-faso-1",
    "cap1": "Ouagadougou, Burkina Faso",
    "cap2": "Ouagadougou, Burkina Faso"
  },
  "bi": {
    "slug": "burundi",
    "name": "Burundi",
    "the": "Burundi",
    "currency": "BIF",
    "currencyName": "Burundian franc",
    "photo1": "burundi-1",
    "photo2": "burundi-1",
    "cap1": "Bujumbura, Burundi",
    "cap2": "Bujumbura, Burundi"
  },
  "cv": {
    "slug": "cabo-verde",
    "name": "Cabo Verde",
    "the": "Cabo Verde",
    "currency": "CVE",
    "currencyName": "Cape Verdean escudo",
    "photo1": "cabo-verde-1",
    "photo2": "cabo-verde-1",
    "cap1": "Praia, Cabo Verde",
    "cap2": "Praia, Cabo Verde"
  },
  "cm": {
    "slug": "cameroon",
    "name": "Cameroon",
    "the": "Cameroon",
    "currency": "XAF",
    "currencyName": "Central African CFA franc",
    "photo1": "cameroon-1",
    "photo2": "cameroon-1",
    "cap1": "Yaoundé, Cameroon",
    "cap2": "Yaoundé, Cameroon"
  },
  "cf": {
    "slug": "central-african-republic",
    "name": "Central African Republic",
    "the": "the Central African Republic",
    "currency": "XAF",
    "currencyName": "Central African CFA franc",
    "photo1": "central-african-republic-1",
    "photo2": "central-african-republic-1",
    "cap1": "Bangui city centre",
    "cap2": "Bangui city centre"
  },
  "td": {
    "slug": "chad",
    "name": "Chad",
    "the": "Chad",
    "currency": "XAF",
    "currencyName": "Central African CFA franc",
    "photo1": "chad-1",
    "photo2": "chad-1",
    "cap1": "N'Djamena, Chad",
    "cap2": "N'Djamena, Chad"
  },
  "km": {
    "slug": "comoros",
    "name": "Comoros",
    "the": "the Comoros",
    "currency": "KMF",
    "currencyName": "Comorian franc",
    "photo1": "comoros-1",
    "photo2": "comoros-1",
    "cap1": "Moroni, Comoros",
    "cap2": "Moroni, Comoros"
  },
  "ci": {
    "slug": "cote-d-ivoire",
    "name": "Côte d'Ivoire",
    "the": "Côte d'Ivoire",
    "currency": "XOF",
    "currencyName": "West African CFA franc",
    "photo1": "cote-d-ivoire-1",
    "photo2": "cote-d-ivoire-1",
    "cap1": "Abidjan, Côte d'Ivoire",
    "cap2": "Abidjan, Côte d'Ivoire"
  },
  "cd": {
    "slug": "dr-congo",
    "name": "DR Congo",
    "the": "the DR Congo",
    "currency": "CDF",
    "currencyName": "Congolese franc",
    "photo1": "dr-congo-1",
    "photo2": "dr-congo-1",
    "cap1": "Kinshasa, seen across the Congo River",
    "cap2": "Kinshasa, seen across the Congo River"
  },
  "dj": {
    "slug": "djibouti",
    "name": "Djibouti",
    "the": "Djibouti",
    "currency": "DJF",
    "currencyName": "Djiboutian franc",
    "photo1": "djibouti-1",
    "photo2": "djibouti-1",
    "cap1": "Place Menelik, Djibouti City",
    "cap2": "Place Menelik, Djibouti City"
  },
  "eg": {
    "slug": "egypt",
    "name": "Egypt",
    "the": "Egypt",
    "currency": "EGP",
    "currencyName": "Egyptian pound",
    "photo1": "egypt-1",
    "photo2": "egypt-2",
    "cap1": "The Nile at Cairo",
    "cap2": "Khan el-Khalili, Cairo"
  },
  "gq": {
    "slug": "equatorial-guinea",
    "name": "Equatorial Guinea",
    "the": "Equatorial Guinea",
    "currency": "XAF",
    "currencyName": "Central African CFA franc",
    "photo1": "equatorial-guinea-1",
    "photo2": "equatorial-guinea-1",
    "cap1": "Malabo, Equatorial Guinea",
    "cap2": "Malabo, Equatorial Guinea"
  },
  "er": {
    "slug": "eritrea",
    "name": "Eritrea",
    "the": "Eritrea",
    "currency": "ERN",
    "currencyName": "Eritrean nakfa",
    "photo1": "eritrea-1",
    "photo2": "eritrea-1",
    "cap1": "Asmara, Eritrea",
    "cap2": "Asmara, Eritrea"
  },
  "sz": {
    "slug": "eswatini",
    "name": "Eswatini",
    "the": "Eswatini",
    "currency": "SZL",
    "currencyName": "Swazi lilangeni",
    "photo1": "eswatini-1",
    "photo2": "eswatini-1",
    "cap1": "Mbabane, Eswatini",
    "cap2": "Mbabane, Eswatini"
  },
  "et": {
    "slug": "ethiopia",
    "name": "Ethiopia",
    "the": "Ethiopia",
    "currency": "ETB",
    "currencyName": "Ethiopian birr",
    "photo1": "ethiopia-1",
    "photo2": "ethiopia-1",
    "cap1": "Addis Ababa, Ethiopia",
    "cap2": "Addis Ababa, Ethiopia"
  },
  "ga": {
    "slug": "gabon",
    "name": "Gabon",
    "the": "Gabon",
    "currency": "XAF",
    "currencyName": "Central African CFA franc",
    "photo1": "gabon-1",
    "photo2": "gabon-1",
    "cap1": "Libreville, Gabon",
    "cap2": "Libreville, Gabon"
  },
  "gm": {
    "slug": "gambia",
    "name": "Gambia",
    "the": "the Gambia",
    "currency": "GMD",
    "currencyName": "Gambian dalasi",
    "photo1": "gambia-1",
    "photo2": "gambia-1",
    "cap1": "Banjul, Gambia",
    "cap2": "Banjul, Gambia"
  },
  "gh": {
    "slug": "ghana",
    "name": "Ghana",
    "the": "Ghana",
    "currency": "GHS",
    "currencyName": "Ghanaian cedi",
    "photo1": "ghana-1",
    "photo2": "ghana-1",
    "cap1": "Accra, Ghana",
    "cap2": "Accra, Ghana"
  },
  "gn": {
    "slug": "guinea",
    "name": "Guinea",
    "the": "Guinea",
    "currency": "GNF",
    "currencyName": "Guinean franc",
    "photo1": "guinea-1",
    "photo2": "guinea-1",
    "cap1": "Conakry, Guinea",
    "cap2": "Conakry, Guinea"
  },
  "gw": {
    "slug": "guinea-bissau",
    "name": "Guinea-Bissau",
    "the": "Guinea-Bissau",
    "currency": "XOF",
    "currencyName": "West African CFA franc",
    "photo1": "guinea-bissau-1",
    "photo2": "guinea-bissau-1",
    "cap1": "Bissau, Guinea-Bissau",
    "cap2": "Bissau, Guinea-Bissau"
  },
  "ke": {
    "slug": "kenya",
    "name": "Kenya",
    "the": "Kenya",
    "currency": "KES",
    "currencyName": "Kenyan shilling",
    "photo1": "kenya-1",
    "photo2": "kenya-2",
    "cap1": "Nairobi",
    "cap2": "Mombasa Old Town"
  },
  "ls": {
    "slug": "lesotho",
    "name": "Lesotho",
    "the": "Lesotho",
    "currency": "LSL",
    "currencyName": "Lesotho loti",
    "photo1": "lesotho-1",
    "photo2": "lesotho-1",
    "cap1": "Maseru, Lesotho",
    "cap2": "Maseru, Lesotho"
  },
  "lr": {
    "slug": "liberia",
    "name": "Liberia",
    "the": "Liberia",
    "currency": "LRD",
    "currencyName": "Liberian dollar",
    "photo1": "liberia-1",
    "photo2": "liberia-1",
    "cap1": "Monrovia, Liberia",
    "cap2": "Monrovia, Liberia"
  },
  "ly": {
    "slug": "libya",
    "name": "Libya",
    "the": "Libya",
    "currency": "LYD",
    "currencyName": "Libyan dinar",
    "photo1": "libya-1",
    "photo2": "libya-1",
    "cap1": "Tripoli, Libya",
    "cap2": "Tripoli, Libya"
  },
  "mg": {
    "slug": "madagascar",
    "name": "Madagascar",
    "the": "Madagascar",
    "currency": "MGA",
    "currencyName": "Malagasy ariary",
    "photo1": "madagascar-1",
    "photo2": "madagascar-1",
    "cap1": "Antananarivo, Madagascar",
    "cap2": "Antananarivo, Madagascar"
  },
  "mw": {
    "slug": "malawi",
    "name": "Malawi",
    "the": "Malawi",
    "currency": "MWK",
    "currencyName": "Malawian kwacha",
    "photo1": "malawi-1",
    "photo2": "malawi-1",
    "cap1": "Lilongwe airport, Malawi",
    "cap2": "Lilongwe airport, Malawi"
  },
  "ml": {
    "slug": "mali",
    "name": "Mali",
    "the": "Mali",
    "currency": "XOF",
    "currencyName": "West African CFA franc",
    "photo1": "mali-1",
    "photo2": "mali-1",
    "cap1": "Bamako, Mali",
    "cap2": "Bamako, Mali"
  },
  "mr": {
    "slug": "mauritania",
    "name": "Mauritania",
    "the": "Mauritania",
    "currency": "MRU",
    "currencyName": "Mauritanian ouguiya",
    "photo1": "mauritania-1",
    "photo2": "mauritania-1",
    "cap1": "Saudi Mosque, Nouakchott",
    "cap2": "Saudi Mosque, Nouakchott"
  },
  "mu": {
    "slug": "mauritius",
    "name": "Mauritius",
    "the": "Mauritius",
    "currency": "MUR",
    "currencyName": "Mauritian rupee",
    "photo1": "mauritius-1",
    "photo2": "mauritius-1",
    "cap1": "Port Louis waterfront",
    "cap2": "Port Louis waterfront"
  },
  "ma": {
    "slug": "morocco",
    "name": "Morocco",
    "the": "Morocco",
    "currency": "MAD",
    "currencyName": "Moroccan dirham",
    "photo1": "morocco-1",
    "photo2": "morocco-1",
    "cap1": "Casablanca, Morocco",
    "cap2": "Casablanca, Morocco"
  },
  "mz": {
    "slug": "mozambique",
    "name": "Mozambique",
    "the": "Mozambique",
    "currency": "MZN",
    "currencyName": "Mozambican metical",
    "photo1": "mozambique-1",
    "photo2": "mozambique-1",
    "cap1": "Maputo from the water",
    "cap2": "Maputo from the water"
  },
  "na": {
    "slug": "namibia",
    "name": "Namibia",
    "the": "Namibia",
    "currency": "NAD",
    "currencyName": "Namibian dollar",
    "photo1": "namibia-1",
    "photo2": "namibia-1",
    "cap1": "Windhoek, Namibia",
    "cap2": "Windhoek, Namibia"
  },
  "ne": {
    "slug": "niger",
    "name": "Niger",
    "the": "Niger",
    "currency": "XOF",
    "currencyName": "West African CFA franc",
    "photo1": "niger-1",
    "photo2": "niger-1",
    "cap1": "Dunes near Niamey, Niger",
    "cap2": "Dunes near Niamey, Niger"
  },
  "ng": {
    "slug": "nigeria",
    "name": "Nigeria",
    "the": "Nigeria",
    "currency": "NGN",
    "currencyName": "Nigerian naira",
    "photo1": "nigeria-1",
    "photo2": "nigeria-2",
    "cap1": "Lagos",
    "cap2": "Alade Market, Lagos"
  },
  "cg": {
    "slug": "republic-of-the-congo",
    "name": "Republic of the Congo",
    "the": "the Republic of the Congo",
    "currency": "XAF",
    "currencyName": "Central African CFA franc",
    "photo1": "republic-of-the-congo-1",
    "photo2": "republic-of-the-congo-1",
    "cap1": "The Congo River",
    "cap2": "The Congo River"
  },
  "rw": {
    "slug": "rwanda",
    "name": "Rwanda",
    "the": "Rwanda",
    "currency": "RWF",
    "currencyName": "Rwandan franc",
    "photo1": "rwanda-1",
    "photo2": "rwanda-1",
    "cap1": "Kigali, Rwanda",
    "cap2": "Kigali, Rwanda"
  },
  "sn": {
    "slug": "senegal",
    "name": "Senegal",
    "the": "Senegal",
    "currency": "XOF",
    "currencyName": "West African CFA franc",
    "photo1": "senegal-1",
    "photo2": "senegal-1",
    "cap1": "Dakar, Senegal",
    "cap2": "Dakar, Senegal"
  },
  "sc": {
    "slug": "seychelles",
    "name": "Seychelles",
    "the": "the Seychelles",
    "currency": "SCR",
    "currencyName": "Seychellois rupee",
    "photo1": "seychelles-1",
    "photo2": "seychelles-1",
    "cap1": "Victoria, Seychelles",
    "cap2": "Victoria, Seychelles"
  },
  "sl": {
    "slug": "sierra-leone",
    "name": "Sierra Leone",
    "the": "Sierra Leone",
    "currency": "SLE",
    "currencyName": "Sierra Leonean leone",
    "photo1": "sierra-leone-1",
    "photo2": "sierra-leone-1",
    "cap1": "Freetown, Sierra Leone",
    "cap2": "Freetown, Sierra Leone"
  },
  "so": {
    "slug": "somalia",
    "name": "Somalia",
    "the": "Somalia",
    "currency": "SOS",
    "currencyName": "Somali shilling",
    "photo1": "somalia-1",
    "photo2": "somalia-1",
    "cap1": "Mogadishu, Somalia",
    "cap2": "Mogadishu, Somalia"
  },
  "za": {
    "slug": "south-africa",
    "name": "South Africa",
    "the": "South Africa",
    "currency": "ZAR",
    "currencyName": "South African rand",
    "photo1": "south-africa-1",
    "photo2": "south-africa-2",
    "cap1": "Cape Town from above",
    "cap2": "Johannesburg at dusk"
  },
  "ss": {
    "slug": "south-sudan",
    "name": "South Sudan",
    "the": "South Sudan",
    "currency": "SSP",
    "currencyName": "South Sudanese pound",
    "photo1": "south-sudan-1",
    "photo2": "south-sudan-1",
    "cap1": "Juba, South Sudan",
    "cap2": "Juba, South Sudan"
  },
  "sd": {
    "slug": "sudan",
    "name": "Sudan",
    "the": "Sudan",
    "currency": "SDG",
    "currencyName": "Sudanese pound",
    "photo1": "sudan-1",
    "photo2": "sudan-1",
    "cap1": "Khartoum, Sudan",
    "cap2": "Khartoum, Sudan"
  },
  "st": {
    "slug": "sao-tome-and-principe",
    "name": "São Tomé and Príncipe",
    "the": "São Tomé and Príncipe",
    "currency": "STN",
    "currencyName": "São Tomé and Príncipe dobra",
    "photo1": "sao-tome-and-principe-1",
    "photo2": "sao-tome-and-principe-1",
    "cap1": "São Tomé, São Tomé and Príncipe",
    "cap2": "São Tomé, São Tomé and Príncipe"
  },
  "tz": {
    "slug": "tanzania",
    "name": "Tanzania",
    "the": "Tanzania",
    "currency": "TZS",
    "currencyName": "Tanzanian shilling",
    "photo1": "tanzania-1",
    "photo2": "tanzania-2",
    "cap1": "Dar es Salaam harbour",
    "cap2": "Kariakoo Market, Dar es Salaam"
  },
  "tg": {
    "slug": "togo",
    "name": "Togo",
    "the": "Togo",
    "currency": "XOF",
    "currencyName": "West African CFA franc",
    "photo1": "togo-1",
    "photo2": "togo-1",
    "cap1": "Lomé, Togo",
    "cap2": "Lomé, Togo"
  },
  "tn": {
    "slug": "tunisia",
    "name": "Tunisia",
    "the": "Tunisia",
    "currency": "TND",
    "currencyName": "Tunisian dinar",
    "photo1": "tunisia-1",
    "photo2": "tunisia-1",
    "cap1": "Tunis, Tunisia",
    "cap2": "Tunis, Tunisia"
  },
  "ug": {
    "slug": "uganda",
    "name": "Uganda",
    "the": "Uganda",
    "currency": "UGX",
    "currencyName": "Ugandan shilling",
    "photo1": "uganda-1",
    "photo2": "uganda-1",
    "cap1": "Kampala, Uganda",
    "cap2": "Kampala, Uganda"
  },
  "zm": {
    "slug": "zambia",
    "name": "Zambia",
    "the": "Zambia",
    "currency": "ZMW",
    "currencyName": "Zambian kwacha",
    "photo1": "zambia-1",
    "photo2": "zambia-1",
    "cap1": "Lusaka, Zambia",
    "cap2": "Lusaka, Zambia"
  },
  "zw": {
    "slug": "zimbabwe",
    "name": "Zimbabwe",
    "the": "Zimbabwe",
    "currency": "ZWG",
    "currencyName": "Zimbabwe Gold",
    "photo1": "zimbabwe-1",
    "photo2": "zimbabwe-1",
    "cap1": "Harare, Zimbabwe",
    "cap2": "Harare, Zimbabwe"
  }
};

export function getCorridorMeta(flag: string, fallbackName = ""): CountryCorridorMeta {
  if (corridorMeta[flag]) {
    return corridorMeta[flag];
  }
  return {
    slug: flag,
    name: fallbackName || flag.toUpperCase(),
    the: fallbackName || flag.toUpperCase(),
    currency: "",
    currencyName: "",
  };
}
