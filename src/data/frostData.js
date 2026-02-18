// =============================================================================
// SeedCal Frost Data
// Maps US zip code prefixes to USDA Hardiness Zones and frost dates.
// =============================================================================

// ---------------------------------------------------------------------------
// ZIP_TO_ZONE
// Keys are 3-digit zip code prefixes (strings). Values are USDA zones.
// Covers every prefix from "006" through "999".
// ---------------------------------------------------------------------------
export const ZIP_TO_ZONE = {
  // === Puerto Rico (006-009) — Zones 12a-13b ===
  "006": "13a",
  "007": "13a",
  "008": "12b",
  "009": "12a",

  // === New England: CT, MA, ME, NH, RI, VT (010-069) ===
  // MA (010-027)
  "010": "6a", // Springfield MA
  "011": "6a", // Springfield MA
  "012": "5b", // Pittsfield MA (Berkshires)
  "013": "5b", // Greenfield MA
  "014": "6a", // Fitchburg MA
  "015": "6a", // Worcester MA
  "016": "6a", // Worcester MA
  "017": "6b", // Framingham MA
  "018": "6b", // Woburn MA
  "019": "6b", // Lynn MA
  "020": "6b", // Boston MA
  "021": "6b", // Boston MA
  "022": "6b", // Boston MA
  "023": "6b", // Brockton MA
  "024": "6b", // Lexington MA
  "025": "7a", // Cape Cod / Buzzards Bay MA
  "026": "7a", // Cape Cod / Hyannis MA
  "027": "7a", // New Bedford MA

  // RI (028-029)
  "028": "6b", // Providence RI
  "029": "7a", // Newport RI (coastal)

  // NH (030-038)
  "030": "5b", // Manchester NH
  "031": "5b", // Manchester NH
  "032": "5a", // Concord NH
  "033": "5a", // Concord NH
  "034": "4b", // Keene NH
  "035": "4a", // Littleton NH (White Mountains)
  "036": "4b", // Charleston NH
  "037": "5a", // Claremont NH
  "038": "5b", // Portsmouth NH (coastal)

  // ME (039-049)
  "039": "5b", // Kittery ME (southern coast)
  "040": "5b", // Portland ME
  "041": "5b", // Portland ME
  "042": "5a", // Lewiston ME
  "043": "5a", // Augusta ME
  "044": "4b", // Bangor ME
  "045": "4a", // Bath ME
  "046": "4a", // Machias ME
  "047": "3b", // Houlton ME (northern)
  "048": "3b", // Rockland ME
  "049": "4b", // Waterville ME

  // VT (050-059)
  "050": "4b", // White River Junction VT
  "051": "4b", // Bellows Falls VT
  "052": "4b", // Bennington VT
  "053": "4b", // Brattleboro VT
  "054": "4a", // Burlington VT
  "055": "4a", // Johnson VT
  "056": "4a", // Montpelier VT
  "057": "4b", // Rutland VT
  "058": "4a", // St. Johnsbury VT
  "059": "4a", // Guildhall VT

  // CT (060-069)
  "060": "6b", // Hartford CT
  "061": "6b", // Hartford CT
  "062": "6b", // Willimantic CT
  "063": "6a", // New London CT
  "064": "6b", // Meriden CT
  "065": "6b", // New Haven CT
  "066": "6b", // Bridgeport CT
  "067": "6b", // Waterbury CT
  "068": "6a", // Stamford CT
  "069": "6b", // Danbury CT

  // === NJ (070-089) — Zones 6a-7b ===
  "070": "7a", // Newark NJ
  "071": "7a", // Newark NJ
  "072": "6b", // Elizabeth NJ
  "073": "6b", // Jersey City NJ
  "074": "6b", // Paterson NJ
  "075": "6b", // Paterson NJ
  "076": "6b", // Hackensack NJ
  "077": "7a", // Red Bank NJ (shore)
  "078": "6b", // Dover NJ
  "079": "6a", // Summit NJ (higher elevation)
  "080": "7a", // South Jersey / Cherry Hill
  "081": "7a", // Camden NJ
  "082": "7a", // Cherry Hill NJ
  "083": "7a", // Vineland NJ
  "084": "7a", // Atlantic City NJ
  "085": "7a", // Trenton NJ
  "086": "6b", // Trenton NJ
  "087": "7a", // Lakewood NJ (shore)
  "088": "7a", // New Brunswick NJ
  "089": "6b", // New Brunswick NJ

  // === Military / unused 090-099 — assign Northeast defaults ===
  "090": "6b",
  "091": "6b",
  "092": "6b",
  "093": "6b",
  "094": "6b",
  "095": "6b",
  "096": "6b",
  "097": "6b",
  "098": "6b",
  "099": "6b",

  // === NY (100-149) — Zones 3b-7a ===
  "100": "7a", // New York City
  "101": "7a", // New York City
  "102": "7a", // New York City
  "103": "7a", // Staten Island
  "104": "7a", // Bronx
  "105": "6b", // Westchester / Mt Vernon
  "106": "6b", // White Plains
  "107": "6b", // Yonkers
  "108": "6b", // New Rochelle
  "109": "6a", // Suffern (closer to NJ highlands)
  "110": "7b", // Queens / Long Island
  "111": "7b", // Long Island City
  "112": "7b", // Brooklyn
  "113": "7b", // Flushing
  "114": "7b", // Jamaica
  "115": "7a", // Western Nassau
  "116": "7a", // Far Rockaway / Long Island
  "117": "7a", // Hicksville / Mid Nassau
  "118": "7a", // Hicksville / Long Island
  "119": "7a", // Riverhead / Eastern Long Island
  "120": "5b", // Albany NY
  "121": "5b", // Albany NY
  "122": "5b", // Albany NY
  "123": "5b", // Schenectady NY
  "124": "6a", // Kingston NY
  "125": "6a", // Poughkeepsie NY
  "126": "6a", // Poughkeepsie NY
  "127": "5b", // Monticello NY
  "128": "5a", // Glens Falls NY
  "129": "4b", // Plattsburgh NY (Adirondacks)
  "130": "5a", // Syracuse NY
  "131": "5a", // Syracuse NY
  "132": "5a", // Syracuse NY
  "133": "5a", // Utica NY
  "134": "4b", // Utica NY (higher)
  "135": "4b", // Utica NY
  "136": "4b", // Watertown NY
  "137": "5a", // Binghamton NY
  "138": "5a", // Binghamton NY
  "139": "5a", // Binghamton NY
  "140": "6a", // Buffalo NY
  "141": "6a", // Buffalo NY
  "142": "5b", // Buffalo NY (suburbs)
  "143": "5b", // Niagara Falls NY
  "144": "6a", // Rochester NY
  "145": "5b", // Rochester NY (suburbs)
  "146": "6a", // Rochester NY
  "147": "5b", // Jamestown NY
  "148": "5a", // Elmira NY
  "149": "5b", // Elmira NY

  // === PA (150-196) — Zones 5a-7a ===
  "150": "6b", // Pittsburgh PA
  "151": "6b", // Pittsburgh PA
  "152": "6b", // Pittsburgh PA
  "153": "6a", // Washington PA
  "154": "6a", // Uniontown PA
  "155": "6a", // Bedford PA
  "156": "6a", // Greensburg PA
  "157": "6a", // Indiana PA
  "158": "5b", // DuBois PA
  "159": "5b", // Johnstown PA
  "160": "6a", // Butler PA
  "161": "6a", // New Castle PA
  "162": "5b", // Kittanning PA
  "163": "5b", // Oil City PA
  "164": "5b", // Erie PA
  "165": "6a", // Erie PA
  "166": "5b", // Altoona PA
  "167": "5b", // Bradford PA
  "168": "5b", // State College PA
  "169": "6a", // Wellsboro PA
  "170": "6b", // Harrisburg PA
  "171": "6b", // Harrisburg PA
  "172": "6b", // Chambersburg PA
  "173": "6b", // York PA
  "174": "6b", // York PA
  "175": "6b", // Lancaster PA
  "176": "6b", // Lancaster PA
  "177": "6b", // Williamsport PA
  "178": "6a", // Sunbury PA
  "179": "6b", // Reading PA / Pottstown PA
  "180": "6b", // Lehigh Valley PA
  "181": "6a", // Allentown PA
  "182": "6a", // Hazleton PA
  "183": "6a", // Stroudsburg PA (Poconos)
  "184": "5b", // Scranton PA
  "185": "6a", // Scranton PA
  "186": "5b", // Wilkes-Barre PA
  "187": "5b", // Wilkes-Barre PA
  "188": "6a", // Montrose PA
  "189": "6b", // Doylestown PA
  "190": "7a", // Philadelphia PA
  "191": "7a", // Philadelphia PA
  "192": "7a", // Philadelphia PA
  "193": "6b", // Southeastern PA
  "194": "6b", // Norristown PA
  "195": "6b", // Reading PA
  "196": "6b", // Reading PA

  // === DE (197-199) — Zones 7a-7b ===
  "197": "7a", // Wilmington DE
  "198": "7a", // Wilmington DE
  "199": "7b", // Dover / southern DE

  // === DC (200-205) — Zone 7a-7b ===
  "200": "7a", // Washington DC
  "201": "7a", // Dulles VA (DC metro)
  "202": "7a", // Washington DC
  "203": "7a", // Washington DC
  "204": "7a", // Washington DC
  "205": "7a", // Washington DC

  // === MD, VA, WV (206-269) — Zones 5b-7b ===
  // MD (206-219)
  "206": "7a", // Southern MD
  "207": "7a", // Southern MD
  "208": "7a", // Suburban MD
  "209": "7a", // Silver Spring MD
  "210": "7a", // Baltimore MD
  "211": "7a", // Baltimore MD
  "212": "7a", // Baltimore MD
  "213": "7a", // Baltimore MD (east)
  "214": "7a", // Annapolis MD
  "215": "7a", // Cumberland MD (western MD)
  "216": "6a", // Easton MD (Eastern Shore)
  "217": "6b", // Frederick MD
  "218": "6a", // Salisbury MD (Eastern Shore)
  "219": "6b", // Hagerstown MD

  // VA (220-246)
  "220": "7a", // Fairfax VA
  "221": "7a", // Fairfax VA
  "222": "7a", // Arlington VA
  "223": "7a", // Alexandria VA
  "224": "7a", // Fredericksburg VA
  "225": "7a", // Fredericksburg VA
  "226": "7a", // Winchester VA
  "227": "7a", // Culpeper VA
  "228": "7a", // Harrisonburg VA
  "229": "6b", // Charlottesville VA
  "230": "7a", // Richmond VA
  "231": "7a", // Richmond VA
  "232": "7b", // Richmond VA
  "233": "7b", // Norfolk VA
  "234": "8a", // Virginia Beach VA
  "235": "7b", // Norfolk VA
  "236": "7b", // Newport News VA
  "237": "7b", // Portsmouth VA
  "238": "7a", // Richmond VA (suburbs)
  "239": "7a", // Farmville VA
  "240": "6b", // Roanoke VA
  "241": "6b", // Roanoke VA
  "242": "6a", // Bristol VA (mountain)
  "243": "6b", // Pulaski VA
  "244": "6b", // Staunton VA
  "245": "6b", // Lynchburg VA
  "246": "6a", // Bluefield VA

  // WV (247-268)
  "247": "6a", // Bluefield WV
  "248": "6a", // Bluefield WV
  "249": "6a", // Lewisburg WV
  "250": "6b", // Charleston WV
  "251": "6b", // Charleston WV
  "252": "6b", // Charleston WV
  "253": "6b", // Charleston WV
  "254": "6a", // Martinsburg WV
  "255": "6b", // Huntington WV
  "256": "6b", // Huntington WV
  "257": "6b", // Huntington WV (suburbs)
  "258": "6a", // Beckley WV
  "259": "6a", // Beckley WV
  "260": "6a", // Wheeling WV
  "261": "6a", // Parkersburg WV
  "262": "6a", // Buckhannon WV
  "263": "6a", // Clarksburg WV
  "264": "6a", // Clarksburg WV
  "265": "6a", // Morgantown WV
  "266": "6a", // Gassaway WV
  "267": "6b", // Cumberland MD / western MD
  "268": "6b", // Petersburg WV

  // Misc unused 269
  "269": "6b",

  // === NC (270-289) — Zones 6a-8a ===
  "270": "7b", // Greensboro NC
  "271": "7b", // Winston-Salem NC
  "272": "7b", // Greensboro NC
  "273": "7b", // Greensboro NC
  "274": "7b", // Greensboro NC
  "275": "7b", // Raleigh NC
  "276": "7b", // Raleigh NC
  "277": "7b", // Durham NC
  "278": "8a", // Rocky Mount NC
  "279": "8a", // Elizabeth City NC
  "280": "7b", // Charlotte NC
  "281": "7b", // Charlotte NC
  "282": "7b", // Charlotte NC
  "283": "7b", // Fayetteville NC
  "284": "8a", // Fayetteville NC
  "285": "8a", // Kinston NC
  "286": "6b", // Hickory NC (foothills)
  "287": "6a", // Asheville NC (mountains)
  "288": "6b", // Asheville NC
  "289": "8a", // Wilmington NC (coastal)

  // === SC (290-299) — Zones 7b-9a ===
  "290": "8a", // Columbia SC
  "291": "8a", // Columbia SC
  "292": "8a", // Columbia SC
  "293": "8a", // Spartanburg SC
  "294": "8a", // Charleston SC
  "295": "9a", // Florence SC (coastal)
  "296": "7b", // Greenville SC (upstate)
  "297": "8a", // Rock Hill SC
  "298": "8b", // Hilton Head SC
  "299": "8b", // Beaufort SC

  // === GA (300-319) — Zones 7a-9a ===
  "300": "7b", // Atlanta GA (north metro)
  "301": "7b", // Atlanta GA
  "302": "8a", // Atlanta GA (south metro)
  "303": "7b", // Atlanta GA
  "304": "8a", // Swainsboro GA
  "305": "7a", // Gainesville GA (mountains)
  "306": "8a", // Athens GA
  "307": "8a", // Dalton GA
  "308": "8a", // Augusta GA
  "309": "8a", // Augusta GA
  "310": "8b", // Macon GA
  "311": "8a", // Macon GA (north)
  "312": "8a", // Macon GA
  "313": "8b", // Savannah GA
  "314": "9a", // Savannah GA (coastal)
  "315": "8b", // Waycross GA
  "316": "8b", // Valdosta GA
  "317": "8b", // Albany GA
  "318": "8a", // Columbus GA
  "319": "8a", // Columbus GA

  // === FL (320-349) — Zones 8a-11a ===
  "320": "8b", // Jacksonville FL
  "321": "9a", // Daytona Beach FL
  "322": "9a", // Jacksonville FL (metro)
  "323": "9b", // Tallahassee FL
  "324": "8b", // Panama City FL
  "325": "8b", // Pensacola FL
  "326": "9a", // Gainesville FL
  "327": "9b", // Orlando FL
  "328": "9b", // Orlando FL
  "329": "9b", // Melbourne FL
  "330": "10b", // Miami FL
  "331": "10b", // Miami FL
  "332": "10b", // Miami FL
  "333": "10b", // Ft Lauderdale FL
  "334": "10a", // West Palm Beach FL
  "335": "10a", // Tampa FL (south)
  "336": "9b", // Tampa FL
  "337": "9b", // St Petersburg FL
  "338": "10a", // Lakeland FL
  "339": "10a", // Ft Myers FL
  "340": "11a", // Key West FL (US Virgin Islands also)
  "341": "10a", // Naples FL
  "342": "9a", // Manasota FL
  "343": "9a", // Panama City FL area
  "344": "9b", // Gainesville FL
  "345": "8b", // Ocala FL
  "346": "9b", // Tampa FL
  "347": "10a", // Orlando FL (south)
  "348": "10a", // Ft Myers FL area
  "349": "11a", // Key West FL

  // === AL (350-369) — Zones 7a-8b ===
  "350": "7b", // Birmingham AL
  "351": "7b", // Birmingham AL
  "352": "7b", // Birmingham AL
  "353": "7b", // Birmingham AL (east)
  "354": "7b", // Tuscaloosa AL
  "355": "7b", // Tuscaloosa AL
  "356": "7b", // Decatur AL
  "357": "7a", // Huntsville AL
  "358": "7a", // Huntsville AL (higher elevation)
  "359": "7b", // Gadsden AL
  "360": "8a", // Montgomery AL
  "361": "8a", // Montgomery AL
  "362": "8a", // Anniston AL
  "363": "8a", // Dothan AL
  "364": "8a", // Evergreen AL
  "365": "8b", // Mobile AL
  "366": "8b", // Mobile AL
  "367": "8a", // Selma AL
  "368": "8a", // Opelika AL
  "369": "8a", // Meridian AL

  // === TN (370-385) — Zones 6a-7b ===
  "370": "7a", // Knoxville TN
  "371": "7a", // Knoxville TN
  "372": "7a", // Chattanooga TN
  "373": "7a", // Chattanooga TN
  "374": "7a", // Chattanooga TN
  "375": "7a", // Johnson City TN
  "376": "6b", // Johnson City TN (mountain)
  "377": "7a", // Knoxville TN
  "378": "7a", // Knoxville TN (east)
  "379": "7a", // Knoxville TN
  "380": "7b", // Memphis TN
  "381": "7b", // Memphis TN
  "382": "7a", // McKenzie TN
  "383": "7a", // Jackson TN
  "384": "7a", // Columbia TN
  "385": "7a", // Cookeville TN

  // === MS (386-397) — Zones 7b-9a ===
  "386": "7b", // Tupelo MS (north)
  "387": "8a", // Greenville MS
  "388": "7b", // Tupelo MS
  "389": "8a", // Grenada MS
  "390": "8a", // Jackson MS
  "391": "8a", // Jackson MS
  "392": "8a", // Jackson MS
  "393": "8a", // Meridian MS
  "394": "8b", // Hattiesburg MS
  "395": "8b", // Gulfport MS
  "396": "9a", // McComb MS (southern)
  "397": "8b", // Columbus MS

  // === Unused 398-399 ===
  "398": "8a",
  "399": "8a",

  // === KY (400-427) — Zones 6a-7a ===
  "400": "6b", // Louisville KY
  "401": "6b", // Louisville KY
  "402": "6b", // Louisville KY
  "403": "6b", // Lexington KY
  "404": "6b", // Lexington KY
  "405": "6b", // Lexington KY
  "406": "6b", // Frankfort KY
  "407": "6b", // Corbin KY
  "408": "6b", // Corbin KY
  "409": "6b", // Corbin KY
  "410": "6b", // Cincinnati OH (KY side)
  "411": "6b", // Ashland KY
  "412": "6b", // Ashland KY
  "413": "6b", // Campton KY
  "414": "6b", // Campton KY
  "415": "6b", // Pikeville KY
  "416": "6a", // Pikeville KY (mountain)
  "417": "6b", // Hazard KY
  "418": "6b", // Hazard KY
  "420": "6b", // Paducah KY
  "421": "7a", // Bowling Green KY
  "422": "6b", // Owensboro KY
  "423": "6b", // Owensboro KY
  "424": "6b", // Henderson KY
  "425": "6b", // Somerset KY
  "426": "6b", // Somerset KY
  "427": "6b", // Elizabethtown KY

  // === Unused 419, 428-429 ===
  "419": "6b",
  "428": "6b",
  "429": "6b",

  // === OH (430-458) — Zones 5b-6b ===
  "430": "6a", // Columbus OH
  "431": "6a", // Columbus OH
  "432": "6a", // Columbus OH
  "433": "6a", // Columbus OH
  "434": "5b", // Toledo OH
  "435": "6a", // Toledo OH
  "436": "5b", // Toledo OH
  "437": "5b", // Zanesville OH
  "438": "5b", // Zanesville OH
  "439": "6a", // Steubenville OH
  "440": "6a", // Cleveland OH
  "441": "6a", // Cleveland OH
  "442": "5b", // Akron OH
  "443": "6a", // Akron OH
  "444": "6a", // Youngstown OH
  "445": "6a", // Youngstown OH
  "446": "6a", // Canton OH
  "447": "5b", // Canton OH
  "448": "5b", // Mansfield OH
  "449": "5b", // Mansfield OH
  "450": "6b", // Cincinnati OH
  "451": "6b", // Cincinnati OH
  "452": "6b", // Cincinnati OH
  "453": "6a", // Dayton OH
  "454": "6a", // Dayton OH
  "455": "6a", // Springfield OH
  "456": "6a", // Chillicothe OH
  "457": "6a", // Athens OH
  "458": "6a", // Lima OH

  // === Unused 459 ===
  "459": "6a",

  // === IN (460-479) — Zones 5b-6b ===
  "460": "5b", // Indianapolis IN
  "461": "5b", // Indianapolis IN
  "462": "6a", // Indianapolis IN
  "463": "5b", // Gary IN
  "464": "5b", // Gary IN
  "465": "5b", // South Bend IN
  "466": "5b", // South Bend IN
  "467": "5b", // Fort Wayne IN
  "468": "5b", // Fort Wayne IN
  "469": "5b", // Kokomo IN
  "470": "6a", // Cincinnati area (IN side)
  "471": "6a", // New Albany IN
  "472": "6b", // Evansville IN
  "473": "6a", // Muncie IN
  "474": "6a", // Bloomington IN
  "475": "6a", // Washington IN
  "476": "6a", // Terre Haute IN
  "477": "6a", // Terre Haute IN
  "478": "5b", // Terre Haute IN (north)
  "479": "5b", // Lafayette IN

  // === MI (480-499) — Zones 4a-6b ===
  "480": "6a", // Detroit MI (Royal Oak)
  "481": "6b", // Detroit MI
  "482": "6a", // Detroit MI
  "483": "6a", // Detroit MI (Royal Oak)
  "484": "5b", // Flint MI
  "485": "5b", // Flint MI
  "486": "5b", // Saginaw MI
  "487": "5b", // Saginaw MI
  "488": "5b", // Lansing MI
  "489": "5b", // Lansing MI
  "490": "6a", // Kalamazoo MI
  "491": "5b", // Kalamazoo MI
  "492": "6a", // Jackson MI
  "493": "5b", // Grand Rapids MI
  "494": "5b", // Muskegon MI
  "495": "5b", // Grand Rapids MI
  "496": "5b", // Traverse City MI
  "497": "5a", // Gaylord MI
  "498": "4b", // Iron Mountain MI (UP)
  "499": "4a", // Iron Mountain MI (UP north)

  // === IA (500-528) — Zones 4a-5b ===
  "500": "5a", // Des Moines IA
  "501": "5a", // Des Moines IA
  "502": "5a", // Des Moines IA
  "503": "5a", // Des Moines IA
  "504": "4b", // Mason City IA
  "505": "4b", // Fort Dodge IA
  "506": "5a", // Waterloo IA
  "507": "5a", // Waterloo IA
  "508": "5a", // Creston IA
  "509": "5a", // Des Moines IA
  "510": "5a", // Sioux City IA
  "511": "5a", // Sioux City IA
  "512": "5a", // Sheldon IA
  "513": "5a", // Spencer IA
  "514": "5a", // Carroll IA
  "515": "5a", // Omaha metro (Council Bluffs IA)
  "516": "5a", // Shenandoah IA
  "520": "5a", // Dubuque IA
  "521": "4b", // Decorah IA
  "522": "5a", // Cedar Rapids IA
  "523": "5a", // Cedar Rapids IA
  "524": "5a", // Cedar Rapids IA
  "525": "5b", // Ottumwa IA
  "526": "5b", // Burlington IA
  "527": "5a", // Rock Island (IA side - Davenport)
  "528": "5a", // Davenport IA

  // Unused 517-519, 529
  "517": "5a",
  "518": "5a",
  "519": "5a",
  "529": "5a",

  // === WI (530-549) — Zones 3a-5b ===
  "530": "5a", // Milwaukee WI
  "531": "5b", // Milwaukee WI
  "532": "5b", // Milwaukee WI
  "534": "5a", // Racine WI
  "535": "5a", // Madison WI
  "536": "5a", // Madison WI
  "537": "4b", // Madison WI (suburbs)
  "538": "4b", // Baraboo WI
  "539": "4b", // Portage WI
  "540": "4a", // St. Paul (WI side - River Falls)
  "541": "4a", // Green Bay WI
  "542": "4a", // Green Bay WI
  "543": "4b", // Green Bay WI
  "544": "4a", // Wausau WI
  "545": "3b", // Rhinelander WI
  "546": "4a", // La Crosse WI
  "547": "4b", // Eau Claire WI
  "548": "3b", // Spooner WI
  "549": "3a", // Oshkosh WI

  // Unused 533
  "533": "5b",

  // === MN (550-567) — Zones 3a-4b ===
  "550": "4b", // Minneapolis-St Paul MN
  "551": "4b", // St Paul MN
  "553": "4b", // Minneapolis MN
  "554": "4b", // Minneapolis MN
  "555": "4b", // Minneapolis MN
  "556": "4a", // Duluth MN
  "557": "4a", // Duluth MN
  "558": "3b", // Duluth MN (north)
  "559": "4a", // Rochester MN
  "560": "4a", // Mankato MN
  "561": "4a", // Windom MN
  "562": "4a", // Willmar MN
  "563": "4a", // St Cloud MN
  "564": "3b", // Brainerd MN
  "565": "3b", // Detroit Lakes MN
  "566": "3a", // Bemidji MN
  "567": "3a", // Thief River Falls MN
  "568": "3b", // Moorhead MN area
  "569": "3b", // Moorhead MN area

  // Unused 552
  "552": "4b",

  // === SD (570-577) — Zones 3b-5a ===
  "570": "4b", // Sioux Falls SD
  "571": "4b", // Sioux Falls SD
  "572": "4a", // Watertown SD
  "573": "4a", // Mitchell SD
  "574": "4a", // Aberdeen SD
  "575": "4a", // Pierre SD
  "576": "4a", // Mobridge SD
  "577": "4b", // Rapid City SD

  // === Unused 578-579 ===
  "578": "4a",
  "579": "4a",

  // === ND (580-588) — Zones 3a-4b ===
  "580": "4a", // Fargo ND
  "581": "4a", // Fargo ND
  "582": "3b", // Grand Forks ND
  "583": "3b", // Devils Lake ND
  "584": "3b", // Jamestown ND
  "585": "4a", // Bismarck ND
  "586": "3b", // Dickinson ND
  "587": "3b", // Minot ND
  "588": "3a", // Williston ND

  // === Unused 589 ===
  "589": "3b",

  // === MT (590-599) — Zones 3a-5b ===
  "590": "4b", // Billings MT
  "591": "4b", // Billings MT
  "592": "4a", // Wolf Point MT
  "593": "4a", // Miles City MT
  "594": "4b", // Great Falls MT
  "595": "4a", // Havre MT
  "596": "4b", // Helena MT
  "597": "4b", // Butte MT
  "598": "5a", // Missoula MT
  "599": "5b", // Kalispell MT

  // === IL (600-629) — Zones 5a-6b ===
  "600": "5b", // Chicago IL (north suburbs)
  "601": "6a", // Chicago IL (near north)
  "602": "6a", // Evanston IL
  "603": "6a", // Oak Park IL
  "604": "5b", // Aurora IL
  "605": "5b", // Aurora IL
  "606": "6a", // Chicago IL
  "607": "5b", // Elmhurst IL
  "608": "5b", // Kankakee IL
  "609": "5b", // Kankakee IL
  "610": "5b", // Rockford IL
  "611": "5b", // Rockford IL
  "612": "5b", // Rock Island IL
  "613": "5b", // La Salle IL
  "614": "5b", // Galesburg IL
  "615": "5b", // Peoria IL
  "616": "5b", // Peoria IL
  "617": "5b", // Bloomington IL
  "618": "5b", // Champaign IL
  "619": "5b", // Champaign IL
  "620": "6a", // East St Louis IL
  "621": "5b", // Quincy IL
  "622": "6a", // East St Louis IL
  "623": "6a", // Quincy IL
  "624": "6a", // Effingham IL
  "625": "5b", // Springfield IL
  "626": "5b", // Springfield IL
  "627": "6a", // Springfield IL (south)
  "628": "6b", // Centralia IL
  "629": "6b", // Carbondale IL

  // === MO (630-658) — Zones 5b-7a ===
  "630": "6b", // St Louis MO
  "631": "6b", // St Louis MO
  "633": "6b", // St Louis MO
  "634": "6b", // Hannibal MO
  "635": "6a", // Kirksville MO
  "636": "6a", // Flat River MO
  "637": "6b", // Cape Girardeau MO
  "638": "6b", // Cape Girardeau MO
  "639": "6b", // Poplar Bluff MO
  "640": "6a", // Kansas City MO
  "641": "6a", // Kansas City MO
  "644": "6a", // St Joseph MO
  "645": "6a", // St Joseph MO
  "646": "5b", // Chillicothe MO
  "647": "6a", // Harrisonville MO
  "648": "6a", // Joplin MO
  "649": "6a", // Kansas City MO
  "650": "6a", // Jefferson City MO
  "651": "6a", // Jefferson City MO
  "652": "6a", // Columbia MO
  "653": "6b", // Sedalia MO
  "654": "6b", // Rolla MO
  "655": "6b", // Springfield MO
  "656": "6b", // Springfield MO
  "657": "6b", // Springfield MO
  "658": "7a", // Springfield MO (south)

  // Unused 632, 642-643, 659
  "632": "6b",
  "642": "6a",
  "643": "6a",
  "659": "6b",

  // === KS (660-679) — Zones 5b-6b ===
  "660": "6a", // Kansas City KS
  "661": "6a", // Kansas City KS
  "662": "6a", // Shawnee Mission KS
  "664": "6a", // Topeka KS
  "665": "6a", // Topeka KS
  "666": "6a", // Topeka KS
  "667": "6a", // Fort Scott KS
  "668": "6a", // Emporia KS
  "669": "5b", // Belleville KS
  "670": "6a", // Wichita KS
  "671": "6a", // Wichita KS
  "672": "6a", // Independence KS
  "673": "6a", // Independence KS
  "674": "6a", // Salina KS
  "675": "6a", // Hutchinson KS
  "676": "6a", // Hays KS
  "677": "6b", // Colby KS
  "678": "6a", // Dodge City KS
  "679": "6b", // Liberal KS

  // Unused 663
  "663": "6a",

  // === NE (680-693) — Zones 4a-5b ===
  "680": "5a", // Omaha NE
  "681": "5a", // Omaha NE
  "683": "5a", // Lincoln NE
  "684": "5a", // Lincoln NE
  "685": "5a", // Lincoln NE
  "686": "5a", // Columbus NE
  "687": "5a", // Norfolk NE
  "688": "5a", // Grand Island NE
  "689": "5a", // Hastings NE
  "690": "5a", // McCook NE
  "691": "5a", // North Platte NE
  "692": "4b", // Valentine NE
  "693": "4b", // Alliance NE

  // Unused 682, 694-699
  "682": "5a",
  "694": "5a",
  "695": "5a",
  "696": "5a",
  "697": "5a",
  "698": "5a",
  "699": "5a",

  // === LA (700-714) — Zones 8a-9b ===
  "700": "9a", // New Orleans LA
  "701": "9a", // New Orleans LA
  "703": "9b", // Thibodaux LA (coastal)
  "704": "9a", // Hammond LA
  "705": "8b", // Lafayette LA
  "706": "8b", // Lake Charles LA
  "707": "8a", // Baton Rouge LA
  "708": "8b", // Baton Rouge LA
  "710": "8a", // Shreveport LA
  "711": "8a", // Shreveport LA
  "712": "8a", // Monroe LA
  "713": "8a", // Alexandria LA
  "714": "8a", // Alexandria LA

  // Unused 702, 709, 715
  "702": "9a",
  "709": "8b",
  "715": "8a",

  // === AR (716-729) — Zones 6b-8a ===
  "716": "7b", // Pine Bluff AR
  "717": "7b", // Camden AR
  "718": "8a", // Texarkana AR
  "719": "7b", // Hot Springs AR
  "720": "7b", // Little Rock AR
  "721": "7b", // Little Rock AR
  "722": "7a", // Little Rock AR (north)
  "723": "7b", // West Memphis AR
  "724": "7a", // Jonesboro AR
  "725": "7a", // Batesville AR
  "726": "6b", // Harrison AR (Ozarks)
  "727": "6b", // Fayetteville AR (Ozarks)
  "728": "7a", // Russellville AR
  "729": "7b", // Fort Smith AR

  // === OK (730-749) — Zones 6b-7b ===
  "730": "7b", // Oklahoma City OK
  "731": "7b", // Oklahoma City OK
  "734": "7a", // Ardmore OK
  "735": "7a", // Lawton OK
  "736": "7a", // Clinton OK
  "737": "7a", // Enid OK
  "738": "7a", // Woodward OK
  "739": "6b", // Guymon OK (panhandle)
  "740": "7a", // Tulsa OK
  "741": "7a", // Tulsa OK
  "743": "7a", // Miami OK
  "744": "7a", // Muskogee OK
  "745": "7a", // McAlester OK
  "746": "7b", // Ponca City OK
  "747": "7a", // Durant OK
  "748": "7a", // Shawnee OK
  "749": "7b", // Poteau OK

  // Unused 732-733, 742
  "732": "7b",
  "733": "7a",
  "742": "7a",

  // === TX (750-799) — Zones 6b-10a ===
  "750": "8a", // Dallas TX (north)
  "751": "8a", // Dallas TX
  "752": "8a", // Dallas TX
  "753": "8a", // Dallas TX (east)
  "754": "8a", // Greenville TX
  "755": "8a", // Texarkana TX
  "756": "8a", // Longview TX
  "757": "8a", // Tyler TX
  "758": "8b", // Palestine TX
  "759": "8a", // Lufkin TX
  "760": "8a", // Fort Worth TX
  "761": "8a", // Fort Worth TX
  "762": "8a", // Denton TX
  "763": "8a", // Wichita Falls TX
  "764": "7b", // Wichita Falls TX (north)
  "765": "8a", // Waco TX
  "766": "8a", // Waco TX
  "767": "8a", // Waco TX (suburbs)
  "768": "7b", // Abilene TX
  "769": "7b", // Midland TX (west)
  "770": "9a", // Houston TX
  "771": "9a", // Houston TX
  "772": "9a", // Houston TX
  "773": "9a", // Huntsville TX
  "774": "9a", // Wharton TX
  "775": "9a", // Galveston TX
  "776": "8b", // Beaumont TX
  "777": "9a", // Beaumont TX
  "778": "8b", // Bryan TX
  "779": "8b", // Victoria TX
  "780": "8b", // San Antonio TX
  "781": "8b", // San Antonio TX
  "782": "8b", // San Antonio TX
  "783": "8b", // Corpus Christi TX
  "784": "9a", // Corpus Christi TX (south)
  "785": "9a", // McAllen TX
  "786": "9b", // Austin TX
  "787": "8b", // Austin TX
  "788": "8b", // Uvalde TX
  "789": "8a", // Giddings TX
  "790": "7b", // Amarillo TX (panhandle)
  "791": "7a", // Amarillo TX
  "792": "7b", // Childress TX
  "793": "7b", // Lubbock TX
  "794": "7b", // Lubbock TX
  "795": "7b", // Abilene TX
  "796": "8a", // Abilene TX (south)
  "797": "7b", // Midland TX
  "798": "8a", // El Paso TX
  "799": "8a", // El Paso TX

  // === CO (800-816) — Zones 3a-6b ===
  "800": "5b", // Denver CO
  "801": "5b", // Denver CO
  "802": "5b", // Denver CO
  "803": "5a", // Boulder CO
  "804": "5a", // Denver CO (north suburbs)
  "805": "5b", // Longmont CO
  "806": "5a", // Fort Collins CO
  "807": "4b", // Fort Collins CO (mountains)
  "808": "5b", // Colorado Springs CO
  "809": "5a", // Colorado Springs CO
  "810": "5b", // Pueblo CO
  "811": "4b", // Alamosa CO (San Luis Valley)
  "812": "4b", // Salida CO
  "813": "4a", // Durango CO
  "814": "5b", // Grand Junction CO
  "815": "5a", // Grand Junction CO
  "816": "4b", // Glenwood Springs CO

  // Unused 817-819
  "817": "4b",
  "818": "5a",
  "819": "5a",

  // === WY (820-831) — Zones 3a-5b ===
  "820": "5a", // Cheyenne WY
  "821": "4b", // Yellowstone WY
  "822": "4b", // Wheatland WY
  "823": "4a", // Rawlins WY
  "824": "4a", // Worland WY
  "825": "4b", // Riverton WY
  "826": "4b", // Casper WY
  "827": "4a", // Gillette WY
  "828": "4a", // Sheridan WY
  "829": "4b", // Rock Springs WY
  "830": "4b", // Rock Springs WY
  "831": "4b", // Rock Springs WY

  // === ID (832-838) — Zones 3b-7a ===
  "832": "6b", // Pocatello ID
  "833": "5b", // Twin Falls ID
  "834": "5b", // Pocatello ID
  "835": "7a", // Lewiston ID (low river valley)
  "836": "5b", // Boise ID
  "837": "6b", // Boise ID
  "838": "5a", // Spokane ID border

  // Unused 839
  "839": "5b",

  // === UT (840-847) — Zones 4a-7b ===
  "840": "7a", // Salt Lake City UT
  "841": "6b", // Salt Lake City UT
  "842": "6b", // Ogden UT
  "843": "6a", // Logan UT
  "844": "6b", // Ogden UT
  "845": "6a", // Provo UT
  "846": "5b", // Provo UT (canyon)
  "847": "5a", // Vernal UT

  // Unused 848-849
  "848": "5b",
  "849": "5b",

  // === AZ (850-865) — Zones 5a-10b ===
  "850": "9b", // Phoenix AZ
  "851": "9b", // Phoenix AZ
  "852": "9b", // Phoenix AZ (metro)
  "853": "9b", // Phoenix AZ (east)
  "854": "10a", // Phoenix AZ (south)
  "855": "9a", // Globe AZ
  "856": "9b", // Tucson AZ
  "857": "9a", // Tucson AZ (mountain fringe)
  "858": "10a", // Yuma AZ (low desert)
  "859": "9a", // Show Low AZ
  "860": "6a", // Flagstaff AZ (high altitude)
  "861": "5a", // Flagstaff AZ (higher)
  "862": "9a", // Scottsdale AZ
  "863": "10b", // Yuma AZ (southwest corner)
  "864": "8a", // Kingman AZ
  "865": "8a", // Prescott AZ

  // Unused 866-869
  "866": "8b",
  "867": "8a",
  "868": "9a",
  "869": "9a",

  // === NM (870-884) — Zones 4b-8a ===
  "870": "7a", // Albuquerque NM
  "871": "7a", // Albuquerque NM
  "872": "7a", // Albuquerque NM
  "873": "6b", // Gallup NM
  "874": "6a", // Farmington NM
  "875": "6b", // Santa Fe NM
  "876": "5a", // Santa Fe NM (higher elevation)
  "877": "7a", // Las Vegas NM
  "878": "7b", // Socorro NM
  "879": "7b", // Truth or Consequences NM
  "880": "8a", // Las Cruces NM
  "881": "7b", // Clovis NM
  "882": "7a", // Roswell NM
  "883": "7b", // Carlsbad NM
  "884": "7b", // Tucumcari NM

  // Unused 885-888
  "885": "7b",
  "886": "7b",
  "887": "7a",
  "888": "7b",

  // === NV (889-898) — Zones 4a-9b ===
  "889": "9a", // Las Vegas NV
  "890": "9a", // Las Vegas NV
  "891": "9b", // Las Vegas NV (south)
  "893": "7a", // Ely NV
  "894": "6b", // Reno NV
  "895": "7a", // Reno NV
  "896": "5b", // NV (mountain area)
  "897": "6b", // Carson City NV
  "898": "7a", // Elko NV

  // Unused 892, 899
  "892": "9a",
  "899": "7a",

  // === CA (900-961) — Zones 5a-11a ===
  "900": "10b", // Los Angeles CA
  "901": "10a", // Los Angeles CA
  "902": "10b", // Inglewood CA
  "903": "10a", // Inglewood CA
  "904": "10a", // Santa Monica CA
  "905": "10a", // Torrance CA
  "906": "10a", // Whittier CA
  "907": "10a", // Burbank CA
  "908": "10a", // Long Beach CA
  "910": "9b", // Pasadena CA
  "911": "10a", // Pasadena CA
  "912": "10a", // Glendale CA
  "913": "10a", // Van Nuys CA
  "914": "9b", // Van Nuys CA
  "915": "9b", // Lancaster CA (high desert)
  "916": "9a", // North Hollywood CA
  "917": "10a", // Alhambra CA
  "918": "10a", // Arcadia CA
  "919": "10a", // San Diego CA (north)
  "920": "10b", // San Diego CA
  "921": "10b", // San Diego CA
  "922": "10a", // Indio CA (inland desert)
  "923": "10a", // San Bernardino CA
  "924": "9b", // San Bernardino CA
  "925": "10a", // Riverside CA
  "926": "10a", // Santa Ana CA
  "927": "10a", // Santa Ana CA
  "928": "10a", // Anaheim CA
  "929": "10a", // Palms Springs area
  "930": "9b", // Oxnard CA
  "931": "9b", // Santa Barbara CA
  "932": "9b", // Bakersfield CA (central valley)
  "933": "9a", // Bakersfield CA
  "934": "10a", // Santa Barbara CA (coast)
  "935": "8b", // Mojave CA
  "936": "9b", // Fresno CA
  "937": "9b", // Fresno CA
  "938": "9a", // Fresno CA (east/foothill)
  "939": "9b", // Salinas CA
  "940": "10a", // San Francisco CA
  "941": "10a", // San Francisco CA
  "942": "10a", // Sacramento CA (via SF mail)
  "943": "9b", // Palo Alto CA
  "944": "10a", // San Mateo CA
  "945": "10a", // Oakland CA
  "946": "10a", // Oakland CA
  "947": "9b", // Berkeley CA
  "948": "9b", // Richmond CA
  "949": "9b", // San Rafael CA
  "950": "9b", // San Jose CA
  "951": "10a", // San Jose CA
  "952": "9b", // Stockton CA
  "953": "9b", // Stockton CA
  "954": "9a", // Santa Rosa CA
  "955": "9a", // Eureka CA
  "956": "9a", // Sacramento CA
  "957": "9b", // Sacramento CA
  "958": "9b", // Sacramento CA
  "959": "8b", // Marysville CA
  "960": "8a", // Redding CA
  "961": "7a", // Susanville CA (mountain/high desert)

  // Unused 909, 962-966, 969
  "909": "10a",
  "962": "8a",
  "963": "8a",
  "964": "8a",
  "965": "8a",
  "966": "8a",
  "969": "8a",

  // === HI (967-968) — Zones 10a-13a ===
  "967": "12a", // Honolulu HI
  "968": "13a", // Honolulu HI (coastal)

  // === OR (970-979) — Zones 4b-9b ===
  "970": "8b", // Portland OR
  "971": "8b", // Portland OR
  "972": "8b", // Portland OR
  "973": "8b", // Salem OR
  "974": "8a", // Eugene OR
  "975": "8b", // Medford OR
  "976": "7b", // Klamath Falls OR
  "977": "6a", // Bend OR (high desert)
  "978": "6a", // Pendleton OR
  "979": "5b", // Boise OR border

  // === WA (980-994) — Zones 4b-9a ===
  "980": "8b", // Seattle WA
  "981": "8b", // Seattle WA
  "982": "8b", // Everett WA
  "983": "8b", // Tacoma WA
  "984": "8b", // Tacoma WA
  "985": "8a", // Olympia WA
  "986": "8a", // Portland area (WA side — Vancouver WA)
  "987": "8a", // Vancouver WA area
  "988": "6b", // Wenatchee WA (east slope Cascades)
  "989": "6a", // Yakima WA
  "990": "6b", // Spokane WA
  "991": "6a", // Spokane WA
  "992": "6b", // Spokane WA
  "993": "7a", // Pasco WA (Tri-Cities)
  "994": "5b", // Clarkston WA

  // === AK (995-999) — Zones 1a-7b ===
  "995": "4b", // Anchorage AK
  "996": "4a", // Anchorage AK (suburbs)
  "997": "7b", // Juneau AK (southeast AK panhandle — mild)
  "998": "2b", // Fairbanks AK (interior)
  "999": "1a", // Barrow AK (far north / general AK)
};


