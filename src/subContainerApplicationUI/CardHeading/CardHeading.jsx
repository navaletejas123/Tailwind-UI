import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import base1 from "../../components/application-ui/headings/card-headings/simple";
import base2 from "../../components/application-ui/headings/card-headings/with_action";
import base3 from "../../components/application-ui/headings/card-headings/with_avatar_and_actions";
import base4 from "../../components/application-ui/headings/card-headings/with_description_and_action";
import base5 from "../../components/application-ui/headings/card-headings/with_description";
import base6 from "../../components/application-ui/headings/card-headings/with_avatar__meta__and_dropdown";

// =============================== React as raw String ============================
import react1 from "!!raw-loader!../../components/application-ui/headings/card-headings/simple";
import react2 from "!!raw-loader!../../components/application-ui/headings/card-headings/with_action";
import react3 from "!!raw-loader!../../components/application-ui/headings/card-headings/with_avatar_and_actions";
import react4 from "!!raw-loader!../../components/application-ui/headings/card-headings/with_description_and_action";
import react5 from "!!raw-loader!../../components/application-ui/headings/card-headings/with_description";
import react6 from "!!raw-loader!../../components/application-ui/headings/card-headings/with_avatar__meta__and_dropdown";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import vue1 from "!!raw-loader!../../vue/components/application-ui/headings/card-headings/simple.vue";
import vue2 from "!!raw-loader!../../vue/components/application-ui/headings/card-headings/with_action.vue";
import vue3 from "!!raw-loader!../../vue/components/application-ui/headings/card-headings/with_avatar_and_actions.vue";
import vue4 from "!!raw-loader!../../vue/components/application-ui/headings/card-headings/with_description_and_action.vue";
import vue5 from "!!raw-loader!../../vue/components/application-ui/headings/card-headings/with_description.vue";
import vue6 from "!!raw-loader!../../vue/components/application-ui/headings/card-headings/with_avatar__meta__and_dropdown.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import html1 from "!!raw-loader!../../html/components/application-ui/headings/card-headings/simple.html";
import html2 from "!!raw-loader!../../html/components/application-ui/headings/card-headings/with_action.html";
import html3 from "!!raw-loader!../../html/components/application-ui/headings/card-headings/with_avatar_and_actions.html";
import html4 from "!!raw-loader!../../html/components/application-ui/headings/card-headings/with_description_and_action.html";
import html5 from "!!raw-loader!../../html/components/application-ui/headings/card-headings/with_description.html";
import html6 from "!!raw-loader!../../html/components/application-ui/headings/card-headings/with_avatar__meta__and_dropdown.html";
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
    title: "with action",
  },
  {
    id: 3,
    component: base3,
    rawString_VUE: vue3,
    rawString_React: react3,
    rawString_HTML: html3,
    title: "with avatar and actions",
  },
  {
    id: 4,
    component: base4,
    rawString_VUE: vue4,
    rawString_React: react4,
    rawString_HTML: html4,
    title: "with description and action",
  },
  {
    id: 5,
    component: base5,
    rawString_VUE: vue5,
    rawString_React: react5,
    rawString_HTML: html5,
    title: "with description",
  },
  {
    id: 6,
    component: base6,
    rawString_VUE: vue6,
    rawString_React: react6,
    rawString_HTML: html6,
    title: "with avatar, meta, and dropdown",
  },
];

const CardHeading = () => {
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
export default CardHeading;
