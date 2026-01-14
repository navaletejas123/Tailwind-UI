import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import base1 from "../../components/marketing/sections/contact-sections/centered";
import base2 from "../../components/marketing/sections/contact-sections/side_by_side_grid";
// import base3 from "../../components/marketing/sections/contact-sections/split_with_pattern";
// import base4 from "../../components/marketing/sections/contact-sections/split_with_pattern_on_dark";
import base5 from "../../components/marketing/sections/contact-sections/simple_four_column";
// import base6 from "../../components/marketing/sections/contact-sections/simple_centered";
import base7 from "../../components/marketing/sections/contact-sections/with_testimonial";
import base8 from "../../components/marketing/sections/contact-sections/split_with_image";

// =============================== React as raw String ============================
import react1 from "!!raw-loader!../../components/marketing/sections/contact-sections/centered";
import react2 from "!!raw-loader!../../components/marketing/sections/contact-sections/side_by_side_grid";
// import react3 from "!!raw-loader!../../components/marketing/sections/contact-sections/split_with_pattern";
// import react4 from "!!raw-loader!../../components/marketing/sections/contact-sections/split_with_pattern_on_dark";
import react5 from "!!raw-loader!../../components/marketing/sections/contact-sections/simple_four_column";
// import react6 from "!!raw-loader!../../components/marketing/sections/contact-sections/simple_centered";
import react7 from "!!raw-loader!../../components/marketing/sections/contact-sections/with_testimonial";
import react8 from "!!raw-loader!../../components/marketing/sections/contact-sections/split_with_image";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import vue1 from "!!raw-loader!../../vue/components/marketing/sections/contact-sections/centered.vue";
import vue2 from "!!raw-loader!../../vue/components/marketing/sections/contact-sections/side_by_side_grid.vue";
// import vue3 from "!!raw-loader!../../vue/components/marketing/sections/contact-sections/split_with_pattern.vue";
// import vue4 from "!!raw-loader!../../vue/components/marketing/sections/contact-sections/split_with_pattern_on_dark.vue";
import vue5 from "!!raw-loader!../../vue/components/marketing/sections/contact-sections/simple_four_column.vue";
// import vue6 from "!!raw-loader!../../vue/components/marketing/sections/contact-sections/simple_centered.vue";
import vue7 from "!!raw-loader!../../vue/components/marketing/sections/contact-sections/with_testimonial.vue";
import vue8 from "!!raw-loader!../../vue/components/marketing/sections/contact-sections/split_with_image.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import html1 from "!!raw-loader!../../html/components/marketing/sections/contact-sections/centered.html";
import html2 from "!!raw-loader!../../html/components/marketing/sections/contact-sections/side_by_side_grid.html";
// import html3 from "!!raw-loader!../../html/components/marketing/sections/contact-sections/split_with_pattern.html";
// import html4 from "!!raw-loader!../../html/components/marketing/sections/contact-sections/split_with_pattern_on_dark.html";
import html5 from "!!raw-loader!../../html/components/marketing/sections/contact-sections/simple_four_column.html";
// import html6 from "!!raw-loader!../../html/components/marketing/sections/contact-sections/simple_centered.html";
import html7 from "!!raw-loader!../../html/components/marketing/sections/contact-sections/with_testimonial.html";
import html8 from "!!raw-loader!../../html/components/marketing/sections/contact-sections/split_with_image.html";
// =============================== HTML as raw String ============================

const ComponentData = [
  {
    id: 1,
    component: base1,
    rawString_VUE: vue1,
    rawString_React: react1,
    rawString_HTML: html1,
    title: "centered",
  },
  {
    id: 2,
    component: base2,
    rawString_VUE: vue2,
    rawString_React: react2,
    rawString_HTML: html2,
    title: "side by side grid",
  },
  {
    id: 5,
    component: base5,
    rawString_VUE: vue5,
    rawString_React: react5,
    rawString_HTML: html5,
    title: "simple four column",
  },
  {
    id: 7,
    component: base7,
    rawString_VUE: vue7,
    rawString_React: react7,
    rawString_HTML: html7,
    title: "with testimonial",
  },
  {
    id: 8,
    component: base8,
    rawString_VUE: vue8,
    rawString_React: react8,
    rawString_HTML: html8,
    title: "split with image",
  },
];

const ContactSection = () => {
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
export default ContactSection;
