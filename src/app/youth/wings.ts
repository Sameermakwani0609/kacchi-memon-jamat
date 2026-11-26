const createMember = (name: string, image?: string) => ({
  name,
  initials: name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join(""),
  ...(image ? { image } : {}),
});

export const youthWings = [
  {
    slug: "youth-wing",
    name: "Youth Wing",
    icon: "🌟",
    description:
      "Organizes volunteering, community activities and opportunities for young members.",
    members: [
      createMember("Avesh Noor", "/avesh-noor-youth.png"),
      createMember("Shoeb Noor"),
      createMember("Naved Makwani"),
      createMember("Faizan Noor"),
      createMember("Salman Noor"),
      createMember("Ameer Makwani"),
      createMember("Sohrab Noor"),
      createMember("Faruk Vichi"),
    ],
  },
  {
    slug: "sport-wing",
    name: "Sport Wing",
    icon: "⚽",
    description:
      "Promotes sports, fitness and teamwork through community games and events.",
    members: [
      createMember("Sufiyan Makwani", "/sufiyan-makwani-sport.png"),
      createMember("Saad Tikki", "/saad-tikki-sport.png"),
      createMember("Shoeb Noor", "/shoeb-noor-sport.png"),
      createMember("Ameer Makwani"),
      createMember("Ayan Lakhani", "/ayan-lakhani-sport.png"),
      createMember("Adnan Makwani", "/adnan-makwani-sport.png"),
      createMember("Sohel Makwani", "/sohel-makwani-sport.png"),
      createMember("Saad Ladhani", "/saad-ladhani-sport.png"),
      createMember("Usama Nasir Makwani", "/usama-nasir-makwani-sport.png"),
      createMember("Usama Amin Makwani", "/usama-amin-makwani-sport.png"),
      createMember("Mikdad Tikki", "/mikdad-tikki-sport.png"),
    ],
  },
  {
    slug: "medical-help",
    name: "Medical Help",
    icon: "🩺",
    description:
      "Focuses on health awareness, medical assistance and care for community members.",
    members: [
      createMember("Sameer Tikki", "/sameer-tikki-medical.png"),
      createMember("Salman Makwani"),
      createMember("Faizan Noor", "/faizan-noor-medical.png"),
      createMember("Mustafa Noor"),
      createMember("Sufiyan Makwani", "/sufiyan-makwani-sport.png"),
      createMember("Ashfaq Motlani"),
      createMember("Sameer Makwani", "/sameer-makwani-v2.png"),
      createMember("Sarjil Tikki", "/sarjil-tikki-it.png"),
      createMember("Yahya Lakadkutta", "/yahya-lakadkutta-education.png"),
      createMember("Ahmed Lakadkutta"),
      createMember("Avesh Noor", "/avesh-noor-medical.png"),
      createMember("Ali Makwani", "/ali-makwani-medical.png"),
    ],
  },
  {
    slug: "it-social-media",
    name: "IT & Social Media",
    icon: "💻",
    description:
      "Supports the community through technology, digital communications and social media.",
    members: [
      createMember("Sameer Makwani", "/sameer-makwani-v2.png"),
      createMember("Sarjil Tikki", "/sarjil-tikki-it.png"),
      createMember("Ahmed Lakadkutta"),
      createMember("Sufiyan Makwani", "/sufiyan-makwani-sport.png"),
      createMember("Yamin Lakadkutta", "/yamin-lakadkutta.png"),
    ],
  },
  {
    slug: "education-wing",
    name: "Education Wing",
    icon: "🎓",
    description:
      "Encourages learning through student guidance, mentoring and education activities.",
    members: [
      createMember("Yamin Lakadkutta", "/yamin-lakadkutta.png"),
      createMember("Ahmed Lakadkutta"),
      createMember("Yahya Lakadkutta", "/yahya-lakadkutta-education.png"),
    ],
  },
];