// ---------------------------------------------------------------------------
// ZONE_FROST_DATES
// Maps USDA zones to approximate last spring frost and first fall frost.
// Dates are "MM-DD" strings.
// ---------------------------------------------------------------------------
export const ZONE_FROST_DATES = {
  "1a":  { lastSpringFrost: "06-15", firstFallFrost: "08-15" },
  "1b":  { lastSpringFrost: "06-15", firstFallFrost: "08-15" },
  "2a":  { lastSpringFrost: "06-01", firstFallFrost: "09-01" },
  "2b":  { lastSpringFrost: "06-01", firstFallFrost: "09-01" },
  "3a":  { lastSpringFrost: "05-15", firstFallFrost: "09-15" },
  "3b":  { lastSpringFrost: "05-01", firstFallFrost: "09-30" },
  "4a":  { lastSpringFrost: "05-10", firstFallFrost: "09-20" },
  "4b":  { lastSpringFrost: "04-25", firstFallFrost: "10-05" },
  "5a":  { lastSpringFrost: "04-15", firstFallFrost: "10-15" },
  "5b":  { lastSpringFrost: "04-05", firstFallFrost: "10-20" },
  "6a":  { lastSpringFrost: "03-25", firstFallFrost: "10-25" },
  "6b":  { lastSpringFrost: "03-15", firstFallFrost: "11-01" },
  "7a":  { lastSpringFrost: "03-10", firstFallFrost: "11-10" },
  "7b":  { lastSpringFrost: "03-01", firstFallFrost: "11-15" },
  "8a":  { lastSpringFrost: "02-20", firstFallFrost: "11-25" },
  "8b":  { lastSpringFrost: "02-10", firstFallFrost: "12-01" },
  "9a":  { lastSpringFrost: "02-01", firstFallFrost: "12-10" },
  "9b":  { lastSpringFrost: "01-20", firstFallFrost: "12-20" },
  "10a": { lastSpringFrost: "01-10", firstFallFrost: "12-25" },
  "10b": { lastSpringFrost: "01-01", firstFallFrost: "12-31" },
  "11a": { lastSpringFrost: "01-01", firstFallFrost: "12-31" },
  "11b": { lastSpringFrost: "01-01", firstFallFrost: "12-31" },
  "12a": { lastSpringFrost: "01-01", firstFallFrost: "12-31" },
  "12b": { lastSpringFrost: "01-01", firstFallFrost: "12-31" },
  "13a": { lastSpringFrost: "01-01", firstFallFrost: "12-31" },
  "13b": { lastSpringFrost: "01-01", firstFallFrost: "12-31" },
};


