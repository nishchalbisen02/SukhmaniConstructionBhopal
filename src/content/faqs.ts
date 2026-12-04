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
      a: "With Sukhmani Construction, standard all-inclusive construction in Bhopal costs ₹1,900 per sq.ft of built-up area. This covers structural drawings and all material from foundation to final paint. Premium and luxury finishes cost more. For example, a G+1 house on a 1,200 sq.ft plot (about 2,100 sq.ft built-up) costs roughly ₹37–43 lakh at the standard rate.",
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
      a: "Ultratech or ACC cement, Goel TMT steel, Polycab or Anchor wiring, Havells or Anchor switches and MCBs, Asian Paints, Birla White putty, Saint-Gobain glass and Jindal SS 304 railings. The brands are written in your quotation.",
    },
    {
      q: "Do you make the 2D plan and 3D elevation design?",
      a: "Yes. After the free site visit we prepare a 2D floor plan and a 3D front elevation for your plot, along with a fixed-price quotation.",
    },
    {
      q: "Is the site visit really free?",
      a: "Yes. Our engineer visits your plot anywhere in Bhopal for free, with no obligation. Book it with just your name and mobile number — no OTP or login.",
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
      a: "Call 98931 16377, message us on WhatsApp, or fill the 2-field form on this website. We call you back and fix a free site visit at a time that suits you.",
    },
  ],
  hi: [
    {
      q: "भोपाल में घर बनाने का खर्च प्रति वर्गफुट कितना है?",
      a: "सुखमणि कंस्ट्रक्शन के साथ भोपाल में स्टैंडर्ड, सब-कुछ-शामिल निर्माण ₹1,900 प्रति वर्गफुट (निर्मित क्षेत्र) है। इसमें स्ट्रक्चरल ड्रॉइंग और नींव से फाइनल पेंट तक पूरा मटेरियल शामिल है। प्रीमियम और लग्ज़री फिनिश में ज़्यादा लगता है। उदाहरण: 1,200 वर्गफुट प्लॉट पर G+1 घर (लगभग 2,100 वर्गफुट निर्मित) स्टैंडर्ड रेट पर लगभग ₹37–43 लाख में बनता है।",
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
      a: "अल्ट्राटेक या ACC सीमेंट, गोयल TMT सरिया, पॉलीकैब या एंकर वायर, हैवेल्स या एंकर स्विच और MCB, एशियन पेंट्स, बिरला व्हाइट पुट्टी, सेंट-गोबेन कांच और जिंदल SS 304 रेलिंग। ब्रांड आपके कोटेशन में लिखे जाते हैं।",
    },
    {
      q: "क्या आप 2D नक्शा और 3D एलिवेशन बनाते हैं?",
      a: "हाँ। मुफ़्त साइट विज़िट के बाद हम आपके प्लॉट का 2D नक्शा और 3D फ्रंट एलिवेशन, तय कीमत के कोटेशन के साथ देते हैं।",
    },
    {
      q: "क्या साइट विज़िट सच में मुफ़्त है?",
      a: "हाँ। हमारा इंजीनियर भोपाल में कहीं भी आपका प्लॉट मुफ़्त में देखने आता है, कोई बाध्यता नहीं। सिर्फ़ नाम और मोबाइल नंबर से बुक करें — कोई OTP या लॉगिन नहीं।",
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
      a: "98931 16377 पर कॉल करें, व्हाट्सएप करें, या इस वेबसाइट पर 2 चीज़ों वाला फॉर्म भरें। हम कॉल करके आपकी सुविधा के समय पर मुफ़्त साइट विज़िट तय करेंगे।",
    },
  ],
};
