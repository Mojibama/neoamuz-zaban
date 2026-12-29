export type Speaker = "A" | "B";

export type DialogueLine = {
  speaker: Speaker;
  name: string;
  target: string;
  pron: string;
  base: string;
};

export type Dialogue = {
  id: string;
  title: string;
  place: string;
  level: "A1";
  blurb: string;
  lines: DialogueLine[];
  question: {
    prompt: string;
    choices: string[];
    answer: number;
  };
};

export const dialogues: Dialogue[] = [
  {
    id: "cafe",
    title: "Un café",
    place: "Café",
    level: "A1",
    blurb: "Order a coffee, refuse the pastry, and pay.",
    lines: [
      {
        speaker: "A",
        name: "Léa",
        target: "Bonjour ! Je voudrais un café, s'il vous plaît.",
        pron: "bohN-zhoor ! zhuh voo-dreh uhN kah-fay, seel voo pleh",
        base: "Hello! I'd like a coffee, please.",
      },
      {
        speaker: "B",
        name: "Marc",
        target: "Bien sûr. Avec du lait ?",
        pron: "byaN sewr. ah-vek dew leh ?",
        base: "Of course. With milk?",
      },
      {
        speaker: "A",
        name: "Léa",
        target: "Oui, un café crème, s'il vous plaît.",
        pron: "wee, uhN kah-fay krem, seel voo pleh",
        base: "Yes, a coffee with milk, please.",
      },
      {
        speaker: "B",
        name: "Marc",
        target: "Et pour manger ? Un croissant ?",
        pron: "ay poor mahN-zhay ? uhN krwah-sahN ?",
        base: "And something to eat? A croissant?",
      },
      {
        speaker: "A",
        name: "Léa",
        target: "Non, merci. Juste le café.",
        pron: "nohN, mair-see. zhewst luh kah-fay",
        base: "No, thank you. Just the coffee.",
      },
      {
        speaker: "B",
        name: "Marc",
        target: "Voilà. Ça fait deux euros cinquante.",
        pron: "vwah-lah. sah feh duh zuh-roh saN-kahNt",
        base: "Here you are. That's two euros fifty.",
      },
    ],
    question: {
      prompt: "What does Léa order?",
      choices: [
        "A black coffee and a croissant",
        "A coffee with milk, and nothing to eat",
        "Tea and a croissant",
        "Two coffees",
      ],
      answer: 1,
    },
  },
  {
    id: "bakery",
    title: "À la boulangerie",
    place: "Bakery",
    level: "A1",
    blurb: "Buy bread, ask the price, and pay by card.",
    lines: [
      {
        speaker: "A",
        name: "Nina",
        target: "Bonjour, je voudrais une baguette, s'il vous plaît.",
        pron: "bohN-zhoor, zhuh voo-dreh ewn bah-get, seel voo pleh",
        base: "Hello, I'd like a baguette, please.",
      },
      {
        speaker: "B",
        name: "Paul",
        target: "Voilà. Autre chose ?",
        pron: "vwah-lah. oh-truh shohz ?",
        base: "Here you are. Anything else?",
      },
      {
        speaker: "A",
        name: "Nina",
        target: "Oui, deux croissants. Combien ça coûte ?",
        pron: "wee, duh krwah-sahN. kohN-byaN sah koot ?",
        base: "Yes, two croissants. How much is that?",
      },
      {
        speaker: "B",
        name: "Paul",
        target: "Six euros vingt.",
        pron: "sees uh-roh vaN",
        base: "Six euros twenty.",
      },
      {
        speaker: "A",
        name: "Nina",
        target: "Je paie par carte.",
        pron: "zhuh peh par kart",
        base: "I'll pay by card.",
      },
      {
        speaker: "B",
        name: "Paul",
        target: "Bien sûr. Bonne journée !",
        pron: "byaN sewr. bun zhoor-nay",
        base: "Of course. Have a good day!",
      },
    ],
    question: {
      prompt: "How many croissants does Nina buy?",
      choices: ["None", "One", "Two", "Six"],
      answer: 2,
    },
  },
  {
    id: "station",
    title: "Où est la gare ?",
    place: "Street",
    level: "A1",
    blurb: "Stop a stranger and ask the way to the station.",
    lines: [
      {
        speaker: "A",
        name: "Tom",
        target: "Excusez-moi, madame. Où est la gare, s'il vous plaît ?",
        pron: "eks-kew-zay mwah, mah-dahm. oo eh lah gar, seel voo pleh ?",
        base: "Excuse me, madam. Where is the station, please?",
      },
      {
        speaker: "B",
        name: "Madame",
        target: "La gare est tout droit, puis à gauche.",
        pron: "lah gar eh too drwah, pwee ah gohsh",
        base: "The station is straight ahead, then on the left.",
      },
      {
        speaker: "A",
        name: "Tom",
        target: "C'est loin ?",
        pron: "seh lwaN ?",
        base: "Is it far?",
      },
      {
        speaker: "B",
        name: "Madame",
        target: "Non, c'est à cinq minutes à pied.",
        pron: "nohN, seh tah saNk mee-newt ah pyay",
        base: "No, it's a five-minute walk.",
      },
      {
        speaker: "A",
        name: "Tom",
        target: "Merci beaucoup !",
        pron: "mair-see boh-koo",
        base: "Thank you very much!",
      },
      {
        speaker: "B",
        name: "Madame",
        target: "De rien. Bonne journée.",
        pron: "duh ryaN. bun zhoor-nay",
        base: "You're welcome. Have a good day.",
      },
    ],
    question: {
      prompt: "How do you reach the station?",
      choices: [
        "Straight ahead, then left — five minutes on foot",
        "Take the metro, two stops",
        "On the right, about twenty minutes",
        "Go back to the hotel and ask again",
      ],
      answer: 0,
    },
  },
  {
    id: "hotel",
    title: "À l'hôtel",
    place: "Hotel",
    level: "A1",
    blurb: "Check in, ask about the Wi-Fi, and find the lift.",
    lines: [
      {
        speaker: "A",
        name: "Sam",
        target: "Bonsoir. J'ai une réservation au nom de Martin.",
        pron: "bohN-swahr. zhay ewn ray-zair-vah-syohN oh nohN duh mar-taN",
        base: "Good evening. I have a reservation under the name Martin.",
      },
      {
        speaker: "B",
        name: "Chloé",
        target: "Bonsoir. Une chambre pour deux nuits, c'est ça ?",
        pron: "bohN-swahr. ewn shahN-bruh poor duh nwee, seh sah ?",
        base: "Good evening. A room for two nights, is that right?",
      },
      {
        speaker: "A",
        name: "Sam",
        target: "Oui. Est-ce qu'il y a le Wi-Fi ?",
        pron: "wee. es-keel ee ah luh wee-fee ?",
        base: "Yes. Is there Wi-Fi?",
      },
      {
        speaker: "B",
        name: "Chloé",
        target: "Oui, le mot de passe est sur la carte. Voici votre clé. Chambre douze.",
        pron: "wee, luh moh duh pahs eh sewr lah kart. vwah-see vo-truh klay. shahN-bruh dooz",
        base: "Yes, the password is on the card. Here is your key. Room twelve.",
      },
      {
        speaker: "A",
        name: "Sam",
        target: "Merci. Où est l'ascenseur ?",
        pron: "mair-see. oo eh lah-sahN-suhr ?",
        base: "Thank you. Where is the lift?",
      },
      {
        speaker: "B",
        name: "Chloé",
        target: "Au fond du couloir, à droite.",
        pron: "oh fohN dew koo-lwahr, ah drwaht",
        base: "At the end of the corridor, on the right.",
      },
    ],
    question: {
      prompt: "Which room is Sam's?",
      choices: ["Room 2", "Room 10", "Room 12", "Room 21"],
      answer: 2,
    },
  },
  {
    id: "hello",
    title: "Faire connaissance",
    place: "Party",
    level: "A1",
    blurb: "Meet someone, say where you're from, and give a compliment.",
    lines: [
      {
        speaker: "A",
        name: "Inès",
        target: "Salut ! Je m'appelle Inès. Et toi ?",
        pron: "sah-lew ! zhuh mah-pel ee-nes. ay twah ?",
        base: "Hi! My name is Inès. And you?",
      },
      {
        speaker: "B",
        name: "Omar",
        target: "Salut, moi c'est Omar. Tu es d'ici ?",
        pron: "sah-lew, mwah seh oh-mar. tew eh dee-see ?",
        base: "Hi, I'm Omar. Are you from here?",
      },
      {
        speaker: "A",
        name: "Inès",
        target: "Non, je suis de Lyon. Et toi ?",
        pron: "nohN, zhuh swee duh lyohN. ay twah ?",
        base: "No, I'm from Lyon. And you?",
      },
      {
        speaker: "B",
        name: "Omar",
        target: "Je suis de Tunis, mais j'habite ici maintenant.",
        pron: "zhuh swee duh tew-nee, meh zhah-beet ee-see maN-tuh-nahN",
        base: "I'm from Tunis, but I live here now.",
      },
      {
        speaker: "A",
        name: "Inès",
        target: "Tu parles très bien français !",
        pron: "tew parl treh byaN frahN-seh",
        base: "You speak French really well!",
      },
      {
        speaker: "B",
        name: "Omar",
        target: "Merci. J'apprends encore.",
        pron: "mair-see. zhah-prahN ahN-kor",
        base: "Thanks. I'm still learning.",
      },
    ],
    question: {
      prompt: "Where is Inès from?",
      choices: ["Paris", "Lyon", "Tunis", "Marseille"],
      answer: 1,
    },
  },
  {
    id: "market",
    title: "Au marché",
    place: "Market",
    level: "A1",
    blurb: "Ask a price and buy fruit and vegetables.",
    lines: [
      {
        speaker: "A",
        name: "Claire",
        target: "Bonjour, les tomates sont à combien ?",
        pron: "bohN-zhoor, lay toh-maht sohN tah kohN-byaN ?",
        base: "Hello, how much are the tomatoes?",
      },
      {
        speaker: "B",
        name: "Luc",
        target: "Deux euros le kilo. Elles sont très bonnes.",
        pron: "duh zuh-roh luh kee-loh. el sohN treh bun",
        base: "Two euros a kilo. They're very good.",
      },
      {
        speaker: "A",
        name: "Claire",
        target: "Je vais en prendre un kilo. Et les pommes ?",
        pron: "zhuh veh ahN prahn-druh uhN kee-loh. ay lay pum ?",
        base: "I'll take a kilo. And the apples?",
      },
      {
        speaker: "B",
        name: "Luc",
        target: "Un euro cinquante le kilo.",
        pron: "uhN uh-roh saN-kahNt luh kee-loh",
        base: "One euro fifty a kilo.",
      },
      {
        speaker: "A",
        name: "Claire",
        target: "Alors un kilo de pommes aussi. Ça fait trois euros cinquante.",
        pron: "ah-lor uhN kee-loh duh pum oh-see. sah feh trwah zuh-roh saN-kahNt",
        base: "Then a kilo of apples too. That's three euros fifty.",
      },
      {
        speaker: "B",
        name: "Luc",
        target: "Exact. Merci, et bonne journée !",
        pron: "eg-zakt. mair-see, ay bun zhoor-nay",
        base: "Exactly. Thank you, and have a good day!",
      },
    ],
    question: {
      prompt: "What does Claire buy?",
      choices: [
        "Only tomatoes",
        "A kilo of tomatoes and a kilo of apples",
        "Two kilos of apples",
        "Bread and cheese",
      ],
      answer: 1,
    },
  },
];

export const dialogueById = new Map(dialogues.map((dialogue) => [dialogue.id, dialogue]));
