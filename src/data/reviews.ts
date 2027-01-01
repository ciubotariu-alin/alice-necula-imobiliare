export type Review = {
  author: string;
  initial: string;
  date: string;
  rating: number;
  text: string;
};

// Rezervă pentru când Google nu răspunde (sau local, fără cheie): recenziile reale de pe
// profilul Google, copiate la 1 ianuarie 2027. Data relativă („acum un an”) lipsește, fiindcă s-ar învechi.
export const reviews: Review[] = [
  {
    author: "Mădălina",
    initial: "M",
    date: "",
    rating: 5,
    text: "Alice Necula este un exemplu de profesionalism și integritate, cum rar găsești în acest domeniu. Mi-a oferit o evaluare corectă și tot sprijinul în a alege ce este mai bine pentru mine, dând dovada de un altruism neașteptat.\nOricât as recomanda-o, nu ar fi niciodată suficient pentru cât de mult am apreciat corectitudinea și dedicarea dânsei.",
  },
  {
    author: "Gabriela Condrea",
    initial: "G",
    date: "",
    rating: 5,
    text: "Am lucrat cu Doamna Alice Necula în calitate de cumpărător, și a fost o surpriza foarte plăcută sa lucrez cu un om atât de bine pregătit. O adevărată revelație. O energie, amabilitate,  răbdare și profesionalism cum nu am mai întâlnit.  Succes pe toate planurile va dorim!",
  },
  {
    author: "Cristina Badea",
    initial: "C",
    date: "",
    rating: 4,
    text: "Lucrez in digital marketing, si daca as vedea aceste reviews, sigur m-as gandi ca sunt cumparate. Din pacate in Romania sunt foarte putini specialisti (indiferent de domeniu) care sa faca o munca fara repros, dar pot sa garantez ca dna. Alice Necula este unul dintre acesti specialisti carora nu le poti reprosa nimic.\n\nTranzactia pentru care am apelat-o pe dna. Alice a avut ca obiect vanzarea unui apartament de 2 camere. Eu sunt plecata in strainatate definitiv si toata colaborarea s-a desfasurat 100% online. Nu am cuvinte, pe langa faptul ca am vandut apartamentul intr-un timp foarte scurt datorita preocuparii dna.-ei Alice pt cele mai mici detalii, am gasit un model de \"Asa Da\" pe care eu personal il vad ca pe un mentor pentru mine.\n\nMentionez ca nu o cunosc pe dna. Alice in persoana, dar astept cu nerabdare sa ajung in Romania si sa-i dau o imbratisare bine meritata pentru efortul, promptitudinea, pro-activitatea, seriozitatea, generozitatea, transparenta si nu in ultimul rand, omenia cu care a tratat acest contract de colaborare.\n\nAm dat 4 stele din 5, pt ca nu vreau sa para fabricat acest review, si pt ca nu pot sa dau 10/10 cat ar merita cu adevarat.",
  },
  {
    author: "Sanziana Dulea",
    initial: "S",
    date: "",
    rating: 5,
    text: "Multe multumiri pentru sprijinul acordat!\nDna. Alice Necula poseda un profesionalism impecabil, care combinat cu un suflet mare, merita toata incredera pe care o poti investi intr-o persoana. Pe toata durata procesului de vanzare, am fost lipsita de griji, comunicarea a fost excelenta, am beneficiat de suport si sfaturi pertinente. Aspectele administrative au fost rezolvate cu mare eficienta, promovarea a fost extensiva si cu mult bun gust, iar vanzarea s-a efectuat intr-un timp record catre cel mai potrivit cumparator.\nO recomand din toata inima pe Dna. Alice Necula!",
  },
  {
    author: "Andra Madalina",
    initial: "A",
    date: "",
    rating: 5,
    text: "Am apelat la serviciile doamnei Necula pentru vânzarea unui apartament și am fost plăcut surprinsă de profesionalismul și onestitatea ei.\nPune interesul clientului pe primul loc, înaintea câștigului personal.\nO recomand cu absolut toată încrederea oricui caută un agent imobiliar serios, corect și dedicat.",
  },
];
