import { dishPhoto } from "./photography";

export type MenuCategory =
  | "All"
  | "Starters"
  | "From the Hearth"
  | "Seafood"
  | "Desserts"
  | "Cellar";

export interface Dish {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<MenuCategory, "All">;
  price: number;
  description: string;
  tastingNotes: string;
  ingredients: string[];
  pairing: string;
  dietary?: string[];
  signature?: boolean;
  image: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  "All",
  "Starters",
  "From the Hearth",
  "Seafood",
  "Desserts",
  "Cellar",
];

type DishTuple = [
  id: string,
  name: string,
  subtitle: string,
  category: Exclude<MenuCategory, "All">,
  price: number,
  description: string,
  tastingNotes: string,
  ingredients: string[],
  pairing: string,
  signature?: boolean,
  dietary?: string[],
];

const RAW_DISHES: DishTuple[] = [
  [
    "hokkaido-scallops",
    "Seared Hokkaido Scallops",
    "Saffron Beurre Blanc · Ossetra Caviar",
    "Starters",
    38,
    "Hand-dived Hokkaido scallops caramelized in brown butter, nestled in a velvety Kashmiri saffron emulsion and crowned with royal Ossetra caviar.",
    "Silky briny sweetness balanced by warm floral saffron and crisp bronze fennel.",
    ["Hokkaido Sea Scallops", "Royal Ossetra Caviar", "Kashmiri Saffron", "Cultured Normandy Butter", "Bronze Fennel"],
    "2018 Puligny-Montrachet, Domaine Leflaive",
    true,
    ["Gluten-Free"],
  ],
  [
    "truffle-tartare",
    "Hand-Cut Wagyu Tartare",
    "Périgord Black Truffle · Smoked Egg Yolk",
    "Starters",
    34,
    "Dry-aged Miyazaki beef hand-chopped to order, folded with cured shallot, aged sherry vinegar, and shaved winter black truffle over brioche toast.",
    "Deeply savory, velvet-textured richness lifted by ember-smoked yolk.",
    ["Miyazaki A5 Beef", "Périgord Black Truffle", "Applewood-Smoked Yolk", "Pickled Mustard Seed", "Toasted Brioche"],
    "2019 Gevrey-Chambertin, Armand Rousseau",
    false,
  ],
  [
    "a5-wagyu-ribeye",
    "Charred A5 Wagyu Ribeye",
    "Black Garlic Jus · Smoked Bone Marrow",
    "From the Hearth",
    94,
    "Seared over white oak embers to a mahogany crust, rested in thyme-infused tallow, and finished with fermented black garlic jus and charred baby leek.",
    "Intense marbling that melts on the palate, underscored by aromatic oak smoke.",
    ["Kagoshima A5 Ribeye", "Fermented Black Garlic", "Roasted Bone Marrow", "Charred Baby Leek", "Fleur de Sel"],
    "2016 Château Léoville Las Cases, Saint-Julien",
    true,
    ["Gluten-Free"],
  ],
  [
    "crown-duck",
    "Dry-Aged Rohan Duck",
    "Spiced Fig Glaze · Roasted Maitake",
    "From the Hearth",
    62,
    "14-day dry-aged duck breast roasted on the crown over cherrywood, glazed with black mission fig reduction and served alongside ember-kissed maitake.",
    "Crisp lacquered skin, ruby-tender meat, and earthy woodland aromatics.",
    ["14-Day Aged Rohan Duck", "Black Mission Fig", "Wild Maitake Mushrooms", "Szechuan Peppercorn", "Parsnip Velouté"],
    "2017 Côte-Rôtie, E. Guigal",
    false,
    ["Gluten-Free"],
  ],
  [
    "butter-poached-turbot",
    "Wild Atlantic Turbot",
    "Champagne Velouté · Sea Asparagus",
    "Seafood",
    68,
    "Line-caught turbot gently poached in cultured butter, draped in vintage Champagne velouté with charred fennel pollen and coastal sea asparagus.",
    "Delicate flaky sweetness framed by bright minerality and lush acidity.",
    ["Wild Atlantic Turbot", "Vintage Champagne", "Sea Asparagus", "Fennel Pollen", "Meyer Lemon Zest"],
    "2015 Krug Grande Cuvée",
    true,
    ["Gluten-Free"],
  ],
  [
    "hearth-lobster",
    "Ember-Roasted Maine Lobster",
    "Tarragon Coral Emulsion · Brioche Crumble",
    "Seafood",
    76,
    "Split Maine lobster roasted directly in the hearth with smoked chili butter, finished with tarragon-infused coral emulsion and citrus ash.",
    "Sweet caramelized crustacean flesh with a lingering warm spice finish.",
    ["Maine Lobster Tail & Claw", "Tarragon Coral Emulsion", "Espelette Pepper", "Brown Butter Brioche", "Charred Lime"],
    "2020 Meursault, Domaine Roulot",
    false,
  ],
  [
    "valrhona-sphere",
    "Valrhona Noir & Gold Sphere",
    "Espresso Caramel · Piedmont Hazelnut",
    "Desserts",
    26,
    "70% Guanaja dark chocolate sphere gilded in 24k gold leaf, melted tableside with warm salted espresso caramel to reveal roasted hazelnut praline.",
    "Bittersweet cacao depth meeting warm velvety espresso and crisp praline crunch.",
    ["70% Valrhona Guanaja", "24k Edible Gold Leaf", "Piedmont Hazelnut Praline", "Single-Origin Espresso", "Tahitian Vanilla Ice Cream"],
    "20-Year Tawny Port, Taylor Fladgate",
    true,
    ["Vegetarian"],
  ],
  [
    "smoked-old-fashioned",
    "Aurelia Smoked Old Fashioned",
    "18-Year Rye · Burnt Orange · Oak Smoke",
    "Cellar",
    28,
    "Small-batch 18-year rye whiskey stirred with house-spiced demerara, aromatic walnut bitters, and presented beneath a cloche of charred white oak smoke.",
    "Warm caramel, baking spice, and silky oak woodsmoke on a crystal clear sphere.",
    ["18-Year Straight Rye", "Charred White Oak Smoke", "Black Walnut Bitters", "Spiced Demerara", "Flamed Blood Orange Peel"],
    "Served as an aperitif or alongside dark chocolate desserts",
    true,
    ["Vegan", "Gluten-Free"],
  ],
];

export const DISHES: Dish[] = RAW_DISHES.map(
  ([
    id,
    name,
    subtitle,
    category,
    price,
    description,
    tastingNotes,
    ingredients,
    pairing,
    signature,
    dietary,
  ]) => ({
    id,
    name,
    subtitle,
    category,
    price,
    description,
    tastingNotes,
    ingredients,
    pairing,
    image: dishPhoto(id),
    signature,
    dietary,
  })
);
