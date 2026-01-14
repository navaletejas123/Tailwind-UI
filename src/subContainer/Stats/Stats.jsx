import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import base1 from "../../components/marketing/sections/stats-sections/simple";
import base2 from "../../components/marketing/sections/stats-sections/simple_on_dark";
import base3 from "../../components/marketing/sections/stats-sections/simple_grid";
import base4 from "../../components/marketing/sections/stats-sections/simple_grid_on_dark";
import base5 from "../../components/marketing/sections/stats-sections/with_background_image";
import base6 from "../../components/marketing/sections/stats-sections/split_with_image";
import base7 from "../../components/marketing/sections/stats-sections/timeline";
import base8 from "../../components/marketing/sections/stats-sections/stepped";
import base9 from "../../components/marketing/sections/stats-sections/with_two_column_description_on_dark";
import base10 from "../../components/marketing/sections/stats-sections/with_description";

// =============================== React as raw String ============================
import react1 from "!!raw-loader!../../components/marketing/sections/stats-sections/simple";
import react2 from "!!raw-loader!../../components/marketing/sections/stats-sections/simple_on_dark";
import react3 from "!!raw-loader!../../components/marketing/sections/stats-sections/simple_grid";
import react4 from "!!raw-loader!../../components/marketing/sections/stats-sections/simple_grid_on_dark";
import react5 from "!!raw-loader!../../components/marketing/sections/stats-sections/with_background_image";
import react6 from "!!raw-loader!../../components/marketing/sections/stats-sections/split_with_image";
import react7 from "!!raw-loader!../../components/marketing/sections/stats-sections/timeline";
import react8 from "!!raw-loader!../../components/marketing/sections/stats-sections/stepped";
import react9 from "!!raw-loader!../../components/marketing/sections/stats-sections/with_two_column_description_on_dark";
import react10 from "!!raw-loader!../../components/marketing/sections/stats-sections/with_description";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import vue1 from "!!raw-loader!../../vue/components/marketing/sections/stats-sections/simple.vue";
import vue2 from "!!raw-loader!../../vue/components/marketing/sections/stats-sections/simple_on_dark.vue";
import vue3 from "!!raw-loader!../../vue/components/marketing/sections/stats-sections/simple_grid.vue";
import vue4 from "!!raw-loader!../../vue/components/marketing/sections/stats-sections/simple_grid_on_dark.vue";
import vue5 from "!!raw-loader!../../vue/components/marketing/sections/stats-sections/with_background_image.vue";
import vue6 from "!!raw-loader!../../vue/components/marketing/sections/stats-sections/split_with_image.vue";
import vue7 from "!!raw-loader!../../vue/components/marketing/sections/stats-sections/timeline.vue";
import vue8 from "!!raw-loader!../../vue/components/marketing/sections/stats-sections/stepped.vue";
import vue9 from "!!raw-loader!../../vue/components/marketing/sections/stats-sections/with_two_column_description_on_dark.vue";
import vue10 from "!!raw-loader!../../vue/components/marketing/sections/stats-sections/with_description.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import html1 from "!!raw-loader!../../html/components/marketing/sections/stats-sections/simple.html";
import html2 from "!!raw-loader!../../html/components/marketing/sections/stats-sections/simple_on_dark.html";
import html3 from "!!raw-loader!../../html/components/marketing/sections/stats-sections/simple_grid.html";
import html4 from "!!raw-loader!../../html/components/marketing/sections/stats-sections/simple_grid_on_dark.html";
import html5 from "!!raw-loader!../../html/components/marketing/sections/stats-sections/with_background_image.html";
import html6 from "!!raw-loader!../../html/components/marketing/sections/stats-sections/split_with_image.html";
import html7 from "!!raw-loader!../../html/components/marketing/sections/stats-sections/timeline.html";
import html8 from "!!raw-loader!../../html/components/marketing/sections/stats-sections/stepped.html";
import html9 from "!!raw-loader!../../html/components/marketing/sections/stats-sections/with_two_column_description_on_dark.html";
import html10 from "!!raw-loader!../../html/components/marketing/sections/stats-sections/with_description.html";
// =============================== HTML as raw String ============================

const ComponentData = [
  {
    id: 1,
    component: base1,
    rawString_VUE: vue1,
    rawString_React: react1,
    rawString_HTML: html1,
    title: "simple",
  },
  {
    id: 2,
    component: base2,
    rawString_VUE: vue2,
    rawString_React: react2,
    rawString_HTML: html2,
    title: "simple on dark",
  },
  {
    id: 3,
    component: base3,
    rawString_VUE: vue3,
    rawString_React: react3,
    rawString_HTML: html3,
    title: "simple grid",
  },
  {
    id: 4,
    component: base4,
    rawString_VUE: vue4,
    rawString_React: react4,
    rawString_HTML: html4,
    title: "simple grid on dark",
  },
  {
    id: 5,
    component: base5,
    rawString_VUE: vue5,
    rawString_React: react5,
    rawString_HTML: html5,
    title: "with background image",
  },
  {
    id: 6,
    component: base6,
    rawString_VUE: vue6,
    rawString_React: react6,
    rawString_HTML: html6,
    title: "split with image",
  },
  {
    id: 7,
    component: base7,
    rawString_VUE: vue7,
    rawString_React: react7,
    rawString_HTML: html7,
    title: "timeline",
  },
  {
    id: 8,
    component: base8,
    rawString_VUE: vue8,
    rawString_React: react8,
    rawString_HTML: html8,
    title: "stepped",
  },
  {
    id: 9,
    component: base9,
    rawString_VUE: vue9,
    rawString_React: react9,
    rawString_HTML: html9,
    title: "with two column description on dark",
  },
  {
    id: 10,
    component: base10,
    rawString_VUE: vue10,
    rawString_React: react10,
    rawString_HTML: html10,
    title: "with description",
  },
];

const Stats = () => {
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
export default Stats;
