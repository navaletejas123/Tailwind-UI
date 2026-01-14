import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

// import base1 from "../../components/marketing/sections/newsletter-sections/side_by_side_with_details";
import base2 from "../../components/marketing/sections/newsletter-sections/simple_side_by_side";
import base3 from "../../components/marketing/sections/newsletter-sections/simple_side_by_side_on_dark";
import base4 from "../../components/marketing/sections/newsletter-sections/simple_side_by_side_on_brand";
import base5 from "../../components/marketing/sections/newsletter-sections/simple_stacked";
import base6 from "../../components/marketing/sections/newsletter-sections/centered_card";
import base7 from "../../components/marketing/sections/newsletter-sections/side_by_side_on_card";

// =============================== React as raw String ============================

// import react1 from "!!raw-loader!../../components/marketing/sections/newsletter-sections/side_by_side_with_details";
import react2 from "!!raw-loader!../../components/marketing/sections/newsletter-sections/simple_side_by_side";
import react3 from "!!raw-loader!../../components/marketing/sections/newsletter-sections/simple_side_by_side_on_dark";
import react4 from "!!raw-loader!../../components/marketing/sections/newsletter-sections/simple_side_by_side_on_brand";
import react5 from "!!raw-loader!../../components/marketing/sections/newsletter-sections/simple_stacked";
import react6 from "!!raw-loader!../../components/marketing/sections/newsletter-sections/centered_card";
import react7 from "!!raw-loader!../../components/marketing/sections/newsletter-sections/side_by_side_on_card";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
// import vue1 from "!!raw-loader!../../vue/components/marketing/sections/newsletter-sections/side_by_side_with_details.vue";
import vue2 from "!!raw-loader!../../vue/components/marketing/sections/newsletter-sections/simple_side_by_side.vue";
import vue3 from "!!raw-loader!../../vue/components/marketing/sections/newsletter-sections/simple_side_by_side_on_dark.vue";
import vue4 from "!!raw-loader!../../vue/components/marketing/sections/newsletter-sections/simple_side_by_side_on_brand.vue";
import vue5 from "!!raw-loader!../../vue/components/marketing/sections/newsletter-sections/simple_stacked.vue";
import vue6 from "!!raw-loader!../../vue/components/marketing/sections/newsletter-sections/centered_card.vue";
import vue7 from "!!raw-loader!../../vue/components/marketing/sections/newsletter-sections/side_by_side_on_card.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
// import html1 from "!!raw-loader!../../html/components/marketing/sections/newsletter-sections/side_by_side_with_details.html";
import html2 from "!!raw-loader!../../html/components/marketing/sections/newsletter-sections/simple_side_by_side.html";
import html3 from "!!raw-loader!../../html/components/marketing/sections/newsletter-sections/simple_side_by_side_on_dark.html";
import html4 from "!!raw-loader!../../html/components/marketing/sections/newsletter-sections/simple_side_by_side_on_brand.html";
import html5 from "!!raw-loader!../../html/components/marketing/sections/newsletter-sections/simple_stacked.html";
import html6 from "!!raw-loader!../../html/components/marketing/sections/newsletter-sections/centered_card.html";
import html7 from "!!raw-loader!../../html/components/marketing/sections/newsletter-sections/side_by_side_on_card.html";
// =============================== HTML as raw String ============================

const ComponentData = [
  // Omitted base1 import as it is commented out

  {
    id: 2,
    component: base2,
    rawString_VUE: vue2,
    rawString_React: react2,
    rawString_HTML: html2,
    title: "simple side by side",
  },
  {
    id: 3,
    component: base3,
    rawString_VUE: vue3,
    rawString_React: react3,
    rawString_HTML: html3,
    title: "simple side by side on dark",
  },
  {
    id: 4,
    component: base4,
    rawString_VUE: vue4,
    rawString_React: react4,
    rawString_HTML: html4,
    title: "simple side by side on brand",
  },
  {
    id: 5,
    component: base5,
    rawString_VUE: vue5,
    rawString_React: react5,
    rawString_HTML: html5,
    title: "simple stacked",
  },
  {
    id: 6,
    component: base6,
    rawString_VUE: vue6,
    rawString_React: react6,
    rawString_HTML: html6,
    title: "centered card",
  },
  {
    id: 7,
    component: base7,
    rawString_VUE: vue7,
    rawString_React: react7,
    rawString_HTML: html7,
    title: "side by side on card",
  },
];

const NewsLetter = () => {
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
export default NewsLetter;
