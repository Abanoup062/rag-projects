// El Fara3na Sales — unit catalogue assistant. Bundled from build/*.js (single Worker module).

// ---- catalog.js ----

// Generated from data/units.json of el-fara3na.pages.dev. Do not edit by hand.
const CATALOG = {
"source": "https://el-fara3na.pages.dev/data/units.json",
"site": {
"brand_ar": "الفراعنة سيلز",
"phone_display": "0127 818 6873",
"whatsapp": "201278186873",
"address_ar": "الغردقة، البحر الأحمر، مصر",
"url": "https://el-fara3na.pages.dev"
},
"projects": [
{
"id": "vestora",
"name_ar": "Vestora Plaza",
"name_en": "Vestora Plaza",
"area_ar": "تاني نمرة من شارع النصر، أمام المطافي",
"status": "offplan",
"desc_ar": "شقق سكنية بمساحات من {{areaMin}} إلى {{areaMax}} م² على {{floorsAr}} أدوار، بالإضافة إلى وحدة أرضية {{groundArea}} م². تختار الوحدة من المخطط، تشوف المساحة والسعر وتفاصيل السداد وتقسيم الوحدة، وتيجي معاينة في نفس اليوم اللي يناسبك.",
"pricing": {
"currency": {
"ar": "جنيه",
"en": "EGP"
},
"flats": {
"per_m_list": 25000,
"per_m_cash": 21500,
"per_m_down35": 25000,
"per_m_down50": 23500
},
"ground": {
"per_m_list": 28000,
"per_m_cash": 23800,
"per_m_down35": 28000
},
"cash_disc_pct": 15,
"down50_disc_pct": 5,
"inst_count": 6,
"inst_every_months": 3,
"mode": "plans"
},
"fees": null,
"delivery_months": null,
"url": "https://el-fara3na.pages.dev/#/project/vestora"
},
{
"id": "magawish",
"name_ar": "مجاويش بالاس",
"name_en": "Magawish Palace",
"area_ar": "مجاويش، الغردقة",
"status": "offplan",
"desc_ar": "استوديوهات وشقق بمساحات من {{areaMin}} إلى {{areaMax}} م² على {{levelsAr}} مستويات: حمام السباحة والأرضي والأدوار العلوية. المبنى بيلف حوالين فناء فيه حمام سباحة وتراس. 3 خطط سداد: مقدم {{p1Down}}% أو {{p2Down}}%، أو خصم كاش {{cashDisc}}% على دفعة واحدة.",
"pricing": {
"mode": "downplans",
"plans": [
{
"down_pct": 25,
"years": 2,
"count": 8,
"years_ar": "سنتين",
"years_en": "2 years",
"count_ar": "{{count}} أقساط ربع سنوية",
"count_en": "{{count}} quarterly instalments",
"benefit_ar": "مقدم أقل في الأول",
"benefit_en": "Lower initial payment"
},
{
"down_pct": 35,
"years": 2.5,
"count": 10,
"years_ar": "سنتين ونص",
"years_en": "2.5 years",
"count_ar": "{{count}} أقساط ربع سنوية",
"count_en": "{{count}} quarterly instalments",
"benefit_ar": "قسط أقل كل {{every}} شهور",
"benefit_en": "Lower quarterly payment"
},
{
"mode": "cash",
"discount_pct": 15,
"benefit_ar": "أقل سعر إجمالي",
"benefit_en": "Lowest total price"
}
]
},
"fees": {
"maintenance_pct": 7,
"meter_fee": 50000
},
"delivery_months": null,
"url": "https://el-fara3na.pages.dev/#/project/magawish"
},
{
"id": "jawhara",
"name_ar": "رويال جوهرة",
"name_en": "Royal Jawhara",
"area_ar": "منطقة الأحياء، الغردقة",
"status": "offplan",
"desc_ar": "{{count}} وحدة على الأرضي و{{floorsAr}} أدوار: {{types}}. الأسعار من {{priceMin}} لـ {{priceMax}} جنيه، والمتر من {{perMMin}} لـ {{perMMax}} جنيه. مقدم {{down}}% والباقي على {{months}} شهر، والتسليم خلال {{delivery}} شهر.",
"pricing": {
"mode": "single",
"down_pct": 35,
"inst_count": 24,
"period": "month"
},
"fees": null,
"delivery_months": 12,
"url": "https://el-fara3na.pages.dev/#/project/jawhara"
}
],
"units": [
{
"code": "VP-G",
"project": "vestora",
"kind": "ground",
"status": "commercial",
"availability": "available",
"floor": 0,
"flabel": "الدور الأرضي",
"flabel_en": "Ground floor",
"unit_no": 0,
"area": 340,
"beds": 0,
"baths": null,
"type": "وحدة أرضية تجارية",
"type_en": "Commercial ground-floor unit",
"loc": "تاني نمرة من شارع النصر، أمام المطافي",
"loc_en": "2nd street off El Nasr St., facing the fire station",
"view": null,
"view_en": null,
"price": 9520000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "أكبر وحدة في المشروع، {{area}} م² على الأرضي، بسعر متر أقل من الأدوار السكنية. مناسبة لعيادة أو مكتب أو سكن واسع. الصورة الأولى حقيقية للمسطح على الطوب، مش تصميم.",
"desc_en": "The largest unit in the project: {{area}} m² on the ground floor, at a lower price per metre than the residential floors. Suits a clinic, an office or a spacious home. The first photo is the real shell as it stands, not a render.",
"url": "https://el-fara3na.pages.dev/#/unit/VP-G"
},
{
"code": "VP-1-1",
"project": "vestora",
"kind": "flat",
"status": "offplan",
"availability": "sold",
"floor": 1,
"flabel": "الدور الأول",
"flabel_en": "First floor",
"unit_no": 1,
"area": 135,
"beds": 3,
"baths": null,
"type": "شقة {{beds}} غرف",
"type_en": "{{beds}}-bedroom apartment",
"loc": "تاني نمرة من شارع النصر، أمام المطافي",
"loc_en": "2nd street off El Nasr St., facing the fire station",
"view": null,
"view_en": null,
"price": 3375000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة 3 غرف بمساحة {{area}} م² في الدور الأول بمشروع Vestora Plaza، تاني نمرة من شارع النصر، أمام المطافي.",
"desc_en": "A 3-bedroom apartment of {{area}} m² on the first floor of Vestora Plaza, 2nd street off El Nasr St., facing the fire station.",
"url": "https://el-fara3na.pages.dev/#/unit/VP-1-1"
},
{
"code": "VP-1-2",
"project": "vestora",
"kind": "flat",
"status": "offplan",
"availability": "sold",
"floor": 1,
"flabel": "الدور الأول",
"flabel_en": "First floor",
"unit_no": 2,
"area": 105,
"beds": 2,
"baths": null,
"type": "شقة {{beds}} غرف",
"type_en": "{{beds}}-bedroom apartment",
"loc": "تاني نمرة من شارع النصر، أمام المطافي",
"loc_en": "2nd street off El Nasr St., facing the fire station",
"view": null,
"view_en": null,
"price": 2625000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة 2 غرف بمساحة {{area}} م² في الدور الأول بمشروع Vestora Plaza، تاني نمرة من شارع النصر، أمام المطافي.",
"desc_en": "A 2-bedroom apartment of {{area}} m² on the first floor of Vestora Plaza, 2nd street off El Nasr St., facing the fire station.",
"url": "https://el-fara3na.pages.dev/#/unit/VP-1-2"
},
{
"code": "VP-1-3",
"project": "vestora",
"kind": "flat",
"status": "offplan",
"availability": "sold",
"floor": 1,
"flabel": "الدور الأول",
"flabel_en": "First floor",
"unit_no": 3,
"area": 125,
"beds": 3,
"baths": null,
"type": "شقة {{beds}} غرف",
"type_en": "{{beds}}-bedroom apartment",
"loc": "تاني نمرة من شارع النصر، أمام المطافي",
"loc_en": "2nd street off El Nasr St., facing the fire station",
"view": null,
"view_en": null,
"price": 3125000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة 3 غرف بمساحة {{area}} م² في الدور الأول بمشروع Vestora Plaza، تاني نمرة من شارع النصر، أمام المطافي.",
"desc_en": "A 3-bedroom apartment of {{area}} m² on the first floor of Vestora Plaza, 2nd street off El Nasr St., facing the fire station.",
"url": "https://el-fara3na.pages.dev/#/unit/VP-1-3"
},
{
"code": "VP-1-4",
"project": "vestora",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 1,
"flabel": "الدور الأول",
"flabel_en": "First floor",
"unit_no": 4,
"area": 130,
"beds": 3,
"baths": null,
"type": "شقة {{beds}} غرف",
"type_en": "{{beds}}-bedroom apartment",
"loc": "تاني نمرة من شارع النصر، أمام المطافي",
"loc_en": "2nd street off El Nasr St., facing the fire station",
"view": null,
"view_en": null,
"price": 3250000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة 3 غرف بمساحة {{area}} م² في الدور الأول بمشروع Vestora Plaza، تاني نمرة من شارع النصر، أمام المطافي.",
"desc_en": "A 3-bedroom apartment of {{area}} m² on the first floor of Vestora Plaza, 2nd street off El Nasr St., facing the fire station.",
"url": "https://el-fara3na.pages.dev/#/unit/VP-1-4"
},
{
"code": "VP-1-5",
"project": "vestora",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 1,
"flabel": "الدور الأول",
"flabel_en": "First floor",
"unit_no": 5,
"area": 130,
"beds": 3,
"baths": null,
"type": "شقة {{beds}} غرف",
"type_en": "{{beds}}-bedroom apartment",
"loc": "تاني نمرة من شارع النصر، أمام المطافي",
"loc_en": "2nd street off El Nasr St., facing the fire station",
"view": null,
"view_en": null,
"price": 3250000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة 3 غرف بمساحة {{area}} م² في الدور الأول بمشروع Vestora Plaza، تاني نمرة من شارع النصر، أمام المطافي.",
"desc_en": "A 3-bedroom apartment of {{area}} m² on the first floor of Vestora Plaza, 2nd street off El Nasr St., facing the fire station.",
"url": "https://el-fara3na.pages.dev/#/unit/VP-1-5"
},
{
"code": "VP-2-1",
"project": "vestora",
"kind": "flat",
"status": "offplan",
"availability": "sold",
"floor": 2,
"flabel": "الدور الثاني",
"flabel_en": "Second floor",
"unit_no": 1,
"area": 135,
"beds": 3,
"baths": null,
"type": "شقة {{beds}} غرف",
"type_en": "{{beds}}-bedroom apartment",
"loc": "تاني نمرة من شارع النصر، أمام المطافي",
"loc_en": "2nd street off El Nasr St., facing the fire station",
"view": null,
"view_en": null,
"price": 3375000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة 3 غرف بمساحة {{area}} م² في الدور الثاني بمشروع Vestora Plaza، تاني نمرة من شارع النصر، أمام المطافي.",
"desc_en": "A 3-bedroom apartment of {{area}} m² on the second floor of Vestora Plaza, 2nd street off El Nasr St., facing the fire station.",
"url": "https://el-fara3na.pages.dev/#/unit/VP-2-1"
},
{
"code": "VP-2-2",
"project": "vestora",
"kind": "flat",
"status": "offplan",
"availability": "sold",
"floor": 2,
"flabel": "الدور الثاني",
"flabel_en": "Second floor",
"unit_no": 2,
"area": 105,
"beds": 2,
"baths": null,
"type": "شقة {{beds}} غرف",
"type_en": "{{beds}}-bedroom apartment",
"loc": "تاني نمرة من شارع النصر، أمام المطافي",
"loc_en": "2nd street off El Nasr St., facing the fire station",
"view": null,
"view_en": null,
"price": 2625000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة 2 غرف بمساحة {{area}} م² في الدور الثاني بمشروع Vestora Plaza، تاني نمرة من شارع النصر، أمام المطافي.",
"desc_en": "A 2-bedroom apartment of {{area}} m² on the second floor of Vestora Plaza, 2nd street off El Nasr St., facing the fire station.",
"url": "https://el-fara3na.pages.dev/#/unit/VP-2-2"
},
{
"code": "VP-2-3",
"project": "vestora",
"kind": "flat",
"status": "offplan",
"availability": "sold",
"floor": 2,
"flabel": "الدور الثاني",
"flabel_en": "Second floor",
"unit_no": 3,
"area": 125,
"beds": 3,
"baths": null,
"type": "شقة {{beds}} غرف",
"type_en": "{{beds}}-bedroom apartment",
"loc": "تاني نمرة من شارع النصر، أمام المطافي",
"loc_en": "2nd street off El Nasr St., facing the fire station",
"view": null,
"view_en": null,
"price": 3125000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة 3 غرف بمساحة {{area}} م² في الدور الثاني بمشروع Vestora Plaza، تاني نمرة من شارع النصر، أمام المطافي.",
"desc_en": "A 3-bedroom apartment of {{area}} m² on the second floor of Vestora Plaza, 2nd street off El Nasr St., facing the fire station.",
"url": "https://el-fara3na.pages.dev/#/unit/VP-2-3"
},
{
"code": "VP-2-4",
"project": "vestora",
"kind": "flat",
"status": "offplan",
"availability": "sold",
"floor": 2,
"flabel": "الدور الثاني",
"flabel_en": "Second floor",
"unit_no": 4,
"area": 130,
"beds": 3,
"baths": null,
"type": "شقة {{beds}} غرف",
"type_en": "{{beds}}-bedroom apartment",
"loc": "تاني نمرة من شارع النصر، أمام المطافي",
"loc_en": "2nd street off El Nasr St., facing the fire station",
"view": null,
"view_en": null,
"price": 3250000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة 3 غرف بمساحة {{area}} م² في الدور الثاني بمشروع Vestora Plaza، تاني نمرة من شارع النصر، أمام المطافي.",
"desc_en": "A 3-bedroom apartment of {{area}} m² on the second floor of Vestora Plaza, 2nd street off El Nasr St., facing the fire station.",
"url": "https://el-fara3na.pages.dev/#/unit/VP-2-4"
},
{
"code": "VP-2-5",
"project": "vestora",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 2,
"flabel": "الدور الثاني",
"flabel_en": "Second floor",
"unit_no": 5,
"area": 130,
"beds": 3,
"baths": null,
"type": "شقة {{beds}} غرف",
"type_en": "{{beds}}-bedroom apartment",
"loc": "تاني نمرة من شارع النصر، أمام المطافي",
"loc_en": "2nd street off El Nasr St., facing the fire station",
"view": null,
"view_en": null,
"price": 3250000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة 3 غرف بمساحة {{area}} م² في الدور الثاني بمشروع Vestora Plaza، تاني نمرة من شارع النصر، أمام المطافي.",
"desc_en": "A 3-bedroom apartment of {{area}} m² on the second floor of Vestora Plaza, 2nd street off El Nasr St., facing the fire station.",
"url": "https://el-fara3na.pages.dev/#/unit/VP-2-5"
},
{
"code": "VP-3-1",
"project": "vestora",
"kind": "flat",
"status": "offplan",
"availability": "sold",
"floor": 3,
"flabel": "الدور الثالث",
"flabel_en": "Third floor",
"unit_no": 1,
"area": 135,
"beds": 3,
"baths": null,
"type": "شقة {{beds}} غرف",
"type_en": "{{beds}}-bedroom apartment",
"loc": "تاني نمرة من شارع النصر، أمام المطافي",
"loc_en": "2nd street off El Nasr St., facing the fire station",
"view": null,
"view_en": null,
"price": 3375000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة 3 غرف بمساحة {{area}} م² في الدور الثالث بمشروع Vestora Plaza، تاني نمرة من شارع النصر، أمام المطافي.",
"desc_en": "A 3-bedroom apartment of {{area}} m² on the third floor of Vestora Plaza, 2nd street off El Nasr St., facing the fire station.",
"url": "https://el-fara3na.pages.dev/#/unit/VP-3-1"
},
{
"code": "VP-3-2",
"project": "vestora",
"kind": "flat",
"status": "offplan",
"availability": "sold",
"floor": 3,
"flabel": "الدور الثالث",
"flabel_en": "Third floor",
"unit_no": 2,
"area": 105,
"beds": 2,
"baths": null,
"type": "شقة {{beds}} غرف",
"type_en": "{{beds}}-bedroom apartment",
"loc": "تاني نمرة من شارع النصر، أمام المطافي",
"loc_en": "2nd street off El Nasr St., facing the fire station",
"view": null,
"view_en": null,
"price": 2625000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة 2 غرف بمساحة {{area}} م² في الدور الثالث بمشروع Vestora Plaza، تاني نمرة من شارع النصر، أمام المطافي.",
"desc_en": "A 2-bedroom apartment of {{area}} m² on the third floor of Vestora Plaza, 2nd street off El Nasr St., facing the fire station.",
"url": "https://el-fara3na.pages.dev/#/unit/VP-3-2"
},
{
"code": "VP-3-3",
"project": "vestora",
"kind": "flat",
"status": "offplan",
"availability": "sold",
"floor": 3,
"flabel": "الدور الثالث",
"flabel_en": "Third floor",
"unit_no": 3,
"area": 125,
"beds": 3,
"baths": null,
"type": "شقة {{beds}} غرف",
"type_en": "{{beds}}-bedroom apartment",
"loc": "تاني نمرة من شارع النصر، أمام المطافي",
"loc_en": "2nd street off El Nasr St., facing the fire station",
"view": null,
"view_en": null,
"price": 3125000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة 3 غرف بمساحة {{area}} م² في الدور الثالث بمشروع Vestora Plaza، تاني نمرة من شارع النصر، أمام المطافي.",
"desc_en": "A 3-bedroom apartment of {{area}} m² on the third floor of Vestora Plaza, 2nd street off El Nasr St., facing the fire station.",
"url": "https://el-fara3na.pages.dev/#/unit/VP-3-3"
},
{
"code": "VP-3-4",
"project": "vestora",
"kind": "flat",
"status": "offplan",
"availability": "sold",
"floor": 3,
"flabel": "الدور الثالث",
"flabel_en": "Third floor",
"unit_no": 4,
"area": 130,
"beds": 3,
"baths": null,
"type": "شقة {{beds}} غرف",
"type_en": "{{beds}}-bedroom apartment",
"loc": "تاني نمرة من شارع النصر، أمام المطافي",
"loc_en": "2nd street off El Nasr St., facing the fire station",
"view": null,
"view_en": null,
"price": 3250000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة 3 غرف بمساحة {{area}} م² في الدور الثالث بمشروع Vestora Plaza، تاني نمرة من شارع النصر، أمام المطافي.",
"desc_en": "A 3-bedroom apartment of {{area}} m² on the third floor of Vestora Plaza, 2nd street off El Nasr St., facing the fire station.",
"url": "https://el-fara3na.pages.dev/#/unit/VP-3-4"
},
{
"code": "VP-3-5",
"project": "vestora",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 3,
"flabel": "الدور الثالث",
"flabel_en": "Third floor",
"unit_no": 5,
"area": 130,
"beds": 3,
"baths": null,
"type": "شقة {{beds}} غرف",
"type_en": "{{beds}}-bedroom apartment",
"loc": "تاني نمرة من شارع النصر، أمام المطافي",
"loc_en": "2nd street off El Nasr St., facing the fire station",
"view": null,
"view_en": null,
"price": 3250000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة 3 غرف بمساحة {{area}} م² في الدور الثالث بمشروع Vestora Plaza، تاني نمرة من شارع النصر، أمام المطافي.",
"desc_en": "A 3-bedroom apartment of {{area}} m² on the third floor of Vestora Plaza, 2nd street off El Nasr St., facing the fire station.",
"url": "https://el-fara3na.pages.dev/#/unit/VP-3-5"
},
{
"code": "VP-4-1",
"project": "vestora",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 4,
"flabel": "الدور الرابع",
"flabel_en": "Fourth floor",
"unit_no": 1,
"area": 135,
"beds": 3,
"baths": null,
"type": "شقة {{beds}} غرف",
"type_en": "{{beds}}-bedroom apartment",
"loc": "تاني نمرة من شارع النصر، أمام المطافي",
"loc_en": "2nd street off El Nasr St., facing the fire station",
"view": null,
"view_en": null,
"price": 3375000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة 3 غرف بمساحة {{area}} م² في الدور الرابع بمشروع Vestora Plaza، تاني نمرة من شارع النصر، أمام المطافي.",
"desc_en": "A 3-bedroom apartment of {{area}} m² on the fourth floor of Vestora Plaza, 2nd street off El Nasr St., facing the fire station.",
"url": "https://el-fara3na.pages.dev/#/unit/VP-4-1"
},
{
"code": "VP-4-2",
"project": "vestora",
"kind": "flat",
"status": "offplan",
"availability": "sold",
"floor": 4,
"flabel": "الدور الرابع",
"flabel_en": "Fourth floor",
"unit_no": 2,
"area": 105,
"beds": 2,
"baths": null,
"type": "شقة {{beds}} غرف",
"type_en": "{{beds}}-bedroom apartment",
"loc": "تاني نمرة من شارع النصر، أمام المطافي",
"loc_en": "2nd street off El Nasr St., facing the fire station",
"view": null,
"view_en": null,
"price": 2625000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة 2 غرف بمساحة {{area}} م² في الدور الرابع بمشروع Vestora Plaza، تاني نمرة من شارع النصر، أمام المطافي.",
"desc_en": "A 2-bedroom apartment of {{area}} m² on the fourth floor of Vestora Plaza, 2nd street off El Nasr St., facing the fire station.",
"url": "https://el-fara3na.pages.dev/#/unit/VP-4-2"
},
{
"code": "VP-4-3",
"project": "vestora",
"kind": "flat",
"status": "offplan",
"availability": "sold",
"floor": 4,
"flabel": "الدور الرابع",
"flabel_en": "Fourth floor",
"unit_no": 3,
"area": 125,
"beds": 3,
"baths": null,
"type": "شقة {{beds}} غرف",
"type_en": "{{beds}}-bedroom apartment",
"loc": "تاني نمرة من شارع النصر، أمام المطافي",
"loc_en": "2nd street off El Nasr St., facing the fire station",
"view": null,
"view_en": null,
"price": 3125000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة 3 غرف بمساحة {{area}} م² في الدور الرابع بمشروع Vestora Plaza، تاني نمرة من شارع النصر، أمام المطافي.",
"desc_en": "A 3-bedroom apartment of {{area}} m² on the fourth floor of Vestora Plaza, 2nd street off El Nasr St., facing the fire station.",
"url": "https://el-fara3na.pages.dev/#/unit/VP-4-3"
},
{
"code": "VP-4-4",
"project": "vestora",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 4,
"flabel": "الدور الرابع",
"flabel_en": "Fourth floor",
"unit_no": 4,
"area": 130,
"beds": 3,
"baths": null,
"type": "شقة {{beds}} غرف",
"type_en": "{{beds}}-bedroom apartment",
"loc": "تاني نمرة من شارع النصر، أمام المطافي",
"loc_en": "2nd street off El Nasr St., facing the fire station",
"view": null,
"view_en": null,
"price": 3250000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة 3 غرف بمساحة {{area}} م² في الدور الرابع بمشروع Vestora Plaza، تاني نمرة من شارع النصر، أمام المطافي.",
"desc_en": "A 3-bedroom apartment of {{area}} m² on the fourth floor of Vestora Plaza, 2nd street off El Nasr St., facing the fire station.",
"url": "https://el-fara3na.pages.dev/#/unit/VP-4-4"
},
{
"code": "VP-4-5",
"project": "vestora",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 4,
"flabel": "الدور الرابع",
"flabel_en": "Fourth floor",
"unit_no": 5,
"area": 130,
"beds": 3,
"baths": null,
"type": "شقة {{beds}} غرف",
"type_en": "{{beds}}-bedroom apartment",
"loc": "تاني نمرة من شارع النصر، أمام المطافي",
"loc_en": "2nd street off El Nasr St., facing the fire station",
"view": null,
"view_en": null,
"price": 3250000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة 3 غرف بمساحة {{area}} م² في الدور الرابع بمشروع Vestora Plaza، تاني نمرة من شارع النصر، أمام المطافي.",
"desc_en": "A 3-bedroom apartment of {{area}} m² on the fourth floor of Vestora Plaza, 2nd street off El Nasr St., facing the fire station.",
"url": "https://el-fara3na.pages.dev/#/unit/VP-4-5"
},
{
"code": "MP-101",
"project": "magawish",
"kind": "studio",
"status": "offplan",
"availability": null,
"floor": 0,
"flabel": "حمام السباحة",
"flabel_en": "Pool level",
"unit_no": 101,
"area": 40,
"beds": null,
"baths": 1,
"type": "استوديو",
"type_en": "Studio",
"loc": "مجاويش، الغردقة",
"loc_en": "Magawish, Hurghada",
"view": null,
"view_en": null,
"price": 1850000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "استوديو بمساحة {{area}} م² في مجاويش بالاس، حمام السباحة. مخطط الوحدة موجود في صفحتها، ورقم الوحدة بيتحدد على المخطط العام للمشروع. المساحة حسب جدول البروشور {{area}} م²، والرسم الأصلي 37 م² وهو أساس السعر.",
"desc_en": "Studio of {{area}} m² at Magawish Palace, Pool level. The unit plan is on this page, and the unit number is marked on the project floor plate. The brochure schedule lists {{area}} m²; the original drawing is 37 m², which the price is based on.",
"url": "https://el-fara3na.pages.dev/#/unit/MP-101"
},
{
"code": "MP-102",
"project": "magawish",
"kind": "flat",
"status": "offplan",
"availability": null,
"floor": 0,
"flabel": "حمام السباحة",
"flabel_en": "Pool level",
"unit_no": 102,
"area": 70,
"beds": 1,
"baths": 1,
"type": "شقة غرفة",
"type_en": "1-bedroom apartment",
"loc": "مجاويش، الغردقة",
"loc_en": "Magawish, Hurghada",
"view": null,
"view_en": null,
"price": 3430000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة غرفة بمساحة {{area}} م² في مجاويش بالاس، حمام السباحة. مخطط الوحدة موجود في صفحتها، ورقم الوحدة بيتحدد على المخطط العام للمشروع.",
"desc_en": "1-bedroom apartment of {{area}} m² at Magawish Palace, Pool level. The unit plan is on this page, and the unit number is marked on the project floor plate.",
"url": "https://el-fara3na.pages.dev/#/unit/MP-102"
},
{
"code": "MP-103",
"project": "magawish",
"kind": "flat",
"status": "offplan",
"availability": null,
"floor": 0,
"flabel": "حمام السباحة",
"flabel_en": "Pool level",
"unit_no": 103,
"area": 86,
"beds": 1,
"baths": 1,
"type": "شقة غرفة",
"type_en": "1-bedroom apartment",
"loc": "مجاويش، الغردقة",
"loc_en": "Magawish, Hurghada",
"view": null,
"view_en": null,
"price": 4128000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة غرفة بمساحة {{area}} م² في مجاويش بالاس، حمام السباحة. مخطط الوحدة موجود في صفحتها، ورقم الوحدة بيتحدد على المخطط العام للمشروع.",
"desc_en": "1-bedroom apartment of {{area}} m² at Magawish Palace, Pool level. The unit plan is on this page, and the unit number is marked on the project floor plate.",
"url": "https://el-fara3na.pages.dev/#/unit/MP-103"
},
{
"code": "MP-104",
"project": "magawish",
"kind": "flat",
"status": "offplan",
"availability": null,
"floor": 0,
"flabel": "حمام السباحة",
"flabel_en": "Pool level",
"unit_no": 104,
"area": 60,
"beds": 1,
"baths": 1,
"type": "شقة غرفة",
"type_en": "1-bedroom apartment",
"loc": "مجاويش، الغردقة",
"loc_en": "Magawish, Hurghada",
"view": null,
"view_en": null,
"price": 2940000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة غرفة بمساحة {{area}} م² في مجاويش بالاس، حمام السباحة. مخطط الوحدة موجود في صفحتها، ورقم الوحدة بيتحدد على المخطط العام للمشروع.",
"desc_en": "1-bedroom apartment of {{area}} m² at Magawish Palace, Pool level. The unit plan is on this page, and the unit number is marked on the project floor plate.",
"url": "https://el-fara3na.pages.dev/#/unit/MP-104"
},
{
"code": "MP-105",
"project": "magawish",
"kind": "flat",
"status": "offplan",
"availability": null,
"floor": 0,
"flabel": "حمام السباحة",
"flabel_en": "Pool level",
"unit_no": 105,
"area": 93,
"beds": 2,
"baths": 1,
"type": "شقة غرفتين",
"type_en": "2-bedroom apartment",
"loc": "مجاويش، الغردقة",
"loc_en": "Magawish, Hurghada",
"view": null,
"view_en": null,
"price": 4464000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة غرفتين بمساحة {{area}} م² في مجاويش بالاس، حمام السباحة. مخطط الوحدة موجود في صفحتها، ورقم الوحدة بيتحدد على المخطط العام للمشروع.",
"desc_en": "2-bedroom apartment of {{area}} m² at Magawish Palace, Pool level. The unit plan is on this page, and the unit number is marked on the project floor plate.",
"url": "https://el-fara3na.pages.dev/#/unit/MP-105"
},
{
"code": "MP-106",
"project": "magawish",
"kind": "flat",
"status": "offplan",
"availability": null,
"floor": 0,
"flabel": "حمام السباحة",
"flabel_en": "Pool level",
"unit_no": 106,
"area": 45,
"beds": 1,
"baths": 1,
"type": "شقة غرفة",
"type_en": "1-bedroom apartment",
"loc": "مجاويش، الغردقة",
"loc_en": "Magawish, Hurghada",
"view": null,
"view_en": null,
"price": 2205000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة غرفة بمساحة {{area}} م² في مجاويش بالاس، حمام السباحة. مخطط الوحدة موجود في صفحتها، ورقم الوحدة بيتحدد على المخطط العام للمشروع. المساحة حسب جدول البروشور {{area}} م²، والرسم الأصلي 43 م².",
"desc_en": "1-bedroom apartment of {{area}} m² at Magawish Palace, Pool level. The unit plan is on this page, and the unit number is marked on the project floor plate. The brochure schedule lists {{area}} m²; the original drawing is 43 m².",
"url": "https://el-fara3na.pages.dev/#/unit/MP-106"
},
{
"code": "MP-201",
"project": "magawish",
"kind": "studio",
"status": "offplan",
"availability": null,
"floor": 1,
"flabel": "الدور الأرضي",
"flabel_en": "Ground floor",
"unit_no": 201,
"area": 53,
"beds": null,
"baths": 1,
"type": "استوديو",
"type_en": "Studio",
"loc": "مجاويش، الغردقة",
"loc_en": "Magawish, Hurghada",
"view": null,
"view_en": null,
"price": 2650000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "استوديو بمساحة {{area}} م² في مجاويش بالاس، الدور الأرضي. مخطط الوحدة موجود في صفحتها، ورقم الوحدة بيتحدد على المخطط العام للمشروع.",
"desc_en": "Studio of {{area}} m² at Magawish Palace, Ground floor. The unit plan is on this page, and the unit number is marked on the project floor plate.",
"url": "https://el-fara3na.pages.dev/#/unit/MP-201"
},
{
"code": "MP-202",
"project": "magawish",
"kind": "studio",
"status": "offplan",
"availability": null,
"floor": 1,
"flabel": "الدور الأرضي",
"flabel_en": "Ground floor",
"unit_no": 202,
"area": 31,
"beds": null,
"baths": 1,
"type": "استوديو",
"type_en": "Studio",
"loc": "مجاويش، الغردقة",
"loc_en": "Magawish, Hurghada",
"view": null,
"view_en": null,
"price": 1550000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "استوديو بمساحة {{area}} م² في مجاويش بالاس، الدور الأرضي. مخطط الوحدة موجود في صفحتها، ورقم الوحدة بيتحدد على المخطط العام للمشروع.",
"desc_en": "Studio of {{area}} m² at Magawish Palace, Ground floor. The unit plan is on this page, and the unit number is marked on the project floor plate.",
"url": "https://el-fara3na.pages.dev/#/unit/MP-202"
},
{
"code": "MP-203",
"project": "magawish",
"kind": "flat",
"status": "offplan",
"availability": null,
"floor": 1,
"flabel": "الدور الأرضي",
"flabel_en": "Ground floor",
"unit_no": 203,
"area": 102,
"beds": 1,
"baths": 1,
"type": "شقة غرفة",
"type_en": "1-bedroom apartment",
"loc": "مجاويش، الغردقة",
"loc_en": "Magawish, Hurghada",
"view": null,
"view_en": null,
"price": 4896000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة غرفة بمساحة {{area}} م² في مجاويش بالاس، الدور الأرضي. مخطط الوحدة موجود في صفحتها، ورقم الوحدة بيتحدد على المخطط العام للمشروع.",
"desc_en": "1-bedroom apartment of {{area}} m² at Magawish Palace, Ground floor. The unit plan is on this page, and the unit number is marked on the project floor plate.",
"url": "https://el-fara3na.pages.dev/#/unit/MP-203"
},
{
"code": "MP-204",
"project": "magawish",
"kind": "flat",
"status": "offplan",
"availability": null,
"floor": 1,
"flabel": "الدور الأرضي",
"flabel_en": "Ground floor",
"unit_no": 204,
"area": 77,
"beds": 1,
"baths": 1,
"type": "شقة غرفة",
"type_en": "1-bedroom apartment",
"loc": "مجاويش، الغردقة",
"loc_en": "Magawish, Hurghada",
"view": null,
"view_en": null,
"price": 3773000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة غرفة بمساحة {{area}} م² في مجاويش بالاس، الدور الأرضي. مخطط الوحدة موجود في صفحتها، ورقم الوحدة بيتحدد على المخطط العام للمشروع.",
"desc_en": "1-bedroom apartment of {{area}} m² at Magawish Palace, Ground floor. The unit plan is on this page, and the unit number is marked on the project floor plate.",
"url": "https://el-fara3na.pages.dev/#/unit/MP-204"
},
{
"code": "MP-205",
"project": "magawish",
"kind": "flat",
"status": "offplan",
"availability": null,
"floor": 1,
"flabel": "الدور الأرضي",
"flabel_en": "Ground floor",
"unit_no": 205,
"area": 92,
"beds": 2,
"baths": 1,
"type": "شقة غرفتين",
"type_en": "2-bedroom apartment",
"loc": "مجاويش، الغردقة",
"loc_en": "Magawish, Hurghada",
"view": null,
"view_en": null,
"price": 4416000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة غرفتين بمساحة {{area}} م² في مجاويش بالاس، الدور الأرضي. مخطط الوحدة موجود في صفحتها، ورقم الوحدة بيتحدد على المخطط العام للمشروع.",
"desc_en": "2-bedroom apartment of {{area}} m² at Magawish Palace, Ground floor. The unit plan is on this page, and the unit number is marked on the project floor plate.",
"url": "https://el-fara3na.pages.dev/#/unit/MP-205"
},
{
"code": "MP-206",
"project": "magawish",
"kind": "flat",
"status": "offplan",
"availability": null,
"floor": 1,
"flabel": "الدور الأرضي",
"flabel_en": "Ground floor",
"unit_no": 206,
"area": 48,
"beds": 1,
"baths": 1,
"type": "شقة غرفة",
"type_en": "1-bedroom apartment",
"loc": "مجاويش، الغردقة",
"loc_en": "Magawish, Hurghada",
"view": null,
"view_en": null,
"price": 2352000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة غرفة بمساحة {{area}} م² في مجاويش بالاس، الدور الأرضي. مخطط الوحدة موجود في صفحتها، ورقم الوحدة بيتحدد على المخطط العام للمشروع.",
"desc_en": "1-bedroom apartment of {{area}} m² at Magawish Palace, Ground floor. The unit plan is on this page, and the unit number is marked on the project floor plate.",
"url": "https://el-fara3na.pages.dev/#/unit/MP-206"
},
{
"code": "MP-301",
"project": "magawish",
"kind": "flat",
"status": "offplan",
"availability": null,
"floor": 2,
"flabel": "الأدوار العلوية",
"flabel_en": "Upper floors",
"unit_no": 301,
"area": 95,
"beds": 2,
"baths": 1,
"type": "شقة غرفتين",
"type_en": "2-bedroom apartment",
"loc": "مجاويش، الغردقة",
"loc_en": "Magawish, Hurghada",
"view": null,
"view_en": null,
"price": 4560000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة غرفتين بمساحة {{area}} م² في مجاويش بالاس، الأدوار العلوية. مخطط الوحدة موجود في صفحتها، ورقم الوحدة بيتحدد على المخطط العام للمشروع. النموذج ده بيتكرر على الأدوار من الأول للرابع، فالسعر والمخطط واحد على كل دور.",
"desc_en": "2-bedroom apartment of {{area}} m² at Magawish Palace, Upper floors. The unit plan is on this page, and the unit number is marked on the project floor plate. This layout repeats on the first to fourth upper floors, so the plan and price are the same on each.",
"url": "https://el-fara3na.pages.dev/#/unit/MP-301"
},
{
"code": "MP-302",
"project": "magawish",
"kind": "flat",
"status": "offplan",
"availability": null,
"floor": 2,
"flabel": "الأدوار العلوية",
"flabel_en": "Upper floors",
"unit_no": 302,
"area": 45,
"beds": 1,
"baths": 1,
"type": "شقة غرفة",
"type_en": "1-bedroom apartment",
"loc": "مجاويش، الغردقة",
"loc_en": "Magawish, Hurghada",
"view": null,
"view_en": null,
"price": 2160000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة غرفة بمساحة {{area}} م² في مجاويش بالاس، الأدوار العلوية. مخطط الوحدة موجود في صفحتها، ورقم الوحدة بيتحدد على المخطط العام للمشروع. النموذج ده بيتكرر على الأدوار من الأول للرابع، فالسعر والمخطط واحد على كل دور.",
"desc_en": "1-bedroom apartment of {{area}} m² at Magawish Palace, Upper floors. The unit plan is on this page, and the unit number is marked on the project floor plate. This layout repeats on the first to fourth upper floors, so the plan and price are the same on each.",
"url": "https://el-fara3na.pages.dev/#/unit/MP-302"
},
{
"code": "MP-303",
"project": "magawish",
"kind": "studio",
"status": "offplan",
"availability": null,
"floor": 2,
"flabel": "الأدوار العلوية",
"flabel_en": "Upper floors",
"unit_no": 303,
"area": 28,
"beds": null,
"baths": 1,
"type": "استوديو",
"type_en": "Studio",
"loc": "مجاويش، الغردقة",
"loc_en": "Magawish, Hurghada",
"view": null,
"view_en": null,
"price": 1344000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "استوديو بمساحة {{area}} م² في مجاويش بالاس، الأدوار العلوية. مخطط الوحدة موجود في صفحتها، ورقم الوحدة بيتحدد على المخطط العام للمشروع. النموذج ده بيتكرر على الأدوار من الأول للرابع، فالسعر والمخطط واحد على كل دور.",
"desc_en": "Studio of {{area}} m² at Magawish Palace, Upper floors. The unit plan is on this page, and the unit number is marked on the project floor plate. This layout repeats on the first to fourth upper floors, so the plan and price are the same on each.",
"url": "https://el-fara3na.pages.dev/#/unit/MP-303"
},
{
"code": "MP-304",
"project": "magawish",
"kind": "flat",
"status": "offplan",
"availability": null,
"floor": 2,
"flabel": "الأدوار العلوية",
"flabel_en": "Upper floors",
"unit_no": 304,
"area": 88,
"beds": 2,
"baths": 1,
"type": "شقة غرفتين",
"type_en": "2-bedroom apartment",
"loc": "مجاويش، الغردقة",
"loc_en": "Magawish, Hurghada",
"view": null,
"view_en": null,
"price": 4224000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة غرفتين بمساحة {{area}} م² في مجاويش بالاس، الأدوار العلوية. مخطط الوحدة موجود في صفحتها، ورقم الوحدة بيتحدد على المخطط العام للمشروع. النموذج ده بيتكرر على الأدوار من الأول للرابع، فالسعر والمخطط واحد على كل دور.",
"desc_en": "2-bedroom apartment of {{area}} m² at Magawish Palace, Upper floors. The unit plan is on this page, and the unit number is marked on the project floor plate. This layout repeats on the first to fourth upper floors, so the plan and price are the same on each.",
"url": "https://el-fara3na.pages.dev/#/unit/MP-304"
},
{
"code": "MP-305",
"project": "magawish",
"kind": "flat",
"status": "offplan",
"availability": null,
"floor": 2,
"flabel": "الأدوار العلوية",
"flabel_en": "Upper floors",
"unit_no": 305,
"area": 64,
"beds": 1,
"baths": 1,
"type": "شقة غرفة",
"type_en": "1-bedroom apartment",
"loc": "مجاويش، الغردقة",
"loc_en": "Magawish, Hurghada",
"view": null,
"view_en": null,
"price": 3072000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة غرفة بمساحة {{area}} م² في مجاويش بالاس، الأدوار العلوية. مخطط الوحدة موجود في صفحتها، ورقم الوحدة بيتحدد على المخطط العام للمشروع. النموذج ده بيتكرر على الأدوار من الأول للرابع، فالسعر والمخطط واحد على كل دور.",
"desc_en": "1-bedroom apartment of {{area}} m² at Magawish Palace, Upper floors. The unit plan is on this page, and the unit number is marked on the project floor plate. This layout repeats on the first to fourth upper floors, so the plan and price are the same on each.",
"url": "https://el-fara3na.pages.dev/#/unit/MP-305"
},
{
"code": "MP-306",
"project": "magawish",
"kind": "studio",
"status": "offplan",
"availability": null,
"floor": 2,
"flabel": "الأدوار العلوية",
"flabel_en": "Upper floors",
"unit_no": 306,
"area": 35,
"beds": null,
"baths": 1,
"type": "استوديو",
"type_en": "Studio",
"loc": "مجاويش، الغردقة",
"loc_en": "Magawish, Hurghada",
"view": null,
"view_en": null,
"price": 1680000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "استوديو بمساحة {{area}} م² في مجاويش بالاس، الأدوار العلوية. مخطط الوحدة موجود في صفحتها، ورقم الوحدة بيتحدد على المخطط العام للمشروع. النموذج ده بيتكرر على الأدوار من الأول للرابع، فالسعر والمخطط واحد على كل دور.",
"desc_en": "Studio of {{area}} m² at Magawish Palace, Upper floors. The unit plan is on this page, and the unit number is marked on the project floor plate. This layout repeats on the first to fourth upper floors, so the plan and price are the same on each.",
"url": "https://el-fara3na.pages.dev/#/unit/MP-306"
},
{
"code": "MP-307",
"project": "magawish",
"kind": "flat",
"status": "offplan",
"availability": null,
"floor": 2,
"flabel": "الأدوار العلوية",
"flabel_en": "Upper floors",
"unit_no": 307,
"area": 68,
"beds": 1,
"baths": 1,
"type": "شقة غرفة",
"type_en": "1-bedroom apartment",
"loc": "مجاويش، الغردقة",
"loc_en": "Magawish, Hurghada",
"view": null,
"view_en": null,
"price": 3264000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة غرفة بمساحة {{area}} م² في مجاويش بالاس، الأدوار العلوية. مخطط الوحدة موجود في صفحتها، ورقم الوحدة بيتحدد على المخطط العام للمشروع. النموذج ده بيتكرر على الأدوار من الأول للرابع، فالسعر والمخطط واحد على كل دور.",
"desc_en": "1-bedroom apartment of {{area}} m² at Magawish Palace, Upper floors. The unit plan is on this page, and the unit number is marked on the project floor plate. This layout repeats on the first to fourth upper floors, so the plan and price are the same on each.",
"url": "https://el-fara3na.pages.dev/#/unit/MP-307"
},
{
"code": "MP-308",
"project": "magawish",
"kind": "flat",
"status": "offplan",
"availability": null,
"floor": 2,
"flabel": "الأدوار العلوية",
"flabel_en": "Upper floors",
"unit_no": 308,
"area": 70,
"beds": 1,
"baths": 1,
"type": "شقة غرفة",
"type_en": "1-bedroom apartment",
"loc": "مجاويش، الغردقة",
"loc_en": "Magawish, Hurghada",
"view": null,
"view_en": null,
"price": 3360000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة غرفة بمساحة {{area}} م² في مجاويش بالاس، الأدوار العلوية. مخطط الوحدة موجود في صفحتها، ورقم الوحدة بيتحدد على المخطط العام للمشروع. النموذج ده بيتكرر على الأدوار من الأول للرابع، فالسعر والمخطط واحد على كل دور.",
"desc_en": "1-bedroom apartment of {{area}} m² at Magawish Palace, Upper floors. The unit plan is on this page, and the unit number is marked on the project floor plate. This layout repeats on the first to fourth upper floors, so the plan and price are the same on each.",
"url": "https://el-fara3na.pages.dev/#/unit/MP-308"
},
{
"code": "MP-309",
"project": "magawish",
"kind": "flat",
"status": "offplan",
"availability": null,
"floor": 2,
"flabel": "الأدوار العلوية",
"flabel_en": "Upper floors",
"unit_no": 309,
"area": 70,
"beds": 1,
"baths": 1,
"type": "شقة غرفة",
"type_en": "1-bedroom apartment",
"loc": "مجاويش، الغردقة",
"loc_en": "Magawish, Hurghada",
"view": null,
"view_en": null,
"price": 3360000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة غرفة بمساحة {{area}} م² في مجاويش بالاس، الأدوار العلوية. مخطط الوحدة موجود في صفحتها، ورقم الوحدة بيتحدد على المخطط العام للمشروع. النموذج ده بيتكرر على الأدوار من الأول للرابع، فالسعر والمخطط واحد على كل دور.",
"desc_en": "1-bedroom apartment of {{area}} m² at Magawish Palace, Upper floors. The unit plan is on this page, and the unit number is marked on the project floor plate. This layout repeats on the first to fourth upper floors, so the plan and price are the same on each.",
"url": "https://el-fara3na.pages.dev/#/unit/MP-309"
},
{
"code": "MP-310",
"project": "magawish",
"kind": "flat",
"status": "offplan",
"availability": null,
"floor": 2,
"flabel": "الأدوار العلوية",
"flabel_en": "Upper floors",
"unit_no": 310,
"area": 71,
"beds": 1,
"baths": 1,
"type": "شقة غرفة",
"type_en": "1-bedroom apartment",
"loc": "مجاويش، الغردقة",
"loc_en": "Magawish, Hurghada",
"view": null,
"view_en": null,
"price": 3408000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة غرفة بمساحة {{area}} م² في مجاويش بالاس، الأدوار العلوية. مخطط الوحدة موجود في صفحتها، ورقم الوحدة بيتحدد على المخطط العام للمشروع. النموذج ده بيتكرر على الأدوار من الأول للرابع، فالسعر والمخطط واحد على كل دور.",
"desc_en": "1-bedroom apartment of {{area}} m² at Magawish Palace, Upper floors. The unit plan is on this page, and the unit number is marked on the project floor plate. This layout repeats on the first to fourth upper floors, so the plan and price are the same on each.",
"url": "https://el-fara3na.pages.dev/#/unit/MP-310"
},
{
"code": "MP-311",
"project": "magawish",
"kind": "flat",
"status": "offplan",
"availability": null,
"floor": 2,
"flabel": "الأدوار العلوية",
"flabel_en": "Upper floors",
"unit_no": 311,
"area": 44,
"beds": 1,
"baths": 1,
"type": "شقة غرفة",
"type_en": "1-bedroom apartment",
"loc": "مجاويش، الغردقة",
"loc_en": "Magawish, Hurghada",
"view": null,
"view_en": null,
"price": 2112000,
"delivery": null,
"delivery_en": null,
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة غرفة بمساحة {{area}} م² في مجاويش بالاس، الأدوار العلوية. مخطط الوحدة موجود في صفحتها، ورقم الوحدة بيتحدد على المخطط العام للمشروع. النموذج ده بيتكرر على الأدوار من الأول للرابع، فالسعر والمخطط واحد على كل دور.",
"desc_en": "1-bedroom apartment of {{area}} m² at Magawish Palace, Upper floors. The unit plan is on this page, and the unit number is marked on the project floor plate. This layout repeats on the first to fourth upper floors, so the plan and price are the same on each.",
"url": "https://el-fara3na.pages.dev/#/unit/MP-311"
},
{
"code": "KF-095",
"project": null,
"kind": null,
"status": "ready",
"availability": "available",
"floor": null,
"flabel": null,
"flabel_en": null,
"unit_no": null,
"area": 95,
"beds": null,
"baths": null,
"type": "وحدة سكنية",
"type_en": "Residential unit",
"loc": "الكهف، الغردقة",
"loc_en": "El Kahf, Hurghada",
"view": null,
"view_en": null,
"price": 1800000,
"delivery": "متشطبة خلال شهرين من التعاقد",
"delivery_en": "Finished within two months of signing",
"furnishing": "غير مفروشة",
"features": [
"على الطوب، بدون تشطيب"
],
"features_en": [
"Brick shell, no finishing"
],
"desc": "وحدة {{area}} م² في الكهف بالغردقة، لسه تحت الإنشاء — الحيطة على الطوب من غير محارة ولا تشطيب. السعر {{price}} ج.م كاش.",
"desc_en": "A {{area}} m² unit in El Kahf, Hurghada, still under construction, brick walls with no plaster or finishing. Cash price {{price}} EGP.",
"url": "https://el-fara3na.pages.dev/#/unit/KF-095"
},
{
"code": "NS-081",
"project": null,
"kind": null,
"status": "ready",
"availability": "available",
"floor": null,
"flabel": null,
"flabel_en": null,
"unit_no": null,
"area": 81,
"beds": null,
"baths": 1,
"type": "شقة إدارية",
"type_en": "Office unit",
"loc": "عمارة راية، النصر الرئيسي، الغردقة",
"loc_en": "Raya Building, El Nasr main road, Hurghada",
"view": null,
"view_en": null,
"price": 2850000,
"delivery": "جاهز للاستلام",
"delivery_en": "Ready to move in",
"furnishing": null,
"features": [
"تشطيب جديد لم يستخدم",
"وديعة الصيانة مدفوعة مدى الحياة",
"واجهة على الشارع الخلفي وحصة واجهة على الشارع الرئيسي"
],
"features_en": [
"New finishing, never used",
"Maintenance deposit paid for life",
"Facade on the rear street and a share of frontage on the main street"
],
"desc": "شقة إدارية {{area}} م² في عمارة راية على النصر الرئيسي في الغردقة، بتشطيب جديد لم يستخدم: أرضيات رخام، سقف جبس بسبوتات، وحمام مجهز. واجهة الشقة على الشارع الخلفي، ولها حصة واجهة على الشارع الرئيسي، ووديعة الصيانة مدفوعة مدى الحياة. السعر {{price}} ج.م كاش.",
"desc_en": "An {{area}} m² office unit in Raya Building on El Nasr main road in Hurghada, with new finishing that has never been used: marble floors, a false ceiling with spotlights and a fitted bathroom. The unit faces the rear street and has a share of frontage on the main street, and the maintenance deposit is paid for life. Cash price {{price}} EGP.",
"url": "https://el-fara3na.pages.dev/#/unit/NS-081"
},
{
"code": "RD-118",
"project": null,
"kind": null,
"status": "ready",
"availability": "available",
"floor": 2,
"flabel": "الدور التاني",
"flabel_en": "Second floor",
"unit_no": null,
"area": 118,
"beds": null,
"baths": null,
"type": "شقة",
"type_en": "Apartment",
"loc": "القيادات، الغردقة",
"loc_en": "El Qiyadat, Hurghada",
"view": "إطلالة على البحر",
"view_en": "Sea view",
"price": 4500000,
"delivery": "جاهز للاستلام فورًا",
"delivery_en": "Ready to move in now",
"furnishing": null,
"features": [
"أسانسير",
"حمام سباحة",
"إطلالة على البحر",
"تشطيب الترا سوبر لوكس",
"عقد أخضر مسجل"
],
"features_en": [
"Lift",
"Swimming pool",
"Sea view",
"Ultra super lux finishing",
"Green (registered) contract"
],
"desc": "شقة {{area}} م² في القيادات بالغردقة، في الدور التاني، بأسانسير وحمام سباحة وإطلالة على البحر، وتشطيب الترا سوبر لوكس. البيع بعقد أخضر مسجل، والسعر كاش.",
"desc_en": "A {{area}} m² apartment in El Qiyadat, Hurghada, on the second floor, with a lift, a swimming pool, a sea view and ultra super lux finishing. Sold with a registered green contract, cash price.",
"url": "https://el-fara3na.pages.dev/#/unit/RD-118"
},
{
"code": "RJ-G01",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 0,
"flabel": "الدور الأرضي",
"flabel_en": "Ground floor",
"unit_no": 1,
"area": 45,
"beds": 1,
"baths": null,
"type": "شقة بغرفة نوم",
"type_en": "One bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 1260000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفة نوم بمساحة {{area}} م² في رويال جوهرة، الدور الأرضي، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "One bedroom apartment of {{area}} m² at Royal Jawhara, Ground floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-G01"
},
{
"code": "RJ-G02",
"project": "jawhara",
"kind": "studio",
"status": "offplan",
"availability": "available",
"floor": 0,
"flabel": "الدور الأرضي",
"flabel_en": "Ground floor",
"unit_no": 2,
"area": 25,
"beds": null,
"baths": null,
"type": "استوديو",
"type_en": "Studio",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 700000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "استوديو بمساحة {{area}} م² في رويال جوهرة، الدور الأرضي، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "Studio of {{area}} m² at Royal Jawhara, Ground floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-G02"
},
{
"code": "RJ-G03",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 0,
"flabel": "الدور الأرضي",
"flabel_en": "Ground floor",
"unit_no": 3,
"area": 65,
"beds": 2,
"baths": null,
"type": "شقة بغرفتين",
"type_en": "Two bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 1820000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفتين بمساحة {{area}} م² في رويال جوهرة، الدور الأرضي، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "Two bedroom apartment of {{area}} m² at Royal Jawhara, Ground floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-G03"
},
{
"code": "RJ-G04",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 0,
"flabel": "الدور الأرضي",
"flabel_en": "Ground floor",
"unit_no": 4,
"area": 50,
"beds": 1,
"baths": null,
"type": "شقة بغرفة نوم",
"type_en": "One bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 1400000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفة نوم بمساحة {{area}} م² في رويال جوهرة، الدور الأرضي، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "One bedroom apartment of {{area}} m² at Royal Jawhara, Ground floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-G04"
},
{
"code": "RJ-G05",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 0,
"flabel": "الدور الأرضي",
"flabel_en": "Ground floor",
"unit_no": 5,
"area": 50,
"beds": 1,
"baths": null,
"type": "شقة بغرفة نوم",
"type_en": "One bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 1400000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفة نوم بمساحة {{area}} م² في رويال جوهرة، الدور الأرضي، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "One bedroom apartment of {{area}} m² at Royal Jawhara, Ground floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-G05"
},
{
"code": "RJ-G06",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 0,
"flabel": "الدور الأرضي",
"flabel_en": "Ground floor",
"unit_no": 6,
"area": 50,
"beds": 1,
"baths": null,
"type": "شقة بغرفة نوم",
"type_en": "One bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 1400000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفة نوم بمساحة {{area}} م² في رويال جوهرة، الدور الأرضي، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "One bedroom apartment of {{area}} m² at Royal Jawhara, Ground floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-G06"
},
{
"code": "RJ-G07",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 0,
"flabel": "الدور الأرضي",
"flabel_en": "Ground floor",
"unit_no": 7,
"area": 91,
"beds": 2,
"baths": null,
"type": "شقة بغرفتين",
"type_en": "Two bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 2457000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفتين بمساحة {{area}} م² في رويال جوهرة، الدور الأرضي، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "Two bedroom apartment of {{area}} m² at Royal Jawhara, Ground floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-G07"
},
{
"code": "RJ-G08",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 0,
"flabel": "الدور الأرضي",
"flabel_en": "Ground floor",
"unit_no": 8,
"area": 94,
"beds": 2,
"baths": null,
"type": "شقة بغرفتين",
"type_en": "Two bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 2538000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفتين بمساحة {{area}} م² في رويال جوهرة، الدور الأرضي، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "Two bedroom apartment of {{area}} m² at Royal Jawhara, Ground floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-G08"
},
{
"code": "RJ-101",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 1,
"flabel": "الدور الأول",
"flabel_en": "First floor",
"unit_no": 101,
"area": 52,
"beds": 1,
"baths": null,
"type": "شقة بغرفة نوم",
"type_en": "One bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 1560000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفة نوم بمساحة {{area}} م² في رويال جوهرة، الدور الأول، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "One bedroom apartment of {{area}} m² at Royal Jawhara, First floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-101"
},
{
"code": "RJ-102",
"project": "jawhara",
"kind": "studio",
"status": "offplan",
"availability": "available",
"floor": 1,
"flabel": "الدور الأول",
"flabel_en": "First floor",
"unit_no": 102,
"area": 30,
"beds": null,
"baths": null,
"type": "استوديو",
"type_en": "Studio",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 900000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "استوديو بمساحة {{area}} م² في رويال جوهرة، الدور الأول، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "Studio of {{area}} m² at Royal Jawhara, First floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-102"
},
{
"code": "RJ-103",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 1,
"flabel": "الدور الأول",
"flabel_en": "First floor",
"unit_no": 103,
"area": 115,
"beds": 3,
"baths": null,
"type": "شقة {{beds}} غرف",
"type_en": "{{beds}}-bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 3450000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة 3 غرف بمساحة {{area}} م² في رويال جوهرة، الدور الأول، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "Three bedroom apartment of {{area}} m² at Royal Jawhara, First floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-103"
},
{
"code": "RJ-104",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 1,
"flabel": "الدور الأول",
"flabel_en": "First floor",
"unit_no": 104,
"area": 55,
"beds": 1,
"baths": null,
"type": "شقة بغرفة نوم",
"type_en": "One bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 1650000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفة نوم بمساحة {{area}} م² في رويال جوهرة، الدور الأول، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "One bedroom apartment of {{area}} m² at Royal Jawhara, First floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-104"
},
{
"code": "RJ-105",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 1,
"flabel": "الدور الأول",
"flabel_en": "First floor",
"unit_no": 105,
"area": 55,
"beds": 1,
"baths": null,
"type": "شقة بغرفة نوم",
"type_en": "One bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 1650000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفة نوم بمساحة {{area}} م² في رويال جوهرة، الدور الأول، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "One bedroom apartment of {{area}} m² at Royal Jawhara, First floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-105"
},
{
"code": "RJ-106",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 1,
"flabel": "الدور الأول",
"flabel_en": "First floor",
"unit_no": 106,
"area": 55,
"beds": 1,
"baths": null,
"type": "شقة بغرفة نوم",
"type_en": "One bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 1650000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفة نوم بمساحة {{area}} م² في رويال جوهرة، الدور الأول، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "One bedroom apartment of {{area}} m² at Royal Jawhara, First floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-106"
},
{
"code": "RJ-107",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 1,
"flabel": "الدور الأول",
"flabel_en": "First floor",
"unit_no": 107,
"area": 55,
"beds": 1,
"baths": null,
"type": "شقة بغرفة نوم",
"type_en": "One bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 1650000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفة نوم بمساحة {{area}} م² في رويال جوهرة، الدور الأول، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "One bedroom apartment of {{area}} m² at Royal Jawhara, First floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-107"
},
{
"code": "RJ-108",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 1,
"flabel": "الدور الأول",
"flabel_en": "First floor",
"unit_no": 108,
"area": 95,
"beds": 2,
"baths": null,
"type": "شقة بغرفتين",
"type_en": "Two bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 2755000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفتين بمساحة {{area}} م² في رويال جوهرة، الدور الأول، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "Two bedroom apartment of {{area}} m² at Royal Jawhara, First floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-108"
},
{
"code": "RJ-109",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 1,
"flabel": "الدور الأول",
"flabel_en": "First floor",
"unit_no": 109,
"area": 98,
"beds": 2,
"baths": null,
"type": "شقة بغرفتين",
"type_en": "Two bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 2842000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفتين بمساحة {{area}} م² في رويال جوهرة، الدور الأول، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "Two bedroom apartment of {{area}} m² at Royal Jawhara, First floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-109"
},
{
"code": "RJ-201",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 2,
"flabel": "الدور التاني",
"flabel_en": "Second floor",
"unit_no": 201,
"area": 52,
"beds": 1,
"baths": null,
"type": "شقة بغرفة نوم",
"type_en": "One bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 1560000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفة نوم بمساحة {{area}} م² في رويال جوهرة، الدور التاني، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "One bedroom apartment of {{area}} m² at Royal Jawhara, Second floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-201"
},
{
"code": "RJ-202",
"project": "jawhara",
"kind": "studio",
"status": "offplan",
"availability": "available",
"floor": 2,
"flabel": "الدور التاني",
"flabel_en": "Second floor",
"unit_no": 202,
"area": 30,
"beds": null,
"baths": null,
"type": "استوديو",
"type_en": "Studio",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 900000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "استوديو بمساحة {{area}} م² في رويال جوهرة، الدور التاني، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "Studio of {{area}} m² at Royal Jawhara, Second floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-202"
},
{
"code": "RJ-203",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 2,
"flabel": "الدور التاني",
"flabel_en": "Second floor",
"unit_no": 203,
"area": 115,
"beds": 3,
"baths": null,
"type": "شقة {{beds}} غرف",
"type_en": "{{beds}}-bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 3450000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة 3 غرف بمساحة {{area}} م² في رويال جوهرة، الدور التاني، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "Three bedroom apartment of {{area}} m² at Royal Jawhara, Second floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-203"
},
{
"code": "RJ-204",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 2,
"flabel": "الدور التاني",
"flabel_en": "Second floor",
"unit_no": 204,
"area": 55,
"beds": 1,
"baths": null,
"type": "شقة بغرفة نوم",
"type_en": "One bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 1650000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفة نوم بمساحة {{area}} م² في رويال جوهرة، الدور التاني، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "One bedroom apartment of {{area}} m² at Royal Jawhara, Second floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-204"
},
{
"code": "RJ-205",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 2,
"flabel": "الدور التاني",
"flabel_en": "Second floor",
"unit_no": 205,
"area": 55,
"beds": 1,
"baths": null,
"type": "شقة بغرفة نوم",
"type_en": "One bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 1650000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفة نوم بمساحة {{area}} م² في رويال جوهرة، الدور التاني، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "One bedroom apartment of {{area}} m² at Royal Jawhara, Second floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-205"
},
{
"code": "RJ-206",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 2,
"flabel": "الدور التاني",
"flabel_en": "Second floor",
"unit_no": 206,
"area": 55,
"beds": 1,
"baths": null,
"type": "شقة بغرفة نوم",
"type_en": "One bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 1650000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفة نوم بمساحة {{area}} م² في رويال جوهرة، الدور التاني، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "One bedroom apartment of {{area}} m² at Royal Jawhara, Second floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-206"
},
{
"code": "RJ-207",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 2,
"flabel": "الدور التاني",
"flabel_en": "Second floor",
"unit_no": 207,
"area": 55,
"beds": 1,
"baths": null,
"type": "شقة بغرفة نوم",
"type_en": "One bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 1650000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفة نوم بمساحة {{area}} م² في رويال جوهرة، الدور التاني، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "One bedroom apartment of {{area}} m² at Royal Jawhara, Second floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-207"
},
{
"code": "RJ-208",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 2,
"flabel": "الدور التاني",
"flabel_en": "Second floor",
"unit_no": 208,
"area": 95,
"beds": 2,
"baths": null,
"type": "شقة بغرفتين",
"type_en": "Two bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 2755000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفتين بمساحة {{area}} م² في رويال جوهرة، الدور التاني، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "Two bedroom apartment of {{area}} m² at Royal Jawhara, Second floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-208"
},
{
"code": "RJ-209",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 2,
"flabel": "الدور التاني",
"flabel_en": "Second floor",
"unit_no": 209,
"area": 98,
"beds": 2,
"baths": null,
"type": "شقة بغرفتين",
"type_en": "Two bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 2842000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفتين بمساحة {{area}} م² في رويال جوهرة، الدور التاني، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "Two bedroom apartment of {{area}} m² at Royal Jawhara, Second floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-209"
},
{
"code": "RJ-301",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 3,
"flabel": "الدور التالت",
"flabel_en": "Third floor",
"unit_no": 301,
"area": 52,
"beds": 1,
"baths": null,
"type": "شقة بغرفة نوم",
"type_en": "One bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 1560000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفة نوم بمساحة {{area}} م² في رويال جوهرة، الدور التالت، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "One bedroom apartment of {{area}} m² at Royal Jawhara, Third floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-301"
},
{
"code": "RJ-302",
"project": "jawhara",
"kind": "studio",
"status": "offplan",
"availability": "available",
"floor": 3,
"flabel": "الدور التالت",
"flabel_en": "Third floor",
"unit_no": 302,
"area": 30,
"beds": null,
"baths": null,
"type": "استوديو",
"type_en": "Studio",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 900000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "استوديو بمساحة {{area}} م² في رويال جوهرة، الدور التالت، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "Studio of {{area}} m² at Royal Jawhara, Third floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-302"
},
{
"code": "RJ-303",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 3,
"flabel": "الدور التالت",
"flabel_en": "Third floor",
"unit_no": 303,
"area": 115,
"beds": 3,
"baths": null,
"type": "شقة {{beds}} غرف",
"type_en": "{{beds}}-bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 3450000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة 3 غرف بمساحة {{area}} م² في رويال جوهرة، الدور التالت، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "Three bedroom apartment of {{area}} m² at Royal Jawhara, Third floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-303"
},
{
"code": "RJ-304",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 3,
"flabel": "الدور التالت",
"flabel_en": "Third floor",
"unit_no": 304,
"area": 55,
"beds": 1,
"baths": null,
"type": "شقة بغرفة نوم",
"type_en": "One bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 1650000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفة نوم بمساحة {{area}} م² في رويال جوهرة، الدور التالت، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "One bedroom apartment of {{area}} m² at Royal Jawhara, Third floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-304"
},
{
"code": "RJ-305",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 3,
"flabel": "الدور التالت",
"flabel_en": "Third floor",
"unit_no": 305,
"area": 55,
"beds": 1,
"baths": null,
"type": "شقة بغرفة نوم",
"type_en": "One bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 1650000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفة نوم بمساحة {{area}} م² في رويال جوهرة، الدور التالت، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "One bedroom apartment of {{area}} m² at Royal Jawhara, Third floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-305"
},
{
"code": "RJ-306",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 3,
"flabel": "الدور التالت",
"flabel_en": "Third floor",
"unit_no": 306,
"area": 55,
"beds": 1,
"baths": null,
"type": "شقة بغرفة نوم",
"type_en": "One bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 1650000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفة نوم بمساحة {{area}} م² في رويال جوهرة، الدور التالت، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "One bedroom apartment of {{area}} m² at Royal Jawhara, Third floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-306"
},
{
"code": "RJ-307",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 3,
"flabel": "الدور التالت",
"flabel_en": "Third floor",
"unit_no": 307,
"area": 55,
"beds": 1,
"baths": null,
"type": "شقة بغرفة نوم",
"type_en": "One bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 1650000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفة نوم بمساحة {{area}} م² في رويال جوهرة، الدور التالت، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "One bedroom apartment of {{area}} m² at Royal Jawhara, Third floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-307"
},
{
"code": "RJ-308",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 3,
"flabel": "الدور التالت",
"flabel_en": "Third floor",
"unit_no": 308,
"area": 95,
"beds": 2,
"baths": null,
"type": "شقة بغرفتين",
"type_en": "Two bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 2755000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفتين بمساحة {{area}} م² في رويال جوهرة، الدور التالت، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "Two bedroom apartment of {{area}} m² at Royal Jawhara, Third floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-308"
},
{
"code": "RJ-309",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 3,
"flabel": "الدور التالت",
"flabel_en": "Third floor",
"unit_no": 309,
"area": 98,
"beds": 2,
"baths": null,
"type": "شقة بغرفتين",
"type_en": "Two bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 2842000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفتين بمساحة {{area}} م² في رويال جوهرة، الدور التالت، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "Two bedroom apartment of {{area}} m² at Royal Jawhara, Third floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-309"
},
{
"code": "RJ-401",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 4,
"flabel": "الدور الرابع",
"flabel_en": "Fourth floor",
"unit_no": 401,
"area": 52,
"beds": 1,
"baths": null,
"type": "شقة بغرفة نوم",
"type_en": "One bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 1560000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفة نوم بمساحة {{area}} م² في رويال جوهرة، الدور الرابع، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "One bedroom apartment of {{area}} m² at Royal Jawhara, Fourth floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-401"
},
{
"code": "RJ-402",
"project": "jawhara",
"kind": "studio",
"status": "offplan",
"availability": "available",
"floor": 4,
"flabel": "الدور الرابع",
"flabel_en": "Fourth floor",
"unit_no": 402,
"area": 30,
"beds": null,
"baths": null,
"type": "استوديو",
"type_en": "Studio",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 900000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "استوديو بمساحة {{area}} م² في رويال جوهرة، الدور الرابع، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "Studio of {{area}} m² at Royal Jawhara, Fourth floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-402"
},
{
"code": "RJ-403",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 4,
"flabel": "الدور الرابع",
"flabel_en": "Fourth floor",
"unit_no": 403,
"area": 115,
"beds": 3,
"baths": null,
"type": "شقة {{beds}} غرف",
"type_en": "{{beds}}-bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 3450000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة 3 غرف بمساحة {{area}} م² في رويال جوهرة، الدور الرابع، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "Three bedroom apartment of {{area}} m² at Royal Jawhara, Fourth floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-403"
},
{
"code": "RJ-404",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 4,
"flabel": "الدور الرابع",
"flabel_en": "Fourth floor",
"unit_no": 404,
"area": 55,
"beds": 1,
"baths": null,
"type": "شقة بغرفة نوم",
"type_en": "One bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 1650000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفة نوم بمساحة {{area}} م² في رويال جوهرة، الدور الرابع، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "One bedroom apartment of {{area}} m² at Royal Jawhara, Fourth floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-404"
},
{
"code": "RJ-405",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 4,
"flabel": "الدور الرابع",
"flabel_en": "Fourth floor",
"unit_no": 405,
"area": 55,
"beds": 1,
"baths": null,
"type": "شقة بغرفة نوم",
"type_en": "One bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 1650000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفة نوم بمساحة {{area}} م² في رويال جوهرة، الدور الرابع، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "One bedroom apartment of {{area}} m² at Royal Jawhara, Fourth floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-405"
},
{
"code": "RJ-406",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 4,
"flabel": "الدور الرابع",
"flabel_en": "Fourth floor",
"unit_no": 406,
"area": 55,
"beds": 1,
"baths": null,
"type": "شقة بغرفة نوم",
"type_en": "One bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 1650000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفة نوم بمساحة {{area}} م² في رويال جوهرة، الدور الرابع، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "One bedroom apartment of {{area}} m² at Royal Jawhara, Fourth floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-406"
},
{
"code": "RJ-407",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 4,
"flabel": "الدور الرابع",
"flabel_en": "Fourth floor",
"unit_no": 407,
"area": 55,
"beds": 1,
"baths": null,
"type": "شقة بغرفة نوم",
"type_en": "One bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 1650000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفة نوم بمساحة {{area}} م² في رويال جوهرة، الدور الرابع، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "One bedroom apartment of {{area}} m² at Royal Jawhara, Fourth floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-407"
},
{
"code": "RJ-408",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 4,
"flabel": "الدور الرابع",
"flabel_en": "Fourth floor",
"unit_no": 408,
"area": 95,
"beds": 2,
"baths": null,
"type": "شقة بغرفتين",
"type_en": "Two bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 2755000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفتين بمساحة {{area}} م² في رويال جوهرة، الدور الرابع، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "Two bedroom apartment of {{area}} m² at Royal Jawhara, Fourth floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-408"
},
{
"code": "RJ-409",
"project": "jawhara",
"kind": "flat",
"status": "offplan",
"availability": "available",
"floor": 4,
"flabel": "الدور الرابع",
"flabel_en": "Fourth floor",
"unit_no": 409,
"area": 98,
"beds": 2,
"baths": null,
"type": "شقة بغرفتين",
"type_en": "Two bedroom apartment",
"loc": "منطقة الأحياء، الغردقة",
"loc_en": "Al Ahyaa, Hurghada",
"view": "الشارع",
"view_en": "Street",
"price": 2842000,
"delivery": "التسليم خلال {{delivery}} شهر من التعاقد",
"delivery_en": "Handover within {{delivery}} months of signing",
"furnishing": null,
"features": [],
"features_en": [],
"desc": "شقة بغرفتين بمساحة {{area}} م² في رويال جوهرة، الدور الرابع، بفيو على الشارع. المخطط في صفحة الوحدة، ورقم الوحدة محدد على مخطط الدور في الكتالوج. السعر {{price}} جنيه بمعدل {{perM}} جنيه للمتر، والمقدم {{down}}% والباقي على {{months}} شهر.",
"desc_en": "Two bedroom apartment of {{area}} m² at Royal Jawhara, Fourth floor, street view. The unit plan is on this page, and the unit number is marked on the floor plan in the catalogue. Price {{price}} EGP at {{perM}} EGP per m², with {{down}}% down and the balance over {{months}} months.",
"url": "https://el-fara3na.pages.dev/#/unit/RJ-409"
}
]
};


