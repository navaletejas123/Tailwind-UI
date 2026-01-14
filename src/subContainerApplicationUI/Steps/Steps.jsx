import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import base1 from "../../components/application-ui/navigation/steps/simple";
import base2 from "../../components/application-ui/navigation/steps/panels";
import base3 from "../../components/application-ui/navigation/steps/bullets";
import base4 from "../../components/application-ui/navigation/steps/panels_with_border";
import base5 from "../../components/application-ui/navigation/steps/circles";
import base6 from "../../components/application-ui/navigation/steps/bullets_and_text";
import base7 from "../../components/application-ui/navigation/steps/circles_with_text";
import base8 from "../../components/application-ui/navigation/steps/progress_bar";

// =============================== React as raw String ============================
import react1 from "!!raw-loader!../../components/application-ui/navigation/steps/simple";
import react2 from "!!raw-loader!../../components/application-ui/navigation/steps/panels";
import react3 from "!!raw-loader!../../components/application-ui/navigation/steps/bullets";
import react4 from "!!raw-loader!../../components/application-ui/navigation/steps/panels_with_border";
import react5 from "!!raw-loader!../../components/application-ui/navigation/steps/circles";
import react6 from "!!raw-loader!../../components/application-ui/navigation/steps/bullets_and_text";
import react7 from "!!raw-loader!../../components/application-ui/navigation/steps/circles_with_text";
import react8 from "!!raw-loader!../../components/application-ui/navigation/steps/progress_bar";

// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import vue1 from "!!raw-loader!../../vue/components/application-ui/navigation/steps/simple.vue";
import vue2 from "!!raw-loader!../../vue/components/application-ui/navigation/steps/panels.vue";
import vue3 from "!!raw-loader!../../vue/components/application-ui/navigation/steps/bullets.vue";
import vue4 from "!!raw-loader!../../vue/components/application-ui/navigation/steps/panels_with_border.vue";
import vue5 from "!!raw-loader!../../vue/components/application-ui/navigation/steps/circles.vue";
import vue6 from "!!raw-loader!../../vue/components/application-ui/navigation/steps/bullets_and_text.vue";
import vue7 from "!!raw-loader!../../vue/components/application-ui/navigation/steps/circles_with_text.vue";
import vue8 from "!!raw-loader!../../vue/components/application-ui/navigation/steps/progress_bar.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import html1 from "!!raw-loader!../../html/components/application-ui/navigation/steps/simple.html";
import html2 from "!!raw-loader!../../html/components/application-ui/navigation/steps/panels.html";
import html3 from "!!raw-loader!../../html/components/application-ui/navigation/steps/bullets.html";
import html4 from "!!raw-loader!../../html/components/application-ui/navigation/steps/panels_with_border.html";
import html5 from "!!raw-loader!../../html/components/application-ui/navigation/steps/circles.html";
import html6 from "!!raw-loader!../../html/components/application-ui/navigation/steps/bullets_and_text.html";
import html7 from "!!raw-loader!../../html/components/application-ui/navigation/steps/circles_with_text.html";
import html8 from "!!raw-loader!../../html/components/application-ui/navigation/steps/progress_bar.html";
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
    title: "panels",
  },
  {
    id: 3,
    component: base3,
    rawString_VUE: vue3,
    rawString_React: react3,
    rawString_HTML: html3,
    title: "bullets",
  },
  {
    id: 4,
    component: base4,
    rawString_VUE: vue4,
    rawString_React: react4,
    rawString_HTML: html4,
    title: "panels with border",
  },
  {
    id: 5,
    component: base5,
    rawString_VUE: vue5,
    rawString_React: react5,
    rawString_HTML: html5,
    title: "circles",
  },
  {
    id: 6,
    component: base6,
    rawString_VUE: vue6,
    rawString_React: react6,
    rawString_HTML: html6,
    title: "bullets and text",
  },
  {
    id: 7,
    component: base7,
    rawString_VUE: vue7,
    rawString_React: react7,
    rawString_HTML: html7,
    title: "circles with text",
  },
  {
    id: 8,
    component: base8,
    rawString_VUE: vue8,
    rawString_React: react8,
    rawString_HTML: html8,
    title: "progress bar",
  },
];

const Steps = () => {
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
export default Steps;
