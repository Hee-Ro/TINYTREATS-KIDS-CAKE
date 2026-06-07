import React, { useState } from "react";
import { Sparkles, Info, Calculator, RefreshCw } from "lucide-react";

interface SweetenerAlternative {
  id: string;
  name: string;
  ratio: string;
  bestFor: string;
  liquidAdjustment: string;
  leaveningAdjustment: string;
  proTip: string;
  multiplier: number; // to convert 1 cup of white sugar to equivalent cups of this sweetener
}

const ALTERNATIVES: SweetenerAlternative[] = [
  {
    id: "banana",
    name: "Mashed Ripe Bananas",
    ratio: "1 cup Mashed Banana replaces 1 cup White Sugar",
    bestFor: "Chocolate cakes, muffins, waffles, and moist breakfast loafs.",
    liquidAdjustment: "Reduce other liquids (milk, water, juice) by 1/4 cup (approx. 60ml) for every cup of banana used.",
    leaveningAdjustment: "Add an extra 1/2 teaspoon of baking powder to combat the physical heaviness of the fruits.",
    proTip: "Only use bananas with plenty of brown sugar spots. Underripe yellow bananas do not break down with enough simple sweetness or water consistency.",
    multiplier: 1.0,
  },
  {
    id: "applesauce",
    name: "Unsweetened Applesauce",
    ratio: "1 cup Applesauce replaces 1 cup White Sugar",
    bestFor: "Light fruity sponge cakes, spice cakes, muffins, and carrot cakes.",
    liquidAdjustment: "Reduce liquid ingredients (like milk or oil) by 1/4 cup. If using oil, you can replace half the oil with applesauce too!",
    leaveningAdjustment: "No major adjustments required, though a small dash of baking soda can help tenderize.",
    proTip: "Use unsweetened applesauce with zero flavor additives. You can elevate the applesauce's sweetness by simmering it with a cinnamon stick before baking.",
    multiplier: 1.0,
  },
  {
    id: "datepaste",
    name: "Homemade Date Paste",
    ratio: "2/3 cup Date Paste replaces 1 cup White Sugar",
    bestFor: "Rich caramelly bundts, gingerbread cakes, brownies, and fudgy bites.",
    liquidAdjustment: "No liquid reduction needed; dates are naturally fibrous and absorb liquid rather than releasing it.",
    leaveningAdjustment: "Increase baking powder by 1/4 teaspoon for standard cakes to maintain proper lift.",
    proTip: "Soak Medjool dates in boiling water for 10 minutes to soften, then blend with a tablespoon of water into a rich, dark paste.",
    multiplier: 0.67,
  },
  {
    id: "maple",
    name: "Pure Maple Syrup (Grade A)",
    ratio: "3/4 cup Maple Syrup replaces 1 cup White Sugar",
    bestFor: "Bundt cakes, icebox raw crusts, oatmeal crumbles, pancake-style layers.",
    liquidAdjustment: "Reduce overall liquid content by 3 tablespoons (approx. 45ml) for each cup. Lower oven temperature by 10°C to prevent excessive caramelization.",
    leaveningAdjustment: "Add 1/4 teaspoon of baking soda to neutralize the gentle acidity of real maple syrup.",
    proTip: "Ensure it is 100% pure maple, not maple-flavored corn syrup which acts completely differently in structural bake chemistry.",
    multiplier: 0.75,
  }
];

