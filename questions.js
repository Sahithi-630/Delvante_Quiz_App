/**
 * Built-in Question Database for QuizQuest
 * Includes 4 categories with 15 questions each (5 Easy, 5 Medium, 5 Hard)
 * Each question has options, correct answer index, and a helpful explanation.
 */

const QUIZ_QUESTIONS = {
  tech: {
    title: "Technology & Coding",
    icon: "💻",
    description: "Web development, algorithms, software histories, and computing giants.",
    questions: [
      // Easy
      {
        id: "t1",
        difficulty: "easy",
        question: "What does HTML stand for?",
        options: [
          "Hyper Text Markup Language",
          "High Text Machine Language",
          "Hyper Transfer Markup Language",
          "Hyperlink Text Multi Language"
        ],
        answer: 0,
        explanation: "HTML stands for Hyper Text Markup Language. It is the standard markup language used to structure pages on the web."
      },
      {
        id: "t2",
        difficulty: "easy",
        question: "Which programming language is commonly used to add interactivity to web pages?",
        options: ["Python", "JavaScript", "HTML", "C++"],
        answer: 1,
        explanation: "JavaScript is a scripting language that enables dynamic and interactive behavior directly inside web browsers."
      },
      {
        id: "t3",
        difficulty: "easy",
        question: "What is the primary function of a router in a computer network?",
        options: [
          "To store user files",
          "To compile programming code",
          "To forward data packets between networks",
          "To display graphical user interfaces"
        ],
        answer: 2,
        explanation: "A router connects different networks together and directs data traffic (packets) efficiently between them."
      },
      {
        id: "t4",
        difficulty: "easy",
        question: "Which company created the popular Windows operating system?",
        options: ["Apple", "Google", "IBM", "Microsoft"],
        answer: 3,
        explanation: "Microsoft released the first version of Windows in 1985, and it has since become the most popular desktop OS in the world."
      },
      {
        id: "t5",
        difficulty: "easy",
        question: "In CSS, what property is used to change the background color of an element?",
        options: ["color", "bg-color", "background-color", "paint-bg"],
        answer: 2,
        explanation: "The 'background-color' property sets the background color of an element in CSS."
      },
      // Medium
      {
        id: "t6",
        difficulty: "medium",
        question: "Which version control system was created by Linus Torvalds in 2005?",
        options: ["Subversion (SVN)", "Git", "Mercurial", "Perforce"],
        answer: 1,
        explanation: "Linus Torvalds created Git in 2005 to manage the development of the Linux kernel. It is now the most widely used distributed version control system."
      },
      {
        id: "t7",
        difficulty: "medium",
        question: "What is the name of the CPU scheduling algorithm that allocates a fixed time slice to each process in turn?",
        options: ["First-Come First-Served", "Shortest Job Next", "Round Robin", "Priority Scheduling"],
        answer: 2,
        explanation: "Round Robin (RR) is a scheduling algorithm where each process is assigned a fixed time slice (quantum) in a cyclic order."
      },
      {
        id: "t8",
        difficulty: "medium",
        question: "Which of the following is NOT a relational database management system (RDBMS)?",
        options: ["PostgreSQL", "MySQL", "MongoDB", "Oracle Database"],
        answer: 2,
        explanation: "MongoDB is a NoSQL, document-oriented database, whereas PostgreSQL, MySQL, and Oracle are standard relational databases using SQL."
      },
      {
        id: "t9",
        difficulty: "medium",
        question: "In JavaScript, what is the output of: typeof null?",
        options: ["'null'", "'undefined'", "'object'", "'number'"],
        answer: 2,
        explanation: "In JavaScript, 'typeof null' returns 'object'. This is a historical bug in the language that was preserved for backward compatibility."
      },
      {
        id: "t10",
        difficulty: "medium",
        question: "What does API stand for in software engineering?",
        options: [
          "Application Programming Interface",
          "Automated Program Integration",
          "Applied Process Inspector",
          "Algorithm Protocol Instruction"
        ],
        answer: 0,
        explanation: "API stands for Application Programming Interface. It defines a set of rules and protocols for building and interacting with software applications."
      },
      // Hard
      {
        id: "t11",
        difficulty: "hard",
        question: "Which of the following describes the 'temporal dead zone' in JavaScript?",
        options: [
          "The period between enter scope and execution where variables declared with let/const cannot be accessed",
          "The garbage collection delay when deleting global object properties",
          "The latency buffer in async requests waiting for response headers",
          "The compile-time step where arrow functions are bound to lexical 'this'"
        ],
        answer: 0,
        explanation: "The Temporal Dead Zone (TDZ) is the period from the start of block execution until the variable is declared via let or const. Accessing it during this zone throws a ReferenceError."
      },
      {
        id: "t12",
        difficulty: "hard",
        question: "What is the time complexity of building a heap (Heapify) of N elements from an unsorted array?",
        options: ["O(log N)", "O(N)", "O(N log N)", "O(N²)"],
        answer: 1,
        explanation: "Although inserting N elements into a heap one by one takes O(N log N) time, building a heap in-place using the bottom-up Floyd's algorithm takes O(N) time."
      },
      {
        id: "t13",
        difficulty: "hard",
        question: "In network security, what does the 'Diffie-Hellman' key exchange protocol achieve?",
        options: [
          "Secure file transfer over UDP",
          "Symmetric encryption of disk drives",
          "Securing remote terminals via hash chains",
          "Secure agreement on a shared key over an insecure channel"
        ],
        answer: 3,
        explanation: "The Diffie-Hellman protocol allows two parties with no prior knowledge of each other to establish a shared secret key over an insecure communication channel."
      },
      {
        id: "t14",
        difficulty: "hard",
        question: "Which RFC document defines the HTTP/1.1 protocol specification?",
        options: ["RFC 2616", "RFC 1945", "RFC 7540", "RFC 1035"],
        answer: 0,
        explanation: "RFC 2616, published in 1999, is the primary RFC defining the HTTP/1.1 standard (later updated by RFCs 7230-7235)."
      },
      {
        id: "t15",
        difficulty: "hard",
        question: "In compiler design, what is the output of the lexical analysis phase?",
        options: ["Abstract Syntax Tree (AST)", "Tokens stream", "Machine code", "Symbol Table"],
        answer: 1,
        explanation: "Lexical analysis (lexing/scanning) reads a stream of characters and groups them into a stream of meaningful units called tokens, which are then passed to the parser."
      }
    ]
  },
  science: {
    title: "Science & Space",
    icon: "🚀",
    description: "Physics, biology, solar system wonders, chemistry, and astronomical history.",
    questions: [
      // Easy
      {
        id: "s1",
        difficulty: "easy",
        question: "What is the nearest star to Earth?",
        options: ["Proxima Centauri", "Sirius", "The Sun", "Betelgeuse"],
        answer: 2,
        explanation: "The Sun is the closest star to Earth, situated at an average distance of about 93 million miles (150 million kilometers)."
      },
      {
        id: "s2",
        difficulty: "easy",
        question: "What is the chemical symbol for water?",
        options: ["O2", "H2O", "CO2", "HO"],
        answer: 1,
        explanation: "Water is composed of two hydrogen atoms bonded to one oxygen atom, giving it the chemical symbol H2O."
      },
      {
        id: "s3",
        difficulty: "easy",
        question: "Which organ in the human body is responsible for pumping blood?",
        options: ["Lungs", "Brain", "Liver", "Heart"],
        answer: 3,
        explanation: "The heart is a muscular organ that pumps blood throughout the circulatory system to supply oxygen and nutrients to tissues."
      },
      {
        id: "s4",
        difficulty: "easy",
        question: "What gas do plants absorb from the atmosphere to perform photosynthesis?",
        options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Helium"],
        answer: 2,
        explanation: "Plants absorb Carbon Dioxide (CO2) from the air, combining it with water and sunlight to create glucose and oxygen."
      },
      {
        id: "s5",
        difficulty: "easy",
        question: "Which planet in our solar system is known as the 'Red Planet'?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        answer: 1,
        explanation: "Mars is called the Red Planet because iron minerals in its soil oxidize (rust), giving the surface and atmosphere a reddish appearance."
      },
      // Medium
      {
        id: "s6",
        difficulty: "medium",
        question: "What is the approximate speed of light in a vacuum?",
        options: [
          "3,000 kilometers per second",
          "300,000 kilometers per second",
          "3,000,000 kilometers per second",
          "300 kilometers per second"
        ],
        answer: 1,
        explanation: "The speed of light in a vacuum is approximately 299,792 kilometers per second (or roughly 186,000 miles per second)."
      },
      {
        id: "s7",
        difficulty: "medium",
        question: "Which scientist is famous for formulating the laws of motion and universal gravitation?",
        options: ["Albert Einstein", "Galileo Galilei", "Isaac Newton", "Marie Curie"],
        answer: 2,
        explanation: "Sir Isaac Newton published the laws of motion and universal gravitation in his work 'Philosophiae Naturalis Principia Mathematica' in 1687."
      },
      {
        id: "s8",
        difficulty: "medium",
        question: "What is the most abundant element in the Earth's atmosphere?",
        options: ["Oxygen", "Carbon Dioxide", "Hydrogen", "Nitrogen"],
        answer: 3,
        explanation: "Nitrogen makes up about 78% of the Earth's atmosphere, followed by oxygen at approximately 21%."
      },
      {
        id: "s9",
        difficulty: "medium",
        question: "Which layer of the Earth lies directly beneath the crust?",
        options: ["Inner Core", "Mantle", "Outer Core", "Lithosphere"],
        answer: 1,
        explanation: "The mantle is the thick layer of hot, solid rock that lies between the Earth's thin outer crust and its hot core."
      },
      {
        id: "s10",
        difficulty: "medium",
        question: "What is the term for the process by which a solid turns directly into a gas without becoming a liquid?",
        options: ["Evaporation", "Condensation", "Sublimation", "Deposition"],
        answer: 2,
        explanation: "Sublimation is the phase transition where a substance passes directly from the solid to the gaseous state (e.g., dry ice)."
      },
      // Hard
      {
        id: "s11",
        difficulty: "hard",
        question: "What is the primary power source that drives active stars like our Sun?",
        options: [
          "Nuclear Fission of Uranium",
          "Gravitational Collapse of Carbon",
          "Nuclear Fusion of Hydrogen into Helium",
          "Combustion of Helium and Oxygen"
        ],
        answer: 2,
        explanation: "Stellar nucleosynthesis fuses hydrogen nuclei into helium in the core, releasing vast amounts of energy according to E=mc²."
      },
      {
        id: "s12",
        difficulty: "hard",
        question: "Which of the following elementary particles is classified as a Lepton?",
        options: ["Proton", "Neutron", "Electron", "Up Quark"],
        answer: 2,
        explanation: "Leptons are a family of fundamental particles. The electron, muon, tau, and their corresponding neutrinos are all leptons."
      },
      {
        id: "s13",
        difficulty: "hard",
        question: "In molecular biology, what is Okazaki fragments' role during replication?",
        options: [
          "They trigger the transcription of ribosomal RNA",
          "They are short segments synthesized on the lagging strand during DNA replication",
          "They bind to promoter sites to terminate RNA translation",
          "They splice introns out of pre-messenger RNA"
        ],
        answer: 1,
        explanation: "Okazaki fragments are short, newly synthesized DNA fragments formed on the lagging template strand during replication. They are later joined together by DNA ligase."
      },
      {
        id: "s14",
        difficulty: "hard",
        question: "What temperature is equal to absolute zero in the Celsius scale?",
        options: ["-273.15 °C", "-459.67 °C", "0 °C", "-100 °C"],
        answer: 0,
        explanation: "Absolute zero, the theoretical temperature at which all molecular motion stops, is exactly 0 Kelvin, which equates to -273.15 °C."
      },
      {
        id: "s15",
        difficulty: "hard",
        question: "What astronomical constant represents the boundary of a black hole beyond which nothing can escape?",
        options: ["Chandrasekhar Limit", "Hubble Constant", "Schwarzschild Radius", "Planck Length"],
        answer: 2,
        explanation: "The Schwarzschild Radius is the radius of the event horizon surrounding a non-rotating black hole, defining the point of no escape."
      }
    ]
  },
  history: {
    title: "History & Culture",
    icon: "👑",
    description: "Ancient civilizations, global conflicts, cultural shifts, and historical legends.",
    questions: [
      // Easy
      {
        id: "h1",
        difficulty: "easy",
        question: "Who was the first President of the United States?",
        options: ["Thomas Jefferson", "George Washington", "Abraham Lincoln", "Benjamin Franklin"],
        answer: 1,
        explanation: "George Washington served as the first President of the United States from 1789 to 1797 after leading the Continental Army in the American Revolution."
      },
      {
        id: "h2",
        difficulty: "easy",
        question: "Which ancient civilization built the Great Pyramids of Giza?",
        options: ["The Romans", "The Aztecs", "The Egyptians", "The Greeks"],
        answer: 2,
        explanation: "The ancient Egyptians constructed the pyramids as monumental tombs for their pharaohs during the Old Kingdom period."
      },
      {
        id: "h3",
        difficulty: "easy",
        question: "In which country did the Renaissance begin in the 14th century?",
        options: ["France", "England", "Germany", "Italy"],
        answer: 3,
        explanation: "The Renaissance, a period of cultural revival in art, science, and literature, began in Tuscany, Italy, centering in Florence."
      },
      {
        id: "h4",
        difficulty: "easy",
        question: "Which global conflict took place between 1914 and 1918?",
        options: ["World War I", "World War II", "The Cold War", "The Napoleonic Wars"],
        answer: 0,
        explanation: "World War I (the Great War) began in July 1914 after the assassination of Archduke Franz Ferdinand and ended in November 1918."
      },
      {
        id: "h5",
        difficulty: "easy",
        question: "Who wrote the famous plays 'Romeo and Juliet' and 'Hamlet'?",
        options: ["Charles Dickens", "Mark Twain", "William Shakespeare", "Jane Austen"],
        answer: 2,
        explanation: "William Shakespeare, an English playwright active during the Elizabethan and Jacobean eras, wrote Romeo and Juliet and Hamlet."
      },
      // Medium
      {
        id: "h6",
        difficulty: "medium",
        question: "Who was the first emperor of the Roman Empire, ruling from 27 BC until his death in AD 14?",
        options: ["Julius Caesar", "Nero", "Marcus Aurelius", "Augustus Caesar"],
        answer: 3,
        explanation: "Augustus Caesar (born Octavian) was the founder and first emperor of the Roman Empire, initiating the Pax Romana period of relative peace."
      },
      {
        id: "h7",
        difficulty: "medium",
        question: "Which document was signed by King John of England in 1215, limiting royal power?",
        options: ["The Bill of Rights", "The Magna Carta", "The Declaration of Independence", "The Treaty of Versailles"],
        answer: 1,
        explanation: "The Magna Carta ('Great Charter') was signed in 1215. It established the principle that everyone, including the king, is subject to the law."
      },
      {
        id: "h8",
        difficulty: "medium",
        question: "What empire was ruled by Genghis Khan in the 13th century?",
        options: ["Ottoman Empire", "Roman Empire", "Mongol Empire", "Persian Empire"],
        answer: 2,
        explanation: "Genghis Khan founded the Mongol Empire in 1206, which grew to become the largest contiguous land empire in history."
      },
      {
        id: "h9",
        difficulty: "medium",
        question: "Which explorer led the first expedition to circumnavigate the globe, although he died mid-journey?",
        options: ["Christopher Columbus", "Vasco da Gama", "Ferdinand Magellan", "James Cook"],
        answer: 2,
        explanation: "Ferdinand Magellan initiated the Spanish expedition of 1519. While he was killed in the Philippines in 1521, his crew completed the circumnavigation."
      },
      {
        id: "h10",
        difficulty: "medium",
        question: "What year did the Berlin Wall fall, signaling the impending collapse of the Iron Curtain?",
        options: ["1985", "1989", "1991", "1993"],
        answer: 1,
        explanation: "The Berlin Wall was opened on November 9, 1989, leading to the reunification of Germany and the end of communist control in Eastern Europe."
      },
      // Hard
      {
        id: "h11",
        difficulty: "hard",
        question: "Which peace treaty ended the Thirty Years' War in Europe in 1648?",
        options: [
          "Treaty of Utrecht",
          "Peace of Westphalia",
          "Treaty of Ghent",
          "Peace of West Berlin"
        ],
        answer: 1,
        explanation: "The Peace of Westphalia in 1648 concluded the European wars of religion (Thirty Years' War and Eighty Years' War), establishing the modern nation-state sovereignty framework."
      },
      {
        id: "h12",
        difficulty: "hard",
        question: "In what year did the Byzantine Empire fall, when Constantinople was captured by the Ottoman Turks?",
        options: ["1453", "1492", "1356", "1517"],
        answer: 0,
        explanation: "Constantinople fell to the Ottoman Empire under Sultan Mehmed II on May 29, 1453, ending the Byzantine (Eastern Roman) Empire."
      },
      {
        id: "h13",
        difficulty: "hard",
        question: "Who was the prime minister of Great Britain during the Munich Agreement of 1938?",
        options: ["Winston Churchill", "Neville Chamberlain", "Clement Attlee", "Stanley Baldwin"],
        answer: 1,
        explanation: "Neville Chamberlain was Prime Minister in 1938. He is remembered for his appeasement policy, declaring 'peace for our time' after signing the Munich Agreement."
      },
      {
        id: "h14",
        difficulty: "hard",
        question: "What ancient Greek battle of 490 BC saw the Athenians defeat the first Persian invasion force?",
        options: ["Battle of Thermopylae", "Battle of Marathon", "Battle of Salamis", "Battle of Plataea"],
        answer: 1,
        explanation: "The Battle of Marathon took place in 490 BC, where heavily outnumbered Athenian hoplites routed the Persian forces. A messenger ran to Athens to deliver the news, inspiring the modern marathon."
      },
      {
        id: "h15",
        difficulty: "hard",
        question: "Which Chinese dynasty was ruled by the Mongols, founded by Kublai Khan in 1271?",
        options: ["Tang Dynasty", "Song Dynasty", "Yuan Dynasty", "Ming Dynasty"],
        answer: 2,
        explanation: "Kublai Khan established the Yuan Dynasty in 1271, ruling over China and Mongolia until it was overthrown by the Ming Dynasty in 1368."
      }
    ]
  },
  movies: {
    title: "Movies & Pop Culture",
    icon: "🎮",
    description: "Cinematic masterpieces, iconic soundtracks, comic book lore, and gaming culture.",
    questions: [
      // Easy
      {
        id: "m1",
        difficulty: "easy",
        question: "Which movie holds the record for the highest-grossing film of all time (unadjusted for inflation)?",
        options: ["Titanic", "Avengers: Endgame", "Avatar", "Star Wars: The Force Awakens"],
        answer: 2,
        explanation: "James Cameron's 'Avatar' (2009) is the highest-grossing film of all time, generating over $2.9 billion worldwide."
      },
      {
        id: "m2",
        difficulty: "easy",
        question: "What is the name of the fictional wizarding school attended by Harry Potter?",
        options: ["Hogwarts", "Durmstrang", "Beauxbatons", "Ilvermorny"],
        answer: 0,
        explanation: "Harry Potter attends Hogwarts School of Witchcraft and Wizardry, created by J.K. Rowling."
      },
      {
        id: "m3",
        difficulty: "easy",
        question: "In the Marvel Cinematic Universe, what is the real name of Iron Man?",
        options: ["Bruce Banner", "Steve Rogers", "Tony Stark", "Peter Parker"],
        answer: 2,
        explanation: "Tony Stark, played by Robert Downey Jr., is the billionaire genius who builds the Iron Man suit."
      },
      {
        id: "m4",
        difficulty: "easy",
        question: "Which video game features a green-hatted hero named Link saving Princess Zelda?",
        options: ["Super Mario Bros.", "The Legend of Zelda", "Final Fantasy", "Metroid"],
        answer: 1,
        explanation: "Nintendo's 'The Legend of Zelda' franchise details the adventures of Link as he rescues the kingdom of Hyrule."
      },
      {
        id: "m5",
        difficulty: "easy",
        question: "How many Academy Awards did the 1997 film 'Titanic' win?",
        options: ["5", "8", "11", "14"],
        answer: 2,
        explanation: "Titanic won 11 Oscars, tying with Ben-Hur and The Lord of the Rings: The Return of the King for the most wins by a single film."
      },
      // Medium
      {
        id: "m6",
        difficulty: "medium",
        question: "Who directed the 1994 cult classic film 'Pulp Fiction'?",
        options: ["Steven Spielberg", "Christopher Nolan", "Quentin Tarantino", "Martin Scorsese"],
        answer: 2,
        explanation: "Quentin Tarantino wrote and directed Pulp Fiction, known for its eclectic dialogue, non-linear storyline, and pop-culture references."
      },
      {
        id: "m7",
        difficulty: "medium",
        question: "What is the name of the fictional continent where the majority of the action in 'Game of Thrones' occurs?",
        options: ["Essos", "Westeros", "Tamriel", "Middle-earth"],
        answer: 1,
        explanation: "The struggle for the Iron Throne takes place primarily on the continent of Westeros in George R.R. Martin's series."
      },
      {
        id: "m8",
        difficulty: "medium",
        question: "Which actor played the character Neo in the sci-fi action movie 'The Matrix' (1999)?",
        options: ["Brad Pitt", "Keanu Reeves", "Tom Cruise", "Laurence Fishburne"],
        answer: 1,
        explanation: "Keanu Reeves portrays Neo (Thomas Anderson), a computer programmer who discovers humanity is trapped inside a simulation."
      },
      {
        id: "m9",
        difficulty: "medium",
        question: "In the movie 'Star Wars: Episode V - The Empire Strikes Back', which character reveals they are Luke Skywalker's father?",
        options: ["Obi-Wan Kenobi", "Darth Vader", "Emperor Palpatine", "Yoda"],
        answer: 1,
        explanation: "Darth Vader reveals his identity to Luke Skywalker in one of cinema's most famous plot twists: 'No, I am your father.'"
      },
      {
        id: "m10",
        difficulty: "medium",
        question: "Which English rock band released the hit album 'The Dark Side of the Moon' in 1973?",
        options: ["The Beatles", "Led Zeppelin", "Queen", "Pink Floyd"],
        answer: 3,
        explanation: "Pink Floyd released 'The Dark Side of the Moon' in March 1973. It remained on the Billboard album charts for a record-breaking 741 weeks."
      },
      // Hard
      {
        id: "m11",
        difficulty: "hard",
        question: "In Christopher Nolan's 'Inception', what is the name of Cobb's totem which tells him if he is in a dream?",
        options: [
          "A brass spinning top",
          "A silver pocket watch",
          "A loaded dice",
          "A weighted poker chip"
        ],
        answer: 0,
        explanation: "Cobb's totem is a spinning top originally belonging to his wife, Mal. In a dream, it will spin indefinitely."
      },
      {
        id: "m12",
        difficulty: "hard",
        question: "What was the first feature-length animated film ever released?",
        options: [
          "Fantasia",
          "Snow White and the Seven Dwarfs",
          "Steamboat Willie",
          "Pinocchio"
        ],
        answer: 1,
        explanation: "Walt Disney released 'Snow White and the Seven Dwarfs' in December 1937, making it the first full-length cel-animated movie."
      },
      {
        id: "m13",
        difficulty: "hard",
        question: "Who was the composer for the scores of 'Schindler's List', 'Jaws', and the 'Star Wars' saga?",
        options: ["Hans Zimmer", "John Williams", "Danny Elfman", "Howard Shore"],
        answer: 1,
        explanation: "John Williams is one of cinema's most celebrated composers, winning 5 Academy Awards and writing dozens of legendary movie scores."
      },
      {
        id: "m14",
        difficulty: "hard",
        question: "In the movie 'The Lord of the Rings', what is the name of the ancient city that serves as the capital of Gondor?",
        options: ["Rivendell", "Edoras", "Minas Tirith", "Osgiliath"],
        answer: 2,
        explanation: "Minas Tirith ('The Tower of Guard'), formerly known as Minas Anor, is the majestic stone capital of Gondor."
      },
      {
        id: "m15",
        difficulty: "hard",
        question: "Which movie became the first non-English language film to win the Academy Award for Best Picture in 2020?",
        options: ["Roma", "Parasite", "Crouching Tiger, Hidden Dragon", "Amélie"],
        answer: 1,
        explanation: "Bong Joon-ho's South Korean thriller 'Parasite' made history at the 92nd Academy Awards by winning Best Picture, Best Director, Best Original Screenplay, and Best International Feature."
      }
    ]
  }
};

// Export to window object for global script access
window.QUIZ_QUESTIONS = QUIZ_QUESTIONS;
