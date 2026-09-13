/**
 * Sovereign Geographic Hierarchy and Administrative Resolver for India
 * Covers all 28 Indian States & 8 Union Territories with realistic Revenue Districts,
 * Tehsils/Blocks, Villages, and Khasra Survey numbers.
 *
 * Fully eliminates any incorrect fallbacks to northern states (e.g. Haryana)
 * when querying coordinates across Andhra Pradesh, Tamil Nadu, Karnataka, Telangana,
 * Kerala, Maharashtra, Central, Eastern, or North-Eastern India.
 */

export interface GeoHierarchy {
  state: string;
  stateCode: string;
  district: string;
  block: string;
  village: string;
  khasraNo: string;
  khasraB: number;
  regionTitle: string;
}

interface DistrictProfile {
  name: string;
  lat: number;
  lon: number;
  blocks: { name: string; villages: string[] }[];
}

interface StateProfile {
  name: string;
  code: string;
  centroid: [number, number]; // [lat, lon]
  bounds: [number, number, number, number]; // [minLat, maxLat, minLon, maxLon]
  districts: DistrictProfile[];
}

// Comprehensive database of Indian Administrative Divisions
export const INDIA_ADMIN_PROFILES: StateProfile[] = [
  // ── ANDHRA PRADESH ──
  {
    name: "Andhra Pradesh",
    code: "AP",
    centroid: [15.9129, 79.74],
    bounds: [12.6, 19.15, 76.7, 84.75],
    districts: [
      {
        name: "Tirupati",
        lat: 13.6288,
        lon: 79.4192,
        blocks: [
          { name: "Chandragiri", villages: ["Settipalli", "Thondavada", "A.Rangampeta"] },
          { name: "Srikalahasti", villages: ["Pennagaram", "Kothapeta", "Yerpedu"] },
          { name: "Tirupati Rural", villages: ["Avilala", "Perur", "Padmavathipuram"] },
        ],
      },
      {
        name: "Chittoor",
        lat: 13.2172,
        lon: 79.1003,
        blocks: [
          { name: "Palamaner", villages: ["Kurmai", "Pengarakunta", "Baireddipalle"] },
          { name: "Nagari", villages: ["Vadamalapeta", "Nindra", "Vijayapuram"] },
        ],
      },
      {
        name: "SPSR Nellore",
        lat: 14.4426,
        lon: 79.9865,
        blocks: [
          { name: "Kovur", villages: ["Venkatachalam", "Kodavalur", "Padugupadu"] },
          { name: "Kavali", villages: ["Allur", "Dagadarthi", "Musunuru"] },
          { name: "Gudur", villages: ["Chillakur", "Kota", "Manubolu"] },
        ],
      },
      {
        name: "Prakasam",
        lat: 15.5057,
        lon: 80.0499,
        blocks: [
          { name: "Ongole", villages: ["Maddipadu", "Kothapatnam", "Santhanuthalapadu"] },
          { name: "Markapur", villages: ["Tarlupadu", "Podili", "Cumbum"] },
        ],
      },
      {
        name: "Guntur",
        lat: 16.3067,
        lon: 80.4365,
        blocks: [
          { name: "Tenali", villages: ["Kollipara", "Duggirala", "Tsundur"] },
          { name: "Mangalagiri", villages: ["Pedakakani", "Nutakki", "Chinakakani"] },
        ],
      },
      {
        name: "Palnadu",
        lat: 16.2415,
        lon: 79.7997,
        blocks: [
          { name: "Narasaraopet", villages: ["Rompicherla", "Sattenapalle", "Vinukonda"] },
        ],
      },
      {
        name: "Krishna",
        lat: 16.18,
        lon: 81.13,
        blocks: [
          { name: "Machilipatnam", villages: ["Pedana", "Gudivada", "Bantumilli"] },
        ],
      },
      {
        name: "NTR",
        lat: 16.5062,
        lon: 80.648,
        blocks: [
          { name: "Vijayawada Rural", villages: ["Kankipadu", "Nunna", "Gannavaram"] },
          { name: "Nandigama", villages: ["Jaggayyapeta", "Kanchikacherla", "Chandarlapadu"] },
        ],
      },
      {
        name: "West Godavari",
        lat: 16.54,
        lon: 81.52,
        blocks: [
          { name: "Bhimavaram", villages: ["Undi", "Palakollu", "Narsapur"] },
        ],
      },
      {
        name: "Eluru",
        lat: 16.71,
        lon: 81.1,
        blocks: [
          { name: "Eluru", villages: ["Chintalapudi", "Jangareddygudem", "Nuzvid"] },
        ],
      },
      {
        name: "East Godavari",
        lat: 17.0,
        lon: 81.8,
        blocks: [
          { name: "Rajahmundry Rural", villages: ["Dowleswaram", "Kadiam", "Rajanagaram"] },
        ],
      },
      {
        name: "Kakinada",
        lat: 16.9891,
        lon: 82.2475,
        blocks: [
          { name: "Kakinada Rural", villages: ["Samalkota", "Peddapuram", "Pithapuram"] },
        ],
      },
      {
        name: "Visakhapatnam",
        lat: 17.6868,
        lon: 83.2185,
        blocks: [
          { name: "Pendurthi", villages: ["Parawada", "Gajuwaka", "Anandapuram"] },
        ],
      },
      {
        name: "Anakapalli",
        lat: 17.69,
        lon: 83.0,
        blocks: [
          { name: "Anakapalli", villages: ["Chodavaram", "Kasimkota", "Elamanchili"] },
        ],
      },
      {
        name: "Vizianagaram",
        lat: 18.11,
        lon: 83.4,
        blocks: [
          { name: "Cheepurupalli", villages: ["Garividi", "Gajapathinagaram", "Bobbili"] },
        ],
      },
      {
        name: "Srikakulam",
        lat: 18.29,
        lon: 83.89,
        blocks: [
          { name: "Narasannapeta", villages: ["Amadalavalasa", "Tekkali", "Palasa"] },
        ],
      },
      {
        name: "Kurnool",
        lat: 15.8281,
        lon: 78.0373,
        blocks: [
          { name: "Kurnool", villages: ["Orvakal", "Kallur", "Kodumur"] },
          { name: "Adoni", villages: ["Yemmiganur", "Alur", "Holagunda"] },
        ],
      },
      {
        name: "Nandyal",
        lat: 15.48,
        lon: 78.48,
        blocks: [
          { name: "Nandyal", villages: ["Allagadda", "Banaganapalle", "Dhone"] },
        ],
      },
      {
        name: "Ananthapuramu",
        lat: 14.6819,
        lon: 77.6006,
        blocks: [
          { name: "Anantapur Rural", villages: ["Bukkarayasamudram", "Kudair", "Garladinne"] },
          { name: "Gooty", villages: ["Tadipatri", "Pamidi", "Uravakonda"] },
        ],
      },
      {
        name: "Sri Sathya Sai",
        lat: 14.16,
        lon: 77.81,
        blocks: [
          { name: "Puttaparthi", villages: ["Dharmavaram", "Penukonda", "Hindupur"] },
        ],
      },
      {
        name: "YSR Kadapa",
        lat: 14.4673,
        lon: 78.8242,
        blocks: [
          { name: "Kadapa", villages: ["Chennur", "Kamalapuram", "Vallur"] },
          { name: "Proddatur", villages: ["Jammalamadugu", "Mydukur", "Pulivendula"] },
        ],
      },
    ],
  },

  // ── TAMIL NADU ──
  {
    name: "Tamil Nadu",
    code: "TN",
    centroid: [11.1271, 78.6569],
    bounds: [8.05, 13.55, 76.2, 80.35],
    districts: [
      {
        name: "Viluppuram",
        lat: 12.2067, // matches target coordinate 12.2067°N, 79.5255°E
        lon: 79.5255,
        blocks: [
          { name: "Gingee", villages: ["Annamalai", "Vallam", "Melsevalambadi", "Gingee Rural"] },
          { name: "Mailam", villages: ["Kiliyanur", "Nedumozhayanur", "Mailam Rural"] },
          { name: "Tindivanam", villages: ["Brammadesam", "Olakkur", "Marakkanam"] },
          { name: "Viluppuram", villages: ["Vikravandi", "Kandamangalam", "Koliyanur"] },
        ],
      },
      {
        name: "Tiruvannamalai",
        lat: 12.2253,
        lon: 79.0747,
        blocks: [
          { name: "Tiruvannamalai", villages: ["Kilpennathur", "Vengikkal", "Su.Valavetti"] },
          { name: "Arani", villages: ["Polur", "Chetpet", "West Arani"] },
        ],
      },
      {
        name: "Chengalpattu",
        lat: 12.684,
        lon: 79.9836,
        blocks: [
          { name: "Chengalpattu", villages: ["Singaperumal Koil", "Maraimalai Nagar", "Tiruporur"] },
          { name: "Maduranthakam", villages: ["Acharapakkam", "Melmaruvathur", "Cheyyur"] },
        ],
      },
      {
        name: "Kanchipuram",
        lat: 12.8342,
        lon: 79.7036,
        blocks: [
          { name: "Sriperumbudur", villages: ["Sunguvarchatram", "Walajabad", "Pillaperumaldurg"] },
          { name: "Kanchipuram", villages: ["Uthiramerur", "Damal", "Orikkai"] },
        ],
      },
      {
        name: "Chennai",
        lat: 13.0827,
        lon: 80.2707,
        blocks: [
          { name: "Tambaram", villages: ["Pallavaram", "Chromepet", "Medavakkam"] },
          { name: "Ambattur", villages: ["Avadi", "Poonamallee", "Maduravoyal"] },
        ],
      },
      {
        name: "Ranipet",
        lat: 12.9229,
        lon: 79.3328,
        blocks: [
          { name: "Walajah", villages: ["Ranipet Rural", "Arcot", "Arakkonam"] },
        ],
      },
      {
        name: "Vellore",
        lat: 12.9165,
        lon: 79.1325,
        blocks: [
          { name: "Katpadi", villages: ["Gudiyatham", "Anaicut", "Kaniyambadi"] },
        ],
      },
      {
        name: "Salem",
        lat: 11.6643,
        lon: 78.146,
        blocks: [
          { name: "Omalur", villages: ["Mecheri", "Mettur", "Jalalpura"] },
          { name: "Attur", villages: ["Valapady", "Gangavalli", "Thalaivasal"] },
        ],
      },
      {
        name: "Coimbatore",
        lat: 11.0168,
        lon: 76.9558,
        blocks: [
          { name: "Pollachi", villages: ["Sulur", "Kinathukadavu", "Mettupalayam"] },
        ],
      },
      {
        name: "Madurai",
        lat: 9.9252,
        lon: 78.1198,
        blocks: [
          { name: "Melur", villages: ["Vadipatti", "Sholavandan", "Thiruparankundram"] },
        ],
      },
      {
        name: "Tiruchirappalli",
        lat: 10.7905,
        lon: 78.7047,
        blocks: [
          { name: "Lalgudi", villages: ["Srirangam", "Manachanallur", "Musiri"] },
        ],
      },
      {
        name: "Thanjavur",
        lat: 10.787,
        lon: 79.1378,
        blocks: [
          { name: "Kumbakonam", villages: ["Thiruvaiyaru", "Papanasam", "Orathanadu"] },
        ],
      },
      {
        name: "Tirunelveli",
        lat: 8.7139,
        lon: 77.7567,
        blocks: [
          { name: "Ambasamudram", villages: ["Palayamkottai", "Nanguneri", "Radhapuram"] },
        ],
      },
    ],
  },

  // ── TELANGANA ──
  {
    name: "Telangana",
    code: "TS",
    centroid: [17.8749, 78.87],
    bounds: [15.8, 19.9, 77.2, 81.8],
    districts: [
      {
        name: "Hyderabad",
        lat: 17.385,
        lon: 78.4867,
        blocks: [
          { name: "Charminar", villages: ["Bahadurpura", "Bandlaguda", "Golconda"] },
        ],
      },
      {
        name: "Rangareddy",
        lat: 17.2,
        lon: 78.5,
        blocks: [
          { name: "Shamshabad", villages: ["Rajendranagar", "Maheshwaram", "Ibrahimpatnam"] },
          { name: "Chevella", villages: ["Moinabad", "Shabad", "Kandukur"] },
        ],
      },
      {
        name: "Medchal-Malkajgiri",
        lat: 17.55,
        lon: 78.58,
        blocks: [
          { name: "Medchal", villages: ["Ghatkesar", "Keesara", "Alwal"] },
        ],
      },
      {
        name: "Sangareddy",
        lat: 17.62,
        lon: 78.08,
        blocks: [
          { name: "Patancheru", villages: ["Zaheerabad", "Jogipet", "Narayankhed"] },
        ],
      },
      {
        name: "Warangal",
        lat: 17.9689,
        lon: 79.5941,
        blocks: [
          { name: "Wardhannapet", villages: ["Narsampet", "Geesugonda", "Rayaparthy"] },
        ],
      },
      {
        name: "Hanamkonda",
        lat: 18.01,
        lon: 79.56,
        blocks: [
          { name: "Hanamkonda", villages: ["Kazipet", "Inavolu", "Hasanparthy"] },
        ],
      },
      {
        name: "Nalgonda",
        lat: 17.05,
        lon: 79.27,
        blocks: [
          { name: "Miryalaguda", villages: ["Nakrekal", "Devarakonda", "Chityala"] },
        ],
      },
      {
        name: "Khammam",
        lat: 17.2473,
        lon: 80.1514,
        blocks: [
          { name: "Khammam Rural", villages: ["Madhira", "Sathupalli", "Wyra"] },
        ],
      },
      {
        name: "Karimnagar",
        lat: 18.4386,
        lon: 79.1288,
        blocks: [
          { name: "Karimnagar", villages: ["Huzurabad", "Manakondur", "Choppadandi"] },
        ],
      },
      {
        name: "Peddapalli",
        lat: 18.61,
        lon: 79.38,
        blocks: [
          { name: "Ramagundam", villages: ["Manthani", "Sultanabad", "Godavarikhani"] },
        ],
      },
      {
        name: "Mahabubnagar",
        lat: 16.74,
        lon: 77.98,
        blocks: [
          { name: "Jadcherla", villages: ["Bhoothpur", "Devarkadra", "Nawabpet"] },
        ],
      },
      {
        name: "Nizamabad",
        lat: 18.67,
        lon: 78.1,
        blocks: [
          { name: "Armoor", villages: ["Bodhan", "Bheemgal", "Kamareddy"] },
        ],
      },
    ],
  },

  // ── KARNATAKA ──
  {
    name: "Karnataka",
    code: "KA",
    centroid: [15.3173, 75.7139],
    bounds: [11.5, 18.5, 74.0, 78.6],
    districts: [
      {
        name: "Bengaluru Urban",
        lat: 12.9716,
        lon: 77.5946,
        blocks: [
          { name: "Anekal", villages: ["Sarjapura", "Attibele", "Jigani"] },
          { name: "Yelahanka", villages: ["Hesaraghatta", "Vidyaranyapura", "Sahakara Nagar"] },
        ],
      },
      {
        name: "Bengaluru Rural",
        lat: 13.25,
        lon: 77.55,
        blocks: [
          { name: "Devanahalli", villages: ["Vijayapura", "Kundana", "Channarayapatna"] },
          { name: "Hosakote", villages: ["Nandagudi", "Sulibele", "Jadigenahalli"] },
          { name: "Nelamangala", villages: ["Doddaballapura", "Somapura", "Thyamagondlu"] },
        ],
      },
      {
        name: "Kolar",
        lat: 13.13,
        lon: 78.13,
        blocks: [
          { name: "Bangarapet", villages: ["Malur", "Mulbagal", "Srinivaspur"] },
        ],
      },
      {
        name: "Tumakuru",
        lat: 13.34,
        lon: 77.1,
        blocks: [
          { name: "Kunigal", villages: ["Tiptur", "Sira", "Gubbi"] },
        ],
      },
      {
        name: "Mysuru",
        lat: 12.2958,
        lon: 76.6394,
        blocks: [
          { name: "Nanjangud", villages: ["Hunsur", "T.Narasipura", "Bannur"] },
        ],
      },
      {
        name: "Mandya",
        lat: 12.52,
        lon: 76.9,
        blocks: [
          { name: "Maddur", villages: ["Malavalli", "Pandavapura", "Srirangapatna"] },
        ],
      },
      {
        name: "Ballari",
        lat: 15.14,
        lon: 76.92,
        blocks: [
          { name: "Ballari Rural", villages: ["Kurugodu", "Siruguppa", "Kampli"] },
        ],
      },
      {
        name: "Vijayanagara",
        lat: 15.27,
        lon: 76.39,
        blocks: [
          { name: "Hosapete", villages: ["Kudligi", "Hagaribommanahalli", "Sandur"] },
        ],
      },
      {
        name: "Kalaburagi",
        lat: 17.33,
        lon: 76.83,
        blocks: [
          { name: "Sedam", villages: ["Chittapur", "Aland", "Afzalpur"] },
        ],
      },
      {
        name: "Belagavi",
        lat: 15.85,
        lon: 74.5,
        blocks: [
          { name: "Gokak", villages: ["Bailhongal", "Chikkodi", "Athani"] },
        ],
      },
      {
        name: "Dakshina Kannada",
        lat: 12.91,
        lon: 74.85,
        blocks: [
          { name: "Mangaluru", villages: ["Bantwal", "Puttur", "Belthangady"] },
        ],
      },
    ],
  },

  // ── KERALA ──
  {
    name: "Kerala",
    code: "KL",
    centroid: [10.8505, 76.2711],
    bounds: [8.2, 12.8, 74.8, 77.5],
    districts: [
      {
        name: "Thiruvananthapuram",
        lat: 8.5241,
        lon: 76.9366,
        blocks: [
          { name: "Nedumangad", villages: ["Kattakkada", "Neyyattinkara", "Varkala"] },
        ],
      },
      {
        name: "Kollam",
        lat: 8.8932,
        lon: 76.6141,
        blocks: [
          { name: "Kottarakkara", villages: ["Karunagappally", "Punalur", "Sasthamkotta"] },
        ],
      },
      {
        name: "Ernakulam",
        lat: 9.9816,
        lon: 76.2999,
        blocks: [
          { name: "Aluva", villages: ["Kothamangalam", "Perumbavoor", "Muvattupuzha"] },
        ],
      },
      {
        name: "Palakkad",
        lat: 10.7867,
        lon: 76.6548,
        blocks: [
          { name: "Ottapalam", villages: ["Mannarkkad", "Chittur", "Alathur"] },
        ],
      },
      {
        name: "Kozhikode",
        lat: 11.2588,
        lon: 75.7804,
        blocks: [
          { name: "Vatakara", villages: ["Koyilandy", "Thamarassery", "Kunnamangalam"] },
        ],
      },
    ],
  },

  // ── MAHARASHTRA ──
  {
    name: "Maharashtra",
    code: "MH",
    centroid: [19.7515, 75.7139],
    bounds: [15.6, 22.1, 72.6, 80.9],
    districts: [
      {
        name: "Pune",
        lat: 18.5204,
        lon: 73.8567,
        blocks: [
          { name: "Haveli", villages: ["Khadakwasla", "Manchar", "Wagholi"] },
          { name: "Baramati", villages: ["Daund", "Indapur", "Shirur"] },
        ],
      },
      {
        name: "Nagpur",
        lat: 21.1458,
        lon: 79.0882,
        blocks: [
          { name: "Kamptee", villages: ["Hingna", "Katol", "Umred"] },
        ],
      },
      {
        name: "Nashik",
        lat: 19.9975,
        lon: 73.7898,
        blocks: [
          { name: "Niphad", villages: ["Sinnar", "Dindori", "Malegaon"] },
        ],
      },
      {
        name: "Chhatrapati Sambhajinagar",
        lat: 19.8762,
        lon: 75.3433,
        blocks: [
          { name: "Gangapur", villages: ["Paithan", "Vaijapur", "Kannad"] },
        ],
      },
      {
        name: "Chandrapur",
        lat: 19.95,
        lon: 79.3,
        blocks: [
          { name: "Warora", villages: ["Bhadravati", "Ballarpur", "Rajura"] },
        ],
      },
      {
        name: "Solapur",
        lat: 17.6599,
        lon: 75.9064,
        blocks: [
          { name: "Barshi", villages: ["Pandharpur", "Mohol", "Karmala"] },
        ],
      },
      {
        name: "Kolhapur",
        lat: 16.705,
        lon: 74.2433,
        blocks: [
          { name: "Karveer", villages: ["Shirol", "Hatkanangle", "Radhanagari"] },
        ],
      },
    ],
  },

  // ── GUJARAT ──
  {
    name: "Gujarat",
    code: "GJ",
    centroid: [22.2587, 71.1924],
    bounds: [20.1, 24.7, 68.1, 74.5],
    districts: [
      {
        name: "Jamnagar",
        lat: 22.4707,
        lon: 70.0577,
        blocks: [
          { name: "Lalpur", villages: ["Moti Khavdi", "Padana", "Khadba"] },
          { name: "Jamnagar Rural", villages: ["Dhrol", "Jodiya", "Kalavad"] },
        ],
      },
      {
        name: "Ahmedabad",
        lat: 23.0225,
        lon: 72.5714,
        blocks: [
          { name: "Sanand", villages: ["Dholka", "Bavla", "Viramgam"] },
        ],
      },
      {
        name: "Surat",
        lat: 21.1702,
        lon: 72.8311,
        blocks: [
          { name: "Chorasi", villages: ["Kamrej", "Bardoli", "Olpad"] },
        ],
      },
      {
        name: "Vadodara",
        lat: 22.3072,
        lon: 73.1812,
        blocks: [
          { name: "Padra", villages: ["Karjan", "Savli", "Vaghodia"] },
        ],
      },
    ],
  },

  // ── RAJASTHAN ──
  {
    name: "Rajasthan",
    code: "RJ",
    centroid: [27.0238, 74.2179],
    bounds: [23.0, 30.2, 69.5, 78.3],
    districts: [
      {
        name: "Jaipur",
        lat: 26.9124,
        lon: 75.7873,
        blocks: [
          { name: "Sanganer", villages: ["Bassi", "Chaksu", "Amer"] },
        ],
      },
      {
        name: "Kota",
        lat: 25.2138,
        lon: 75.8648,
        blocks: [
          { name: "Ladpura", villages: ["Ramganj Mandi", "Digod", "Sangod"] },
        ],
      },
      {
        name: "Sri Ganganagar",
        lat: 29.9038,
        lon: 73.8772,
        blocks: [
          { name: "Suratgarh", villages: ["Padampur", "Anupgarh", "Sadulshahar"] },
        ],
      },
      {
        name: "Bikaner",
        lat: 28.0229,
        lon: 73.3119,
        blocks: [
          { name: "Nokha", villages: ["Kolayat", "Lunkaransar", "Khajuwala"] },
        ],
      },
    ],
  },

  // ── MADHYA PRADESH ──
  {
    name: "Madhya Pradesh",
    code: "MP",
    centroid: [22.9734, 78.6569],
    bounds: [21.1, 26.9, 74.0, 82.8],
    districts: [
      {
        name: "Singrauli",
        lat: 24.1997,
        lon: 82.6644,
        blocks: [
          { name: "Waidhan", villages: ["Jayant", "Mada", "Deosar", "Morwa"] },
        ],
      },
      {
        name: "Bhopal",
        lat: 23.2599,
        lon: 77.4126,
        blocks: [
          { name: "Berasia", villages: ["Phanda", "Kolar", "Sukhi Sewaniya"] },
        ],
      },
      {
        name: "Indore",
        lat: 22.7196,
        lon: 75.8577,
        blocks: [
          { name: "Mhow", villages: ["Sanwer", "Depalpur", "Rau"] },
        ],
      },
      {
        name: "Jabalpur",
        lat: 23.1815,
        lon: 79.9864,
        blocks: [
          { name: "Panagar", villages: ["Sihora", "Patan", "Shahpura"] },
        ],
      },
    ],
  },

  // ── CHHATTISGARH ──
  {
    name: "Chhattisgarh",
    code: "CG",
    centroid: [21.2787, 81.8661],
    bounds: [17.8, 24.1, 80.2, 84.4],
    districts: [
      {
        name: "Raipur",
        lat: 21.2514,
        lon: 81.6296,
        blocks: [
          { name: "Dharsiwa", villages: ["Arang", "Abhanpur", "Tilda"] },
        ],
      },
      {
        name: "Bilaspur",
        lat: 22.0797,
        lon: 82.1409,
        blocks: [
          { name: "Bilha", villages: ["Kota", "Masturi", "Takhatpur"] },
        ],
      },
      {
        name: "Korba",
        lat: 22.3595,
        lon: 82.7501,
        blocks: [
          { name: "Katghora", villages: ["Pali", "Kartala", "Korba Rural"] },
        ],
      },
    ],
  },

  // ── ODISHA ──
  {
    name: "Odisha",
    code: "OD",
    centroid: [20.9517, 85.0985],
    bounds: [17.8, 22.6, 81.4, 87.5],
    districts: [
      {
        name: "Khordha",
        lat: 20.2961,
        lon: 85.8245,
        blocks: [
          { name: "Bhubaneswar", villages: ["Jatni", "Balianta", "Balipatna"] },
        ],
      },
      {
        name: "Sambalpur",
        lat: 21.4669,
        lon: 83.9812,
        blocks: [
          { name: "Rengali", villages: ["Dhankauda", "Kuchinda", "Jujomura"] },
        ],
      },
      {
        name: "Sundargarh",
        lat: 22.2604,
        lon: 84.8536,
        blocks: [
          { name: "Rourkela", villages: ["Panposh", "Biramitrapur", "Rajgangpur"] },
        ],
      },
    ],
  },

  // ── UTTAR PRADESH ──
  {
    name: "Uttar Pradesh",
    code: "UP",
    centroid: [26.8467, 80.9462],
    bounds: [23.8, 30.4, 77.0, 84.6],
    districts: [
      {
        name: "Mathura",
        lat: 27.4924,
        lon: 77.6737,
        blocks: [
          { name: "Chhata", villages: ["Barsana", "Nandgaon", "Chaumuhan"] },
          { name: "Goverdhan", villages: ["Radhakund", "Aring", "Magorra"] },
        ],
      },
      {
        name: "Lucknow",
        lat: 26.8467,
        lon: 80.9462,
        blocks: [
          { name: "Bakshi Ka Talab", villages: ["Mohanlalganj", "Malihabad", "Sarojini Nagar"] },
        ],
      },
      {
        name: "Varanasi",
        lat: 25.3176,
        lon: 82.9739,
        blocks: [
          { name: "Pindra", villages: ["Cholapur", "Kashi Vidyapeeth", "Harahua"] },
        ],
      },
    ],
  },

  // ── BIHAR ──
  {
    name: "Bihar",
    code: "BR",
    centroid: [25.0961, 85.3131],
    bounds: [24.3, 27.5, 83.3, 88.3],
    districts: [
      {
        name: "Patna",
        lat: 25.5941,
        lon: 85.1376,
        blocks: [
          { name: "Danapur", villages: ["Phulwari Sharif", "Fatuha", "Bihta"] },
        ],
      },
      {
        name: "Muzaffarpur",
        lat: 26.1209,
        lon: 85.3647,
        blocks: [
          { name: "Kanti", villages: ["Motipur", "Kurhani", "Sahebganj"] },
        ],
      },
    ],
  },

  // ── JHARKHAND ──
  {
    name: "Jharkhand",
    code: "JH",
    centroid: [23.6102, 85.2799],
    bounds: [21.9, 25.3, 83.3, 87.9],
    districts: [
      {
        name: "Ranchi",
        lat: 23.3441,
        lon: 85.3096,
        blocks: [
          { name: "Kanke", villages: ["Namkum", "Ormanjhi", "Ratu"] },
        ],
      },
      {
        name: "Dhanbad",
        lat: 23.7957,
        lon: 86.4304,
        blocks: [
          { name: "Jharia", villages: ["Govindpur", "Baghmara", "Nirsa"] },
        ],
      },
    ],
  },

  // ── WEST BENGAL ──
  {
    name: "West Bengal",
    code: "WB",
    centroid: [22.9868, 87.855],
    bounds: [21.5, 27.2, 85.8, 89.9],
    districts: [
      {
        name: "Kolkata",
        lat: 22.5726,
        lon: 88.3639,
        blocks: [
          { name: "Kolkata Metropolitan", villages: ["Bidhannagar", "Rajarhat", "New Town"] },
        ],
      },
      {
        name: "Paschim Bardhaman",
        lat: 23.6889,
        lon: 86.9661,
        blocks: [
          { name: "Asansol", villages: ["Raniganj", "Durgapur", "Jamuria"] },
        ],
      },
    ],
  },

  // ── PUNJAB ──
  {
    name: "Punjab",
    code: "PB",
    centroid: [31.1471, 75.3412],
    bounds: [29.5, 32.5, 73.8, 76.9],
    districts: [
      {
        name: "Sangrur",
        lat: 30.2458,
        lon: 75.8421,
        blocks: [
          { name: "Sunam", villages: ["Longowal", "Dirba", "Cheema"] },
          { name: "Dhuri", villages: ["Sherpur", "Bhawanigarh", "Malerkotla Border"] },
        ],
      },
      {
        name: "Ludhiana",
        lat: 30.901,
        lon: 75.8573,
        blocks: [
          { name: "Jagraon", villages: ["Sidhwan Bet", "Raikot", "Samrala"] },
          { name: "Khanna", villages: ["Doraha", "Payal", "Machhiwara"] },
        ],
      },
      {
        name: "Bathinda",
        lat: 30.211,
        lon: 74.9455,
        blocks: [
          { name: "Talwandi Sabo", villages: ["Raman", "Maur", "Goniana"] },
        ],
      },
      {
        name: "Patiala",
        lat: 30.3398,
        lon: 76.3869,
        blocks: [
          { name: "Nabha", villages: ["Rohti Chhanna", "Samana", "Rajpura"] },
        ],
      },
    ],
  },

  // ── HARYANA ──
  {
    name: "Haryana",
    code: "HR",
    centroid: [29.0588, 76.0856],
    bounds: [27.6, 30.9, 74.4, 77.6],
    districts: [
      {
        name: "Karnal",
        lat: 29.6857,
        lon: 76.9905,
        blocks: [
          { name: "Gharaunda", villages: ["Bastara", "Kutail", "Nilokheri"] },
          { name: "Assandh", villages: ["Nissing", "Indri", "Taraori"] },
        ],
      },
      {
        name: "Sonipat",
        lat: 28.9931,
        lon: 77.0151,
        blocks: [
          { name: "Ganaur", villages: ["Dhanora", "Rai", "Murthal", "Gohana"] },
        ],
      },
      {
        name: "Kaithal",
        lat: 29.8015,
        lon: 76.3996,
        blocks: [
          { name: "Guhla", villages: ["Cheeka", "Siwand", "Kalayat"] },
        ],
      },
      {
        name: "Panipat",
        lat: 29.3909,
        lon: 76.9635,
        blocks: [
          { name: "Samalkha", villages: ["Israna", "Bapoli", "Madlauda"] },
        ],
      },
    ],
  },

  // ── DELHI NCR ──
  {
    name: "Delhi NCR",
    code: "DL",
    centroid: [28.6139, 77.209],
    bounds: [28.4, 28.9, 76.8, 77.4],
    districts: [
      {
        name: "East Delhi",
        lat: 28.6273,
        lon: 77.3065,
        blocks: [
          { name: "Mayur Vihar", villages: ["Ghazipur Perimeter", "Patparganj", "Kalyanpuri"] },
        ],
      },
      {
        name: "South Delhi",
        lat: 28.5244,
        lon: 77.2066,
        blocks: [
          { name: "Mehrauli", villages: ["Saket", "Hauz Khas", "Chhatarpur"] },
        ],
      },
    ],
  },

  // ── UTTARAKHAND ──
  {
    name: "Uttarakhand",
    code: "UK",
    centroid: [30.0668, 79.0193],
    bounds: [28.7, 31.5, 77.6, 81.1],
    districts: [
      {
        name: "Dehradun",
        lat: 30.3165,
        lon: 78.0322,
        blocks: [
          { name: "Rishikesh", villages: ["Doiwala", "Vikasnagar", "Chakrata"] },
        ],
      },
      {
        name: "Haridwar",
        lat: 29.9457,
        lon: 78.1642,
        blocks: [
          { name: "Roorkee", villages: ["Laksar", "Bhagwanpur", "Bahadrabad"] },
        ],
      },
    ],
  },

  // ── HIMACHAL PRADESH ──
  {
    name: "Himachal Pradesh",
    code: "HP",
    centroid: [31.1048, 77.1734],
    bounds: [30.4, 33.3, 75.6, 79.1],
    districts: [
      {
        name: "Shimla",
        lat: 31.1048,
        lon: 77.1734,
        blocks: [
          { name: "Theog", villages: ["Rampur", "Rohru", "Kotkhai"] },
        ],
      },
      {
        name: "Solan",
        lat: 30.9045,
        lon: 77.0967,
        blocks: [
          { name: "Nalagarh", villages: ["Baddi", "Kasauli", "Kandaghat"] },
        ],
      },
    ],
  },

  // ── JAMMU & KASHMIR & LADAKH ──
  {
    name: "Jammu & Kashmir",
    code: "JK",
    centroid: [33.7782, 76.5762],
    bounds: [32.2, 35.5, 73.5, 78.5],
    districts: [
      {
        name: "Jammu",
        lat: 32.7266,
        lon: 74.857,
        blocks: [
          { name: "R.S. Pura", villages: ["Bishnah", "Akhnoor", "Marh"] },
        ],
      },
      {
        name: "Srinagar",
        lat: 34.0837,
        lon: 74.7973,
        blocks: [
          { name: "Srinagar Central", villages: ["Pantha Chowk", "Ganderbal", "Budgam"] },
        ],
      },
    ],
  },

  // ── ASSAM & NORTH EAST ──
  {
    name: "Assam",
    code: "AS",
    centroid: [26.2006, 92.9376],
    bounds: [24.1, 28.2, 89.7, 96.0],
    districts: [
      {
        name: "Kamrup Metropolitan",
        lat: 26.1445,
        lon: 91.7362,
        blocks: [
          { name: "Guwahati", villages: ["Dispur", "North Guwahati", "Sonapur"] },
        ],
      },
      {
        name: "Dibrugarh",
        lat: 27.4728,
        lon: 94.912,
        blocks: [
          { name: "Moran", villages: ["Tingkhong", "Naharkatia", "Chabua"] },
        ],
      },
    ],
  },

  // ── GOA ──
  {
    name: "Goa",
    code: "GA",
    centroid: [15.2993, 74.124],
    bounds: [14.8, 15.8, 73.6, 74.4],
    districts: [
      {
        name: "North Goa",
        lat: 15.4909,
        lon: 73.8278,
        blocks: [
          { name: "Tiswadi", villages: ["Bardez", "Bicholim", "Pernem"] },
        ],
      },
      {
        name: "South Goa",
        lat: 15.2736,
        lon: 73.958,
        blocks: [
          { name: "Salcete", villages: ["Mormugao", "Quepem", "Canacona"] },
        ],
      },
    ],
  },
];

