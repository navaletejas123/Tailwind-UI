import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

// import base1 from "../../components/marketing/sections/content-sections/with_sticky_product_screenshot";
// import base2 from "../../components/marketing/sections/content-sections/with_testimonial";
import base3 from "../../components/marketing/sections/content-sections/two_columns_with_screenshot";
import base4 from "../../components/marketing/sections/content-sections/with_testimonial_and_stats";
// import base5 from "../../components/marketing/sections/content-sections/split_with_image";
import base6 from "../../components/marketing/sections/content-sections/centered";

// =============================== React as raw String ============================
// import react1 from "!!raw-loader!../../components/marketing/sections/content-sections/with_sticky_product_screenshot";
// import react2 from "!!raw-loader!../../components/marketing/sections/content-sections/with_testimonial";
import react3 from "!!raw-loader!../../components/marketing/sections/content-sections/two_columns_with_screenshot";
import react4 from "!!raw-loader!../../components/marketing/sections/content-sections/with_testimonial_and_stats";
// import react5 from "!!raw-loader!../../components/marketing/sections/content-sections/split_with_image";
import react6 from "!!raw-loader!../../components/marketing/sections/content-sections/centered";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
// import vue1 from "!!raw-loader!../../vue/components/marketing/sections/content-sections/with_sticky_product_screenshot.vue";
// import vue2 from "!!raw-loader!../../vue/components/marketing/sections/content-sections/with_testimonial.vue";
import vue3 from "!!raw-loader!../../vue/components/marketing/sections/content-sections/two_columns_with_screenshot.vue";
import vue4 from "!!raw-loader!../../vue/components/marketing/sections/content-sections/with_testimonial_and_stats.vue";
// import vue5 from "!!raw-loader!../../vue/components/marketing/sections/content-sections/split_with_image.vue";
import vue6 from "!!raw-loader!../../vue/components/marketing/sections/content-sections/centered.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
// import html1 from "!!raw-loader!../../html/components/marketing/sections/content-sections/with_sticky_product_screenshot.html";
// import html2 from "!!raw-loader!../../html/components/marketing/sections/content-sections/with_testimonial.html";
import html3 from "!!raw-loader!../../html/components/marketing/sections/content-sections/two_columns_with_screenshot.html";
import html4 from "!!raw-loader!../../html/components/marketing/sections/content-sections/with_testimonial_and_stats.html";
// import html5 from "!!raw-loader!../../html/components/marketing/sections/content-sections/split_with_image.html";
import html6 from "!!raw-loader!../../html/components/marketing/sections/content-sections/centered.html";
// =============================== HTML as raw String ============================

const ComponentData = [
  {
    id: 3,
    component: base3,
    rawString_VUE: vue3,
    rawString_React: react3,
    rawString_HTML: html3,
    title: "two columns with screenshot",
  },
  {
    id: 4,
    component: base4,
    rawString_VUE: vue4,
    rawString_React: react4,
    rawString_HTML: html4,
    title: "with testimonial and stats",
  },
  {
    id: 6,
    component: base6,
    rawString_VUE: vue6,
    rawString_React: react6,
    rawString_HTML: html6,
    title: "centered",
  },
];

const ContentSection = () => {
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
export default ContentSection;
