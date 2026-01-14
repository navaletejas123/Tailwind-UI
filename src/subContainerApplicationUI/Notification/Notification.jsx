import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import base1 from "../../components/application-ui/overlays/notifications/simple";
import base2 from "../../components/application-ui/overlays/notifications/condensed";
import base3 from "../../components/application-ui/overlays/notifications/with_actions_below";
import base4 from "../../components/application-ui/overlays/notifications/with_avatar";
import base5 from "../../components/application-ui/overlays/notifications/with_split_buttons";
import base6 from "../../components/application-ui/overlays/notifications/with_buttons_below";

// =============================== React as raw String ============================
import react1 from "!!raw-loader!../../components/application-ui/overlays/notifications/simple";
import react2 from "!!raw-loader!../../components/application-ui/overlays/notifications/condensed";
import react3 from "!!raw-loader!../../components/application-ui/overlays/notifications/with_actions_below";
import react4 from "!!raw-loader!../../components/application-ui/overlays/notifications/with_avatar";
import react5 from "!!raw-loader!../../components/application-ui/overlays/notifications/with_split_buttons";
import react6 from "!!raw-loader!../../components/application-ui/overlays/notifications/with_buttons_below";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import vue1 from "!!raw-loader!../../vue/components/application-ui/overlays/notifications/simple.vue";
import vue2 from "!!raw-loader!../../vue/components/application-ui/overlays/notifications/condensed.vue";
import vue3 from "!!raw-loader!../../vue/components/application-ui/overlays/notifications/with_actions_below.vue";
import vue4 from "!!raw-loader!../../vue/components/application-ui/overlays/notifications/with_avatar.vue";
import vue5 from "!!raw-loader!../../vue/components/application-ui/overlays/notifications/with_split_buttons.vue";
import vue6 from "!!raw-loader!../../vue/components/application-ui/overlays/notifications/with_buttons_below.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import html1 from "!!raw-loader!../../html/components/application-ui/overlays/notifications/simple.html";
import html2 from "!!raw-loader!../../html/components/application-ui/overlays/notifications/condensed.html";
import html3 from "!!raw-loader!../../html/components/application-ui/overlays/notifications/with_actions_below.html";
import html4 from "!!raw-loader!../../html/components/application-ui/overlays/notifications/with_avatar.html";
import html5 from "!!raw-loader!../../html/components/application-ui/overlays/notifications/with_split_buttons.html";
import html6 from "!!raw-loader!../../html/components/application-ui/overlays/notifications/with_buttons_below.html";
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
    title: "condensed",
  },
  {
    id: 3,
    component: base3,
    rawString_VUE: vue3,
    rawString_React: react3,
    rawString_HTML: html3,
    title: "with actions below",
  },
  {
    id: 4,
    component: base4,
    rawString_VUE: vue4,
    rawString_React: react4,
    rawString_HTML: html4,
    title: "with avatar",
  },
  {
    id: 5,
    component: base5,
    rawString_VUE: vue5,
    rawString_React: react5,
    rawString_HTML: html5,
    title: "with split buttons",
  },
  {
    id: 6,
    component: base6,
    rawString_VUE: vue6,
    rawString_React: react6,
    rawString_HTML: html6,
    title: "with buttons below",
  },
];

const Notification = () => {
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
export default Notification;
