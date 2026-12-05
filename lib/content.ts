export const SITE = {
  name: "Maidabo Foundation",
  registration: "IT/No131413",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  mission:
    "Our mission is to improve lives and build a brighter future for underserved communities. Through education, health, and empowerment programs, we aim to make a lasting impact.",
  paypalUrl: "https://www.paypal.com/donate/?hosted_button_id=GEXH7Q5V79HJC",
} as const;

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/donate", label: "Donate" },
  { href: "/contact", label: "Contact" },
] as const;

export const ABOUT = {
  paragraphs: [
    "Maidabo Foundation is a community-driven initiative meant to support widows and orphans of Africa. The foundation has primarily started its intervention in Nigeria since 2018 and Niger later on. We intend to gradually move to other countries.",
    "We started with food supplies then moved to empowerment to enable the target beneficiaries gain economic independence.",
    "We believe no one deserves to go to bed hungry and encourage people to give.",
    "There is blessing in giving and as you give you get.",
  ],
  workBlurb: [
    "At Maidabo Foundation, we believe in the power of community. We collaborate with local partners to deliver sustainable solutions that address pressing challenges. Join us in making a difference.",
    "Stay connected to learn about our upcoming projects, volunteer opportunities, and how you can support our initiatives. Together, we can create a world where everyone has a chance to thrive.",
  ],
  captions: [
    "Empowerment and food distribution activity in Kano Nigeria – September 2025",
    "We provide help for women in need.",
    "We support single mothers in raising their kids.",
    "Food distribution Kano Ramadan 2024",
  ],
  empowermentNote:
    "Empowerment Scheme to widows displaced from Zamfara and Sokoto State, Nigeria.",
} as const;

export const PROGRAMS = [
  {
    slug: "education",
    title: "Education",
    summary:
      "Supporting pathways to learning so children and families in underserved communities can build a brighter future.",
    body: "Education is one of the pillars of our mission. We work alongside communities so widows, orphans, and their families have a real chance to thrive through learning and opportunity.",
    image: "/pic/maidabopic/image12.jpeg",
    imageAlt:
      "Community members gathered during a Maidabo Foundation programme activity",
  },
  {
    slug: "health",
    title: "Health",
    summary:
      "Helping families meet basic needs that protect dignity, wellbeing, and daily life.",
    body: "From food support that keeps hunger at bay to broader care for families in need, our health-related work starts with the essentials — no one deserves to go to bed hungry.",
    image: "/pic/maidabopic/image8.jpeg",
    imageAlt:
      "Women receiving food support during a Maidabo Foundation distribution",
  },
  {
    slug: "empowerment",
    title: "Empowerment",
    summary:
      "Moving beyond emergency relief toward economic independence for widows and single mothers.",
    body: "We began with food supplies, then moved to empowerment so beneficiaries can gain economic independence. This includes support for widows — including those displaced from Zamfara and Sokoto State, Nigeria — and single mothers raising their children.",
    image: "/pic/maidabopic/image1.jpeg",
    imageAlt:
      "A Maidabo Foundation representative with a woman receiving food aid sacks during a distribution event",
  },
] as const;

export const DONATION = {
  intro:
    "Your donation helps us make a difference in the community. Every contribution, big or small, is valuable.",
  whereItGoes:
    "Donations support food distribution, empowerment activities for widows and single mothers, and our education, health, and community programmes in Nigeria and Niger.",
  mobileMoney: [
    {
      provider: "OPay",
      detail: "8033523896",
      accountName: "Fatouma Moussa Ibrahim",
      region: "Niger",
    },
    {
      provider: "My Nita",
      detail: "+22798131929",
      accountName: "Fatouma Moussa Ibrahim",
      region: "Niger",
    },
  ],
} as const;

export const CONTACTS = [
  {
    name: "Fatouma Moussa Ibrahim",
    email: "kanko24@yahoo.com",
    phone: "+234 8033523896",
    phoneHref: "tel:+2348033523896",
    image: "/pic/mum.jpeg",
    imageAlt:
      "Portrait of Fatouma Moussa Ibrahim in a red hijab and patterned dress",
  },
  {
    name: "Aliyu Isyaku Ibrahim",
    email: "aliyuibrahim0644@gmail.com",
    phone: "+234 802 2230644",
    phoneHref: "tel:+2348022230644",
    image: "/pic/aliyu.jpg",
    imageAlt:
      "Portrait of Aliyu Isyaku Ibrahim in traditional light-blue attire",
  },
] as const;

