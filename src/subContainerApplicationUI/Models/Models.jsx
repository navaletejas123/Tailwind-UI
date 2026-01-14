import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import base1 from "../../components/application-ui/overlays/modals/simple_with_gray_footer";
import base2 from "../../components/application-ui/overlays/modals/centered_with_single_action";
import base3 from "../../components/application-ui/overlays/modals/centered_with_wide_buttons";
import base4 from "../../components/application-ui/overlays/modals/simple_alert";
import base5 from "../../components/application-ui/overlays/modals/simple_with_dismiss_button";
import base6 from "../../components/application-ui/overlays/modals/simple_alert_with_left_aligned_buttons";

// =============================== React as raw String ============================
import react1 from "!!raw-loader!../../components/application-ui/overlays/modals/simple_with_gray_footer";
import react2 from "!!raw-loader!../../components/application-ui/overlays/modals/centered_with_single_action";
import react3 from "!!raw-loader!../../components/application-ui/overlays/modals/centered_with_wide_buttons";
import react4 from "!!raw-loader!../../components/application-ui/overlays/modals/simple_alert";
import react5 from "!!raw-loader!../../components/application-ui/overlays/modals/simple_with_dismiss_button";
import react6 from "!!raw-loader!../../components/application-ui/overlays/modals/simple_alert_with_left_aligned_buttons";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import vue1 from "!!raw-loader!../../vue/components/application-ui/overlays/modals/simple_with_gray_footer.vue";
import vue2 from "!!raw-loader!../../vue/components/application-ui/overlays/modals/centered_with_single_action.vue";
import vue3 from "!!raw-loader!../../vue/components/application-ui/overlays/modals/centered_with_wide_buttons.vue";
import vue4 from "!!raw-loader!../../vue/components/application-ui/overlays/modals/simple_alert.vue";
import vue5 from "!!raw-loader!../../vue/components/application-ui/overlays/modals/simple_with_dismiss_button.vue";
import vue6 from "!!raw-loader!../../vue/components/application-ui/overlays/modals/simple_alert_with_left_aligned_buttons.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import html1 from "!!raw-loader!../../html/components/application-ui/overlays/modals/simple_with_gray_footer.html";
import html2 from "!!raw-loader!../../html/components/application-ui/overlays/modals/centered_with_single_action.html";
import html3 from "!!raw-loader!../../html/components/application-ui/overlays/modals/centered_with_wide_buttons.html";
import html4 from "!!raw-loader!../../html/components/application-ui/overlays/modals/simple_alert.html";
import html5 from "!!raw-loader!../../html/components/application-ui/overlays/modals/simple_with_dismiss_button.html";
import html6 from "!!raw-loader!../../html/components/application-ui/overlays/modals/simple_alert_with_left_aligned_buttons.html";
// =============================== HTML as raw String ============================

const ComponentData = [
  {
    id: 1,
    component: base1,
    rawString_VUE: vue1,
    rawString_React: react1,
    rawString_HTML: html1,
    title: "simple with gray footer",
  },
  {
    id: 2,
    component: base2,
    rawString_VUE: vue2,
    rawString_React: react2,
    rawString_HTML: html2,
    title: "centered with single action",
  },
  {
    id: 3,
    component: base3,
    rawString_VUE: vue3,
    rawString_React: react3,
    rawString_HTML: html3,
    title: "centered with wide buttons",
  },
  {
    id: 4,
    component: base4,
    rawString_VUE: vue4,
    rawString_React: react4,
    rawString_HTML: html4,
    title: "simple alert",
  },
  {
    id: 5,
    component: base5,
    rawString_VUE: vue5,
    rawString_React: react5,
    rawString_HTML: html5,
    title: "simple with dismiss button",
  },
  {
    id: 6,
    component: base6,
    rawString_VUE: vue6,
    rawString_React: react6,
    rawString_HTML: html6,
    title: "simple alert with left-aligned buttons",
  },
];

const Models = () => {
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
export default Models;
