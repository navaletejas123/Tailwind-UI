import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import base1 from "../../components/application-ui/navigation/breadcrumbs/contained";
import base2 from "../../components/application-ui/navigation/breadcrumbs/full_width_bar";
import base3 from "../../components/application-ui/navigation/breadcrumbs/simple_with_chevrons";
import base4 from "../../components/application-ui/navigation/breadcrumbs/simple_with_slashes";

// =============================== React as raw String ============================
import react1 from "!!raw-loader!../../components/application-ui/navigation/breadcrumbs/contained";
import react2 from "!!raw-loader!../../components/application-ui/navigation/breadcrumbs/full_width_bar";
import react3 from "!!raw-loader!../../components/application-ui/navigation/breadcrumbs/simple_with_chevrons";
import react4 from "!!raw-loader!../../components/application-ui/navigation/breadcrumbs/simple_with_slashes";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import vue1 from "!!raw-loader!../../vue/components/application-ui/navigation/breadcrumbs/contained.vue";
import vue2 from "!!raw-loader!../../vue/components/application-ui/navigation/breadcrumbs/full_width_bar.vue";
import vue3 from "!!raw-loader!../../vue/components/application-ui/navigation/breadcrumbs/simple_with_chevrons.vue";
import vue4 from "!!raw-loader!../../vue/components/application-ui/navigation/breadcrumbs/simple_with_slashes.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import html1 from "!!raw-loader!../../html/components/application-ui/navigation/breadcrumbs/contained.html";
import html2 from "!!raw-loader!../../html/components/application-ui/navigation/breadcrumbs/full_width_bar.html";
import html3 from "!!raw-loader!../../html/components/application-ui/navigation/breadcrumbs/simple_with_chevrons.html";
import html4 from "!!raw-loader!../../html/components/application-ui/navigation/breadcrumbs/simple_with_slashes.html";
// =============================== HTML as raw String ============================

const ComponentData = [
  {
    id: 1,
    component: base1,
    rawString_VUE: vue1,
    rawString_React: react1,
    rawString_HTML: html1,
    title: "contained",
  },
  {
    id: 2,
    component: base2,
    rawString_VUE: vue2,
    rawString_React: react2,
    rawString_HTML: html2,
    title: "full width bar",
  },
  {
    id: 3,
    component: base3,
    rawString_VUE: vue3,
    rawString_React: react3,
    rawString_HTML: html3,
    title: "simple with chevrons",
  },
  {
    id: 4,
    component: base4,
    rawString_VUE: vue4,
    rawString_React: react4,
    rawString_HTML: html4,
    title: "simple with slashes",
  },
];

const Bredcrums = () => {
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
          />
        );
      })}
    </>
  );
};
export default Bredcrums;