export const IMPACT_STATS = [
  { label: "Families supported", value: "—" },
  { label: "Food distributions", value: "—" },
  { label: "Communities reached", value: "—" },
  { label: "Years of service", value: "Since 2018" },
] as const;

export type GalleryItem = {
  src: string;
  alt: string;
  caption?: string;
};

/** Curated gallery used on Home and About — real programme photography only. */
export const GALLERY: GalleryItem[] = [
  {
    src: "/pic/IMG_0002.JPG",
    alt: "Five women in colourful hijabs standing together during a Maidabo Foundation gathering",
    caption: "Food distribution Kano Ramadan 2024",
  },
  {
    src: "/pic/IMG_0003.JPG",
    alt: "Women gathered for a Maidabo Foundation community activity in Kano",
  },
  {
    src: "/pic/IMG_0004.JPG",
    alt: "Community members participating in a food distribution event",
  },
  {
    src: "/pic/IMG_0005.JPG",
    alt: "Women receiving support during a Maidabo Foundation distribution",
  },
  {
    src: "/pic/IMG_0006.JPG",
    alt: "Families and women at a Maidabo Foundation outreach activity",
  },
  {
    src: "/pic/IMG_0008.JPG",
    alt: "Women standing with food supplies after a distribution",
  },
  {
    src: "/pic/maidabopic/image1.jpeg",
    alt: "A foundation representative with a woman receiving BUA food aid sacks",
    caption: "Empowerment and food distribution activity in Kano Nigeria – September 2025",
  },
  {
    src: "/pic/maidabopic/image3.jpeg",
    alt: "Women at an empowerment and food distribution activity in Kano",
  },
  {
    src: "/pic/maidabopic/image4.jpeg",
    alt: "Help provided for women in need at a Maidabo Foundation event",
  },
  {
    src: "/pic/maidabopic/image5.jpeg",
    alt: "Women receiving assistance during a foundation programme",
  },
  {
    src: "/pic/maidabopic/image8.jpeg",
    alt: "Support for single mothers and their children at a foundation activity",
  },
  {
    src: "/pic/maidabopic/image15.jpeg",
    alt: "Community members during a Maidabo Foundation support programme",
  },
  {
    src: "/pic/maidabopic/image21.jpeg",
    alt: "Women gathered for empowerment support with Maidabo Foundation",
  },
  {
    src: "/pic/maidabopic/image28.jpeg",
    alt: "Food and empowerment distribution with women in the community",
  },
  {
    src: "/pic/maidabopic/image12.jpeg",
    alt: "Maidabo Foundation programme participants in Kano",
  },
  {
    src: "/pic/maidabopic/image16.jpeg",
    alt: "Women taking part in a foundation community activity",
  },
];

/** Home page slideshow (slides left on its own every few seconds). The first one is also the share image. */
export const HOME_HERO_SLIDES = [
  { src: "/pic/maidabopic/image1.jpeg", alt: "Maidabo Foundation handing out food to women at a distribution" },
  { src: "/pic/maidabopic/image8.jpeg", alt: "Women receiving food supplies from Maidabo Foundation" },
  { src: "/pic/maidabopic/image17.jpeg", alt: "A woman receiving a food package from Maidabo Foundation" },
  { src: "/pic/maidabopic/image21.jpeg", alt: "Women with their food supplies at a Maidabo Foundation distribution" },
  { src: "/pic/maidabopic/image34.jpeg", alt: "Beneficiaries standing with bags of rice and supplies" },
  { src: "/pic/maidabopic/WhatsApp Image 2025-10-09 at 15.52.54 (2).jpeg", alt: "Maidabo Foundation team with a beneficiary and her food package" },
] as const;

export const HOME_HERO_IMAGE = HOME_HERO_SLIDES[0];
