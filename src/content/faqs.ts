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
      a: "Sukhmani Construction has five rates in Bhopal: ₹575 (Structure), ₹1,050 (Basic), ₹1,500 (Standard), ₹1,800 (Premium) and ₹2,200 (Luxury) per sq.ft of built-up area. ₹575 covers only the structure; the others are house packages. For example, a G+1 house on a 1,200 sq.ft plot (about 2,100 sq.ft built-up) costs about ₹31.5 lakh in Standard and ₹37.8 lakh in Premium. Many Bhopal builders charge ₹1,700–₹2,400 per sq.ft for a finished home, often with GST extra.",
    },
    {
      q: "What is the difference between the packages?",
      a: "₹575 is the structure only (foundation, columns, beams, roof slab). ₹1,050 is the lowest-budget house. Standard (₹1,500) includes structural drawings, all material and all taxes. Premium (₹1,800) adds Goel TMT steel, a 6,000 L sump with 5,000 L tank, UPVC windows with mosquito mesh, better tiles and kitchen granite, false ceiling, wallpaper, a TV unit, and anti-termite and waterproofing with guarantee papers. Luxury (₹2,200) upgrades everything further. The exact list for each is written in the agreement.",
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
      q: "Bhopal me ghar banwane ka kharcha per sq.ft kitna hai?",
      a: "Sukhmani Construction ke Bhopal me paanch rate hain: ₹575 (Structure), ₹1,050 (Basic), ₹1,500 (Standard), ₹1,800 (Premium) aur ₹2,200 (Luxury) per sq.ft (built-up area par). ₹575 me sirf dhaancha (structure) aata hai, baaki poore ghar ke package hain. Jaise 1,200 sq.ft plot par G+1 ghar (lagbhag 2,100 sq.ft built-up) Standard me lagbhag ₹31.5 lakh aur Premium me ₹37.8 lakh ka banta hai. Bhopal ke kai builder poore ghar ke ₹1,700–₹2,400 per sq.ft lete hain, aur GST aksar alag hota hai.",
    },
    {
      q: "Package me kya fark hai?",
      a: "₹575 me sirf dhaancha (neev, column, beam, chhat). ₹1,050 sabse kam budget wala ghar. Standard (₹1,500) me structural drawing, poora material aur saare tax shamil. Premium (₹1,800) me extra milta hai: Goel TMT sariya, 6,000 L sump aur 5,000 L tanki, machhar jaali wali UPVC khidkiyan, better tiles aur kitchen granite, false ceiling, wallpaper, TV unit, aur deemak-rodhi + waterproofing guarantee papers ke saath. Luxury (₹2,200) me sab aur upgrade. Har package ki poori list agreement me likhi jaati hai.",
    },
    {
      q: "Kya koi advance dena padega?",
      a: "Nahi. Hamara niyam hai Pehle Kaam, Phir Daam — aap har stage ka paisa tabhi dete hain jab woh stage poora ho jaye aur aap + hamara engineer check kar lein.",
    },
    {
      q: "Ghar banne me kitna time lagta hai?",
      a: "Normal G+1 ghar me 10–12 mahine lagte hain. Sirf ground floor jaldi banta hai, G+2 me thoda zyada time lagta hai. Timeline aapke quotation me likhi hoti hai.",
    },
    {
      q: "Kaun se brand ka material lagate ho?",
      a: "Dono package me UltraTech ya ACC cement, Polycab ya Anchor wiring, Anchor ya Havells modular switch, Asian Paints aur Birla White putty. Sariya Standard me Raipur TMT aur Premium me Goel TMT. Exact brand aapke quotation me likhe hote hain.",
    },
    {
      q: "Kya aap 2D naksha aur 3D elevation design banate ho?",
      a: "Haan. Site visit ke baad hum aapke plot ke liye 2D floor plan aur 3D front elevation banate hain, saath me fixed-price quotation.",
    },
    {
      q: "Kya consultation sach me free hai?",
      a: "Haan. Hamare engineer se aapke ghar, budget aur package ke baare me baat karna bilkul free hai, koi zabardasti nahi. Sirf naam aur mobile number se book karein — na OTP, na login.",
    },
    {
      q: "Kya ghar Vastu ke hisaab se ban sakta hai?",
      a: "Haan. Site visit par apni Vastu ki zaroorat batayein, naksha usi hisaab se banega.",
    },
    {
      q: "Kya aap renovation, nayi manzil ya interior ka kaam bhi karte ho?",
      a: "Haan — renovation, nayi manzil, interior aur false ceiling, modular kitchen, fabrication (SS/MS railing aur gate) aur commercial building jaise neeche dukaan, upar flat.",
    },
    {
      q: "Bhopal ke kaun se area me kaam karte ho?",
      a: "Poore Bhopal me — Ayodhya Bypass, Kolar Road, Hoshangabad Road, Awadhpuri, Katara Hills, Bawadia Kalan, Misrod aur aas-paas. Hamara office Ayodhya Bypass Road par, Minal Gate ke saamne hai.",
    },
    {
      q: "Shuru kaise karein?",
      a: "98931 16377 par call karein, WhatsApp karein, ya website par 2 field ka form bharein. Hum aapko free consultation ke liye call karenge, phir aapke time ke hisaab se site visit fix karenge.",
    },
  ],
};