// ---------------------------------------------------------------------------
// getZoneFromZip(zip)
// Takes a 5-digit zip code string, returns the USDA zone string or null.
// ---------------------------------------------------------------------------
export function getZoneFromZip(zip) {
  if (!zip || typeof zip !== "string") return null;
  // Pad to 5 digits if needed (e.g. "6010" -> "06010")
  const padded = zip.padStart(5, "0");
  const prefix = padded.slice(0, 3);
  return ZIP_TO_ZONE[prefix] || null;
}


// ---------------------------------------------------------------------------
// getFrostDates(zip)
// Takes a 5-digit zip code string. Returns an object with:
//   { lastSpringFrost: Date, firstFallFrost: Date, zone: string }
// …for the current calendar year, or null if the zip isn't found.
// ---------------------------------------------------------------------------
export function getFrostDates(zip) {
  const zone = getZoneFromZip(zip);
  if (!zone) return null;

  const frostInfo = ZONE_FROST_DATES[zone];
  if (!frostInfo) return null;

  const year = new Date().getFullYear();

  const [springMonth, springDay] = frostInfo.lastSpringFrost.split("-").map(Number);
  const [fallMonth, fallDay] = frostInfo.firstFallFrost.split("-").map(Number);

  return {
    lastSpringFrost: new Date(year, springMonth - 1, springDay),
    firstFallFrost: new Date(year, fallMonth - 1, fallDay),
    zone,
  };
}
