import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Golden Yolk Lap Cheong Fried Rice (serves 2)
The upgrade: salted duck yolk crumbled through hot rice like golden parmesan, plus scallions blistered in smoking oil.
Sauce: 1 tbsp soy, 1 tsp oyster, 1/2 tsp sugar, 1/4 tsp white pepper. Protein: 60g lap cheong, diced. Veg: 80g peas, 2 spring onions (whites/greens split). Egg: 1 beaten egg + 2 salted duck yolks, crumbled. Aromatics: 2 garlic cloves; 1 tsp ginger. Rice: 300g cold cooked rice.
Heat 1 tbsp oil in a wok on high till smoking. Blister onion whites 45 sec; lift out, keep oil. Fry lap cheong 1 min till edges caramelise; push aside. Scramble egg 20 sec; push aside. Fry garlic and ginger 10 sec. Add rice; press and toss 3 min. Sauce around the wok edge; toss 1 min. Fold in yolk, peas, scallion oil; toss 1 min till every grain turns gold. Scatter greens.
Variations: swap lap cheong for prawns; add 1 tsp chilli crisp. Tips: day-old chilled rice; wok smoking hot, rice in one thin layer; sauce only once rice is dry.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
