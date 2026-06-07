import React, { useState } from "react";
import { 
  Baby, 
  HelpCircle, 
  TrendingDown, 
  Info,
  ChevronDown,
  ChevronUp
} from "lucide-react";

interface Stage {
  ageLimit: string;
  whoStandard: string;
  advice: string;
  portionGraphicText: string;
  portionVisualExplanation: string;
  scaleMetricValue: string;
  wedgeStyle: string;
}

const AGE_STAGES: { [key: string]: Stage } = {
  infant: {
    ageLimit: "Babies under 12 months",
    whoStandard: "0g Added Sugars Recommended",
    advice: "Stick entirely to smooth whole fruit purées. Avoid honey and maples completely. At this crucial early stage, babies enjoy subtle sweet notes (like organic oats, banana, and sweet potato) without processed sucrose.",
    portionGraphicText: "Mash Style",
    portionVisualExplanation: "Equivalent to 1 tiny bite-sized cookie or slice (roughly 2 finger-widths), heavily mashed into soft yogurt or purees. serves mainly as taste introduction.",
    scaleMetricValue: "Tiny (25g max)",
    wedgeStyle: "w-6 h-6 bg-v-coral"
  },
  toddler: {
    ageLimit: "Toddlers (1–3 years)",
    whoStandard: "Max 12g Added Sugars per day",
    advice: "Naturally occurring fructose in whole baked fruits (such as bananas or grated apples) doesn't spike insulin, because fruit fibres slow liver chemical processing down. Keep sweets natural!",
    portionGraphicText: "Snack Cup",
    portionVisualExplanation: "Equivalent to 1 mini muffin or muffin slice. Best paired alongside high-calcium plain greek yogurts or whole milk.",
    scaleMetricValue: "Small (40g max)",
    wedgeStyle: "w-12 h-12 border-r-8 border-b-8 border-v-coral"
  },
  preschool: {
    ageLimit: "Kids (4–8 years)",
    whoStandard: "Max 16g to 20g Added Sugars per day",
    advice: "Wholesome, fibre-dense cake slices serve as ideal active preschooler snacks. Swap sugary frostings with sweet potato or pumpkin purée bases to deliver massive amounts of essential Vitamin A.",
    portionGraphicText: "Classic Slice",
    portionVisualExplanation: "Equivalent to 1 standard hand-sliced wedge (approx. 60g). Great as a post-sports energy booster or a birthday highlight.",
    scaleMetricValue: "Medium (60g max)",
    wedgeStyle: "w-20 h-20 border-r-16 border-b-16 border-v-coral bg-v-coral/10"
  }
};

const MYTHS = [
  {
    id: "m1",
    question: "Is Agave Nectar or Coconut Sugar healthier for kids than white table sugar?",
    answer: "Myth! Agave, maple syrup, and coconut sugar are still classified as 'free sugars' by health institutions, causing similar quick glycemic rises. Blended whole fruit purées are vastly superior because the natural dietary fiber mesh cushions children's insulin levels."
  },
  {
    id: "m2",
    question: "If a recipe is marked Gluten-Free, does that automatically make it healthier?",
    answer: "Not necessarily. Many commercial gluten-free bakes double up on added sugars and high-starch binders (like tapioca) to replace wheat structure. Wholesome organic oat flour or almond meal, baked at home, is far healthier."
  },
  {
    id: "m3",
    question: "Do children require sweet treats to supply energetic fuels?",
    answer: "No. Children obtain high-grade complex glucose molecules needed for brain development and play from standard complex carbohydrates (brown rice, root crops, oats) and lipids. Refined added sugars are unnecessary calories."
  }
];

