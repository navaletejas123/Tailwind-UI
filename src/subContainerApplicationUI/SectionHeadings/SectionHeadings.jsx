import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import base1 from "../../components/application-ui/headings/section-headings/simple";
import base2 from "../../components/application-ui/headings/section-headings/with_description";
import base3 from "../../components/application-ui/headings/section-headings/with_actions";
import base4 from "../../components/application-ui/headings/section-headings/with_action";
import base5 from "../../components/application-ui/headings/section-headings/with_input_group";
import base6 from "../../components/application-ui/headings/section-headings/with_tabs";
import base7 from "../../components/application-ui/headings/section-headings/with_actions_and_tabs";
import base8 from "../../components/application-ui/headings/section-headings/with_inline_tabs";
import base9 from "../../components/application-ui/headings/section-headings/with_label";
import base10 from "../../components/application-ui/headings/section-headings/with_badge_and_dropdown";

// =============================== React as raw String ============================
import react1 from "!!raw-loader!../../components/application-ui/headings/section-headings/simple";
import react2 from "!!raw-loader!../../components/application-ui/headings/section-headings/with_description";
import react3 from "!!raw-loader!../../components/application-ui/headings/section-headings/with_actions";
import react4 from "!!raw-loader!../../components/application-ui/headings/section-headings/with_action";
import react5 from "!!raw-loader!../../components/application-ui/headings/section-headings/with_input_group";
import react6 from "!!raw-loader!../../components/application-ui/headings/section-headings/with_tabs";
import react7 from "!!raw-loader!../../components/application-ui/headings/section-headings/with_actions_and_tabs";
import react8 from "!!raw-loader!../../components/application-ui/headings/section-headings/with_inline_tabs";
import react9 from "!!raw-loader!../../components/application-ui/headings/section-headings/with_label";
import react10 from "!!raw-loader!../../components/application-ui/headings/section-headings/with_badge_and_dropdown";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import vue1 from "!!raw-loader!../../vue/components/application-ui/headings/section-headings/simple.vue";
import vue2 from "!!raw-loader!../../vue/components/application-ui/headings/section-headings/with_description.vue";
import vue3 from "!!raw-loader!../../vue/components/application-ui/headings/section-headings/with_actions.vue";
import vue4 from "!!raw-loader!../../vue/components/application-ui/headings/section-headings/with_action.vue";
import vue5 from "!!raw-loader!../../vue/components/application-ui/headings/section-headings/with_input_group.vue";
import vue6 from "!!raw-loader!../../vue/components/application-ui/headings/section-headings/with_tabs.vue";
import vue7 from "!!raw-loader!../../vue/components/application-ui/headings/section-headings/with_actions_and_tabs.vue";
import vue8 from "!!raw-loader!../../vue/components/application-ui/headings/section-headings/with_inline_tabs.vue";
import vue9 from "!!raw-loader!../../vue/components/application-ui/headings/section-headings/with_label.vue";
import vue10 from "!!raw-loader!../../vue/components/application-ui/headings/section-headings/with_badge_and_dropdown.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import html1 from "!!raw-loader!../../html/components/application-ui/headings/section-headings/simple.html";
import html2 from "!!raw-loader!../../html/components/application-ui/headings/section-headings/with_description.html";
import html3 from "!!raw-loader!../../html/components/application-ui/headings/section-headings/with_actions.html";
import html4 from "!!raw-loader!../../html/components/application-ui/headings/section-headings/with_action.html";
import html5 from "!!raw-loader!../../html/components/application-ui/headings/section-headings/with_input_group.html";
import html6 from "!!raw-loader!../../html/components/application-ui/headings/section-headings/with_tabs.html";
import html7 from "!!raw-loader!../../html/components/application-ui/headings/section-headings/with_actions_and_tabs.html";
import html8 from "!!raw-loader!../../html/components/application-ui/headings/section-headings/with_inline_tabs.html";
import html9 from "!!raw-loader!../../html/components/application-ui/headings/section-headings/with_label.html";
import html10 from "!!raw-loader!../../html/components/application-ui/headings/section-headings/with_badge_and_dropdown.html";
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
    title: "with description",
  },
  {
    id: 3,
    component: base3,
    rawString_VUE: vue3,
    rawString_React: react3,
    rawString_HTML: html3,
    title: "with actions",
  },
  {
    id: 4,
    component: base4,
    rawString_VUE: vue4,
    rawString_React: react4,
    rawString_HTML: html4,
    title: "with action",
  },
  {
    id: 5,
    component: base5,
    rawString_VUE: vue5,
    rawString_React: react5,
    rawString_HTML: html5,
    title: "with input group",
  },
  {
    id: 6,
    component: base6,
    rawString_VUE: vue6,
    rawString_React: react6,
    rawString_HTML: html6,
    title: "with tabs",
  },
  {
    id: 7,
    component: base7,
    rawString_VUE: vue7,
    rawString_React: react7,
    rawString_HTML: html7,
    title: "with actions and tabs",
  },
  {
    id: 8,
    component: base8,
    rawString_VUE: vue8,
    rawString_React: react8,
    rawString_HTML: html8,
    title: "with inline tabs",
  },
  {
    id: 9,
    component: base9,
    rawString_VUE: vue9,
    rawString_React: react9,
    rawString_HTML: html9,
    title: "with label",
  },
  {
    id: 10,
    component: base10,
    rawString_VUE: vue10,
    rawString_React: react10,
    rawString_HTML: html10,
    title: "with badge and dropdown",
  },
];

const SectionHeadings = () => {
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
export default SectionHeadings;
