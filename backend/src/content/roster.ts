export interface Person {
  name: string;
  post?: string;
}

export interface ClubHandle {
  handle: string;
  url: string;
}

export interface ClubRoster {
  name: string;
  slug: string;
  about: string;
  meeting_time: string;
  handles: ClubHandle[];
  executives: Person[];
}

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[().,']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const people = (...names: string[]): Person[] => names.map((name) => ({ name }));

export const clubRosters: ClubRoster[] = [
  {
    name: "Art Club",
    slug: "art-club",
    about:
      "The Art Club is a vibrant creative community at Pan-Atlantic University where diverse artists come together to express and grow. We are home to animators, photographers, musicians, writers, crochet artists, and creators in both 2D and 3D art. Together, we collaborate, learn, and showcase the many forms of art.",
    meeting_time:
      "Monday: Animation and Music, 6:30-9:00pm; Tuesday: Crochet 6:30-9:00pm, Writers 7:00-9:00pm; Wednesday: Photography 5:30-8:30pm, 2D Art 6:30-9:00pm. Location: Abuja Hall.",
    handles: [
      { handle: "instagram", url: "https://www.instagram.com/artclubpau" },
      { handle: "tiktok", url: "https://www.tiktok.com/@paus.own.art.club" },
      { handle: "mail", url: "artclub@pau.edu.ng" },
    ],
    executives: [
      { name: "Esosa Airhienbuwa", post: "Event Coordinator" },
      { name: "Ipinuoluwa Salvation Yusuf", post: "Head of Animation Division" },
      { name: "Mmerechi D. Chidi-Ukwu", post: "Secretary" },
      { name: "Momoreoluwa Fatuna", post: "Vice President" },
      { name: "Olawuyi Megan", post: "President" },
      { name: "Olayinka Gbolahan", post: "Co-Head of Animation Division" },
      { name: "Oluwafolawemi Jaseem Adeyemi", post: "Co-Head of Photography Division" },
      { name: "Omokanyinsola Olatunji (Olumuyiwa)", post: "Head of Music Division" },
      { name: "Pascal Opara", post: "Head of Photography Division" },
      { name: "Somotochukwu Mary Morah", post: "Head of Crochet Division" },
      { name: "Tolulope Oyekola", post: "Head of Writers' Division" },
      { name: "Toluwalase Abiri", post: "Co-Head of Music Division" },
      { name: "Umoh Daniel Ibukun-Oluwa", post: "Co-Head of 2D Art" },
      { name: "Uwadinachi Amarachukwu", post: "Head of 2D Art" },
    ],
  },
  {
    name: "Community Service Project (CSP)",
    slug: "community-service-project",
    about:
      "CSP is a student-led initiative focused on promoting community development, social responsibility, and volunteerism. At PAU, CSP provides students with opportunities to engage in meaningful activities that address social and environmental needs.",
    meeting_time: "Thursdays at 6:30pm. Location: Executive Cafeteria.",
    handles: [
      { handle: "linkedin", url: "https://www.linkedin.com/in/pau-community-service-project-51b3b1258" },
      { handle: "instagram", url: "https://www.instagram.com/pau.csp" },
      { handle: "mail", url: "csp@pau.edu.ng" },
    ],
    executives: [
      { name: "Ayomide Adebowale", post: "Secretary/Head of Internal Communications" },
      { name: "Benita Ajagunna", post: "President" },
      { name: "Chineze Nwosisi", post: "Head of Sports" },
      { name: "Jada Mafuru", post: "Head of Media" },
      { name: "Joshua Adeyemi", post: "Vice President/Head of Tutoring" },
      { name: "Joy Samuel", post: "Assistant Head of Media" },
      { name: "Mariam Olawuyi", post: "Head of PAU Seeds" },
      { name: "Mubarak Lawal", post: "Head of Logistics/Assistant Head of Sports" },
      { name: "Oluwademilade Oguntade", post: "Assistant Head of Operations/Head of External Communications" },
      { name: "Racheal Bakare", post: "Head of Operations" },
      { name: "Taiwo Olamide", post: "Division Head of Iberekodo and Raco Tutoring" },
    ],
  },
  {
    name: "Drama Club",
    slug: "drama-club",
    about:
      "The PAU Drama Club is home to actors and other performers alike. We are invested in talent development and storytelling.",
    meeting_time: "Wednesdays 7:30-10:00pm; Thursdays 7:00-10:00pm.",
    handles: [
      { handle: "instagram", url: "https://www.instagram.com/paudramaclub" },
      { handle: "tiktok", url: "https://www.tiktok.com/@panatlanticunidrama" },
      { handle: "mail", url: "dramaclub@pau.edu.ng" },
    ],
    executives: [
      { name: "Abrianna Adedipe", post: "Vice President" },
      { name: "Benedict Adekola", post: "President" },
      { name: "David Edwards", post: "Assistant Head of Musical Theatre Unit" },
      { name: "Jodie Ajibola", post: "Assistant Stage Manager" },
      { name: "Olaye Omayuku", post: "Head of House" },
      { name: "Oluwakanyinsola Ogunade", post: "Assistant Head of Drama Unit" },
      { name: "Oluwatomiwa Olatunji", post: "Head of Musical Theatre Unit" },
      { name: "Rajab Umar", post: "Head of Script Writers & Welfare" },
      { name: "Toluwalase Abiri", post: "Secretary" },
    ],
  },
  {
    name: "Entrepreneurship Club",
    slug: "entrepreneurship-club",
    about:
      "The PAU Entrepreneurship Club is a community of innovative and ambitious students passionate about entrepreneurship, creativity, and turning ideas into meaningful ventures. We provide members with opportunities to develop entrepreneurial skills, connect with like-minded individuals, learn from industry leaders, and bring their ideas to life. Through interactive sessions, workshops, networking, competitions, and hands-on activities, we empower students to become confident and impact-driven entrepreneurs.",
    meeting_time: "Wednesdays. Location: Executive Cafeteria.",
    handles: [
      { handle: "instagram", url: "https://www.instagram.com/pau_entclub" },
      { handle: "tiktok", url: "https://www.tiktok.com/@ent_club" },
      { handle: "twitter", url: "https://x.com/pau_entclub" },
      { handle: "mail", url: "entrepreneurshipclub@pau.edu.ng" },
    ],
    executives: [
      { name: "Chukwuazolem Onaro", post: "President" },
      { name: "Onyinyechukwu Angelica Anakua", post: "Vice President" },
    ],
  },
  {
    name: "Film Club",
    slug: "film-club",
    about:
      "The Film Club is a community of film enthusiasts, filmmakers and creatives. It's a space to rub minds, share ideas and create.",
    meeting_time: "Fridays at 8:00pm. Location: Executive Cafeteria.",
    handles: [
      { handle: "tiktok", url: "https://www.tiktok.com/@filmclubpau" },
      { handle: "mail", url: "filmclub@pau.edu.ng" },
    ],
    executives: [
      { name: "Emmanuella Abah (Ell)", post: "President" },
      { name: "Ferdinand Abad", post: "Vice President" },
      { name: "Molayo Abiola", post: "Treasurer" },
    ],
  },
  {
    name: "Mind Matters Alliance",
    slug: "mind-matters-alliance",
    about:
      "Mind Matters Alliance (MMA) is a student-led mental health community focused on creating a safe, supportive space where students can talk openly, connect with others, and learn practical ways to care for their mental and emotional well-being.",
    meeting_time: "Once a week. Location: Executive Cafeteria.",
    handles: [
      { handle: "instagram", url: "https://www.instagram.com/mmac.pau" },
      { handle: "mail", url: "mmaclub@pau.edu.ng" },
    ],
    executives: [
      { name: "Kuku Eriife", post: "Secretary" },
      { name: "Nnabundo Micheal Izuchukwu", post: "Social Media Manager" },
      { name: "Odurinde Darasimi Leah", post: "President" },
    ],
  },
  {
    name: "Public Speaking Club",
    slug: "public-speaking-club",
    about:
      "The club is aimed at helping students build their confidence. This is not just limited to addressing public crowds, but also public spaces in general.",
    meeting_time: "Every 2 Fridays, 6:30-9:00pm. Location: Executive Cafeteria.",
    handles: [
      { handle: "linkedin", url: "https://www.linkedin.com/in/public-speaking-club-798610275" },
      { handle: "instagram", url: "https://www.instagram.com/pau_public_speaking_club" },
      { handle: "mail", url: "publicspeakingclub@pau.edu.ng" },
    ],
    executives: [
      { name: "Beulah Ejiofor" },
      { name: "Christine Keke", post: "President" },
      { name: "Emmanuel Mensah" },
      { name: "Enomfon Okon" },
      { name: "Joanita Ojiemeke" },
    ],
  },
  {
    name: "The Book Club",
    slug: "the-book-club",
    about:
      "PAU Book Club is a network for book lovers that are interested in meaningful conversations about books, authors and the contemporary literary space. The club aims to improve the reading culture of students in the university.",
    meeting_time: "6:00-8:00pm. Location: Executive Cafeteria.",
    handles: [
      { handle: "instagram", url: "https://www.instagram.com/paubookclub" },
      { handle: "linkedin", url: "https://www.linkedin.com/in/pau-book-club-426639272" },
      { handle: "mail", url: "paubook.club@pau.edu.ng" },
    ],
    executives: [
      { name: "Feranoluwa Okubanjo", post: "Book Selection Officer" },
      { name: "Mojisola Kuti", post: "Vice President" },
      { name: "Oluwanifemi Olawole", post: "President" },
    ],
  },
  {
    name: "The Finance Society",
    slug: "the-finance-society",
    about:
      "The Finance Society at Pan-Atlantic University exists to shape a generation of digitally native finance professionals who blend traditional financial expertise with computational intelligence, preparing them to redefine Africa's economic landscape. Our Investment Banking Division develops versatile investment professionals through hands-on training in financial modelling, valuation, and Python, so members can work in both traditional and quantitative finance roles. Our Management Consulting Division builds structured problem-solvers who use data and technology to help businesses navigate complex challenges, while our FinTech Division cultivates innovators who identify financial problems and build technology-driven products to solve them. Across all three divisions, members progress through tiered, project-based levels that mirror real industry career paths, backed by mentorship from our alumni and industry partners.",
    meeting_time:
      "Investment Banking Division: Tuesdays 6:30-8:30pm, Abuja Hall; Management Consulting: Wednesdays 5:30-6:30pm, Executive Cafeteria; FinTech Division: Wednesdays 6:00-8:00pm, General Cafeteria.",
    handles: [
      { handle: "instagram", url: "https://www.instagram.com/thefinancesociety.pau" },
      { handle: "tiktok", url: "https://www.tiktok.com/@thefinancesocietypau" },
      { handle: "linkedin", url: "https://www.linkedin.com/company/the-finance-society-pan-atlantic-university/" },
      { handle: "mail", url: "tfs@pau.edu.ng" },
    ],
    executives: [
      { name: "Adenike Adewole", post: "Co-Head of HR" },
      { name: "Aleshinloye Mistura", post: "Co-Head of Corporate and Media Communications" },
      { name: "Alvin Byron", post: "Head of Editorial" },
      { name: "Ayanfeoluwa Opral Ogbonna", post: "President" },
      { name: "Daniel Emmanuel", post: "Co-Head of Investment Banking" },
      { name: "Fareedah Lamidi", post: "Secretary" },
      { name: "Moferanoluwa Okubanjo", post: "Co-Head of HR" },
      { name: "Olumide Orojimi", post: "Treasurer" },
      { name: "Oluwabukunmi Bada", post: "Head of Management Consulting" },
      { name: "Oluwapelumi Adesipe", post: "Head of Investment Banking" },
      { name: "Paul Majiyebo Esuga", post: "Co-Head of FinTech" },
      { name: "Peter David Nwaoru", post: "Co-Head of FinTech" },
      { name: "Shalom Oghenetega Ayigbe", post: "Co-Head of Management Consulting" },
      { name: "Tamunodiepriye Harrison", post: "Vice President" },
      { name: "Uchechi Anya", post: "Head of Corporate and Media Communications" },
    ],
  },
  {
    name: "The Living Green Club",
    slug: "the-living-green-club",
    about:
      "The Living Green Club at Pan-Atlantic University is a student driven community turning environmental passion into measurable civic action, driving interactive eco-projects, and mobilizing youth to build sustainable community infrastructure. Our initiatives range from redesigning empirical waste and recycling systems and developing creative engineering upcycling projects (like Eco-Alchemy) to organizing multi-stakeholder coastal cleanups and national dialogue platforms.",
    meeting_time: "Fridays 7:00-9:00pm. Location: Executive Cafeteria.",
    handles: [
      { handle: "linkedin", url: "https://www.linkedin.com/company/living-green-club/" },
      { handle: "instagram", url: "https://www.instagram.com/living_green_club_pau" },
      { handle: "mail", url: "living.green@pau.edu.ng" },
    ],
    executives: [
      { name: "Abdullahi Oropo", post: "Social Media Manager" },
      { name: "Adeyemo Ayomikun", post: "Financial Secretary II" },
      { name: "Angel Okoye", post: "Head of Communication" },
      { name: "Assumpta Ezeh", post: "Club Secretary" },
      { name: "Chizitelu Ochiagha", post: "Project Manager II" },
      { name: "Christabel Nnabueze", post: "Event Coordinator" },
      { name: "Christine Keke", post: "Head of Media I" },
      { name: "Denzel Atseyinku", post: "Protocol Officer" },
      { name: "Ethan Ogun", post: "Welfare Officer" },
      { name: "Fidelis Igboekwu", post: "Assistant Vice President" },
      { name: "Kelvin Adongo", post: "Project Manager I" },
      { name: "Mary Fagbohun", post: "President" },
      { name: "Milcah Taingson", post: "Welfare Officer" },
      { name: "Mubarak Lawal", post: "Head of Media II" },
      { name: "Ogochukwu Ezeoma", post: "Financial Secretary" },
      { name: "Oluwatobiloba Bankole-Ladipo", post: "Vice President" },
      { name: "Vanessa Isiuwe", post: "Public Relations Officer" },
    ],
  },
];

export const staff: Person[] = [
  { name: "Ms. Ayotunde Tokurah", post: "Guidance Counsellor" },
  { name: "Cynthia Egbuleze", post: "Safeguarding Officer" },
  { name: "James Ortema", post: "Activities Officer" },
  { name: "Josephine Rolland", post: "Services Officer" },
  { name: "Oluwadamilola Pearce", post: "Sports Director" },
];

export const clubMediaKeys = (club: ClubRoster) => ({
  logo: `clubs/${club.slug}/logo.webp`,
  banner: `clubs/${club.slug}/banner.webp`,
  executives: club.executives.map((person) => ({
    ...person,
    image: `clubs/${club.slug}/executives/${slugify(person.name)}.webp`,
  })),
});

export const staffMediaKey = (person: Person) =>
  `members/${slugify(person.name.replace(/^(Mr|Mrs|Ms|Dr)\.\s+/, ""))}.webp`;
