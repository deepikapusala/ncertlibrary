// Children Learning & Activity Books Data
// Links to freely available educational resources

export interface ActivityBook {
  title: string;
  description: string;
  link: string;
  category: "art" | "gk" | "values" | "personality";
}

export const activityBooks: ActivityBook[] = [
  // Art & Craft Books
  {
    title: "Easy Origami for Kids",
    description: "Step-by-step paper folding projects",
    link: "https://archive.org/details/origami-easy-projects",
    category: "art",
  },
  {
    title: "Drawing Made Easy",
    description: "Learn to draw animals, objects, and more",
    link: "https://archive.org/details/howtodraw00john",
    category: "art",
  },
  {
    title: "Creative Craft Ideas",
    description: "Fun DIY projects using everyday materials",
    link: "https://archive.org/details/craftideasforkids",
    category: "art",
  },
  {
    title: "Coloring & Activity Book",
    description: "Educational coloring pages with puzzles",
    link: "https://archive.org/details/coloringbookforkids",
    category: "art",
  },
  
  // General Knowledge Books
  {
    title: "World Encyclopedia for Children",
    description: "Fascinating facts about our world",
    link: "https://archive.org/details/childrens-encyclopedia",
    category: "gk",
  },
  {
    title: "Amazing Science Facts",
    description: "Discover wonders of science and nature",
    link: "https://archive.org/details/sciencefactsforkids",
    category: "gk",
  },
  {
    title: "Know Your India",
    description: "Geography, history, and culture of India",
    link: "https://archive.org/details/knowyourindia",
    category: "gk",
  },
  {
    title: "Space & Universe for Kids",
    description: "Explore planets, stars, and galaxies",
    link: "https://archive.org/details/spacebookforkids",
    category: "gk",
  },
  
  // Value Education
  {
    title: "Good Manners & Etiquette",
    description: "Essential social skills for children",
    link: "https://archive.org/details/goodmannersforkids",
    category: "values",
  },
  {
    title: "Honesty & Integrity Stories",
    description: "Character-building tales for students",
    link: "https://archive.org/details/valuestories",
    category: "values",
  },
  {
    title: "Environmental Awareness",
    description: "Learn to protect our planet",
    link: "https://archive.org/details/environmentforkids",
    category: "values",
  },
  {
    title: "Kindness & Compassion",
    description: "Stories about empathy and helping others",
    link: "https://archive.org/details/kindnessstories",
    category: "values",
  },
  
  // Personality Development
  {
    title: "Public Speaking for Kids",
    description: "Build confidence in communication",
    link: "https://archive.org/details/publicspeakingkids",
    category: "personality",
  },
  {
    title: "Leadership Skills for Students",
    description: "Develop leadership qualities early",
    link: "https://archive.org/details/leadershipforkids",
    category: "personality",
  },
  {
    title: "Time Management & Study Skills",
    description: "Tips for better learning habits",
    link: "https://archive.org/details/studyskillsguide",
    category: "personality",
  },
  {
    title: "Building Self-Confidence",
    description: "Grow your self-esteem and belief",
    link: "https://archive.org/details/selfconfidencekids",
    category: "personality",
  },
];

export const getActivityBooksByCategory = (category: ActivityBook["category"]): ActivityBook[] => {
  return activityBooks.filter((book) => book.category === category);
};
