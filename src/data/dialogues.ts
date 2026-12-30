export type Speaker = "A" | "B";
export type DialogueLine = { speaker: Speaker; name: string; target: string; pron: string; base: string };
export type Dialogue = { id: string; title: string; place: string; level: "A1"; blurb: string; lines: DialogueLine[]; question: { prompt: string; choices: string[]; answer: number } };

/** Original NeoAmuz practice conversations, written for this app. */
export const dialogues: Dialogue[] = [
  { id: "first-meeting", title: "Faire connaissance", place: "First meeting", level: "A1", blurb: "Greet someone and exchange names.", lines: [
    { speaker: "A", name: "Lina", target: "Bonjour ! Je m'appelle Lina.", pron: "", base: "Hello! My name is Lina." },
    { speaker: "B", name: "Noé", target: "Bonjour Lina. Moi, c'est Noé.", pron: "", base: "Hello Lina. I'm Noé." },
    { speaker: "A", name: "Lina", target: "Enchantée ! Tu vas bien ?", pron: "", base: "Nice to meet you! Are you well?" },
    { speaker: "B", name: "Noé", target: "Oui, merci. Et toi ?", pron: "", base: "Yes, thank you. And you?" },
  ], question: { prompt: "What does Lina say first?", choices: ["She introduces herself.", "She asks for directions.", "She orders a drink."], answer: 0 } },
  { id: "at-cafe", title: "Au café", place: "Café", level: "A1", blurb: "Order a drink politely.", lines: [
    { speaker: "A", name: "Client", target: "Bonjour, je voudrais un thé, s'il vous plaît.", pron: "", base: "Hello, I would like a tea, please." },
    { speaker: "B", name: "Serveuse", target: "Bien sûr. Avec du lait ?", pron: "", base: "Of course. With milk?" },
    { speaker: "A", name: "Client", target: "Non merci, sans lait.", pron: "", base: "No thank you, without milk." },
    { speaker: "B", name: "Serveuse", target: "Très bien. Voilà votre thé.", pron: "", base: "Very good. Here is your tea." },
  ], question: { prompt: "What does the customer order?", choices: ["A coffee", "A tea", "A juice"], answer: 1 } },
  { id: "at-station", title: "À la gare", place: "Station", level: "A1", blurb: "Ask about a train.", lines: [
    { speaker: "A", name: "Maya", target: "Excusez-moi, le train pour Lyon est où ?", pron: "", base: "Excuse me, where is the train for Lyon?" },
    { speaker: "B", name: "Agent", target: "Le quai numéro trois, à gauche.", pron: "", base: "Platform number three, on the left." },
    { speaker: "A", name: "Maya", target: "Merci beaucoup !", pron: "", base: "Thank you very much!" },
    { speaker: "B", name: "Agent", target: "Je vous en prie.", pron: "", base: "You're welcome." },
  ], question: { prompt: "Where is the platform?", choices: ["On the right", "On the left", "Upstairs"], answer: 1 } },
  { id: "shopping", title: "Dans un magasin", place: "Shop", level: "A1", blurb: "Ask for a price and pay.", lines: [
    { speaker: "A", name: "Client", target: "Bonjour, combien coûte ce sac ?", pron: "", base: "Hello, how much is this bag?" },
    { speaker: "B", name: "Vendeur", target: "Il coûte vingt euros.", pron: "", base: "It costs twenty euros." },
    { speaker: "A", name: "Client", target: "D'accord. Je le prends.", pron: "", base: "All right. I'll take it." },
    { speaker: "B", name: "Vendeur", target: "Merci. Bonne journée !", pron: "", base: "Thank you. Have a nice day!" },
  ], question: { prompt: "How much is the bag?", choices: ["Twelve euros", "Twenty euros", "Thirty euros"], answer: 1 } },
  { id: "making-plans", title: "On fait des projets", place: "Friends", level: "A1", blurb: "Suggest an activity and choose a time.", lines: [
    { speaker: "A", name: "Emma", target: "Tu veux aller au cinéma samedi ?", pron: "", base: "Do you want to go to the cinema on Saturday?" },
    { speaker: "B", name: "Adam", target: "Oui, bonne idée ! À quelle heure ?", pron: "", base: "Yes, good idea! At what time?" },
    { speaker: "A", name: "Emma", target: "À dix-huit heures.", pron: "", base: "At six p.m." },
    { speaker: "B", name: "Adam", target: "Parfait. À samedi !", pron: "", base: "Perfect. See you Saturday!" },
  ], question: { prompt: "When will they meet?", choices: ["Friday", "Saturday", "Sunday"], answer: 1 } },
  { id: "at-home", title: "À la maison", place: "Home", level: "A1", blurb: "Talk about rooms and objects.", lines: [
    { speaker: "A", name: "Zoé", target: "Où est mon livre ?", pron: "", base: "Where is my book?" },
    { speaker: "B", name: "Paul", target: "Il est sur la table.", pron: "", base: "It is on the table." },
    { speaker: "A", name: "Zoé", target: "Ah oui, merci !", pron: "", base: "Oh yes, thank you!" },
    { speaker: "B", name: "Paul", target: "Avec plaisir.", pron: "", base: "My pleasure." },
  ], question: { prompt: "Where is the book?", choices: ["Under the table", "On the table", "In the bag"], answer: 1 } },
];
export const dialogueById = new Map(dialogues.map((dialogue) => [dialogue.id, dialogue]));
