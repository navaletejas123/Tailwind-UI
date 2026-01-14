import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import base1 from "../../components/application-ui/feedback/alerts/with_description";
import base2 from "../../components/application-ui/feedback/alerts/with_list";
import base3 from "../../components/application-ui/feedback/alerts/with_actions";
import base4 from "../../components/application-ui/feedback/alerts/with_link_on_right";
import base5 from "../../components/application-ui/feedback/alerts/with_accent_border";
import base6 from "../../components/application-ui/feedback/alerts/with_dismiss_button";

// =============================== React as raw String ============================
import react1 from "!!raw-loader!../../components/application-ui/feedback/alerts/with_description";
import react2 from "!!raw-loader!../../components/application-ui/feedback/alerts/with_list";
import react3 from "!!raw-loader!../../components/application-ui/feedback/alerts/with_actions";
import react4 from "!!raw-loader!../../components/application-ui/feedback/alerts/with_link_on_right";
import react5 from "!!raw-loader!../../components/application-ui/feedback/alerts/with_accent_border";
import react6 from "!!raw-loader!../../components/application-ui/feedback/alerts/with_dismiss_button";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import vue1 from "!!raw-loader!../../vue/components/application-ui/feedback/alerts/with_description.vue";
import vue2 from "!!raw-loader!../../vue/components/application-ui/feedback/alerts/with_list.vue";
import vue3 from "!!raw-loader!../../vue/components/application-ui/feedback/alerts/with_actions.vue";
import vue4 from "!!raw-loader!../../vue/components/application-ui/feedback/alerts/with_link_on_right.vue";
import vue5 from "!!raw-loader!../../vue/components/application-ui/feedback/alerts/with_accent_border.vue";
import vue6 from "!!raw-loader!../../vue/components/application-ui/feedback/alerts/with_dismiss_button.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import html1 from "!!raw-loader!../../html/components/application-ui/feedback/alerts/with_description.html";
import html2 from "!!raw-loader!../../html/components/application-ui/feedback/alerts/with_list.html";
import html3 from "!!raw-loader!../../html/components/application-ui/feedback/alerts/with_actions.html";
import html4 from "!!raw-loader!../../html/components/application-ui/feedback/alerts/with_link_on_right.html";
import html5 from "!!raw-loader!../../html/components/application-ui/feedback/alerts/with_accent_border.html";
import html6 from "!!raw-loader!../../html/components/application-ui/feedback/alerts/with_dismiss_button.html";
// =============================== HTML as raw String ============================

const ComponentData = [
  {
    id: 1,
    component: base1,
    rawString_VUE: vue1,
    rawString_React: react1,
    rawString_HTML: html1,
    title: "with description",
  },
  {
    id: 2,
    component: base2,
    rawString_VUE: vue2,
    rawString_React: react2,
    rawString_HTML: html2,
    title: "with list",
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
    title: "with link on right",
  },
  {
    id: 5,
    component: base5,
    rawString_VUE: vue5,
    rawString_React: react5,
    rawString_HTML: html5,
    title: "with accent border",
  },
  {
    id: 6,
    component: base6,
    rawString_VUE: vue6,
    rawString_React: react6,
    rawString_HTML: html6,
    title: "with dismiss button",
  },
];

const Alerts = () => {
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
export default Alerts;
