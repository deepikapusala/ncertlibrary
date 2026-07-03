// Story and Comic Books Data
// Links to freely available educational books online

export interface BookItem {
  title: string;
  description: string;
  link: string;
  category: "comic" | "moral" | "short";
}

export const storyBooks: BookItem[] = [
  // Comic Books
  {
    title: "Amar Chitra Katha - Tales from Mythology",
    description: "Classic Indian mythology comics for children",
    link: "https://archive.org/details/amar-chitra-katha-ramayana",
    category: "comic",
  },
  {
    title: "Panchatantra Stories",
    description: "Ancient Indian fables with animal characters",
    link: "https://archive.org/details/panchatantrafive00purn",
    category: "comic",
  },
  {
    title: "Jataka Tales Comics",
    description: "Buddhist stories of wisdom and compassion",
    link: "https://archive.org/details/jatakatales",
    category: "comic",
  },
  {
    title: "Tinkle Comics Collection",
    description: "Fun adventures and learning for kids",
    link: "https://archive.org/details/tinkle-comics-collection",
    category: "comic",
  },
  
  // Moral Stories
  {
    title: "Aesop's Fables",
    description: "Timeless moral stories from ancient Greece",
    link: "https://archive.org/details/faborig00aeso",
    category: "moral",
  },
  {
    title: "Hitopadesha Tales",
    description: "Sanskrit fables for ethical living",
    link: "https://archive.org/details/HitopadeshaTheBeneficialTeachings",
    category: "moral",
  },
  {
    title: "Birbal Stories",
    description: "Witty tales from Mughal Emperor Akbar's court",
    link: "https://archive.org/details/akbar-birbal-stories",
    category: "moral",
  },
  {
    title: "Tenali Raman Stories",
    description: "Clever tales from Vijayanagara Empire",
    link: "https://archive.org/details/tenaliraman",
    category: "moral",
  },
  
  // Short Stories
  {
    title: "Grimm's Fairy Tales",
    description: "Classic fairy tales from Germany",
    link: "https://archive.org/details/grimmsfairytales00grim",
    category: "short",
  },
  {
    title: "Hans Christian Andersen Stories",
    description: "Magical tales including The Little Mermaid",
    link: "https://archive.org/details/andersenstales00ande",
    category: "short",
  },
  {
    title: "Arabian Nights for Children",
    description: "Enchanting tales of adventure and magic",
    link: "https://archive.org/details/arabiannights00unse",
    category: "short",
  },
  {
    title: "Indian Folk Tales",
    description: "Traditional stories from across India",
    link: "https://archive.org/details/indianfolktales",
    category: "short",
  },
];

export const getBooksByCategory = (category: BookItem["category"]): BookItem[] => {
  return storyBooks.filter((book) => book.category === category);
};
