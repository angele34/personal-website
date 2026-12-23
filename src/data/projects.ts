export type Project = {
  title: string;
  description: string;
  tags: string[];
  href?: string;
  image?: string; 
};

export const projects: Project[] = [
  {
    title: "TextFlow",
    description: "Translate, save, and organize multilingual text with a customizable reading experience.",
    tags: ["Personal Project", "React", "NextJS", "MongoDB"],
    href: "https://github.com/angele34/TextFlow",
    image: "/images/textflow.png",
  },
  {
    title: "Integer Simulation",
    description: "A web-based simulator that visualizes binary conversion, multiplication, and division at the bit level.",    
    tags: ["Course Project", "CSARCH2", "Simulation", "Binary Arithmetic"],
    href: "https://github.com/angele34/CSARCH2-Simulation",
    image: "/images/integer.png",
  },
  {
    title: "PrimeCare",
    description: "A hospital management system for tracking patient records, medical procedures, and ambulance operations.",
    tags: ["CCINFOM", "MySQL", "Java"],
    href: "https://github.com/angele34/CCINFOM-DB-APP",
    image: "/images/primecare.png",
  },
  {
    title: "Sokobot",
    description: "A Sokoban solver that uses informed and uninformed search algorithms to solve puzzles.",
    tags: ["Course Project", "CSINTSY", "Java", "Search", "AI"],
    href: "https://github.com/angele34/Sokobot",
    image: "/images/sokobot.png",
  },
  {
    title: "PinoyBot",
    description: "Detects Filipino, English, and mixed-language words in code-switched text.",
    tags: ["Course Project", "CSINTSY", "Python"],
    href: "https://github.com/angele34/PinoyBot",
  },
  {
    title: "Plants Vs. Zombies",
    description: "A recreation of Plants vs. Zombies built in Java using object-oriented programming.",
    tags: ["Course Project", "CCPROG3", "MVC", "Java Swing", "OOP"],
    href: "https://github.com/angele34/plants-vs-zombies",
    image: "/images/pvz.jpg",
  },
  {
    title: "Tides of Manila",
    description: "A text-based strategy game set in pre-colonial Manila.",
    tags: ["Course Project", "CCPROG1", "C", "CLI"],
    href: "https://github.com/angele34/tides-of-manila",
    image: "/images/tides.png",
  },
];
