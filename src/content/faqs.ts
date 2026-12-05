import type { Lang } from "@/lib/site";

export interface Faq {
  q: string;
  a: string;
}

/** Written as direct answers so Google, ChatGPT, Gemini and Perplexity can quote them. */
export const FAQS: Record<Lang, Faq[]> = {
  en: [
    {
      q: "What is the cost of building a house in Bhopal per sq.ft?",
      a: "Sukhmani Construction has two packages in Bhopal: Standard at ₹1,500 per sq.ft and Premium at ₹1,900 per sq.ft of built-up area, both including all taxes, structural drawings and all material. For example, a G+1 house on a 1,200 sq.ft plot (about 2,100 sq.ft built-up) costs about ₹31.5 lakh in Standard and ₹40 lakh in Premium. Many Bhopal builders charge ₹1,700–₹2,400 per sq.ft for a finished home, often with GST extra.",
    },
    {
      q: "What is the difference between the ₹1,500 and ₹1,900 packages?",
      a: "Both include structural drawings, all material and all taxes. Premium (₹1,900) adds Goel TMT steel, a 6,000 L sump with 5,000 L tank, UPVC windows with mosquito mesh, better tiles and kitchen granite, false ceiling, wallpaper, a TV unit, and anti-termite and waterproofing with guarantee papers.",
    },
    {
      q: "Do I have to pay any advance?",
      a: "No. Our rule is Pehle Kaam, Phir Daam — you pay stage by stage, only after each stage is completed and checked by you and our engineer.",
    },
    {
      q: "How long does it take to build a house?",
      a: "A typical G+1 house takes 10–12 months. A ground-floor-only house is faster and a G+2 house takes longer. The timeline is written in your quotation.",
    },
    {
      q: "Which brands of material do you use?",
      a: "UltraTech or ACC cement, Polycab or Anchor wiring, Anchor or Havells modular switches, Asian Paints and Birla White putty in both packages. Steel is Raipur TMT in Standard and Goel TMT in Premium. The exact brands are written in your quotation.",
    },
    {
      q: "Do you make the 2D plan and 3D elevation design?",
      a: "Yes. After the site visit we prepare a 2D floor plan and a 3D front elevation for your plot, along with a fixed-price quotation.",
    },
    {
      q: "Is the consultation really free?",
      a: "Yes. Talking to our engineer about your house, budget and package is free, with no obligation. Book it with just your name and mobile number — no OTP or login.",
    },
    {
      q: "Can the house be planned as per Vastu?",
      a: "Yes. Tell us your Vastu needs at the site visit and the plan is made accordingly.",
    },
    {
      q: "Do you also do renovation, an extra floor or interior work?",
      a: "Yes — renovation, adding a new floor, interiors and false ceiling, modular kitchen, fabrication (SS/MS railings and gates) and commercial buildings like shops with flats above.",
    },
    {
      q: "Which areas of Bhopal do you work in?",
      a: "All over Bhopal, including Ayodhya Bypass, Kolar Road, Hoshangabad Road, Awadhpuri, Katara Hills, Bawadia Kalan and Misrod. Our office is on Ayodhya Bypass Road, opposite Minal Gate.",
    },
    {
      q: "How do I start?",
      a: "Call 98931 16377, message us on WhatsApp, or fill the 2-field form on this website. We call you back for a free consultation and then fix a site visit at a time that suits you.",
    },
  ],
  hi: [
    {
      q: "भोपाल में घर बनाने का खर्च प्रति वर्गफुट कितना है?",
      a: "सुखमणि कंस्ट्रक्शन के भोपाल में दो पैकेज हैं: स्टैंडर्ड ₹1,500 और प्रीमियम ₹1,900 प्रति वर्गफुट (निर्मित क्षेत्र), दोनों में सारे टैक्स, स्ट्रक्चरल ड्रॉइंग और पूरा मटेरियल शामिल। उदाहरण: 1,200 वर्गफुट प्लॉट पर G+1 घर (लगभग 2,100 वर्गफुट निर्मित) स्टैंडर्ड में लगभग ₹31.5 लाख और प्रीमियम में लगभग ₹40 लाख। भोपाल के कई बिल्डर तैयार घर के लिए ₹1,700–2,400 प्रति वर्गफुट लेते हैं, अक्सर GST अलग से।",
    },
    {
      q: "₹1,500 और ₹1,900 वाले पैकेज में क्या फ़र्क है?",
      a: "दोनों में स्ट्रक्चरल ड्रॉइंग, पूरा मटेरियल और सारे टैक्स शामिल हैं। प्रीमियम (₹1,900) में गोयल TMT सरिया, 6,000 L संप और 5,000 L टंकी, मच्छर जाली वाली UPVC खिड़कियां, बेहतर टाइल और किचन ग्रेनाइट, फॉल्स सीलिंग, वॉलपेपर, TV यूनिट, और गारंटी के साथ दीमक-रोधी व वॉटरप्रूफिंग भी मिलती है।",
    },
    {
      q: "क्या कोई एडवांस देना पड़ता है?",
      a: "नहीं। हमारा नियम है पहले काम, फिर दाम — हर चरण पूरा होने और आपके व हमारे इंजीनियर के जाँचने के बाद ही उस चरण का भुगतान।",
    },
    {
      q: "घर बनने में कितना समय लगता है?",
      a: "आम तौर पर G+1 घर 10–12 महीने में बनता है। सिर्फ़ ग्राउंड फ्लोर जल्दी बनता है और G+2 में ज़्यादा समय लगता है। समय-सीमा आपके कोटेशन में लिखी जाती है।",
    },
    {
      q: "आप किन ब्रांड का मटेरियल लगाते हैं?",
      a: "दोनों पैकेज में अल्ट्राटेक या ACC सीमेंट, पॉलीकैब या एंकर वायर, एंकर या हैवेल्स मॉड्यूलर स्विच, एशियन पेंट्स और बिरला व्हाइट पुट्टी। सरिया स्टैंडर्ड में रायपुर TMT और प्रीमियम में गोयल TMT। सही ब्रांड आपके कोटेशन में लिखे जाते हैं।",
    },
    {
      q: "क्या आप 2D नक्शा और 3D एलिवेशन बनाते हैं?",
      a: "हाँ। साइट विज़िट के बाद हम आपके प्लॉट का 2D नक्शा और 3D फ्रंट एलिवेशन, तय कीमत के कोटेशन के साथ देते हैं।",
    },
    {
      q: "क्या कंसल्टेशन सच में मुफ़्त है?",
      a: "हाँ। अपने घर, बजट और पैकेज के बारे में हमारे इंजीनियर से बात करना मुफ़्त है, कोई बाध्यता नहीं। सिर्फ़ नाम और मोबाइल नंबर से बुक करें — कोई OTP या लॉगिन नहीं।",
    },
    {
      q: "क्या घर वास्तु के हिसाब से बन सकता है?",
      a: "हाँ। साइट विज़िट पर अपनी वास्तु ज़रूरतें बताएं, नक्शा उसी के अनुसार बनाया जाता है।",
    },
    {
      q: "क्या आप मरम्मत, नई मंज़िल या इंटीरियर भी करते हैं?",
      a: "हाँ — मरम्मत, नई मंज़िल जोड़ना, इंटीरियर और फॉल्स सीलिंग, मॉड्यूलर किचन, फैब्रिकेशन (SS/MS रेलिंग और गेट) और कमर्शियल बिल्डिंग जैसे नीचे दुकान ऊपर फ्लैट।",
    },
    {
      q: "आप भोपाल के किन इलाकों में काम करते हैं?",
      a: "पूरे भोपाल में — अयोध्या बायपास, कोलार रोड, होशंगाबाद रोड, अवधपुरी, कटारा हिल्स, बावड़िया कलां और मिसरोद समेत। हमारा ऑफिस अयोध्या बायपास रोड पर, मीनल गेट के सामने है।",
    },
    {
      q: "शुरुआत कैसे करें?",
      a: "98931 16377 पर कॉल करें, व्हाट्सएप करें, या इस वेबसाइट पर 2 चीज़ों वाला फॉर्म भरें। हम कॉल करके मुफ़्त कंसल्टेशन देंगे और फिर आपकी सुविधा के समय पर साइट विज़िट तय करेंगे।",
    },
  ],
};
