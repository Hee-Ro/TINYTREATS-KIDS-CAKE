import { Recipe } from "../types";

export const RECIPES: Recipe[] = [
  {
    id: "berry-smash",
    name: "Berry Smash Celebration Cake",
    tagline: "Oat-packed sponge loaded with freshly smashed berries & banana sweetness",
    description: "Perfect for first birthdays and smash cake photoshoot sessions! This beautiful, rustic cake has a soft, tender crumb that's easy for little fingers to dig into. It utilizes bananas and unsweetened applesauce for structural moisture and subtle natural sweetness, frosted with a light whipped coconut cream.",
    category: "Fruity & Fresh",
    imageUrl: "/src/assets/images/berry_smash_cake_1780841971739.png",
    prepTime: 25,
    cookTime: 35,
    servings: 10,
    suitableAge: "Babies 12m+",
    sweetenerType: "Bananas & Applesauce",
    difficulty: "Easy Peasy",
    ingredients: [
      { name: "Rolled Oats (blended into flour)", amount: 200, unit: "g", category: "Pantry & Baking" },
      { name: "Baking Powder", amount: 1.5, unit: "tsp", category: "Pantry & Baking" },
      { name: "Ground Cinnamon", amount: 1, unit: "tsp", category: "Pantry & Baking" },
      { name: "Very Ripe Bananas (mashed)", amount: 3, unit: "medium", category: "Fruit & Fresh" },
      { name: "Unsweetened Applesauce", amount: 120, unit: "g", category: "Pantry & Baking" },
      { name: "Coconut Oil (melted)", amount: 60, unit: "ml", category: "Pantry & Baking" },
      { name: "Eggs", amount: 2, unit: "large", category: "Dairy & Alternatives" },
      { name: "Pure Vanilla Extract", amount: 1, unit: "tsp", category: "Pantry & Baking" },
      { name: "Fresh Strawberries (sliced)", amount: 150, unit: "g", category: "Fruit & Fresh" },
      { name: "Fresh Raspberries", amount: 100, unit: "g", category: "Fruit & Fresh" },
      { name: "Solid Coconut Cream (chilled from 1 can overnight)", amount: 400, unit: "ml", category: "Dairy & Alternatives" },
      { name: "Shredded Coconut (unsweetened, rustic decoration)", amount: 20, unit: "g", category: "Fruit & Fresh" }
    ],
    instructions: [
      "Ensure your can of full-fat coconut milk or coconut cream has been chilling in the fridge for at least 12 hours prior to start.",
      "Preheat your oven to 180°C (350°F) and grease two small 15cm (6-inch) springform cake tins with a tiny bit of coconut oil.",
      "In a large bowl, whisk the blended oat flour, baking powder, and cinnamon together.",
      "In another bowl, thoroughly mash the ripe bananas. Whisk in the applesauce, melted coconut oil, eggs, and vanilla extract until uniform.",
      "Gently fold the wet ingredients into the dry oat mixture until just combined. Do not overmix! Carefully fold in half of the sliced fresh strawberries.",
      "Divide the batter equally between the two greased cake tins, smoothing the tops.",
      "Bake for 30–35 minutes, or until a toothpick inserted into the center comes out clean. Let cool completely in the tins before removing.",
      "While cooling, prepare the frosting: Scoop out only the solid, hardened white cream from the chilled coconut milk can (leaving the water for smoothies). Whip with a hand mixer until light, fluffy peaks form.",
      "Stack the cakes by placing a generouslayer of coconut cream and a hand-smashed mixture of fresh raspberries and remaining strawberries in between. Frost the outer surfaces lightly for a semi-naked look, and decorate with whole berries and shredded coconut."
    ],
    nutritionalInfo: {
      calories: 165,
      protein: 4.2,
      carbs: 18.5,
      fat: 9.1,
      fiber: 3.4,
      naturallySweetSugar: 6.8,
      addedSugar: 0
    },
    substitutions: [
      {
        original: "Eggs",
        substitute: "Chia Seed Gels",
        ratio: "2 tbsp Chia Seeds + 6 tbsp warm water (let stand for 10m)",
        whyItWorks: "Keeps the cake vegan-friendly and provides a great binder with high omega-3 fatty acids!"
      },
      {
        original: "Coconut Cream",
        substitute: "Greek Yogurt (strained full-fat)",
        ratio: "1:1 substitution",
        whyItWorks: "Offers a high-protein, tangy frosting option that stands up beautifully."
      }
    ],
    bakerTips: [
      "Bananas must have heavy brown spots/freckles! Clean yellow bananas do not have enough converted simple sugars or proper moisture for this cake.",
      "Blended oatmeal makes a wonderful flour, but keep the texture fine. Sift it if possible for the fluffiest crumb."
    ]
  },
  {
    id: "orange-bundt",
    name: "Gluten-Free Sweet Potato Sunset Bundt",
    tagline: "Ultra-moist sweet potato ring cake infused with fragrant organic orange zest",
    description: "A gorgeous, golden-hued cake that naturally glows with beta-carotene. Sweet potato purée serves a dual purpose: it acts as a healthy fat-replacer to keep the cake unbelievably soft, while lending a deep, comforting caramel undertone sweetened lightly with pure maple syrup.",
    category: "Fudgy & Rich",
    imageUrl: "/src/assets/images/orange_bundt_cake_1780841989200.png",
    prepTime: 20,
    cookTime: 45,
    servings: 12,
    suitableAge: "Toddlers 2y+",
    sweetenerType: "Sweet Potato & Hint of Maple",
    difficulty: "Friendly Baker",
    ingredients: [
      { name: "Almond Flour (superfine)", amount: 150, unit: "g", category: "Nuts & Seeds" },
      { name: "Tapioca Starches (or Arrowroot)", amount: 80, unit: "g", category: "Pantry & Baking" },
      { name: "Coconut Flour (sifted)", amount: 40, unit: "g", category: "Pantry & Baking" },
      { name: "Baking Soda", amount: 1, unit: "tsp", category: "Pantry & Baking" },
      { name: "Salt", amount: 0.25, unit: "tsp", category: "Pantry & Baking" },
      { name: "Sweet Potato Purée (roasted & mashed smooth)", amount: 240, unit: "g", category: "Fruit & Fresh" },
      { name: "Pure Maple Syrup (Grade A)", amount: 80, unit: "ml", category: "Pantry & Baking" },
      { name: "Coconut Oil", amount: 45, unit: "ml", category: "Pantry & Baking" },
      { name: "Eggs (separated)", amount: 3, unit: "large", category: "Dairy & Alternatives" },
      { name: "Fresh Orange Juice", amount: 60, unit: "ml", category: "Fruit & Fresh" },
      { name: "Organic Orange Zest", amount: 1.5, unit: "tbsp", category: "Fruit & Fresh" }
    ],
    instructions: [
      "Preheat the oven to 170°C (325°F). Standard bundt cakes can stick; grease a 20cm (8-inch) bundt or ring pan thoroughly with coconut oil and lightly dust with tapioca starch.",
      "In a medium bowl, combine almond flour, tapioca starch, coconut flour, baking soda, and salt.",
      "In another larger bowl, mix sweet potato purée, maple syrup, orange juice, orange zest, egg yolks, and melted coconut oil until silky.",
      "In a clean copper or glass bowl, whip egg whites with a manual or electric mixer until stiff peaks form.",
      "Stir the flour mixture into the sweet potato base. The batter will be thick.",
      "Take 1/3 of the whipped egg whites and stir it aggressively into the batter to loosen it.",
      "Then, using a rubber spatula, carefully fold the remaining 2/3 of the whipped egg whites in, preserving air bubbles.",
      "Spoon into your greased bundt pan, leveling the top with your spatula.",
      "Bake for 40–45 minutes. Let cool inside the mold for 20 minutes before carefully flipping on a cooling rack to release. Cool completely before slicing."
    ],
    nutritionalInfo: {
      calories: 195,
      protein: 5.1,
      carbs: 21.2,
      fat: 10.4,
      fiber: 3.8,
      naturallySweetSugar: 8.5,
      addedSugar: 0
    },
    substitutions: [
      {
        original: "Almond Flour",
        substitute: "Sunflower Seed Meal",
        ratio: "1:1 substitution",
        whyItWorks: "Keeps the cake completely nut-free and safe for allergen-free schools!"
      },
      {
        original: "Pure Maple Syrup",
        substitute: "Soaked Date Paste",
        ratio: "1:1 substitution",
        whyItWorks: "Increases fiber index. Use 80g of dates soaked in 50ml hot water and blended."
      }
    ],
    bakerTips: [
      "To obtain sweet potato purée, roast whole sweet potatoes in skins until entirely collapsing, then scrape out the orange flesh and purée."
    ]
  },
  {
    id: "carrot-muffins",
    name: "Carrot & Apple Preschooler Muffins",
    tagline: "Packed with hand-grated carrots, applesauce, and raisins for dynamic textured sweetness",
    description: "Fabulous individual portions designed to tuck into lunchboxes or serve at preschool celebrations. They're naturally high in soluble fibers from apples and raisins, with zero refined elements, resulting in slow-releasing energy that keeps little minds engaged without a sugar crash.",
    category: "Bite-Sized Bakes",
    imageUrl: "/src/assets/images/carrot_muffins_1780842006122.png",
    prepTime: 15,
    cookTime: 20,
    servings: 12,
    suitableAge: "Toddlers 2y+",
    sweetenerType: "Applesauce, Raisins & Carrots",
    difficulty: "Easy Peasy",
    ingredients: [
      { name: "Whole Wheat Flour (or G-F blend)", amount: 180, unit: "g", category: "Pantry & Baking" },
      { name: "Baking Powder", amount: 1, unit: "tsp", category: "Pantry & Baking" },
      { name: "Baking Soda", amount: 0.5, unit: "tsp", category: "Pantry & Baking" },
      { name: "Ground Nutmeg & Ginger", amount: 0.5, unit: "tsp", category: "Pantry & Baking" },
      { name: "Finely Grated Carrots", amount: 150, unit: "g", category: "Fruit & Fresh" },
      { name: "Unsweetened Apple Purée", amount: 150, unit: "g", category: "Pantry & Baking" },
      { name: "Organic Raisins (soaked in hot water)", amount: 60, unit: "g", category: "Fruit & Fresh" },
      { name: "Melted Butter (or Coconut oil)", amount: 50, unit: "ml", category: "Dairy & Alternatives" },
      { name: "Egg", amount: 1, unit: "large", category: "Dairy & Alternatives" },
      { name: "Milk (or oat milk)", amount: 80, unit: "ml", category: "Dairy & Alternatives" }
    ],
    instructions: [
      "Pour boiling water over the raisins in a small cup; let them plump up for 10 minutes, then drain.",
      "Preheat high-heat oven to 190°C (375°F) and grease a 12-cup muffin tin or line with playful paper cups.",
      "In a bowl, mix whole wheat flour, baking powder, baking soda, nutmeg, and ginger.",
      "Squeeze excess liquid out of the shredded carrots with a clean kitchen towel to protect muffin structure.",
      "Whisk eggs, applesauce, melted butter, milk, shredded carrots, and plumped raisins together in another bowl.",
      "Add wet ingredients to the dry blend, tossing with a fork until just hydrated (do not overwork wheat flour or muffins will turn tough).",
      "Spoon the thick batter into muffin cups, filling almost near the brim.",
      "Bake for 18–20 minutes until muffin centers bounce back with light finger pressure. Cool on a rack. Best stored in an airtight container for up to 3 days."
    ],
    nutritionalInfo: {
      calories: 122,
      protein: 3.1,
      carbs: 19.8,
      fat: 4.5,
      fiber: 2.9,
      naturallySweetSugar: 5.4,
      addedSugar: 0
    },
    substitutions: [
      {
        original: "Whole Wheat Flour",
        substitute: "Oat flour + Brown Rice flour blend",
        ratio: "1:1 blend of both flours",
        whyItWorks: "Keeps muffins completely gluten-free while ensuring light texture."
      },
      {
        original: "Melted Butter",
        substitute: "Mild Olive Oil",
        ratio: "1:1",
        whyItWorks: "Adds excellent monounsaturated healthy fats with a soft Mediterranean profile."
      }
    ],
    bakerTips: [
      "Squeezing moisture from carrots is crucial! Excess vegetable water can puddle during baking, leaving gummy bottoms inside your muffin tins."
    ]
  },
  {
    id: "yogurt-berry",
    name: "Summer Berry Greek Yogurt Icebox Cake",
    tagline: "No-bake layered frozen treat with high calcium protein and juicy berry bursts",
    description: "For active, sun-drenched summer playdates! This high-calcium, high-protein cold-set treat replaces heavy cream with thick, tangy strained Greek yogurt. Layered beautifully over a raw crumb made of walnuts and dates, this cake is naturally refreshing, exciting, and wonderfully simple for children to help make.",
    category: "Cold-Set Treats",
    imageUrl: "/src/assets/images/yogurt_berry_cake_1780842027440.png",
    prepTime: 25,
    cookTime: 180, // Freezer cooling
    servings: 8,
    suitableAge: "Toddlers 2y+",
    sweetenerType: "Dates, Blueberries & Honey/Maple",
    difficulty: "Showstopper",
    ingredients: [
      { name: "Medjool Dates (pitted)", amount: 120, unit: "g", category: "Fruit & Fresh" },
      { name: "Raw Walnuts (or Pecans)", amount: 100, unit: "g", category: "Nuts & Seeds" },
      { name: "Old Fashioned Oats", amount: 40, unit: "g", category: "Pantry & Baking" },
      { name: "Pinch of Salt", amount: 0.1, unit: "g", category: "Pantry & Baking" },
      { name: "Strained Greek Yogurt (Full Fat 5-10%)", amount: 500, unit: "g", category: "Dairy & Alternatives" },
      { name: "Pure Honey (or Maple, optional, for over 1 year olds)", amount: 30, unit: "ml", category: "Pantry & Baking" },
      { name: "Vanilla Bean Paste (or extract)", amount: 1, unit: "tsp", category: "Pantry & Baking" },
      { name: "Fresh Blueberries", amount: 150, unit: "g", category: "Fruit & Fresh" },
      { name: "Fresh Raspberries", amount: 100, unit: "g", category: "Fruit & Fresh" },
      { name: "Squeeze of Lemon Juice", amount: 1, unit: "tsp", category: "Fruit & Fresh" }
    ],
    instructions: [
      "First, prepare the raw fiber crust: Place walnuts, old-fashioned oats, pitted Medjool dates, and a pinch of salt in a food processor. Pulse until the mixture forms a sticky, coarse crumble.",
      "Line an 18cm (7-inch) loaf pan or springform tin with compostable baking paper, leaving overhang flaps.",
      "Press the date-walnut crumble firmly into the bottom of the pan using the back of a spoon to create an even, solid crust layer. Place this in the freezer.",
      "While chilling, make the berry swirl: Cook half of the blueberries and half of the raspberries in a tiny saucepan with the lemon juice for 5 minutes over medium-low heat until collapsing. Mash with a fork to form a bright purple fruit syrup. Let cool.",
      "In a mixing bowl, folding together Greek yogurt, honey (or maple), and vanilla bean paste until silk-smooth.",
      "Spread half of the vanilla Greek yogurt over the crust.",
      "Drizzle half of the cooled fruit syrup and drop several fresh raw berries on top. Add the remaining yogurt on top.",
      "Drizzle the residual fruit syrup and use a butter knife to gently swirl beautiful patterns throughout.",
      "Garnish top with remaining whole fresh berries and mint leaves. Freeze for at least 3 hours. Take out 15 minutes before serving to slice cleanly with a warm knife."
    ],
    nutritionalInfo: {
      calories: 178,
      protein: 6.8,
      carbs: 16.4,
      fat: 8.9,
      fiber: 2.6,
      naturallySweetSugar: 9.1,
      addedSugar: 0
    },
    substitutions: [
      {
        original: "Walnuts",
        substitute: "Toasted Sunflower and Pumpkin Seeds",
        ratio: "1:1 blend",
        whyItWorks: "Ensures safety for allergen restrictions while keeping the delicious, nutty-textured bite."
      },
      {
        original: "Greek Yogurt",
        substitute: "Silken Tofu blended with Lemon juice",
        ratio: "450g Tofu + 2 tbsp lemon juice + 1 tbsp coconut oil",
        whyItWorks: "Creates an incredibly smooth, protein-packed vegan substitute."
      }
    ],
    bakerTips: [
      "Crucial note: Do not use honey if serving to infants under 12 months due to infant botulism risk. Stick to pure date syrup or maple."
    ]
  }
];
