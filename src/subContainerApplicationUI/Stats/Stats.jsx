import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import base1 from "../../components/application-ui/data-display/stats/with_trending";
import base2 from "../../components/application-ui/data-display/stats/simple_on_dark";
import base3 from "../../components/application-ui/data-display/stats/simple_in_cards";
import base4 from "../../components/application-ui/data-display/stats/with_brand_icon";
import base5 from "../../components/application-ui/data-display/stats/with_shared_borders";

// =============================== React as raw String ============================
import react1 from "!!raw-loader!../../components/application-ui/data-display/stats/with_trending";
import react2 from "!!raw-loader!../../components/application-ui/data-display/stats/simple_on_dark";
import react3 from "!!raw-loader!../../components/application-ui/data-display/stats/simple_in_cards";
import react4 from "!!raw-loader!../../components/application-ui/data-display/stats/with_brand_icon";
import react5 from "!!raw-loader!../../components/application-ui/data-display/stats/with_shared_borders";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import vue1 from "!!raw-loader!../../vue/components/application-ui/data-display/stats/with_trending.vue";
import vue2 from "!!raw-loader!../../vue/components/application-ui/data-display/stats/simple_on_dark.vue";
import vue3 from "!!raw-loader!../../vue/components/application-ui/data-display/stats/simple_in_cards.vue";
import vue4 from "!!raw-loader!../../vue/components/application-ui/data-display/stats/with_brand_icon.vue";
import vue5 from "!!raw-loader!../../vue/components/application-ui/data-display/stats/with_shared_borders.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import html1 from "!!raw-loader!../../html/components/application-ui/data-display/stats/with_trending.html";
import html2 from "!!raw-loader!../../html/components/application-ui/data-display/stats/simple_on_dark.html";
import html3 from "!!raw-loader!../../html/components/application-ui/data-display/stats/simple_in_cards.html";
import html4 from "!!raw-loader!../../html/components/application-ui/data-display/stats/with_brand_icon.html";
import html5 from "!!raw-loader!../../html/components/application-ui/data-display/stats/with_shared_borders.html";
// =============================== HTML as raw String ============================

const ComponentData = [
  {
    id: 1,
    component: base1,
    rawString_VUE: vue1,
    rawString_React: react1,
    rawString_HTML: html1,
    title: "with trending",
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
    title: "simple in cards",
  },
  {
    id: 4,
    component: base4,
    rawString_VUE: vue4,
    rawString_React: react4,
    rawString_HTML: html4,
    title: "with brand icon",
  },
  {
    id: 5,
    component: base5,
    rawString_VUE: vue5,
    rawString_React: react5,
    rawString_HTML: html5,
    title: "with shared borders",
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