export default function BakingGuide() {
  const [selectedAlt, setSelectedAlt] = useState<string>("banana");
  const [sugarInput, setSugarInput] = useState<string>("1"); // in cups

  const currentAlt = ALTERNATIVES.find((a) => a.id === selectedAlt) || ALTERNATIVES[0];
  const calculatedAmount = Math.max(0, parseFloat(sugarInput || "0") * currentAlt.multiplier);

  return (
    <div className="space-y-10" id="baking-guide">
      {/* Intro Header banner */}
      <div className="bg-white border-4 border-v-teal rounded-[40px] p-6 md:p-8 text-center max-w-3xl mx-auto space-y-4 shadow-v-md text-v-teal">
        <span className="inline-block px-4 py-1.5 bg-v-yellow text-v-teal text-xs font-black tracking-wider uppercase rounded-full border-2 border-v-teal shadow-v-sm">
          Science of Sugar Swaps
        </span>
        <h2 className="text-2xl md:text-4xl font-black uppercase text-v-teal font-sans tracking-tight leading-none">
          How to Swap Sugar for Fruits
        </h2>
        <p className="text-v-teal text-xs md:text-sm font-bold leading-relaxed max-w-xl mx-auto opacity-90">
          Baking for young children does not mean compromising on moisture or flavor. 
          Use our interactive converter below to swap typical refined sugars for fiber-dense, safe whole ingredients.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Converter Panel */}
        <div className="lg:col-span-7 bg-white border-4 border-v-teal rounded-[40px] shadow-v-md p-6 md:p-8 space-y-8 text-v-teal">
          
          <div className="flex items-center gap-2 pb-4 border-b-4 border-dashed border-v-teal/10">
            <Calculator className="w-5 h-5 text-v-coral" />
            <h3 className="font-extrabold text-v-teal text-lg uppercase">Bake Replacer Calculator</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-v-teal mb-2 ml-1">
                Amount of white sugar in recipe:
              </label>
              <div className="relative">
                <input
                  type="number"
                  min="0.1"
                  max="10"
                  step="0.25"
                  value={sugarInput}
                  onChange={(e) => setSugarInput(e.target.value)}
                  className="w-full pl-4 pr-16 py-3 border-4 border-v-teal rounded-2xl focus:outline-none focus:ring-2 focus:ring-v-coral text-sm font-black text-v-teal shadow-v-inset bg-v-cream/20"
                  placeholder="e.g. 1"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-extrabold text-v-teal uppercase tracking-wide">
                  Cups
                </span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-v-teal mb-2 ml-1">
                Choose Fruit Alternative:
              </label>
              <select
                value={selectedAlt}
                onChange={(e) => setSelectedAlt(e.target.value)}
                className="w-full px-4 py-3 border-4 border-v-teal rounded-2xl focus:outline-none focus:ring-2 focus:ring-v-coral text-sm font-black text-v-teal bg-white cursor-pointer shadow-v-sm"
              >
                {ALTERNATIVES.map((alt) => (
                  <option key={alt.id} value={alt.id}>
                    {alt.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Results Output in stunning style card */}
          <div className="bg-v-mint border-4 border-v-teal rounded-[32px] p-6 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-v-md text-v-teal">
            <div className="text-center sm:text-left space-y-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-v-teal/70">
                You should use instead:
              </span>
              <p className="text-3xl md:text-4xl font-extrabold font-sans tracking-tight text-v-teal leading-none uppercase">
                {calculatedAmount.toFixed(2)}{" "}
                <span className="text-lg font-bold">Cups</span>
              </p>
              <p className="text-xs font-bold text-v-teal bg-white/80 border border-v-teal px-2.5 py-0.5 rounded-full inline-block mt-1">
                {currentAlt.ratio}
              </p>
            </div>

            <div className="p-3 bg-white border-2 border-v-teal rounded-2xl shadow-v-sm text-v-teal font-mono text-[10px] font-black flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-v-coral animate-spin-slow shrink-0" />
              <span>Moist & Structure Balanced</span>
            </div>
          </div>

          {/* Golden Rules of Baking Adjustments */}
          <div className="space-y-4 pt-4 border-t-2 border-dashed border-v-teal/10">
            <h4 className="text-sm font-black text-v-teal uppercase tracking-wider">
              Essential Recipe Chemistry Rules:
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-bold">
              <div className="bg-v-yellow/35 border-2 border-v-teal p-4 rounded-3xl space-y-2 text-v-teal shadow-v-sm">
                <p className="font-extrabold text-v-teal uppercase tracking-tight flex items-center gap-1.5 text-[11px]">
                  <span className="w-2.5 h-2.5 rounded-full bg-v-coral border border-v-teal" />
                  Liquid Balance Adjustment
                </p>
                <p className="opacity-95 leading-relaxed text-[11.5px]">
                  {currentAlt.liquidAdjustment}
                </p>
              </div>

              <div className="bg-v-purple/10 border-2 border-v-teal p-4 rounded-3xl space-y-2 text-v-teal shadow-v-sm">
                <p className="font-extrabold text-v-teal uppercase tracking-tight flex items-center gap-1.5 text-[11px]">
                  <span className="w-2.5 h-2.5 rounded-full bg-v-mint border border-v-teal" />
                  Leavening & Lift Modification
                </p>
                <p className="opacity-95 leading-relaxed text-[11.5px]">
                  {currentAlt.leaveningAdjustment}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Selected Sweetener Details Display */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-v-yellow border-4 border-v-teal rounded-[40px] p-6 md:p-8 shadow-v-md space-y-5 text-v-teal">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-v-coral animate-pulse" />
              <h3 className="font-black text-v-teal font-sans tracking-tight text-xl uppercase">
                About {currentAlt.name}
              </h3>
            </div>

            <div className="space-y-4 text-sm font-bold">
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-wider font-extrabold text-v-teal/60">
                  Best For Children's Cakes:
                </span>
                <p className="text-v-teal leading-relaxed text-xs">
                  {currentAlt.bestFor}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-wider font-extrabold text-v-teal/60">
                  Pro Baker Tip:
                </span>
                <div className="p-4 bg-white rounded-2xl border-2 border-v-teal text-v-teal leading-relaxed text-xs flex gap-3 items-start shadow-v-sm">
                  <Info className="w-4 h-4 text-v-coral shrink-0 mt-0.5" />
                  <span>{currentAlt.proTip}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick FAQ / Myth-busting widget */}
          <div className="bg-white border-4 border-v-teal rounded-[40px] p-6 shadow-v-md space-y-4 text-v-teal">
            <h4 className="text-[10px] uppercase tracking-wider font-black text-v-teal/50">
              Sugar-Free FAQ for Parents
            </h4>
            
            <div className="space-y-4 divide-y-2 divide-dashed divide-v-teal/10">
              <div className="space-y-1.5 text-xs font-bold">
                <p className="font-extrabold text-v-coral uppercase tracking-tight text-[11px]">
                  Q: Why avoid maple or honey for infants below 1 year?
                </p>
                <p className="opacity-90 leading-relaxed text-[11px]">
                  A: Honey contains botulinum spores that can be life-threatening to infants before their stomach microbiome develops. Rely strictly on cooked whole-fruit purées instead.
                </p>
              </div>
              
              <div className="pt-3 space-y-1.5 text-xs font-bold">
                <p className="font-extrabold text-v-coral uppercase tracking-tight text-[11px]">
                  Q: Does using dates count as sugar?
                </p>
                <p className="opacity-90 leading-relaxed text-[11px]">
                  A: While dates contain natural sugars, they are physically bound with structural fibers, minerals, and potassium. This keeps children's insulin levels stable and avoids glycemic spikes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
