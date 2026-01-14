import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import Pricing1 from "../../components/marketing/sections/pricing/single_price_with_details";
import Pricing2 from "../../components/marketing/sections/pricing/three_tiers";
import Pricing3 from "../../components/marketing/sections/pricing/three_tiers_with_dividers";
import Pricing4 from "../../components/marketing/sections/pricing/three_tiers_with_emphasized_tier";
import Pricing5 from "../../components/marketing/sections/pricing/three_tiers_with_toggle";
import Pricing6 from "../../components/marketing/sections/pricing/three_tiers_with_toggle_on_dark";
import Pricing7 from "../../components/marketing/sections/pricing/four_tiers_with_toggle";
import Pricing8 from "../../components/marketing/sections/pricing/two_tiers_with_extra_tier";
import Pricing9 from "../../components/marketing/sections/pricing/with_comparison_table";
import Pricing10 from "../../components/marketing/sections/pricing/with_comparison_table_on_dark";
import Pricing11 from "../../components/marketing/sections/pricing/two_tiers";
import Pricing12 from "../../components/marketing/sections/pricing/two_tiers_with_emphasized_tier";

// =============================== React as raw String ============================
import PricingReact1 from "!!raw-loader!../../components/marketing/sections/pricing/single_price_with_details";
import PricingReact2 from "!!raw-loader!../../components/marketing/sections/pricing/three_tiers";
import PricingReact3 from "!!raw-loader!../../components/marketing/sections/pricing/three_tiers_with_dividers";
import PricingReact4 from "!!raw-loader!../../components/marketing/sections/pricing/three_tiers_with_emphasized_tier";
import PricingReact5 from "!!raw-loader!../../components/marketing/sections/pricing/three_tiers_with_toggle";
import PricingReact6 from "!!raw-loader!../../components/marketing/sections/pricing/three_tiers_with_toggle_on_dark";
import PricingReact7 from "!!raw-loader!../../components/marketing/sections/pricing/four_tiers_with_toggle";
import PricingReact8 from "!!raw-loader!../../components/marketing/sections/pricing/two_tiers_with_extra_tier";
import PricingReact9 from "!!raw-loader!../../components/marketing/sections/pricing/with_comparison_table";
import PricingReact10 from "!!raw-loader!../../components/marketing/sections/pricing/with_comparison_table_on_dark";
import PricingReact11 from "!!raw-loader!../../components/marketing/sections/pricing/two_tiers";
import PricingReact12 from "!!raw-loader!../../components/marketing/sections/pricing/two_tiers_with_emphasized_tier";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import PricingVUE1 from "!!raw-loader!../../vue/components/marketing/sections/pricing/single_price_with_details.vue";
import PricingVUE2 from "!!raw-loader!../../vue/components/marketing/sections/pricing/three_tiers.vue";
import PricingVUE3 from "!!raw-loader!../../vue/components/marketing/sections/pricing/three_tiers_with_dividers.vue";
import PricingVUE4 from "!!raw-loader!../../vue/components/marketing/sections/pricing/three_tiers_with_emphasized_tier.vue";
import PricingVUE5 from "!!raw-loader!../../vue/components/marketing/sections/pricing/three_tiers_with_toggle.vue";
import PricingVUE6 from "!!raw-loader!../../vue/components/marketing/sections/pricing/three_tiers_with_toggle_on_dark.vue";
import PricingVUE7 from "!!raw-loader!../../vue/components/marketing/sections/pricing/four_tiers_with_toggle.vue";
import PricingVUE8 from "!!raw-loader!../../vue/components/marketing/sections/pricing/two_tiers_with_extra_tier.vue";
import PricingVUE9 from "!!raw-loader!../../vue/components/marketing/sections/pricing/with_comparison_table.vue";
import PricingVUE10 from "!!raw-loader!../../vue/components/marketing/sections/pricing/with_comparison_table_on_dark.vue";
import PricingVUE11 from "!!raw-loader!../../vue/components/marketing/sections/pricing/two_tiers.vue";
import PricingVUE12 from "!!raw-loader!../../vue/components/marketing/sections/pricing/two_tiers_with_emphasized_tier.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import PricingHTML1 from "!!raw-loader!../../html/components/marketing/sections/pricing/single_price_with_details.html";
import PricingHTML2 from "!!raw-loader!../../html/components/marketing/sections/pricing/three_tiers.html";
import PricingHTML3 from "!!raw-loader!../../html/components/marketing/sections/pricing/three_tiers_with_dividers.html";
import PricingHTML4 from "!!raw-loader!../../html/components/marketing/sections/pricing/three_tiers_with_emphasized_tier.html";
import PricingHTML5 from "!!raw-loader!../../html/components/marketing/sections/pricing/three_tiers_with_toggle.html";
import PricingHTML6 from "!!raw-loader!../../html/components/marketing/sections/pricing/three_tiers_with_toggle_on_dark.html";
import PricingHTML7 from "!!raw-loader!../../html/components/marketing/sections/pricing/four_tiers_with_toggle.html";
import PricingHTML8 from "!!raw-loader!../../html/components/marketing/sections/pricing/two_tiers_with_extra_tier.html";
import PricingHTML9 from "!!raw-loader!../../html/components/marketing/sections/pricing/with_comparison_table.html";
import PricingHTML10 from "!!raw-loader!../../html/components/marketing/sections/pricing/with_comparison_table_on_dark.html";
import PricingHTML11 from "!!raw-loader!../../html/components/marketing/sections/pricing/two_tiers.html";
import PricingHTML12 from "!!raw-loader!../../html/components/marketing/sections/pricing/two_tiers_with_emphasized_tier.html";
// =============================== HTML as raw String ============================