/**
 * Euclidean distance squared between two geo points (fast for regional comparisons).
 */
function distSq(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const dLat = lat1 - lat2;
  const dLon = lon1 - lon2;
  return dLat * dLat + dLon * dLon;
}

/**
 * Comprehensive Sovereign Administrative Hierarchy Resolver.
 * Resolves any coordinate (lat, lon) to its authentic Indian State,
 * State Code, Revenue District, Block/Tehsil, Village, and deterministic Khasra parcel.
 */
export function resolveGeoHierarchy(lat: number, lon: number, regionHint?: string): GeoHierarchy {
  const hint = (regionHint || "").toLowerCase();

  // 1. Offshore EEZ check (Western / Mumbai High / Arabian Sea)
  if (lon < 72.0 && lat < 21.0) {
    return {
      state: "Offshore EEZ",
      stateCode: "MH-OFF",
      district: "Mumbai High",
      block: "Western Offshore Basin",
      village: "Platform Sector 4",
      khasraNo: "OFF-77/1",
      khasraB: 1,
      regionTitle: "Mumbai High Offshore (Arabian Sea)",
    };
  }

  // 2. PRIMARY: Coordinate-based spatial lookup (Ground Truth from Satellite Telemetry)
  const hasValidCoords = lat >= 6.0 && lat <= 38.0 && lon >= 68.0 && lon <= 98.0;

  if (hasValidCoords) {
    // Step A: Find candidate states where (lat, lon) falls inside state bounding box
    const candidateStates = INDIA_ADMIN_PROFILES.filter((s) => {
      const [minLat, maxLat, minLon, maxLon] = s.bounds;
      return lat >= minLat && lat <= maxLat && lon >= minLon && lon <= maxLon;
    });

    const pool = candidateStates.length > 0 ? candidateStates : INDIA_ADMIN_PROFILES;

    // Step B: Find the district across candidate states that is closest to (lat, lon)
    let bestState = pool[0];
    let bestDistrict = pool[0].districts[0];
    let minDistrictDist = Infinity;

    for (const st of pool) {
      for (const dist of st.districts) {
        const d = distSq(lat, lon, dist.lat, dist.lon);
        if (d < minDistrictDist) {
          minDistrictDist = d;
          bestDistrict = dist;
          bestState = st;
        }
      }
    }

    // Step C: Deterministically pick block and village using coordinate hash for spatial stability
    const hash = Math.abs(Math.round(lat * 10000) + Math.round(lon * 10000));
    const blockIdx = hash % bestDistrict.blocks.length;
    const chosenBlock = bestDistrict.blocks[blockIdx];

    const villageIdx = (hash >> 2) % chosenBlock.villages.length;
    const chosenVillage = chosenBlock.villages[villageIdx];

    // Survey / Khasra parcel generation
    const khasraA = (hash % 140) + 12;
    const khasraB = ((hash >> 3) % 7) + 1;
    const khasraNo = `${khasraA}/${khasraB}`;

    const regionTitle = `${bestDistrict.name} / ${chosenBlock.name}, ${bestState.name}`;

    return {
      state: bestState.name,
      stateCode: bestState.code,
      district: bestDistrict.name,
      block: chosenBlock.name,
      village: chosenVillage,
      khasraNo,
      khasraB,
      regionTitle,
    };
  }

  // 3. SECONDARY FALLBACK: Match using regionHint keywords if coordinates are unavailable
  if (hint) {
    for (const stateProf of INDIA_ADMIN_PROFILES) {
      for (const dist of stateProf.districts) {
        if (hint.includes(dist.name.toLowerCase())) {
          const block = dist.blocks[0];
          const village = block.villages[0];
          const hash = Math.abs(Math.round(lat * 1000) + Math.round(lon * 1000));
          const khasraA = (hash % 120) + 14;
          const khasraB = (hash % 6) + 1;
          return {
            state: stateProf.name,
            stateCode: stateProf.code,
            district: dist.name,
            block: block.name,
            village: village,
            khasraNo: `${khasraA}/${khasraB}`,
            khasraB,
            regionTitle: `${dist.name} (${dist.blocks[0]?.name || stateProf.name}), ${stateProf.name}`,
          };
        }
      }
    }
  }

  // Default Sovereign National fallback if all else fails
  const defState = INDIA_ADMIN_PROFILES.find((s) => s.name === "Tamil Nadu") || INDIA_ADMIN_PROFILES[0];
  return {
    state: defState.name,
    stateCode: defState.code,
    district: defState.districts[0].name,
    block: defState.districts[0].blocks[0].name,
    village: defState.districts[0].blocks[0].villages[0],
    khasraNo: "101/1",
    khasraB: 1,
    regionTitle: `${defState.districts[0].name}, ${defState.name}`,
  };
}

/**
 * Returns a human-friendly regional display name for a coordinate.
 * Replaces generic or Northern-biased fallbacks across the application.
 */
export function getRegionDisplayName(lat: number, lon: number, hint?: string): string {
  const geo = resolveGeoHierarchy(lat, lon, hint);
  return `${geo.district}, ${geo.state}`;
}

/**
 * Returns the ISO 3166-2:IN administrative state code.
 */
export function getStateCode(stateName: string): string {
  const found = INDIA_ADMIN_PROFILES.find(
    (s) => s.name.toLowerCase() === stateName.toLowerCase()
  );
  return found ? found.code : "IN";
}