// ---- engine.js ----

/**
 * El Fara3na Sales — catalogue assistant.
 * Every number in an answer is computed here from data/units.json.
 * No language model writes prices, codes, areas or payment figures.
 */

const SITE = CATALOG.site;
const UNITS = CATALOG.units;
const PROJECTS = CATALOG.projects;
const BY_CODE = new Map(UNITS.map((u) => [u.code, u]));
const PROJ = new Map(PROJECTS.map((p) => [p.id, p]));
const PHONE = SITE.phone_display;
const WA = "https://wa.me/" + SITE.whatsapp;

const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

function normalize(text) {
  return String(text || "")
    .replace(/[٠-٩]/g, (d) => String(AR_DIGITS.indexOf(d)))
    .replace(/[۰-۹]/g, (d) => String(FA_DIGITS.indexOf(d)))
    .replace(/[إأآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[ًٌٍَُِّْـ]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}
const isAr = (q) => /[\u0600-\u06FF]/.test(String(q || ""));
const fmt = (n) => Number(n || 0).toLocaleString("en-US");
const perM = (u) => Math.round(u.price / (u.area || 1));
const clean = (t) => (t && String(t).includes("{{") ? null : t);
const pname = (id, en) => (PROJ.get(id) ? (en ? PROJ.get(id).name_en : PROJ.get(id).name_ar) : en ? "standalone unit" : "وحدات مستقلة");
const plural = (n, one, two, few, many) => (n === 1 ? one : n === 2 ? two : n >= 3 && n <= 10 ? few : many);
const unitCount = (n, en) => (en ? n + (n === 1 ? " unit" : " units") : n + " " + plural(n, "وحدة", "وحدتين", "وحدات", "وحدة"));
const instCount = (n, en) => (en ? n + " instalments" : n + " " + plural(n, "قسط", "قسطين", "أقساط", "قسط"));

const egp = (n, en) => (en ? "EGP " + fmt(n) : fmt(n) + " جنيه");
const m2 = (n, en) => (en ? n + " m²" : n + " م²");
const tail = (en) => (en ? "To ask or book a viewing: " + PHONE + " (WhatsApp) " + WA : "للاستفسار أو المعاينة: " + PHONE + " (واتساب) " + WA);

function bedsTxt(u, en) {
  if (u.kind === "ground") return en ? (u.type_en || "ground-floor unit") : (u.type || "وحدة أرضية");
  const studio = u.kind === "studio" || u.beds === 0;
  if (studio) return en ? "studio" : "استوديو";
  if (u.beds == null) return en ? (u.type_en || "unit") : (u.type || "وحدة");
  if (en) return u.beds + (u.beds === 1 ? " bedroom" : " bedrooms");
  if (u.beds === 1) return "غرفة نوم واحدة";
  if (u.beds === 2) return "غرفتين نوم";
  return u.beds + " غرف نوم";
}
function floorTxt(u, en) {
  if (en) return u.flabel_en || (u.floor === 0 ? "Ground floor" : u.floor == null ? null : "Floor " + u.floor);
  if (u.flabel) return u.flabel;
  if (u.floor === 0) return "الدور الأرضي";
  if (u.floor == null) return null;
  return "الدور " + u.floor;
}
function availTxt(u, en) {
  if (u.availability === "sold") return en ? "sold" : "اتباعت";
  if (u.availability === "available") return en ? "available" : "متاحة";
  return en ? "availability not recorded in the catalogue" : "الحالة مش مسجلة في الكتالوج";
}

/* --------------------------------------------------------------- payment */
function roundPlan(total, downPct, count, period) {
  const down = Math.round((total * downPct) / 100);
  return { down, inst: Math.round((total - down) / count), count, period };
}
function plansFor(u) {
  const p = u.project ? PROJ.get(u.project) : null;
  const pricing = p && p.pricing ? p.pricing : null;
  const out = [];
  if (!pricing) {
    out.push({ key: "cash", name: "كاش", nameEn: "cash", total: u.price, down: 0, inst: 0, count: 0, period: "cash" });
    return out;
  }
  if (pricing.mode === "downplans") {
    for (const pl of pricing.plans || []) {
      if (pl.mode === "cash" || (pl.discount_pct && !pl.down_pct)) {
        const total = Math.round((u.price * (100 - (pl.discount_pct || 0))) / 100);
        out.push({ key: "cash", name: "كاش بخصم " + (pl.discount_pct || 0) + "%", nameEn: (pl.discount_pct || 0) + "% cash discount", total, down: 0, inst: 0, count: 0, period: "cash" });
        continue;
      }
      const r = roundPlan(u.price, pl.down_pct, pl.count, "quarterly");
      out.push({ key: "d" + pl.down_pct, name: "مقدم " + pl.down_pct + "%", nameEn: pl.down_pct + "% down", total: u.price, ...r, years: pl.years });
    }
    return out;
  }
  if (pricing.mode === "single") {
    const r = roundPlan(u.price, pricing.down_pct, pricing.inst_count, pricing.period === "month" ? "monthly" : "quarterly");
    out.push({ key: "d" + pricing.down_pct, name: "مقدم " + pricing.down_pct + "%", nameEn: pricing.down_pct + "% down", total: u.price, ...r });
    return out;
  }
  const zone = u.kind === "ground" ? pricing.ground : pricing.flats;
  if (!zone) return out;
  if (zone.per_m_cash) out.push({ key: "cash", name: "كاش بخصم " + (pricing.cash_disc_pct || 0) + "%", nameEn: (pricing.cash_disc_pct || 0) + "% cash discount", total: u.area * zone.per_m_cash, down: 0, inst: 0, count: 0, period: "cash" });
  if (zone.per_m_down35) {
    const total = u.area * zone.per_m_down35;
    out.push({ key: "d35", name: "مقدم 35%", nameEn: "35% down", total, ...roundPlan(total, 35, pricing.inst_count, "quarterly") });
  }
  if (zone.per_m_down50) {
    const total = u.area * zone.per_m_down50;
    out.push({ key: "d50", name: "مقدم 50% بخصم " + (pricing.down50_disc_pct || 0) + "%", nameEn: "50% down (" + (pricing.down50_disc_pct || 0) + "% off)", total, ...roundPlan(total, 50, pricing.inst_count, "quarterly") });
  }
  return out;
}
function planLine(pl, en) {
  const name = en ? pl.nameEn : pl.name;
  if (pl.period === "cash") return "• " + name + ": " + egp(pl.total, en) + (en ? " in one payment" : " دفعة واحدة");
  const per = en ? pl.period : pl.period === "monthly" ? "شهرية" : "ربع سنوية";
  return "• " + name + ": " + (en ? "down " : "مقدم ") + egp(pl.down, en) + (en ? ", then " : " والباقي ") + instCount(pl.count, en) + (en ? " of " : " × ") + egp(pl.inst, en);
}

/* ---------------------------------------------------------------- parser */
const PROJECT_ALIASES = [
  ["vestora", /(vestora|فيستورا|فستورا|فيستوره|فستوره|vestora plaza)/],
  ["magawish", /(magawish|مجاويش|مجاوش|مجاوس|magawish palace)/],
  ["jawhara", /(jawhara|رويال جوهره|جوهره|جواهر|royal jawhara)/],
];
const OUTSIDE = [
  ["الجونة", "El Gouna", /(الجونه|el gouna|gouna)/],
  ["سهل حشيش", "Sahl Hasheesh", /(سهل حشيش|sahl hasheesh)/],
  ["مرسى علم", "Marsa Alam", /(مرسي علم|marsa alam)/],
  ["شرم الشيخ", "Sharm El Sheikh", /(شرم الشيخ|sharm)/],
  ["العين السخنة", "Ain Sokhna", /(العين السخنه|السخنه|sokhna)/],
  ["القاهرة", "Cairo", /(القاهره|cairo)/],
  ["الإسكندرية", "Alexandria", /(الاسكندريه|alexandria)/],
  ["دبي", "Dubai", /(دبي|dubai)/],
  ["الساحل الشمالي", "the North Coast", /(الساحل الشمالي|العلمين|alamein)/],
];
const FLOORS = [
  ["pool", /(حمام السباحه|البسين|بسين|pool)/],
  ["ground", /(الارضي|ارضي|ground)/],
  ["first", /(الدور الاول|الاول|first)/],
  ["second", /(التاني|الثاني|تاني|ثاني|second)/],
  ["third", /(التالت|الثالث|تالت|ثالث|third)/],
  ["fourth", /(الرابع|رابع|fourth)/],
  ["fifth", /(الخامس|خامس|fifth)/],
  ["sixth", /(السادس|سادس|sixth)/],
  ["seventh", /(السابع|سابع|seventh)/],
  ["eighth", /(الثامن|ثامن|eighth)/],
  ["ninth", /(التاسع|تاسع|ninth)/],
  ["tenth", /(العاشر|عاشر|tenth)/],
  ["upper", /(الادوار العلويه|العلويه|علوي|top floors)/],
  ["top", /(اخر دور|اعلي دور|الدور الاخير|top floor)/],
];
const FLOOR_NUM = { ground: 0, first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10 };
const FLOOR_AR = { ground: "الدور الأرضي", first: "الدور الأول", second: "الدور الثاني", third: "الدور الثالث", fourth: "الدور الرابع", fifth: "الدور الخامس", sixth: "الدور السادس", seventh: "الدور السابع", eighth: "الدور الثامن", ninth: "الدور التاسع", tenth: "الدور العاشر", pool: "حمام السباحة", upper: "الأدوار العلوية", top: "آخر دور" };
const FLOOR_EN = { ground: "ground floor", first: "first floor", second: "second floor", third: "third floor", fourth: "fourth floor", fifth: "fifth floor", sixth: "sixth floor", seventh: "seventh floor", eighth: "eighth floor", ninth: "ninth floor", tenth: "tenth floor", pool: "pool level", upper: "upper floors", top: "top floor" };
const AREAS = [
  ["الكهف", /(الكهف|kahf)/],
  ["النصر", /(النصر|nasr)/],
  ["الأحياء", /(الاحياء|الاحياء|ahyaa)/],
  ["القيادات", /(القيادات|qiyadat)/],
  ["مجاويش", /(مجاويش|مجاوش)/],
];
const FEATURES = [
  ["sea", /(بحر|sea view|seaview)/],
  ["pool", /(مسبح|حمام سباحه|pool)/],
  ["lift", /(اسانسير|elevator|lift)/],
  ["furnished", /(مفروش|furnished)/],
  ["green", /(عقد اخضر|green contract|مسجل|registered)/],
];

function money(text) {
  let t = String(text || "").toLowerCase().replace(/ونصف|ونص/g, ".5");
  t = t.replace(/[,٬\s]/g, "");
  const m = t.match(/^(\d+(?:\.\d+)?)?(مليون|million|الف|k|thousand|م)?(\.5)?/);
  if (!m) return null;
  let n = m[1] ? parseFloat(m[1]) : m[2] ? 1 : null;
  if (n == null) return null;
  const u = m[2] || "";
  if (u.startsWith("مليون") || u === "million") n *= 1e6;
  else if (u.startsWith("الف") || u === "k" || u === "thousand") n *= 1e3;
  else if (n < 1000) n *= 1e6;
  if (m[3]) n += u.startsWith("الف") || u === "k" ? 500 : 500000;
  return Math.round(n);
}

function parseQuestion(raw) {
  const q = normalize(raw);
  const rawS = String(raw || "");
  const f = { raw: rawS, project: null, code: null, unknownCode: null, bedrooms: null, floor: null,
    minPrice: null, maxPrice: null, target: null, area: null, areaPlace: null, features: [],
    availability: null, readiness: null, outside: null, outsideEn: null, unknownProject: null, intent: null, wantsCount: false };

  for (const [id, re] of PROJECT_ALIASES) if (re.test(q)) { f.project = id; break; }
  for (const [ar, en, re] of OUTSIDE) if (re.test(q)) { f.outside = ar; f.outsideEn = en; break; }
  if (!f.project) {
    const m = q.match(/(?<!ال)(?:مشروع|project)\s+([^\s،,.؟?!]{3,})/);
    const stop = /^(كله|كلها|ده|دي|اللي|فيه|فيها|عندكم|عندك|تاني|تانى|معين|جديد|صغير|كبير)$/;
    if (m && !stop.test(m[1])) f.unknownProject = m[1];
  }
  for (const [place, re] of AREAS) if (re.test(q)) { f.areaPlace = place; break; }

  const codes = (rawS.toUpperCase().match(/\b[A-Z]{2,3}-[A-Z0-9]{1,4}(?:-[A-Z0-9]{1,4})?\b/g) || []);
  for (const c of codes) if (BY_CODE.has(c) && !f.code) f.code = c;
  if (!f.code && codes.length) f.unknownCode = codes[0];

  if (/(استوديو|ستوديو|studio)/.test(q)) f.bedrooms = 0;
  else if (/(غرفتين|اوضتين|غرفتان|اوضتان|2\s*(غرف|غرفه|اوض|اوضه|bed|bedroom|br|room)|two\s*(bed|bedroom))/.test(q)) f.bedrooms = 2;
  else if (/(3|تلات|ثلاث)\s*(غرف|غرفه|اوض|اوضه|bed|bedroom|br)/.test(q)) f.bedrooms = 3;
  else if (/(4|اربع)\s*(غرف|غرفه|اوض|اوضه|bed|bedroom|br)/.test(q)) f.bedrooms = 4;
  else if (/(غرفه واحده|اوضه واحده|غرفه نوم واحده|1\s*(غرف|اوض|اوضه|bed|bedroom|br)|one\s*(bed|bedroom))/.test(q)) f.bedrooms = 1;
  else if (/(غرفه|اوضه)/.test(q) && /(عايز|عاوز|محتاج|باحث|بدور|مطلوب|عندكم|فيه)/.test(q)) f.bedrooms = 1;

  if (/دور|طابق|level|floor|سباحه|بسين|pool|علوي/.test(q)) {
    for (const [key, re] of FLOORS) if (re.test(q)) { f.floor = key; break; }
    if (!f.floor) {
      const m = q.match(/(?:دور|طابق|floor|level)\s*(?:رقم\s*)?(\d{1,2})/);
      if (m) f.floor = Number(m[1]) === 0 ? "ground" : String(Number(m[1]));
    }
  }

  const between = q.match(/(?:بين|من)\s*([\d.,]+\s*(?:مليون|million|الف|k|thousand|م)?)\s*(?:و|ل|الي|to|-)\s*([\d.,]+\s*(?:مليون|million|الف|k|thousand|م)?)/);
  if (between) {
    const a = money(between[1]), b = money(between[2]);
    if (a && b) { f.minPrice = Math.min(a, b); f.maxPrice = Math.max(a, b); }
  }
  if (f.maxPrice == null) {
    const under = q.match(/(?:تحت|اقل من|لحد|في حدود|بحد اقصي|مش اكتر من|ما يزيدش عن|under|below|less than|up to|max(?:imum)?|within)\s*([\d.,]+\s*(?:مليون|million|الف|k|thousand|م)?)/);
    if (under) f.maxPrice = money(under[1]);
  }
  if (f.minPrice == null) {
    const over = q.match(/(?:فوق|اكتر من|اكثر من|over|above|more than)\s*([\d.,]+\s*(?:مليون|million|الف|k|thousand|م)?)/);
    if (over) f.minPrice = money(over[1]);
  }
  if (f.maxPrice == null && f.minPrice == null) {
    const bare = q.match(/(?:^|\s|ب|حوالي|بحدود)\s*((?:\d[\d.,]*\s*)?(?:مليون|million|الف|k|thousand)(?:\s*(?:ونص|ونصف))?)(?=\s|$|[،.؟!])/);
    if (bare) f.target = money(bare[1]);
  }

  const am = q.match(/(\d{2,4})\s*(?:متر|م2|م²|m2|sqm|square met)/);
  if (am) f.area = Number(am[1]);
  for (const [key, re] of FEATURES) if (re.test(q)) f.features.push(key);

  if (/(اتباع|اتباعت|مباع|مباعه|مبيعه|sold|محجوز|خلصت|خلص)/.test(q)) f.availability = "sold";
  else if (/(متاح|متاحه|فاضي|فاضيه|فاضل|متبقي|متبقيه|available|موجود)/.test(q)) f.availability = "available";
  if (/(جاهز|جاهزه|استلام فوري|تسليم فوري|ready|move in)/.test(q)) f.readiness = "ready";

  const paymentWords = /(مقدم|اقساط|قسط|سداد|تقسيط|كاش|دفعه|installment|payment plan|down payment)/.test(q);
  const priceWord = /(سعر|بكام|price|cost)/.test(q);
  f.wantsCount = /(^|\s)(كام|كم|عدد)(\s|$)|how many/.test(q) && /(وحده|وحدات|شقه|شقق|unit)/.test(q) && !priceWord;

  if (codes.length >= 2 && /(الفرق|فرق|قارن|compare|ولا|vs)/.test(q)) f.intent = "compare";
  else if (f.code) f.intent = "detail";
  else if (f.unknownCode) f.intent = "unknown_code";
  else if (f.outside) f.intent = "outside";
  else if (f.unknownProject && !f.project) f.intent = "unknown_project";
  else if (paymentWords && !f.bedrooms && !f.maxPrice && !f.minPrice && !f.target) f.intent = "payment";
  else if (/(سعر المتر|سعر متر|المتر بكام|per m|per meter|price per)/.test(q) && !f.area) f.intent = "per_meter";
  else if (f.availability === "sold") f.intent = "sold";
  else if (f.readiness === "ready") f.intent = "ready";
  else if (f.wantsCount) f.intent = "count";
  else if (/(ارخص|اقل سعر|cheapest|lowest)/.test(q)) f.intent = "cheapest";
  else if (/(اغلي|اعلي سعر|most expensive)/.test(q)) f.intent = "dearest";
  else if (priceWord && !f.maxPrice && !f.minPrice && !f.target && !f.bedrooms && !f.floor && !f.area && !f.areaPlace) f.intent = "price";
  else if (/(فين المشروع|فين |مكان|عنوان|موقع|where|التسليم|امتي التسليم|مساحه الارض|مواصفات|معلومات)/.test(q) && !f.bedrooms) f.intent = "project_info";
  else if (/(شكرا|متشكر|تسلم|thanks|thank you)/.test(q)) f.intent = "thanks";
  else if (/(السلام عليكم|ازيك|اهلا|هاي|hello|hi\b|صباح|مساء)/.test(q)) f.intent = "greeting";
  else if (f.project || f.bedrooms != null || f.floor || f.maxPrice || f.minPrice || f.target || f.area || f.areaPlace || f.features.length) f.intent = "list";
  else f.intent = "open";
  return f;
}

/* ------------------------------------------------------------- filtering */
function floorMatches(u, floor) {
  if (!floor) return true;
  if (floor === "top") {
    const same = UNITS.filter((x) => x.project === u.project && x.floor != null).map((x) => x.floor);
    return u.floor === Math.max(...same);
  }
  if (FLOOR_NUM[floor] != null) {
    if (u.floor === FLOOR_NUM[floor]) return true;
    const label = normalize(u.flabel || "");
    if (floor === "ground" && /ارضي/.test(label)) return true;
    if (floor === "first" && /الاول/.test(label)) return true;
    return false;
  }
  const label = normalize(u.flabel || "");
  if (floor === "pool") return /سباحه|بسين/.test(label);
  if (floor === "upper") return /علوي/.test(label);
  return true;
}
const FEATURE_RE = {
  sea: /بحر|sea view|seaview/,
  pool: /مسبح|حمام سباحه|سباحه|pool/,
  lift: /اسانسير|elevator|lift/,
  furnished: /مفروش|furnished/,
  green: /عقد اخضر|green contract|مسجل|registered/,
};
function featureMatches(u, keys) {
  if (!keys.length) return true;
  const hay = normalize([u.features.join(" "), u.desc || "", u.view || "", u.features_en.join(" "), u.desc_en || "", u.view_en || ""].join(" "));
  return keys.every((k) => FEATURE_RE[k].test(hay));
}
function filterUnits(f, opts = {}) {
  const { ignorePrice = false, ignoreBeds = false, ignoreFloor = false, ignoreArea = false, ignoreFeatures = false, includeSold = false } = opts;
  return UNITS.filter((u) => {
    if (f.project && u.project !== f.project) return false;
    if (f.code && u.code !== f.code) return false;
    if (!ignoreBeds && f.bedrooms != null) {
      const beds = u.kind === "studio" ? 0 : u.beds;
      if (beds !== f.bedrooms) return false;
    }
    if (!ignoreFloor && f.floor && !floorMatches(u, f.floor)) return false;
    if (!ignoreArea && f.area != null) {
      const tol = Math.max(8, Math.round(f.area * 0.12));
      if (Math.abs(u.area - f.area) > tol) return false;
    }
    if (f.areaPlace) {
      const hay = normalize((u.loc || "") + " " + (u.loc_en || "") + " " + (u.project ? pname(u.project, true) : ""));
      if (!hay.includes(normalize(f.areaPlace))) return false;
    }
    if (!ignoreFeatures && !featureMatches(u, f.features)) return false;
    if (!ignorePrice) {
      if (f.maxPrice != null && u.price > f.maxPrice) return false;
      if (f.minPrice != null && u.price < f.minPrice) return false;
      if (f.target != null && !(u.price <= f.target * 1.1 && u.price >= f.target * 0.45)) return false;
    }
    if (f.availability === "sold") { if (u.availability !== "sold") return false; }
    else if (f.availability === "available") { if (u.availability === "sold") return false; }
    else if (!includeSold && f.intent !== "sold") { if (u.availability === "sold") return false; }
    if (f.readiness === "ready" && u.status !== "ready") return false;
    return true;
  });
}
const byPrice = (a, b) => a.price - b.price;

function describeFilter(f, en) {
  const bits = [];
  if (f.project) bits.push(pname(f.project, en));
  if (f.bedrooms != null) bits.push(en ? (f.bedrooms === 0 ? "studio" : f.bedrooms + " bedrooms") : (f.bedrooms === 0 ? "استوديو" : f.bedrooms === 1 ? "غرفة نوم" : f.bedrooms === 2 ? "غرفتين" : f.bedrooms + " غرف"));
  if (f.floor) bits.push(en ? FLOOR_EN[f.floor] || "floor " + f.floor : FLOOR_AR[f.floor] || "دور " + f.floor);
  if (f.maxPrice) bits.push((en ? "under " : "تحت ") + egp(f.maxPrice, en));
  if (f.minPrice) bits.push((en ? "over " : "فوق ") + egp(f.minPrice, en));
  if (f.target) bits.push((en ? "around " : "حول ") + egp(f.target, en));
  if (f.area) bits.push(m2(f.area, en) + (en ? " (approx.)" : " تقريبًا"));
  if (f.areaPlace) bits.push(f.areaPlace);
  if (f.features.length) bits.push(en ? f.features.join(", ") : { sea: "إطلالة بحر", pool: "حمام سباحة", lift: "أسانسير", furnished: "مفروش", green: "عقد أخضر" }[f.features[0]]);
  return bits.join(" · ");
}

/* ------------------------------------------------------------- rendering */
function unitLine(u, en) {
  const bits = [u.code, m2(u.area, en)];
  const b = bedsTxt(u, en);
  if (b) bits.push(b);
  const fl = floorTxt(u, en);
  if (fl) bits.push(fl);
  bits.push(egp(u.price, en) + " (" + fmt(perM(u)) + (en ? "/m²" : "/م²") + ")");
  bits.push(availTxt(u, en));
  return "• " + bits.join(" · ") + "\n  " + u.url;
}
function groupUnits(list) {
  const groups = new Map();
  for (const u of list) {
    const key = [u.project, u.kind, u.beds, u.area, u.price].join("|");
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(u);
  }
  return [...groups.values()];
}
function groupLine(g, en) {
  const u = g[0];
  const bits = [m2(u.area, en)];
  const b = bedsTxt(u, en);
  if (b) bits.push(b);
  bits.push(egp(u.price, en) + " (" + fmt(perM(u)) + (en ? "/m²" : "/م²") + ")");
  if (u.project) bits.push(pname(u.project, en));
  if (g.length === 1) {
    const fl = floorTxt(u, en);
    return "• " + bits.join(" · ") + (fl ? " · " + fl : "") + "\n  " + u.code + " — " + u.url;
  }
  const pairs = g.map((x) => x.code + " (" + (floorTxt(x, en) || "—") + ")");
  return "• " + bits.join(" · ") + "\n  " + unitCount(g.length, en) + ": " + pairs.join(en ? ", " : "، ");
}
function sourcesFor(list) {
  const seen = new Set(); const out = [];
  for (const u of list) {
    if (seen.has(u.code)) continue;
    seen.add(u.code);
    out.push({ code: u.code, project: u.project, title: pname(u.project, false) + " — " + u.code, price: u.price, area: u.area,
      bedrooms: u.kind === "studio" ? 0 : u.beds, floor: floorTxt(u, false), availability: u.availability || "unknown", url: u.url });
  }
  return out;
}
function countsByProject() {
  const out = new Map();
  for (const p of PROJECTS) {
    const us = UNITS.filter((u) => u.project === p.id);
    out.set(p.id, { total: us.length, available: us.filter((u) => u.availability === "available").length,
      sold: us.filter((u) => u.availability === "sold").length, unknown: us.filter((u) => u.availability == null).length, units: us });
  }
  return out;
}

/* --------------------------------------------------------------- answers */
function answerDetail(u, en) {
  const L = [];
  L.push((en ? "Unit " : "الوحدة ") + u.code + (u.project ? " — " + pname(u.project, en) : en ? " — standalone" : " — وحدة مستقلة"));
  L.push("");
  const spec = [m2(u.area, en)];
  const b = bedsTxt(u, en);
  if (b) spec.push(b);
  const typeTxt = clean(en ? u.type_en : u.type);
  if (typeTxt && u.kind !== "ground" && typeTxt.toLowerCase() !== String(b || "").toLowerCase()) spec.push(typeTxt);
  if (u.baths) spec.push(u.baths + (en ? (u.baths === 1 ? " bathroom" : " bathrooms") : " حمام"));
  L.push("• " + spec.join(" · "));
  const fl = floorTxt(u, en);
  if (fl) L.push("• " + fl + (u.unit_no ? (en ? " · unit no. " : " · وحدة رقم ") + u.unit_no : ""));
  if (u.loc) L.push("• " + (en ? "Location: " : "المكان: ") + (en ? u.loc_en : u.loc));
  if (u.view) L.push("• " + (en ? "View: " : "الإطلالة: ") + (en ? u.view_en : u.view));
  L.push("• " + (en ? "Price: " : "السعر: ") + egp(u.price, en) + " (" + fmt(perM(u)) + (en ? " per m²" : " جنيه للمتر") + ")");
  L.push("• " + (en ? "Status: " : "الحالة: ") + availTxt(u, en));
  const del = clean(en ? u.delivery_en : u.delivery);
  if (del) L.push("• " + (en ? "Handover: " : "التسليم: ") + del);
  const furn = clean(en ? u.furnishing_en || u.furnishing : u.furnishing);
  if (furn) L.push("• " + (en ? "Furnishing: " : "التشطيب: ") + furn);
  const feats = (en ? u.features_en : u.features || []).map(clean).filter(Boolean);
  if (feats && feats.length) L.push("• " + (en ? "Features: " : "المميزات: ") + feats.slice(0, 5).join(en ? ", " : "، "));
  const pl = plansFor(u);
  if (pl.length) { L.push(""); L.push(en ? "Payment:" : "السداد:"); for (const x of pl) L.push(planLine(x, en)); }
  const p = u.project ? PROJ.get(u.project) : null;
  if (p && p.fees) {
    const extra = [];
    if (p.fees.maintenance_pct) extra.push((en ? "maintenance " : "صيانة ") + p.fees.maintenance_pct + "% = " + egp(Math.round((u.price * p.fees.maintenance_pct) / 100), en) + (en ? " at handover" : " وقت التسليم"));
    if (p.fees.meter_fee) extra.push((en ? "electricity meter " : "عداد كهرباء ") + egp(p.fees.meter_fee, en));
    if (extra.length) L.push((en ? "On top of the price: " : "مصاريف فوق السعر: ") + extra.join(en ? ", " : "، "));
  }
  L.push(""); L.push(u.url); L.push(tail(en));
  return L.join("\n");
}

function nearMiss(f, en) {
  const notes = []; const units = [];
  if (f.floor) {
    const base = UNITS.filter((u) => (f.project ? u.project === f.project : true) && u.availability !== "sold");
    const floors = [...new Set(base.map((u) => floorTxt(u, en)).filter(Boolean))];
    notes.push((en ? "Levels that exist: " : "المستويات الموجودة: ") + floors.join(en ? ", " : "، ") + ".");
    const relaxed = filterUnits(f, { ignoreFloor: true }).sort(byPrice);
    if (relaxed.length) { notes.push("", en ? "Closest options:" : "أقرب البدائل:"); for (const g of groupUnits(relaxed).slice(0, 3)) { notes.push(groupLine(g, en)); units.push(...g); } }
  } else if (f.area != null) {
    const relaxed = filterUnits(f, { ignoreArea: true }).sort(byPrice);
    if (relaxed.length) { notes.push(en ? "Closest sizes:" : "أقرب المساحات:"); for (const g of groupUnits(relaxed).slice(0, 3)) { notes.push(groupLine(g, en)); units.push(...g); } }
  } else if (f.maxPrice || f.minPrice || f.target) {
    const relaxed = filterUnits(f, { ignorePrice: true }).sort(byPrice);
    if (relaxed.length) { notes.push((en ? "Cheapest that fits the rest: " : "أرخص وحدة مطابقة للمواصفات بـ ") + egp(relaxed[0].price, en) + (en ? "" : "") + ":"); for (const g of groupUnits(relaxed).slice(0, 3)) { notes.push(groupLine(g, en)); units.push(...g); } }
  } else if (f.features.length) {
    const relaxed = filterUnits(f, { ignoreFeatures: true }).sort(byPrice);
    if (relaxed.length) { notes.push(en ? "Closest options:" : "أقرب البدائل:"); for (const g of groupUnits(relaxed).slice(0, 3)) { notes.push(groupLine(g, en)); units.push(...g); } }
  } else if (f.bedrooms != null) {
    const relaxed = filterUnits(f, { ignoreBeds: true }).sort(byPrice);
    if (relaxed.length) { notes.push(en ? "Closest options:" : "أقرب البدائل:"); for (const g of groupUnits(relaxed).slice(0, 3)) { notes.push(groupLine(g, en)); units.push(...g); } }
  }
  return { text: notes.join("\n"), units };
}

function answerList(f, list, en) {
  const shown = []; const L = [];
  const desc = describeFilter(f, en);
  const head = desc || (en ? "Catalogue" : "الكتالوج");
  if (!list.length) {
    L.push((en ? "Nothing in the catalogue matches " : "مفيش وحدة مطابقة لـ ") + head + (en ? "." : " في الكتالوج."));
    const near = nearMiss(f, en);
    if (near.text) { L.push("", near.text); shown.push(...near.units); }
    L.push("", tail(en));
    return { text: L.join("\n"), shown };
  }
  const ordered = f.target != null ? list.slice().sort((a, b) => Math.abs(a.price - f.target) - Math.abs(b.price - f.target)) : list.slice().sort(byPrice);
  const groups = groupUnits(ordered);
  L.push(head + " — " + unitCount(list.length, en) + (f.availability === "available" ? (en ? " available" : " متاحة") : ""));
  L.push("");
  for (const g of groups.slice(0, 6)) { L.push(groupLine(g, en)); shown.push(...g); }
  if (groups.length > 6) L.push(en ? "• " + (groups.length - 6) + " more layouts — narrow by floor or budget." : "• وفيه " + (groups.length - 6) + " نموذج كمان — حدد دور أو ميزانية وأنا أفلترهم.");
  const unknownProj = list.find((u) => u.availability == null);
  if (unknownProj) L.push("", en ? "Note: availability is not recorded in the catalogue for " + pname(unknownProj.project, true) + " — the sales team confirms it." : "ملاحظة: حالة وحدات " + pname(unknownProj.project, false) + " (متاحة/اتباعت) مش مسجلة في الكتالوج — فريق المبيعات يأكدها.");
  L.push("", tail(en));
  return { text: L.join("\n"), shown };
}

function answerCount(f, en) {
  const counts = countsByProject(); const L = [];
  const standalone = UNITS.filter((u) => !u.project);
  if (f.project) {
    const p = PROJ.get(f.project); const c = counts.get(f.project);
    L.push(pname(f.project, en) + " — " + unitCount(c.total, en) + ".");
    L.push("");
    const floors = new Map();
    for (const u of c.units) { const k = floorTxt(u, en) || "—"; floors.set(k, (floors.get(k) || 0) + 1); }
    L.push("• " + (en ? "Levels: " : "المستويات: ") + [...floors.entries()].map(([k, n]) => k + " " + n).join(en ? ", " : "، "));
    const kinds = new Map();
    for (const u of c.units) { const k = bedsTxt(u, en); kinds.set(k, (kinds.get(k) || 0) + 1); }
    L.push("• " + (en ? "Types: " : "الأنواع: ") + [...kinds.entries()].map(([k, n]) => k + " " + n).join(en ? ", " : "، "));
    L.push("• " + (en ? "Availability: " : "الحالة: ") + (c.unknown === c.total ? (en ? "not recorded in the catalogue (sales team confirms)" : "مش مسجلة في الكتالوج (المبيعات تأكدها)") : c.available + (en ? " available, " : " متاحة، ") + c.sold + (en ? " sold" : " اتباعت")));
    const prices = c.units.map((u) => u.price);
    L.push("• " + (en ? "Prices: " : "الأسعار: ") + (en ? "from " : "من ") + egp(Math.min(...prices), en) + (en ? " to " : " لـ ") + egp(Math.max(...prices), en));
    L.push("", p.url, "", tail(en));
    return L.join("\n");
  }
  L.push(en ? "The catalogue holds " + UNITS.length + " units in " + PROJECTS.length + " projects" + (standalone.length ? " plus " + standalone.length + " standalone units" : "") + ":" : "الكتالوج فيه " + UNITS.length + " وحدة على " + PROJECTS.length + " مشاريع" + (standalone.length ? " + " + standalone.length + " وحدات مستقلة" : "") + ":");
  L.push("");
  for (const p of PROJECTS) {
    const c = counts.get(p.id);
    const status = c.unknown === c.total ? (en ? "availability not recorded" : "الحالة مش مسجلة في الكتالوج") : c.available + (en ? " available, " : " متاحة، ") + c.sold + (en ? " sold" : " اتباعت");
    L.push("• " + pname(p.id, en) + ": " + unitCount(c.total, en) + " — " + status);
  }
  if (standalone.length) L.push("• " + (en ? "Standalone units: " : "وحدات مستقلة (برة المشاريع): ") + standalone.length + " — " + standalone.map((u) => u.code).join("، "));
  L.push("", tail(en));
  return L.join("\n");
}

function answerCheapest(f, en, dearest) {
  const pool = filterUnits(f).filter((u) => u.availability !== "sold").sort(dearest ? (a, b) => b.price - a.price : byPrice);
  if (!pool.length) return answerList(f, [], en).text;
  const L = [];
  const anyRecorded = pool.some((u) => u.availability != null);
  L.push((dearest ? (en ? (anyRecorded ? "Most expensive available units" : "Most expensive units") : (anyRecorded ? "أغلى الوحدات المتاحة" : "أغلى الوحدات")) : (en ? (anyRecorded ? "Cheapest available units" : "Cheapest units") : (anyRecorded ? "أرخص الوحدات المتاحة" : "أرخص الوحدات"))) + (f.project ? (en ? " in " + pname(f.project, true) : " في " + pname(f.project, false)) : (en ? " in the catalogue" : " في الكتالوج كله")) + ":");
  L.push("");
  for (const g of groupUnits(pool).slice(0, 4)) L.push(groupLine(g, en));
  if (pool[0].availability == null) L.push("", en ? "Note: availability for " + pname(pool[0].project, true) + " is not recorded in the catalogue." : "ملاحظة: حالة وحدات " + pname(pool[0].project, false) + " مش مسجلة في الكتالوج.");
  L.push("", tail(en));
  return L.join("\n");
}

function answerPayment(f, en) {
  const L = [];
  if (f.code && BY_CODE.get(f.code)) return answerDetail(BY_CODE.get(f.code), en);
  const pid = f.project;
  if (!pid && f.area) {
    const hits = filterUnits(f).sort(byPrice);
    const seen = new Set();
    L.push((en ? "Down payment on " + m2(f.area, true) + " units:" : "المقدم على وحدات " + m2(f.area, false) + ":"));
    L.push("");
    for (const u of hits) {
      const k = [u.project, u.area, u.price].join("|");
      if (seen.has(k)) continue;
      seen.add(k);
      if (seen.size > 3) break;
      const pl = plansFor(u).filter((x) => x.period !== "cash");
      const same = hits.filter((x) => [x.project, x.area, x.price].join("|") === k && x.code !== u.code).map((x) => x.code);
      L.push("• " + u.code + " — " + pname(u.project, en) + " — " + m2(u.area, en) + " — " + egp(u.price, en) + (same.length > 1 ? (en ? " (same layout: " + same.join(", ") + ")" : " (نفس النموذج: " + same.join("، ") + ")") : ""));
      for (const x of pl) L.push("   " + (en ? x.nameEn : x.name) + ": " + (en ? "down " : "مقدم ") + egp(x.down, en) + (en ? ", " : " + ") + instCount(x.count, en) + (en ? " of " : " × ") + egp(x.inst, en));
    }
    L.push("", tail(en));
    return L.join("\n");
  }
  if (!pid) {
    L.push(en ? "Payment plans differ by project. Tell me the project and I will compute the numbers:" : "نظام السداد بيختلف حسب المشروع. قولي المشروع وأنا أحسبلك الأرقام:");
    L.push("");
    const counts = countsByProject();
    for (const p of PROJECTS) {
      const cheapest = counts.get(p.id).units.slice().sort(byPrice)[0];
      const pl = cheapest ? plansFor(cheapest) : [];
      const names = pl.filter((x) => x.period !== "cash").map((x) => (en ? x.nameEn : x.name)).join(" / ");
      L.push("• " + pname(p.id, en) + ": " + (names || (en ? "cash" : "كاش")) + " — " + (en ? "cheapest unit " : "أرخص وحدة ") + (cheapest ? cheapest.code + " " + (en ? "at " : "بـ ") + egp(cheapest.price, en) : "—"));
    }
    L.push("", tail(en));
    return L.join("\n");
  }
  const p = PROJ.get(pid);
  const c = countsByProject().get(pid);
  const cheapest = c.units.filter((x) => x.availability !== "sold").sort(byPrice)[0] || c.units.slice().sort(byPrice)[0];
  const pl = plansFor(cheapest);
  L.push((en ? "Payment plans at " : "نظام السداد في ") + pname(pid, en) + ":");
  L.push("");
  for (const x of pl) {
    if (x.period === "cash") L.push("• " + (en ? x.nameEn : x.name) + ": " + egp(x.total, en) + (en ? " in one payment" : " دفعة واحدة"));
    else L.push("• " + (en ? x.nameEn : x.name) + ": " + (en ? "the balance over " + (x.years ? x.years + " years as " : "") + instCount(x.count, true) : "الباقي" + (x.years ? " على " + x.years + " سنة" : "") + " " + instCount(x.count, false)));
  }
  L.push("");
  L.push((en ? "Worked example on the cheapest unit (" : "مثال محسوب على أرخص وحدة (") + cheapest.code + (en ? ", " : "، ") + m2(cheapest.area, en) + (en ? ", " : "، ") + egp(cheapest.price, en) + "):");
  for (const x of pl) {
    if (x.period === "cash") L.push("• " + (en ? x.nameEn : x.name) + ": " + egp(x.total, en));
    else L.push("• " + (en ? x.nameEn : x.name) + ": " + (en ? "down " : "مقدم ") + egp(x.down, en) + (en ? ", then " : " والباقي ") + instCount(x.count, en) + (en ? " of " : " × ") + egp(x.inst, en));
  }
  if (p.fees) {
    const extra = [];
    if (p.fees.maintenance_pct) extra.push(en ? "maintenance " + p.fees.maintenance_pct + "% of the unit price at handover" : "صيانة " + p.fees.maintenance_pct + "% من سعر الوحدة وقت التسليم");
    if (p.fees.meter_fee) extra.push(en ? "electricity meter " + egp(p.fees.meter_fee, en) + " before handover" : "عداد كهرباء " + egp(p.fees.meter_fee, en) + " قبل التسليم");
    if (extra.length) { L.push(""); L.push((en ? "On top of the price: " : "فوق السعر: ") + extra.join(en ? ", " : "، ") + "."); }
  }
  L.push("", en ? "Send me any unit code and I will compute its own numbers." : "أرقام أي وحدة تانية أحسبها لك بالكود.", p.url, "", tail(en));
  return L.join("\n");
}

function answerPerMeter(f, en) {
  const pool = filterUnits(f).filter((u) => u.availability !== "sold");
  if (!pool.length) return answerList(f, [], en).text;
  const rates = pool.map((u) => ({ u, pm: perM(u) })).sort((a, b) => a.pm - b.pm);
  const L = [];
  L.push((en ? "Price per m² " : "سعر المتر في ") + (f.project ? (en ? "at " + pname(f.project, true) : pname(f.project, false)) : (en ? "across the catalogue" : "الكتالوج")) + ": " + fmt(rates[0].pm) + (en ? " to " : " لـ ") + fmt(rates[rates.length - 1].pm) + (en ? " EGP per m²." : " جنيه للمتر."));
  L.push("");
  for (const r of rates.slice(0, 4)) L.push("• " + r.u.code + " — " + m2(r.u.area, en) + " — " + egp(r.u.price, en) + " = " + fmt(r.pm) + (en ? "/m²" : "/م²") + " — " + (floorTxt(r.u, en) || ""));
  L.push("", tail(en));
  return L.join("\n");
}

function answerSold(f, en) {
  const counts = countsByProject(); const L = [en ? "Recorded as sold in the catalogue:" : "اللي مسجل في الكتالوج إنه اتباع:"];
  L.push("");
  const scope = f && f.project ? PROJECTS.filter((p) => p.id === f.project) : PROJECTS;
  for (const p of scope) {
    const c = counts.get(p.id);
    if (c.sold) {
      const codes = c.units.filter((u) => u.availability === "sold").map((u) => u.code);
      L.push("• " + pname(p.id, en) + ": " + unitCount(c.sold, en) + " — " + codes.slice(0, 8).join("، ") + (codes.length > 8 ? (en ? " and " + (codes.length - 8) + " more" : " و" + (codes.length - 8) + " كمان") : ""));
    } else {
      L.push("• " + pname(p.id, en) + ": " + (en ? "none recorded as sold" : "مفيش أي وحدة مسجلة كـ اتباعت") + (c.unknown ? (en ? " (availability not recorded)" : " (الحالة مش مسجلة في الكتالوج)") : ""));
    }
  }
  const free = UNITS.filter((u) => u.availability === "available");
  L.push("", (en ? "Recorded available: " : "المتاح المسجل: ") + unitCount(free.length, en) + ".");
  L.push("", tail(en));
  return L.join("\n");
}

function answerReady(f, en) {
  const ready = UNITS.filter((u) => u.status === "ready");
  const L = [];
  if (!ready.length) { L.push(en ? "No unit is recorded as ready to move in." : "مفيش وحدات مسجلة كجاهزة للتسليم في الكتالوج."); L.push("", tail(en)); return L.join("\n"); }
  L.push(en ? "Ready to move in: " + unitCount(ready.length, true) + ", all standalone (not part of the three projects):" : "الجاهز للتسليم في الكتالوج: " + unitCount(ready.length, false) + "، وكلها وحدات مستقلة (مش تابعة للمشاريع التلاتة):");
  L.push("");
  for (const u of ready) {
    L.push("• " + u.code + " — " + (clean(en ? u.loc_en : u.loc) || "") + " — " + m2(u.area, en) + " · " + (bedsTxt(u, en) || "") + " — " + egp(u.price, en) + (u.delivery ? " — " + (en ? u.delivery_en : u.delivery) : ""));
    L.push("  " + u.url);
  }
  L.push("", tail(en));
  return L.join("\n");
}

function answerCompare(f, codes, en) {
  const found = codes.map((c) => BY_CODE.get(c)).filter(Boolean);
  if (found.length < 2) return answerDetail(found[0], en);
  const L = [];
  for (const u of found) L.push("• " + u.code + " — " + (u.project ? pname(u.project, en) : (en ? "standalone" : "مستقلة")) + ": " + m2(u.area, en) + " · " + (bedsTxt(u, en) || "") + " · " + (floorTxt(u, en) || "") + " · " + egp(u.price, en) + " (" + fmt(perM(u)) + (en ? "/m²" : "/م²") + ") · " + availTxt(u, en));
  const [a, b] = found;
  const diff = b.price - a.price;
  L.push("");
  L.push(en ? "Price difference: " + egp(Math.abs(diff), true) + " (" + (diff > 0 ? b.code : a.code) + " is dearer); area difference: " + Math.abs(a.area - b.area) + " m²."
    : "الفرق في السعر: " + egp(Math.abs(diff), false) + " (" + (diff > 0 ? b.code : a.code) + " أغلى)، والفرق في المساحة: " + Math.abs(a.area - b.area) + " م².");
  L.push("", en ? "Payment:" : "السداد:");
  for (const u of found) {
    const pl = plansFor(u).filter((x) => x.period !== "cash")[0];
    if (pl) L.push("• " + u.code + ": " + (en ? pl.nameEn + ": " + egp(pl.down, en) + " down + " + instCount(pl.count, en) + " of " + egp(pl.inst, en) : pl.name + ": " + egp(pl.down, en) + " + " + instCount(pl.count, en) + " × " + egp(pl.inst, en)));
  }
  L.push("", found.map((u) => u.url).join("\n"), "", tail(en));
  return L.join("\n");
}

function answerUnknownCode(f, en) {
  const code = f.unknownCode;
  const prefix = (code || "").split("-")[0];
  const pid = { VP: "vestora", MP: "magawish", RJ: "jawhara" }[prefix];
  const L = [en ? "There is no unit " + code + " in the catalogue. I will not show you another unit as if it were that one." : "مفيش كود " + code + " في الكتالوج. مش هعرضلك وحدة تانية على إنها هي."];
  if (pid) {
    const free = UNITS.filter((u) => u.project === pid && u.availability !== "sold").sort(byPrice);
    L.push("", (en ? "Available codes in " + pname(pid, true) + " (" + free.length + "):" : "أكواد " + pname(pid, false) + " المتاحة (" + free.length + "):"));
    L.push(free.map((u) => u.code).join("، "));
  } else {
    L.push("", en ? "Codes start with VP (Vestora), MP (Magawish) or RJ (Royal Jawhara)." : "الأكواد بتبدأ بـ VP (فيستورا) أو MP (مجاويش) أو RJ (رويال جوهرة).");
  }
  L.push("", tail(en));
  return L.join("\n");
}

function answerOutside(f, en) {
  const free = UNITS.filter((u) => u.availability !== "sold").sort(byPrice);
  const L = [en ? "Every unit we have is in Hurghada — nothing in " + f.outsideEn + "." : "كل وحداتنا في الغردقة — مفيش عندنا حاجة في " + f.outside + "."];
  L.push("", en ? "Cheapest available right now:" : "أرخص المتاح عندنا دلوقتي:");
  for (const g of groupUnits(free).slice(0, 3)) L.push(groupLine(g, en));
  L.push("", tail(en));
  return L.join("\n");
}

function answerUnknownProject(f, en) {
  const L = [en ? "We have no project called " + f.unknownProject + ". Our catalogue holds three projects:" : "مفيش عندنا مشروع بالاسم " + f.unknownProject + ". المشاريع اللي عندنا تلاتة:"];
  L.push("");
  for (const p of PROJECTS) {
    const us = UNITS.filter((u) => u.project === p.id);
    const free = us.filter((u) => u.availability !== "sold");
    const low = free.length ? Math.min(...free.map((u) => u.price)) : Math.min(...us.map((u) => u.price));
    L.push("• " + pname(p.id, en) + " — " + (en ? p.area_en : p.area_ar) + " — " + unitCount(us.length, en) + (en ? ", from " : "، من ") + egp(low, en));
  }
  L.push("", en ? "Tell me which one interests you and I will list what is there." : "قولي أنهي واحد يهمك وأنا أعرضلك اللي فيه.", "", tail(en));
  return L.join("\n");
}

function answerPrice(f, en) {
  const pool = filterUnits(f);
  if (!pool.length) return answerList(f, [], en).text;
  const sorted = pool.slice().sort(byPrice);
  const L = [];
  const scope = f.project ? pname(f.project, en) : (en ? "the catalogue" : "الكتالوج");
  L.push((en ? "Prices in " : "الأسعار في ") + scope + ": " + (en ? "from " : "من ") + egp(sorted[0].price, en) + (en ? " to " : " لـ ") + egp(sorted[sorted.length - 1].price, en) + ".");
  L.push("");
  L.push(en ? "Cheapest:" : "الأرخص:");
  for (const g of groupUnits(sorted).slice(0, 3)) L.push(groupLine(g, en));
  L.push("", tail(en));
  return L.join("\n");
}

function answerOpen(f, en) {
  const free = UNITS.filter((u) => u.availability !== "sold").sort(byPrice);
  const L = [en ? "To recommend properly I need two things: your budget, and how many bedrooms. Is a particular project on your mind?" : "عشان أرشحلك صح محتاج أعرف حاجتين: ميزانيتك كام، وكام أوضة محتاج؟ وفيه مشروع معين في دماغك ولا مش مهم؟"];
  L.push("", en ? "Meanwhile, the three cheapest available units:" : "ولحد ما تقولي، دي أرخص 3 وحدات متاحة عندنا:");
  for (const g of groupUnits(free).slice(0, 3)) L.push(groupLine(g, en));
  L.push("", tail(en));
  return L.join("\n");
}

function answerProjectInfo(f, en) {
  const pid = f.project || "vestora";
  const p = PROJ.get(pid);
  const us = UNITS.filter((u) => u.project === pid);
  const prices = us.map((u) => u.price), areas = us.map((u) => u.area), pms = us.map(perM);
  const L = [pname(pid, en) + " — " + (en ? p.area_en : p.area_ar)];
  L.push("");
  L.push("• " + unitCount(us.length, en) + (en ? ", sizes " : "، مساحات من ") + Math.min(...areas) + (en ? " to " : " لـ ") + Math.max(...areas) + " m²");
  L.push("• " + (en ? "Prices " : "الأسعار من ") + (en ? "from " : "") + egp(Math.min(...prices), en) + (en ? " to " : " لـ ") + egp(Math.max(...prices), en) + " (" + fmt(Math.min(...pms)) + "–" + fmt(Math.max(...pms)) + (en ? " per m²)" : " جنيه للمتر)"));
  L.push("• " + (en ? "Levels: " : "المستويات: ") + [...new Set(us.map((u) => floorTxt(u, en)).filter(Boolean))].join(en ? ", " : "، "));
  L.push("• " + (en ? "Status: " : "الحالة: ") + (p.status === "ready" ? (en ? "ready" : "جاهز للتسليم") : (en ? "off-plan" : "تحت الإنشاء")));
  if (p.delivery_months) L.push("• " + (en ? "Handover within " : "التسليم خلال ") + p.delivery_months + (en ? " months of signing" : " شهر من التعاقد"));
  L.push("", p.url, "", tail(en));
  return L.join("\n");
}

function answerHelp(en) {
  if (en) return ["I am the El Fara3na Sales unit assistant in Hurghada. The catalogue holds " + UNITS.length + " units across 3 projects: " + PROJECTS.map((p) => p.name_en).join(", ") + ".",
    "", "Try:", "• a 3 bedroom in Vestora under 3.5 million", "• cheapest available unit", "• how many units in Magawish?", "• payment plans at Royal Jawhara", "• VP-1-4 details", "• anything ready to move in", "", tail(true)].join("\n");
  return ["أنا مساعد وحدات الفراعنة سيلز في الغردقة. الكتالوج فيه " + UNITS.length + " وحدة على 3 مشاريع: " + PROJECTS.map((p) => p.name_ar).join("، ") + ".",
    "", "اسألني مثلاً:", "• عايز شقة 3 أوض في فيستورا تحت 3 مليون", "• أرخص وحدة متاحة", "• كام وحدة في مجاويش؟", "• إيه نظام السداد في رويال جوهرة؟", "• VP-1-4 تفاصيلها", "• فيه وحدات جاهزة للتسليم؟", "", tail(false)].join("\n");
}

/* ------------------------------------------------------------------ entry */
function ask(raw) {
  const question = String(raw || "").trim();
  if (!question) return { answer: answerHelp(false), lang: "ar", intent: "help", filters: {}, count: 0, sources: [], generated_by: "catalogue" };
  const en = !isAr(question);
  const f = parseQuestion(question);
  let answer; let used = [];
  switch (f.intent) {
    case "thanks":
      answer = en ? "You are welcome. Ask me any time about units, prices or payment plans." : "العفو 🌿 لو احتجت أي حاجة عن الوحدات أنا هنا.";
      break;
    case "greeting":
      answer = (en ? "Hello — I am the El Fara3na Sales unit assistant.\n\n" : "وعليكم السلام، أنا مساعد وحدات الفراعنة سيلز.\n\n") + answerHelp(en);
      break;
    case "compare": {
      const cs = [...new Set((String(question).toUpperCase().match(/\b[A-Z]{2,3}-[A-Z0-9]{1,4}(?:-[A-Z0-9]{1,4})?\b/g) || []).filter((c) => BY_CODE.has(c)))];
      answer = answerCompare(f, cs, en); used = cs.map((c) => BY_CODE.get(c));
      break;
    }
    case "detail":
      answer = answerDetail(BY_CODE.get(f.code), en); used = [BY_CODE.get(f.code)];
      break;
    case "unknown_code":
      answer = answerUnknownCode(f, en);
      break;
    case "payment":
      answer = answerPayment(f, en);
      if (f.project) used = UNITS.filter((u) => u.project === f.project).sort(byPrice).slice(0, 1);
      else if (f.area) used = filterUnits(f).sort(byPrice).slice(0, 3);
      break;
    case "per_meter": {
      const pool = filterUnits(f).filter((u) => u.availability !== "sold");
      answer = answerPerMeter(f, en); used = pool;
      break;
    }
    case "count":
      answer = answerCount(f, en);
      if (f.project) used = UNITS.filter((u) => u.project === f.project).slice(0, 1);
      break;
    case "cheapest": {
      const pool = filterUnits(f).filter((u) => u.availability !== "sold").sort(byPrice).slice(0, 8);
      answer = answerCheapest(f, en, false); used = pool;
      break;
    }
    case "dearest": {
      const pool = filterUnits(f).filter((u) => u.availability !== "sold").sort((a, b) => b.price - a.price).slice(0, 8);
      answer = answerCheapest(f, en, true); used = pool;
      break;
    }
    case "sold":
      answer = answerSold(f, en);
      used = UNITS.filter((u) => u.availability === "sold");
      break;
    case "ready":
      answer = answerReady(f, en);
      used = UNITS.filter((u) => u.status === "ready");
      break;
    case "price": {
      const pool = filterUnits(f);
      answer = answerPrice(f, en); used = pool.slice().sort(byPrice).slice(0, 8);
      break;
    }
    case "project_info":
      answer = answerProjectInfo(f, en);
      used = UNITS.filter((u) => u.project === (f.project || "vestora")).slice(0, 1);
      break;
    case "outside":
      answer = answerOutside(f, en);
      used = UNITS.filter((u) => u.availability !== "sold").sort(byPrice).slice(0, 6);
      break;
    case "unknown_project":
      answer = answerUnknownProject(f, en);
      break;
    case "list": {
      const list = filterUnits(f);
      const out = answerList(f, list, en);
      answer = out.text; used = out.shown.length ? out.shown : list;
      break;
    }
    default:
      answer = answerOpen(f, en);
      used = UNITS.filter((u) => u.availability !== "sold").sort(byPrice).slice(0, 3);
  }
  return {
    answer,
    lang: en ? "en" : "ar",
    intent: f.intent,
    filters: { project: f.project, code: f.code, unknown_code: f.unknownCode, bedrooms: f.bedrooms, floor: f.floor,
      area: f.area, area_place: f.areaPlace, min_price: f.minPrice, max_price: f.maxPrice, target_price: f.target,
      availability: f.availability, outside: f.outside },
    count: used.length,
    sources: sourcesFor(used),
    generated_by: "catalogue",
  };
}

const META = { units: UNITS.length, projects: PROJECTS.length, codes: UNITS.map((u) => u.code) };


// ---- page.js ----

const PAGE_HTML = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الفراعنة سيلز — مساعد الوحدات</title>
<style>
  :root{--navy:#0b1d30;--cream:#f7f1e3;--gold:#c9a227;--ink:#10222f;--muted:#5b6b78}
  *{box-sizing:border-box}
  body{margin:0;font-family:"Cairo","Segoe UI",system-ui,-apple-system,sans-serif;background:var(--cream);color:var(--ink)}
  header{background:var(--navy);color:#fff;padding:16px 20px;display:flex;gap:12px;align-items:center;flex-wrap:wrap}
  header b{font-size:18px}
  header span{font-size:12.5px;opacity:.78}
  main{max-width:820px;margin:0 auto;padding:18px 16px 130px}
  .intro{background:#fff;border:1px solid #e3d9c3;border-radius:14px;padding:14px 16px;margin-bottom:14px;font-size:13.5px;line-height:1.85}
  .intro b{color:var(--navy)}
  .chips{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 4px}
  .chip{background:#fff;border:1px solid #d9cdb4;color:var(--navy);border-radius:999px;padding:8px 13px;font-size:13px;cursor:pointer;font-family:inherit}
  .chip:hover{border-color:var(--gold)}
  .msg{margin:14px 0;display:flex}
  .msg.user{justify-content:flex-start}
  .msg.bot{justify-content:flex-end}
  .bubble{max-width:90%;border-radius:16px;padding:12px 15px;font-size:14.5px;line-height:1.9;white-space:pre-wrap;word-break:break-word}
  .user .bubble{background:var(--navy);color:#fff;border-bottom-right-radius:4px}
  .bot .bubble{background:#fff;border:1px solid #e3d9c3;border-bottom-left-radius:4px}
  .meta{font-size:11.5px;color:var(--muted);margin:5px 2px 0}
  .cards{display:grid;gap:7px;margin-top:9px}
  .card{border:1px solid #e3d9c3;border-radius:10px;padding:8px 10px;font-size:12.5px;background:#fdfbf6;display:flex;justify-content:space-between;gap:10px;align-items:center}
  .card a{color:var(--navy);font-weight:700;text-decoration:none;border-bottom:1px solid var(--gold)}
  .card .code{font-family:ui-monospace,Menlo,monospace;direction:ltr;font-weight:700}
  .card .p{font-size:12px;color:var(--muted);direction:ltr}
  form{position:fixed;inset-inline:0;bottom:0;background:rgba(247,241,227,.97);border-top:1px solid #e3d9c3;padding:11px 16px}
  .row{max-width:820px;margin:0 auto;display:flex;gap:8px}
  input[type=text]{flex:1;border:1px solid #d9cdb4;border-radius:12px;padding:13px 14px;font-size:15px;font-family:inherit;background:#fff}
  button.send{background:var(--gold);border:0;color:var(--navy);font-weight:700;border-radius:12px;padding:0 20px;font-size:15px;font-family:inherit;cursor:pointer}
  button.send:disabled{opacity:.55;cursor:progress}
</style>
</head>
<body>
<header>
  <b>الفراعنة سيلز — مساعد الوحدات</b>
  <span>إجابات محسوبة من كتالوج الوحدات مباشرة: أسعار، مساحات، أدوار، سداد. مفيش أرقام من عندنا.</span>
</header>
<main>
  <div class="intro">
    الكتالوج فيه <b>91 وحدة</b> على 3 مشاريع: <b>Vestora Plaza</b> (21)، <b>مجاويش بالاس</b> (23)، <b>رويال جوهرة</b> (44)، وفيه <b>3 وحدات مستقلة</b> جاهزة للتسليم.
    اسأل بالعربي أو الإنجليزي عن ميزانية، عدد أوض، دور، كود وحدة، أو نظام السداد.
    <div class="chips" id="chips"></div>
  </div>
  <div id="log"></div>
</main>
<form id="f">
  <div class="row">
    <input id="q" type="text" placeholder="اكتب سؤالك… مثلاً: عايز شقة 3 أوض في فيستورا تحت 3.5 مليون" autocomplete="off">
    <button class="send" id="b" type="submit">اسأل</button>
  </div>
</form>
<script>
const chips = [
  "عايز شقة 3 أوض في فيستورا تحت 3.5 مليون",
  "أرخص وحدة متاحة",
  "كام وحدة في مجاويش؟",
  "إيه نظام السداد في رويال جوهرة؟",
  "VP-1-4 تفاصيلها",
  "فيه وحدات جاهزة للتسليم؟",
  "الوحدات المتاحة في الدور التاني في جوهرة",
  "ايه الفرق بين VP-1-4 و VP-4-1؟"
];
const log = document.getElementById("log");
const chipBox = document.getElementById("chips");
chips.forEach(function (c) {
  const b = document.createElement("button");
  b.className = "chip"; b.type = "button"; b.textContent = c;
  b.onclick = function () { document.getElementById("q").value = c; document.getElementById("f").requestSubmit(); };
  chipBox.appendChild(b);
});
function el(tag, cls, text) { const d = document.createElement(tag); if (cls) d.className = cls; if (text != null) d.textContent = text; return d; }
function addUser(text) { const w = el("div", "msg user"); const b = el("div", "bubble", text); w.appendChild(b); log.appendChild(w); }
function addBot(data, ms) {
  const w = el("div", "msg bot");
  const wrap = el("div");
  wrap.style.maxWidth = "90%";
  const b = el("div", "bubble", data.answer || "—");
  wrap.appendChild(b);
  if (data.sources && data.sources.length) {
    const cards = el("div", "cards");
    data.sources.slice(0, 6).forEach(function (s) {
      const c = el("div", "card");
      const left = el("div");
      const a = el("a"); a.href = s.url; a.target = "_blank"; a.rel = "noopener"; a.className = "code"; a.textContent = s.code;
      left.appendChild(a);
      if (s.price) { const p = el("span", "p", " · " + Number(s.price).toLocaleString("en-US") + " EGP · " + s.area + " m²"); left.appendChild(p); }
      c.appendChild(left);
      cards.appendChild(c);
    });
    wrap.appendChild(cards);
  }
  const meta = el("div", "meta", "محسوب من الكتالوج · " + (data.intent || "") + (data.count ? " · " + data.count + " نتيجة" : "") + (ms ? " · " + ms + " ms" : ""));
  wrap.appendChild(meta);
  w.appendChild(wrap); log.appendChild(w); window.scrollTo(0, document.body.scrollHeight);
}
document.getElementById("f").addEventListener("submit", async function (e) {
  e.preventDefault();
  const q = document.getElementById("q").value.trim();
  if (!q) return;
  const btn = document.getElementById("b");
  btn.disabled = true;
  addUser(q);
  document.getElementById("q").value = "";
  const t0 = performance.now();
  try {
    const r = await fetch("/ask", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ question: q }) });
    const data = await r.json();
    addBot(data, Math.round(performance.now() - t0));
  } catch (err) {
    addBot({ answer: "مشكلة في الاتصال. جرّب تاني." }, 0);
  }
  btn.disabled = false;
  document.getElementById("q").focus();
});
</script>
</body>
</html>`;


// ---- main.js ----


const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};
const json = (body, status = 200) =>
  new Response(JSON.stringify(body, null, 2), { status, headers: { "Content-Type": "application/json; charset=utf-8", ...CORS } });

function unitsQuery(url) {
  const p = url.searchParams;
  const bedrooms = p.get("bedrooms");
  const maxPrice = p.get("max_price");
  const minPrice = p.get("min_price");
  const project = p.get("project");
  const floor = p.get("floor");
  const available = p.get("available");
  let rows = CATALOG.units.slice();
  if (bedrooms != null && bedrooms !== "") rows = rows.filter((u) => (u.kind === "studio" ? 0 : u.beds) === Number(bedrooms));
  if (maxPrice) rows = rows.filter((u) => u.price <= Number(maxPrice));
  if (minPrice) rows = rows.filter((u) => u.price >= Number(minPrice));
  if (project) rows = rows.filter((u) => u.project === project);
  if (floor != null && floor !== "") rows = rows.filter((u) => String(u.floor) === String(floor));
  if (available === "true" || available === "1") rows = rows.filter((u) => u.availability !== "sold");
  rows.sort((a, b) => a.price - b.price);
  return {
    count: rows.length,
    units: rows.map((u) => ({
      code: u.code, project: u.project, floor: u.floor, floor_label: u.flabel, area: u.area,
      bedrooms: u.kind === "studio" ? 0 : u.beds, price: u.price, price_per_m2: Math.round(u.price / (u.area || 1)),
      availability: u.availability || "unknown", url: u.url,
    })),
  };
}

function catalogueSummary() {
  const by = {};
  for (const p of CATALOG.projects) {
    const us = CATALOG.units.filter((u) => u.project === p.id);
    by[p.id] = {
      name_ar: p.name_ar, name_en: p.name_en, area_ar: p.area_ar, units: us.length,
      available: us.filter((u) => u.availability === "available").length,
      sold: us.filter((u) => u.availability === "sold").length,
      availability_recorded: us.some((u) => u.availability != null),
      price_min: Math.min(...us.map((u) => u.price)), price_max: Math.max(...us.map((u) => u.price)),
      area_min: Math.min(...us.map((u) => u.area)), area_max: Math.max(...us.map((u) => u.area)),
      url: p.url,
    };
  }
  const standalone = CATALOG.units.filter((u) => !u.project);
  return {
    source: CATALOG.source,
    units_total: CATALOG.units.length,
    projects: by,
    standalone_units: standalone.map((u) => ({ code: u.code, area: u.area, price: u.price, location: u.loc, status: u.status })),
    notes: [
      "Prices, areas, floors and payment plans are computed from the catalogue; no model writes them.",
      "Availability for Magawish is not recorded in the catalogue (null in the data).",
    ],
  };
}

async function semanticSearch(env, q, topK) {
  if (!env.AI || !env.VECTORIZE) return { error: "semantic search is not configured on this deployment" };
  const emb = await env.AI.run(env.EMBED_MODEL || "@cf/baai/bge-m3", { text: [q] });
  const res = await env.VECTORIZE.query(emb.data[0], { topK: topK || 8, returnMetadata: "all" });
  const byCode = new Map(CATALOG.units.map((u) => ["unit:" + u.code, u]));
  const hits = (res.matches || []).map((m) => {
    const u = byCode.get(m.id);
    return u ? { code: u.code, project: u.project, score: Number(m.score.toFixed(3)), price: u.price, area: u.area, url: u.url } : { id: m.id, score: Number(m.score.toFixed(3)) };
  });
  return { query: q, hits };
}

const WORKER = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { headers: CORS });
    try {
      if (url.pathname === "/" && request.method === "GET") {
        return new Response(PAGE_HTML, { headers: { "Content-Type": "text/html; charset=utf-8" } });
      }
      if (url.pathname === "/health") {
        return json({ ok: true, units: META.units, projects: META.projects, catalogue: CATALOG.source, answers: "computed from catalogue" });
      }
      if (url.pathname === "/catalogue" && request.method === "GET") return json(catalogueSummary());
      if (url.pathname === "/units" && request.method === "GET") return json(unitsQuery(url));
      if (url.pathname === "/search" && request.method === "GET") {
        const q = url.searchParams.get("q") || url.searchParams.get("question") || "";
        if (!q.trim()) return json({ error: "q is required" }, 400);
        return json(await semanticSearch(env, q, Number(url.searchParams.get("top_k") || 8)));
      }
      if (url.pathname === "/ask" && request.method === "POST") {
        const body = await request.json().catch(() => ({}));
        const question = String(body.question || body.q || "").trim();
        return json(ask(question));
      }
      if (url.pathname === "/unit" && request.method === "GET") {
        const code = (url.searchParams.get("code") || "").toUpperCase();
        const u = CATALOG.units.find((x) => x.code === code);
        if (!u) return json({ error: "no such unit code", code }, 404);
        return json({ ...u, payment_plans: plansFor(u) });
      }
      return json({ error: "not found", routes: ["GET /", "GET /health", "GET /catalogue", "GET /units?bedrooms=&max_price=&project=&floor=&available=", "GET /unit?code=VP-1-4", "GET /search?q=", "POST /ask"] }, 404);
    } catch (err) {
      return json({ error: "request failed", detail: String(err && err.message ? err.message : err) }, 500);
    }
  },
};
export default WORKER;