const ComponentData = [
  {
    id: 1,
    component: Pricing1,
    rawString_VUE: PricingVUE1,
    rawString_React: PricingReact1,
    rawString_HTML: PricingHTML1,
    title: "single price with details",
  },
  {
    id: 2,
    component: Pricing2,
    rawString_VUE: PricingVUE2,
    rawString_React: PricingReact2,
    rawString_HTML: PricingHTML2,
    title: "three tiers",
  },
  {
    id: 3,
    component: Pricing3,
    rawString_VUE: PricingVUE3,
    rawString_React: PricingReact3,
    rawString_HTML: PricingHTML3,
    title: "three tiers with dividers",
  },
  {
    id: 4,
    component: Pricing4,
    rawString_VUE: PricingVUE4,
    rawString_React: PricingReact4,
    rawString_HTML: PricingHTML4,
    title: "three tiers with emphasized tier",
  },
  {
    id: 5,
    component: Pricing5,
    rawString_VUE: PricingVUE5,
    rawString_React: PricingReact5,
    rawString_HTML: PricingHTML5,
    title: "three tiers with toggle",
  },
  {
    id: 6,
    component: Pricing6,
    rawString_VUE: PricingVUE6,
    rawString_React: PricingReact6,
    rawString_HTML: PricingHTML6,
    title: "three tiers with toggle on dark",
  },
  {
    id: 7,
    component: Pricing7,
    rawString_VUE: PricingVUE7,
    rawString_React: PricingReact7,
    rawString_HTML: PricingHTML7,
    title: "four tiers with toggle",
  },
  {
    id: 8,
    component: Pricing8,
    rawString_VUE: PricingVUE8,
    rawString_React: PricingReact8,
    rawString_HTML: PricingHTML8,
    title: "two tiers with extra tier",
  },
  {
    id: 9,
    component: Pricing9,
    rawString_VUE: PricingVUE9,
    rawString_React: PricingReact9,
    rawString_HTML: PricingHTML9,
    title: "with comparison table",
  },
  {
    id: 10,
    component: Pricing10,
    rawString_VUE: PricingVUE10,
    rawString_React: PricingReact10,
    rawString_HTML: PricingHTML10,
    title: "with comparison table on dark",
  },
  {
    id: 11,
    component: Pricing11,
    rawString_VUE: PricingVUE11,
    rawString_React: PricingReact11,
    rawString_HTML: PricingHTML11,
    title: "two tiers",
  },
  {
    id: 12,
    component: Pricing12,
    rawString_VUE: PricingVUE12,
    rawString_React: PricingReact12,
    rawString_HTML: PricingHTML12,
    title: "two tiers with emphasized tier",
  },
];

const Pricing = () => {
  return (
    <>
      {ComponentData.map((obj) => {
        return (
          <PreviewCodeSection
            key={obj?.id}
            Component={obj?.component}
            rawString_VUE={obj?.rawString_VUE}
            rawString_React={obj?.rawString_React}
            rawString_HTML={obj?.rawString_HTML}
            title={obj?.title}
          />
        );
      })}
    </>
  );
};
export default Pricing;
