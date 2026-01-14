import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import base1 from "../../components/marketing/sections/testimonials/simple_centered";
import base2 from "../../components/marketing/sections/testimonials/with_large_avatar";
import base3 from "../../components/marketing/sections/testimonials/with_overlapping_image";
import base4 from "../../components/marketing/sections/testimonials/with_background_image";
import base5 from "../../components/marketing/sections/testimonials/side_by_side";
import base6 from "../../components/marketing/sections/testimonials/side_by_side_on_dark";
import base7 from "../../components/marketing/sections/testimonials/with_star_rating";
import base8 from "../../components/marketing/sections/testimonials/grid";
import base9 from "../../components/marketing/sections/testimonials/off_white_grid";

// =============================== React as raw String ============================
import react1 from "!!raw-loader!../../components/marketing/sections/testimonials/simple_centered";
import react2 from "!!raw-loader!../../components/marketing/sections/testimonials/with_large_avatar";
import react3 from "!!raw-loader!../../components/marketing/sections/testimonials/with_overlapping_image";
import react4 from "!!raw-loader!../../components/marketing/sections/testimonials/with_background_image";
import react5 from "!!raw-loader!../../components/marketing/sections/testimonials/side_by_side";
import react6 from "!!raw-loader!../../components/marketing/sections/testimonials/side_by_side_on_dark";
import react7 from "!!raw-loader!../../components/marketing/sections/testimonials/with_star_rating";
import react8 from "!!raw-loader!../../components/marketing/sections/testimonials/grid";
import react9 from "!!raw-loader!../../components/marketing/sections/testimonials/off_white_grid";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import vue1 from "!!raw-loader!../../vue/components/marketing/sections/testimonials/simple_centered.vue";
import vue2 from "!!raw-loader!../../vue/components/marketing/sections/testimonials/with_large_avatar.vue";
import vue3 from "!!raw-loader!../../vue/components/marketing/sections/testimonials/with_overlapping_image.vue";
import vue4 from "!!raw-loader!../../vue/components/marketing/sections/testimonials/with_background_image.vue";
import vue5 from "!!raw-loader!../../vue/components/marketing/sections/testimonials/side_by_side.vue";
import vue6 from "!!raw-loader!../../vue/components/marketing/sections/testimonials/side_by_side_on_dark.vue";
import vue7 from "!!raw-loader!../../vue/components/marketing/sections/testimonials/with_star_rating.vue";
import vue8 from "!!raw-loader!../../vue/components/marketing/sections/testimonials/grid.vue";
import vue9 from "!!raw-loader!../../vue/components/marketing/sections/testimonials/off_white_grid.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import html1 from "!!raw-loader!../../html/components/marketing/sections/testimonials/simple_centered.html";
import html2 from "!!raw-loader!../../html/components/marketing/sections/testimonials/with_large_avatar.html";
import html3 from "!!raw-loader!../../html/components/marketing/sections/testimonials/with_overlapping_image.html";
import html4 from "!!raw-loader!../../html/components/marketing/sections/testimonials/with_background_image.html";
import html5 from "!!raw-loader!../../html/components/marketing/sections/testimonials/side_by_side.html";
import html6 from "!!raw-loader!../../html/components/marketing/sections/testimonials/side_by_side_on_dark.html";
import html7 from "!!raw-loader!../../html/components/marketing/sections/testimonials/with_star_rating.html";
import html8 from "!!raw-loader!../../html/components/marketing/sections/testimonials/grid.html";
import html9 from "!!raw-loader!../../html/components/marketing/sections/testimonials/off_white_grid.html";
// =============================== HTML as raw String ============================

const ComponentData = [
  {
    id: 1,
    component: base1,
    rawString_VUE: vue1,
    rawString_React: react1,
    rawString_HTML: html1,
    title: "simple centered",
  },
  {
    id: 2,
    component: base2,
    rawString_VUE: vue2,
    rawString_React: react2,
    rawString_HTML: html2,
    title: "with large avatar",
  },
  {
    id: 3,
    component: base3,
    rawString_VUE: vue3,
    rawString_React: react3,
    rawString_HTML: html3,
    title: "with overlapping image",
  },
  {
    id: 4,
    component: base4,
    rawString_VUE: vue4,
    rawString_React: react4,
    rawString_HTML: html4,
    title: "with background image",
  },
  {
    id: 5,
    component: base5,
    rawString_VUE: vue5,
    rawString_React: react5,
    rawString_HTML: html5,
    title: "side by side",
  },
  {
    id: 6,
    component: base6,
    rawString_VUE: vue6,
    rawString_React: react6,
    rawString_HTML: html6,
    title: "side by side on dark",
  },
  {
    id: 7,
    component: base7,
    rawString_VUE: vue7,
    rawString_React: react7,
    rawString_HTML: html7,
    title: "with star rating",
  },
  {
    id: 8,
    component: base8,
    rawString_VUE: vue8,
    rawString_React: react8,
    rawString_HTML: html8,
    title: "grid",
  },
  {
    id: 9,
    component: base9,
    rawString_VUE: vue9,
    rawString_React: react9,
    rawString_HTML: html9,
    title: "off white grid",
  },
];

const Testimonials = () => {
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
export default Testimonials;
