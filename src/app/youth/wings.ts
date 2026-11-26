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
      createMember("Sohel Noor"),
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
      createMember("Sohel Noor"),
      createMember("Ameer Makwani"),
      createMember("Ayan Lakhani"),
      createMember("Adnan Makwani"),
      createMember("Sohel Makwani"),
      createMember("Saad Ladhani"),
      createMember("Usama Nasir Makwani", "/usama-nasir-makwani-sport.png"),
      createMember("Usama Amin Makwani"),
      createMember("Mikdad Tikki"),
    ],
  },
  {
    slug: "medical-help",
    name: "Medical Help",
    icon: "🩺",
    description:
      "Focuses on health awareness, medical assistance and care for community members.",
    members: [
      createMember("Sameer Tikki"),
      createMember("Salman Makwani"),
      createMember("Faizan Noor", "/faizan-noor-medical.png"),
      createMember("Mustafa Noor"),
      createMember("Sufiyan Makwani", "/sufiyan-makwani-sport.png"),
      createMember("Ashfaq Motlani"),
      createMember("Sameer Makwani", "/sameer-makwani-v2.png"),
      createMember("Sarjil Tikki"),
      createMember("Yahya Lakadkutta"),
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
      createMember("Sarjil Tikki"),
      createMember("Ahmed Lakadkutta"),
      createMember("Sufiyan Makwani"),
      createMember("Yamin Lakadkutta"),
    ],
  },
  {
    slug: "education-wing",
    name: "Education Wing",
    icon: "🎓",
    description:
      "Encourages learning through student guidance, mentoring and education activities.",
    members: [
      createMember("Yamin Lakadkutta"),
      createMember("Ahmed Lakadkutta"),
      createMember("Yahya Lakadkutta"),
    ],
  },
];
