import type { Lang } from "@/lib/site";

type Spec = [string, string];
interface Stage {
  en: { t: string; specs: Spec[] };
  hi: { t: string; specs: Spec[] };
}

export const STAGES: Stage[] = [
  {
    en: { t: "Foundation", specs: [["Digging", "By machine, after site marking"], ["PCC", "M15 (1:3:5)"], ["Steel", "Goel TMT, Fe500 / 550D"], ["Cement", "Ultratech / ACC"], ["Curing", "10–12 days with wet jute bags"]] },
    hi: { t: "नींव", specs: [["खुदाई", "साइट मार्किंग के बाद मशीन से"], ["PCC", "M15 (1:3:5)"], ["सरिया", "गोयल TMT, Fe500 / 550D"], ["सीमेंट", "अल्ट्राटेक / ACC"], ["तराई", "10–12 दिन गीले बोरों से"]] },
  },
  {
    en: { t: "Plinth", specs: [["Shuttering", "As per plinth drawing"], ["Water", "RCC sump 6,000 L + 5,000 L tank"], ["Filling", "Compacted in 250 mm layers"], ["RCC", "M20 (1:1.5:3) columns & plinth beam"], ["Curing", "10–12 days"]] },
    hi: { t: "प्लिंथ", specs: [["शटरिंग", "प्लिंथ ड्रॉइंग के अनुसार"], ["पानी", "RCC संप 6,000 L + 5,000 L टंकी"], ["भराई", "250 mm की परतों में दबाकर"], ["RCC", "M20 (1:1.5:3) कॉलम और प्लिंथ बीम"], ["तराई", "10–12 दिन"]] },
  },
  {
    en: { t: "Slab casting", specs: [["Height", "Up to 11 ft, M20 grade"], ["Electric", "Conduit pipes & fan boxes laid in slab"], ["Curing", "Water ponding for 12–15 days"]] },
    hi: { t: "छत ढलाई", specs: [["ऊंचाई", "11 फुट तक, M20 ग्रेड"], ["बिजली", "स्लैब में कंड्यूट पाइप और पंखे के बॉक्स"], ["तराई", "12–15 दिन पानी भरकर"]] },
  },
  {
    en: { t: "Brick work", specs: [["Brick", "Red brick (Itarsi)"], ["Outer wall", "8 inch, mortar 1:6"], ["Inner wall", "4 inch, mortar 1:4"]] },
    hi: { t: "ईंट की चिनाई", specs: [["ईंट", "लाल ईंट (इटारसी)"], ["बाहरी दीवार", "8 इंच, मसाला 1:6"], ["अंदर की दीवार", "4 इंच, मसाला 1:4"]] },
  },
  {
    en: { t: "Electrical", specs: [["Pipe", "Plasto / Crown"], ["Wiring", "Polycab / Anchor"], ["Switches", "Anchor / Havells modular"], ["MCB", "Havells / Anchor"], ["Points", "Geyser, AC and inverter as per drawing"]] },
    hi: { t: "बिजली का काम", specs: [["पाइप", "प्लास्टो / क्राउन"], ["वायरिंग", "पॉलीकैब / एंकर"], ["स्विच", "एंकर / हैवेल्स मॉड्यूलर"], ["MCB", "हैवेल्स / एंकर"], ["पॉइंट", "गीज़र, AC और इन्वर्टर ड्रॉइंग के अनुसार"]] },
  },
  {
    en: { t: "Plumbing & sanitary (CPVC)", specs: [["Diverter", "Concealed, single lever"], ["Shower", "Hand shower + overhead shower"], ["Taps", "Pillar cock, angle cock, bib cock"]] },
    hi: { t: "प्लंबिंग और सैनिटरी (CPVC)", specs: [["डायवर्टर", "छुपा हुआ, सिंगल लीवर"], ["शावर", "हैंड शावर + ओवरहेड शावर"], ["नल", "पिलर कॉक, एंगल कॉक, बिब कॉक"]] },
  },
  {
    en: { t: "Plaster", specs: [["Outside", "20 mm thick, 1:4"], ["Inside", "12 mm thick, 1:5"]] },
    hi: { t: "प्लास्टर", specs: [["बाहर", "20 mm मोटा, 1:4"], ["अंदर", "12 mm मोटा, 1:5"]] },
  },
  {
    en: { t: "Flooring", specs: [["Rooms", "Vitrified tiles up to ₹80/sq.ft"], ["Toilets", "Glazed tiles up to ₹60/sq.ft"], ["Stairs", "Granite up to ₹100/sq.ft"], ["Parking", "Anti-skid tiles up to ₹60/sq.ft"], ["Terrace", "2×2 anti-skid up to ₹50/sq.ft"]] },
    hi: { t: "फ़र्श", specs: [["कमरे", "विट्रीफाइड टाइल ₹80/वर्गफुट तक"], ["टॉयलेट", "ग्लेज़्ड टाइल ₹60/वर्गफुट तक"], ["सीढ़ी", "ग्रेनाइट ₹100/वर्गफुट तक"], ["पार्किंग", "एंटी-स्किड टाइल ₹60/वर्गफुट तक"], ["छत", "2×2 एंटी-स्किड ₹50/वर्गफुट तक"]] },
  },
  {
    en: { t: "Doors & windows", specs: [["Main door", "Designer flush door, 30–50 mm, anti-termite"], ["Inside doors", "Flush door 30 mm, anti-termite"], ["Frames", "Wooden, with granite framing"], ["Windows", "UPVC sliding with mosquito mesh"]] },
    hi: { t: "दरवाज़े और खिड़कियां", specs: [["मुख्य दरवाज़ा", "डिज़ाइनर फ्लश डोर, 30–50 mm, दीमक-रोधी"], ["अंदर के दरवाज़े", "फ्लश डोर 30 mm, दीमक-रोधी"], ["चौखट", "लकड़ी की, ग्रेनाइट फ्रेमिंग के साथ"], ["खिड़कियां", "UPVC स्लाइडिंग, मच्छर जाली के साथ"]] },
  },
  {
    en: { t: "Kitchen", specs: [["Platform", "Granite with double moulding"], ["Sink", "Stainless steel 304, undermount"], ["Wall tiles", "Up to 3 ft height"]] },
    hi: { t: "किचन", specs: [["प्लेटफॉर्म", "ग्रेनाइट, डबल मोल्डिंग"], ["सिंक", "स्टेनलेस स्टील 304, अंडरमाउंट"], ["दीवार टाइल", "3 फुट ऊंचाई तक"]] },
  },
  {
    en: { t: "Fabrication", specs: [["Balcony railing", "SS / MS with 5–8 mm toughened glass (Jindal SS 304)"], ["Stair railing", "SS / MS with 12 mm toughened glass"], ["Main gate", "MS"], ["Boundary wall", "Up to 6 ft with iron grill"]] },
    hi: { t: "फैब्रिकेशन", specs: [["बालकनी रेलिंग", "SS / MS, 5–8 mm टफन कांच (जिंदल SS 304)"], ["सीढ़ी रेलिंग", "SS / MS, 12 mm टफन कांच"], ["मुख्य गेट", "MS"], ["बाउंड्री वॉल", "6 फुट तक, लोहे की ग्रिल के साथ"]] },
  },
  {
    en: { t: "Painting", specs: [["Putty", "Birla White, 2 coats"], ["Outside", "Asian Paints weatherproof emulsion"], ["Inside", "Asian Paints emulsion, 2 coats"]] },
    hi: { t: "पेंटिंग", specs: [["पुट्टी", "बिरला व्हाइट, 2 कोट"], ["बाहर", "एशियन पेंट्स वेदरप्रूफ इमल्शन"], ["अंदर", "एशियन पेंट्स इमल्शन, 2 कोट"]] },
  },
  {
    en: { t: "Interior", specs: [["False ceiling", "Gypsum + PVC in drawing room and 1 bedroom"], ["Wallpaper", "Premium wallpaper in bedrooms"], ["TV unit", "One TV cabinet"]] },
    hi: { t: "इंटीरियर", specs: [["फॉल्स सीलिंग", "ड्रॉइंग रूम और 1 बेडरूम में जिप्सम + PVC"], ["वॉलपेपर", "बेडरूम में प्रीमियम वॉलपेपर"], ["TV यूनिट", "एक TV कैबिनेट"]] },
  },
  {
    en: { t: "Final handover", specs: [["Anti-termite", "Full treatment with guarantee papers"], ["Waterproofing", "Terrace, toilets and side walls"], ["Handover", "Keys, documents and warranty papers"]] },
    hi: { t: "घर सौंपना", specs: [["दीमक-रोधी", "पूरा ट्रीटमेंट, गारंटी कागज़ों के साथ"], ["वॉटरप्रूफिंग", "छत, टॉयलेट और साइड की दीवारें"], ["सौंपना", "चाबी, दस्तावेज़ और वारंटी कागज़"]] },
  },
];