export default function NutritionGuidelines() {
  const [selectedAgeKey, setSelectedAgeKey] = useState<string>("toddler");
  const [expandedMyth, setExpandedMyth] = useState<string | null>(null);

  const activeStage = AGE_STAGES[selectedAgeKey];

  const toggleMyth = (id: string) => {
    setExpandedMyth(expandedMyth === id ? null : id);
  };

  return (
    <div className="space-y-10" id="nutrition-corner">
      
      {/* Intro Header */}
      <div className="bg-white border-4 border-v-teal rounded-[40px] p-6 md:p-8 text-center max-w-3xl mx-auto space-y-4 shadow-v-md text-v-teal">
        <span className="inline-block px-4 py-1.5 bg-v-coral text-white text-xs font-black tracking-wider uppercase rounded-full border-2 border-v-teal shadow-v-sm">
          Nutrition Intelligence
        </span>
        <h2 className="text-2xl md:text-4xl font-black uppercase text-v-teal font-sans tracking-tight leading-none">
          Portion Guides & Pediatric Rules
        </h2>
        <p className="text-v-teal text-xs md:text-sm font-bold leading-relaxed max-w-xl mx-auto opacity-90">
          Learn how pediatric health networks define kid sugar intakes, 
          and check recommended cake portion parameters based on individual child age stages.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Portion and Age stage guidelines panel (Left) */}
        <div className="lg:col-span-8 bg-white border-4 border-v-teal rounded-[40px] p-6 md:p-8 shadow-v-md space-y-6 text-v-teal">
          
          <div className="flex items-center gap-2 pb-4 border-b-4 border-dashed border-v-teal/10">
            <Baby className="w-6 h-6 text-v-mint" />
            <h3 className="font-extrabold text-v-teal uppercase text-lg">
              Portion Sizes & Age Stages
            </h3>
          </div>

          {/* Age Selection Buttons Tab */}
          <div className="grid grid-cols-3 gap-3">
            {Object.entries(AGE_STAGES).map(([key, stg]) => {
              const isActive = selectedAgeKey === key;
              return (
                <button
                  key={key}
                  onClick={() => setSelectedAgeKey(key)}
                  className={`p-3 rounded-2xl text-[10px] md:text-xs font-black uppercase transition-all tracking-tight border-2 border-v-teal cursor-pointer ${
                    isActive 
                      ? "bg-v-coral text-white shadow-v-sm scale-[1.03]" 
                      : "bg-v-cream hover:bg-v-yellow text-v-teal"
                  }`}
                >
                  <p className="leading-tight">{stg.ageLimit.split(" (")[0]}</p>
                </button>
              );
            })}
          </div>

          {/* Stage Result content visual board */}
          <div className="p-6 bg-v-cream/50 border-4 border-v-teal rounded-[32px] grid grid-cols-1 md:grid-cols-12 gap-6 items-center shadow-v-sm text-v-teal">
            
            {/* Visual Plate Graphic */}
            <div className="md:col-span-4 flex flex-col items-center justify-center space-y-3 shrink-0">
              <div className="relative w-32 h-32 rounded-full bg-white border-4 border-v-teal flex items-center justify-center shadow-v-inner">
                {/* Visual portion representation */}
                <div className={`absolute rounded-full transition-all duration-300 border-2 border-v-teal ${activeStage.wedgeStyle}`} />
                
                <span className="absolute text-[10px] font-black text-v-teal tracking-tight text-center px-1 uppercase leading-none">
                  {activeStage.portionGraphicText}
                </span>
              </div>
              
              <p className="text-[10px] font-black text-v-teal bg-v-yellow border-2 border-v-teal px-3 py-1 rounded-full uppercase shadow-v-sm">
                {activeStage.scaleMetricValue}
              </p>
            </div>

            {/* Left aligned stage data */}
            <div className="md:col-span-8 space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-black text-v-teal/55">
                  WHO Health Standard:
                </span>
                <p className="font-black text-base md:text-lg text-v-teal uppercase tracking-tight leading-snug">
                  {activeStage.whoStandard}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] uppercase font-black text-v-teal/55">
                  Recommended Portion:
                </span>
                <p className="text-xs font-bold leading-relaxed text-v-teal">
                  {activeStage.portionVisualExplanation}
                </p>
              </div>

              <div className="space-y-1 pt-3.5 border-t-2 border-dashed border-v-teal/15">
                <span className="text-[10px] uppercase font-black text-v-coral tracking-wider">
                  Baker Guidelines & Advice:
                </span>
                <p className="text-xs font-semibold leading-relaxed text-v-teal">
                  {activeStage.advice}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Myth-busters and quick insights (Right) */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-v-teal text-white rounded-[40px] border-4 border-v-teal p-6 shadow-v-md space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b-2 border-white/10">
              <HelpCircle className="w-5 h-5 text-v-yellow" />
              <h4 className="font-extrabold text-v-cream uppercase text-sm tracking-tight">Kids Nutrition Myths</h4>
            </div>

            <div className="space-y-3 divide-y-2 divide-dashed divide-white/10">
              {MYTHS.map((myth) => {
                const isOpen = expandedMyth === myth.id;
                return (
                  <div key={myth.id} className="pt-3 first:pt-0 pb-1">
                    <button
                      onClick={() => toggleMyth(myth.id)}
                      className="w-full flex items-center justify-between text-left text-xs font-black uppercase tracking-tight py-1 text-v-cream hover:text-v-yellow transition-colors cursor-pointer"
                    >
                      <span className="pr-4">{myth.question}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 shrink-0 text-v-yellow" />
                      ) : (
                        <ChevronDown className="w-4 h-4 shrink-0 text-v-cream/50" />
                      )}
                    </button>

                    {isOpen && (
                      <p className="text-[11px] font-bold text-v-cream/90 leading-relaxed pt-2.5 animate-fade-in normal-case">
                        {myth.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick fiber integration diagram */}
          <div className="bg-v-yellow border-4 border-v-teal rounded-[40px] p-6 shadow-v-md space-y-3.5 text-xs text-v-teal">
            <p className="font-black flex items-center gap-1.5 uppercase text-v-teal text-sm">
              <TrendingDown className="w-5 h-5 text-v-coral stroke-[3px]" />
              The Fibre Shield Effect
            </p>
            
            <p className="font-bold leading-relaxed text-v-teal/90 text-[11px]">
              When toddlers consume sugars directly within physical baked fruits (such as bananas or apples), 
              the natural food fibers and grids slow down digestion. This allows the child's liver to process sugars gradually, 
              avoiding blood glucose crashes or hyperactivity spikes. Always bake with <strong>whole fruit bases</strong>!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
