import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import base1 from "../../components/marketing/sections/faq-sections/offset_with_supporting_text";
// import base2 from "../../components/marketing/sections/faq-sections/centered_accordion";
// import base3 from "../../components/marketing/sections/faq-sections/centered_accordion_on_dark";
import base4 from "../../components/marketing/sections/faq-sections/side_by_side";
import base5 from "../../components/marketing/sections/faq-sections/three_columns";
import base6 from "../../components/marketing/sections/faq-sections/three_columns_on_dark";
import base7 from "../../components/marketing/sections/faq-sections/three_columns_with_centered_introduction";
import base8 from "../../components/marketing/sections/faq-sections/two_columns";
import base9 from "../../components/marketing/sections/faq-sections/two_columns_on_dark";
import base10 from "../../components/marketing/sections/faq-sections/two_columns_with_centered_introduction";

// =============================== React as raw String ============================
import react1 from "!!raw-loader!../../components/marketing/sections/faq-sections/offset_with_supporting_text";
// import react2 from "!!raw-loader!../../components/marketing/sections/faq-sections/centered_accordion";
// import react3 from "!!raw-loader!../../components/marketing/sections/faq-sections/centered_accordion_on_dark";
import react4 from "!!raw-loader!../../components/marketing/sections/faq-sections/side_by_side";
import react5 from "!!raw-loader!../../components/marketing/sections/faq-sections/three_columns";
import react6 from "!!raw-loader!../../components/marketing/sections/faq-sections/three_columns_on_dark";
import react7 from "!!raw-loader!../../components/marketing/sections/faq-sections/three_columns_with_centered_introduction";
import react8 from "!!raw-loader!../../components/marketing/sections/faq-sections/two_columns";
import react9 from "!!raw-loader!../../components/marketing/sections/faq-sections/two_columns_on_dark";
import react10 from "!!raw-loader!../../components/marketing/sections/faq-sections/two_columns_with_centered_introduction";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import vue1 from "!!raw-loader!../../vue/components/marketing/sections/faq-sections/offset_with_supporting_text.vue";
// import vue2 from "!!raw-loader!../../vue/components/marketing/sections/faq-sections/centered_accordion.vue";
// import vue3 from "!!raw-loader!../../vue/components/marketing/sections/faq-sections/centered_accordion_on_dark.vue";
import vue4 from "!!raw-loader!../../vue/components/marketing/sections/faq-sections/side_by_side.vue";
import vue5 from "!!raw-loader!../../vue/components/marketing/sections/faq-sections/three_columns.vue";
import vue6 from "!!raw-loader!../../vue/components/marketing/sections/faq-sections/three_columns_on_dark.vue";
import vue7 from "!!raw-loader!../../vue/components/marketing/sections/faq-sections/three_columns_with_centered_introduction.vue";
import vue8 from "!!raw-loader!../../vue/components/marketing/sections/faq-sections/two_columns.vue";
import vue9 from "!!raw-loader!../../vue/components/marketing/sections/faq-sections/two_columns_on_dark.vue";
import vue10 from "!!raw-loader!../../vue/components/marketing/sections/faq-sections/two_columns_with_centered_introduction.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import html1 from "!!raw-loader!../../html/components/marketing/sections/faq-sections/offset_with_supporting_text.html";
// import html2 from "!!raw-loader!../../html/components/marketing/sections/faq-sections/centered_accordion.html";
// import html3 from "!!raw-loader!../../html/components/marketing/sections/faq-sections/centered_accordion_on_dark.html";
import html4 from "!!raw-loader!../../html/components/marketing/sections/faq-sections/side_by_side.html";
import html5 from "!!raw-loader!../../html/components/marketing/sections/faq-sections/three_columns.html";
import html6 from "!!raw-loader!../../html/components/marketing/sections/faq-sections/three_columns_on_dark.html";
import html7 from "!!raw-loader!../../html/components/marketing/sections/faq-sections/three_columns_with_centered_introduction.html";
import html8 from "!!raw-loader!../../html/components/marketing/sections/faq-sections/two_columns.html";
import html9 from "!!raw-loader!../../html/components/marketing/sections/faq-sections/two_columns_on_dark.html";
import html10 from "!!raw-loader!../../html/components/marketing/sections/faq-sections/two_columns_with_centered_introduction.html";
// =============================== HTML as raw String ============================

const ComponentData = [
  {
    id: 1,
    component: base1,
    rawString_VUE: vue1,
    rawString_React: react1,
    rawString_HTML: html1,
    title: "offset with supporting text",
  },
  {
    id: 4,
    component: base4,
    rawString_VUE: vue4,
    rawString_React: react4,
    rawString_HTML: html4,
    title: "side by side",
  },
  {
    id: 5,
    component: base5,
    rawString_VUE: vue5,
    rawString_React: react5,
    rawString_HTML: html5,
    title: "three columns",
  },
  {
    id: 6,
    component: base6,
    rawString_VUE: vue6,
    rawString_React: react6,
    rawString_HTML: html6,
    title: "three columns on dark",
  },
  {
    id: 7,
    component: base7,
    rawString_VUE: vue7,
    rawString_React: react7,
    rawString_HTML: html7,
    title: "three columns with centered introduction",
  },
  {
    id: 8,
    component: base8,
    rawString_VUE: vue8,
    rawString_React: react8,
    rawString_HTML: html8,
    title: "two columns",
  },
  {
    id: 9,
    component: base9,
    rawString_VUE: vue9,
    rawString_React: react9,
    rawString_HTML: html9,
    title: "two columns on dark",
  },
  {
    id: 10,
    component: base10,
    rawString_VUE: vue10,
    rawString_React: react10,
    rawString_HTML: html10,
    title: "two columns with centered introduction",
  },
];

const FaqSection = () => {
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
export default FaqSection;
