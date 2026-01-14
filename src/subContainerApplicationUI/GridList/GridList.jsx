import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import base1 from "../../components/application-ui/lists/grid-lists/contact_cards_with_small_portraits";
import base2 from "../../components/application-ui/lists/grid-lists/contact_cards";
import base3 from "../../components/application-ui/lists/grid-lists/simple_cards";
import base4 from "../../components/application-ui/lists/grid-lists/horizontal_link_cards";
import base5 from "../../components/application-ui/lists/grid-lists/actions_with_shared_borders";
import base6 from "../../components/application-ui/lists/grid-lists/images_with_details";
import base7 from "../../components/application-ui/lists/grid-lists/logos_cards_with_description_list";

// =============================== React as raw String ============================
import react1 from "!!raw-loader!../../components/application-ui/lists/grid-lists/contact_cards_with_small_portraits";
import react2 from "!!raw-loader!../../components/application-ui/lists/grid-lists/contact_cards";
import react3 from "!!raw-loader!../../components/application-ui/lists/grid-lists/simple_cards";
import react4 from "!!raw-loader!../../components/application-ui/lists/grid-lists/horizontal_link_cards";
import react5 from "!!raw-loader!../../components/application-ui/lists/grid-lists/actions_with_shared_borders";
import react6 from "!!raw-loader!../../components/application-ui/lists/grid-lists/images_with_details";
import react7 from "!!raw-loader!../../components/application-ui/lists/grid-lists/logos_cards_with_description_list";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import vue1 from "!!raw-loader!../../vue/components/application-ui/lists/grid-lists/contact_cards_with_small_portraits.vue";
import vue2 from "!!raw-loader!../../vue/components/application-ui/lists/grid-lists/contact_cards.vue";
import vue3 from "!!raw-loader!../../vue/components/application-ui/lists/grid-lists/simple_cards.vue";
import vue4 from "!!raw-loader!../../vue/components/application-ui/lists/grid-lists/horizontal_link_cards.vue";
import vue5 from "!!raw-loader!../../vue/components/application-ui/lists/grid-lists/actions_with_shared_borders.vue";
import vue6 from "!!raw-loader!../../vue/components/application-ui/lists/grid-lists/images_with_details.vue";
import vue7 from "!!raw-loader!../../vue/components/application-ui/lists/grid-lists/logos_cards_with_description_list.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import html1 from "!!raw-loader!../../html/components/application-ui/lists/grid-lists/contact_cards_with_small_portraits.html";
import html2 from "!!raw-loader!../../html/components/application-ui/lists/grid-lists/contact_cards.html";
import html3 from "!!raw-loader!../../html/components/application-ui/lists/grid-lists/simple_cards.html";
import html4 from "!!raw-loader!../../html/components/application-ui/lists/grid-lists/horizontal_link_cards.html";
import html5 from "!!raw-loader!../../html/components/application-ui/lists/grid-lists/actions_with_shared_borders.html";
import html6 from "!!raw-loader!../../html/components/application-ui/lists/grid-lists/images_with_details.html";
import html7 from "!!raw-loader!../../html/components/application-ui/lists/grid-lists/logos_cards_with_description_list.html";
// =============================== HTML as raw String ============================

const ComponentData = [
  {
    id: 1,
    component: base1,
    rawString_VUE: vue1,
    rawString_React: react1,
    rawString_HTML: html1,
    title: "contact cards with small portraits",
  },
  {
    id: 2,
    component: base2,
    rawString_VUE: vue2,
    rawString_React: react2,
    rawString_HTML: html2,
    title: "contact cards",
  },
  {
    id: 3,
    component: base3,
    rawString_VUE: vue3,
    rawString_React: react3,
    rawString_HTML: html3,
    title: "simple cards",
  },
  {
    id: 4,
    component: base4,
    rawString_VUE: vue4,
    rawString_React: react4,
    rawString_HTML: html4,
    title: "horizontal link cards",
  },
  {
    id: 5,
    component: base5,
    rawString_VUE: vue5,
    rawString_React: react5,
    rawString_HTML: html5,
    title: "actions with shared borders",
  },
  {
    id: 6,
    component: base6,
    rawString_VUE: vue6,
    rawString_React: react6,
    rawString_HTML: html6,
    title: "images with details",
  },
  {
    id: 7,
    component: base7,
    rawString_VUE: vue7,
    rawString_React: react7,
    rawString_HTML: html7,
    title: "logos cards with description list",
  },
];

const GridList = () => {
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
export default GridList;
