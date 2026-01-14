import React from 'react'
import { capitalizeString } from "../../../common/StringOpration/capitalizeString";
import PreviewCodeSection from "../../../subcomponent/PreviewCode/PreviceCodeSection";
import BlockBreadCrumb from "../../../subcomponent/block-breadcrumb/block-breadcrumb";

import PricingPages1 from "../../../components/marketing/page-examples/pricing-pages/with_four_tiers";
import PricingPages2 from "../../../components/marketing/page-examples/pricing-pages/with_comparison_table";
import PricingPages3 from "../../../components/marketing/page-examples/pricing-pages/with_three_tiers_and_testimonials";

// Dynamic changes based on the number of import statements
import PricingPagesReact1 from "!!raw-loader!!../../../components/marketing/page-examples/pricing-pages/with_four_tiers";
import PricingPagesReact2 from "!!raw-loader!!../../../components/marketing/page-examples/pricing-pages/with_comparison_table";
import PricingPagesReact3 from "!!raw-loader!!../../../components/marketing/page-examples/pricing-pages/with_three_tiers_and_testimonials";

// Second changes
import PricingPagesVUE1 from "!!raw-loader!!../../../vue/components/marketing/page-examples/pricing-pages/with_four_tiers.vue";
import PricingPagesVUE2 from "!!raw-loader!!../../../vue/components/marketing/page-examples/pricing-pages/with_comparison_table.vue";
import PricingPagesVUE3 from "!!raw-loader!!../../../vue/components/marketing/page-examples/pricing-pages/with_three_tiers_and_testimonials.vue";

// Third changes
import PricingPagesHTML1 from "!!raw-loader!!../../../html/components/marketing/page-examples/pricing-pages/with_four_tiers.html";
import PricingPagesHTML2 from "!!raw-loader!!../../../html/components/marketing/page-examples/pricing-pages/with_comparison_table.html";
import PricingPagesHTML3 from "!!raw-loader!!../../../html/components/marketing/page-examples/pricing-pages/with_three_tiers_and_testimonials.html";




const ComponentData = [
  {
    id: 1,
    component: PricingPages1,
    rawString_VUE: PricingPagesVUE1,
    rawString_React: PricingPagesReact1,
    rawString_HTML: PricingPagesHTML1,
    title: capitalizeString("with_four_tiers"),
  },
  {
    id: 2,
    component: PricingPages2,
    rawString_VUE: PricingPagesVUE2,
    rawString_React: PricingPagesReact2,
    rawString_HTML: PricingPagesHTML2,
    title: capitalizeString("with_comparison_table"),
  },
  {
    id: 3,
    component: PricingPages3,
    rawString_VUE: PricingPagesVUE3,
    rawString_React: PricingPagesReact3,
    rawString_HTML: PricingPagesHTML3,
    title: capitalizeString("with_three_tiers_and_testimonials"),
  },
];

const PricingPages = () => {
  return (
    <>
      <BlockBreadCrumb title={"Pricing Pages"} />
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
  )
}

export default PricingPages