import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import base1 from "../../components/application-ui/application-shells/sidebar/brand_sidebar_with_header";
import base2 from "../../components/application-ui/application-shells/sidebar/dark_sidebar_with_header";
import base3 from "../../components/application-ui/application-shells/sidebar/light_sidebar_with_header";
import base4 from "../../components/application-ui/application-shells/sidebar/brand_sidebar";
import base5 from "../../components/application-ui/application-shells/sidebar/dark_sidebar";
import base6 from "../../components/application-ui/application-shells/sidebar/light_sidebar_with_constrained_content_area";
import base7 from "../../components/application-ui/application-shells/sidebar/light_sidebar_with_off_white_background";
import base8 from "../../components/application-ui/application-shells/sidebar/light_sidebar";

// =============================== React as raw String ============================
import react1 from "!!raw-loader!../../components/application-ui/application-shells/sidebar/brand_sidebar_with_header";
import react2 from "!!raw-loader!../../components/application-ui/application-shells/sidebar/dark_sidebar_with_header";
import react3 from "!!raw-loader!../../components/application-ui/application-shells/sidebar/light_sidebar_with_header";
import react4 from "!!raw-loader!../../components/application-ui/application-shells/sidebar/brand_sidebar";
import react5 from "!!raw-loader!../../components/application-ui/application-shells/sidebar/dark_sidebar";
import react6 from "!!raw-loader!../../components/application-ui/application-shells/sidebar/light_sidebar_with_constrained_content_area";
import react7 from "!!raw-loader!../../components/application-ui/application-shells/sidebar/light_sidebar_with_off_white_background";
import react8 from "!!raw-loader!../../components/application-ui/application-shells/sidebar/light_sidebar";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import vue1 from "!!raw-loader!../../vue/components/application-ui/application-shells/sidebar/brand_sidebar_with_header.vue";
import vue2 from "!!raw-loader!../../vue/components/application-ui/application-shells/sidebar/dark_sidebar_with_header.vue";
import vue3 from "!!raw-loader!../../vue/components/application-ui/application-shells/sidebar/light_sidebar_with_header.vue";
import vue4 from "!!raw-loader!../../vue/components/application-ui/application-shells/sidebar/brand_sidebar.vue";
import vue5 from "!!raw-loader!../../vue/components/application-ui/application-shells/sidebar/dark_sidebar.vue";
import vue6 from "!!raw-loader!../../vue/components/application-ui/application-shells/sidebar/light_sidebar_with_constrained_content_area.vue";
import vue7 from "!!raw-loader!../../vue/components/application-ui/application-shells/sidebar/light_sidebar_with_off_white_background.vue";
import vue8 from "!!raw-loader!../../vue/components/application-ui/application-shells/sidebar/light_sidebar.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import html1 from "!!raw-loader!../../html/components/application-ui/application-shells/sidebar/brand_sidebar_with_header.html";
import html2 from "!!raw-loader!../../html/components/application-ui/application-shells/sidebar/dark_sidebar_with_header.html";
import html3 from "!!raw-loader!../../html/components/application-ui/application-shells/sidebar/light_sidebar_with_header.html";
import html4 from "!!raw-loader!../../html/components/application-ui/application-shells/sidebar/brand_sidebar.html";
import html5 from "!!raw-loader!../../html/components/application-ui/application-shells/sidebar/dark_sidebar.html";
import html6 from "!!raw-loader!../../html/components/application-ui/application-shells/sidebar/light_sidebar_with_constrained_content_area.html";
import html7 from "!!raw-loader!../../html/components/application-ui/application-shells/sidebar/light_sidebar_with_off_white_background.html";
import html8 from "!!raw-loader!../../html/components/application-ui/application-shells/sidebar/light_sidebar.html";
// =============================== HTML as raw String ============================

const ComponentData = [
  {
    id: 1,
    component: base1,
    rawString_VUE: vue1,
    rawString_React: react1,
    rawString_HTML: html1,
    title: "brand sidebar with header",
  },
  {
    id: 2,
    component: base2,
    rawString_VUE: vue2,
    rawString_React: react2,
    rawString_HTML: html2,
    title: "dark sidebar with header",
  },
  {
    id: 3,
    component: base3,
    rawString_VUE: vue3,
    rawString_React: react3,
    rawString_HTML: html3,
    title: "light sidebar with header",
  },
  {
    id: 4,
    component: base4,
    rawString_VUE: vue4,
    rawString_React: react4,
    rawString_HTML: html4,
    title: "brand sidebar",
  },
  {
    id: 5,
    component: base5,
    rawString_VUE: vue5,
    rawString_React: react5,
    rawString_HTML: html5,
    title: "dark sidebar",
  },
  {
    id: 6,
    component: base6,
    rawString_VUE: vue6,
    rawString_React: react6,
    rawString_HTML: html6,
    title: "light sidebar with constrained content area",
  },
  {
    id: 7,
    component: base7,
    rawString_VUE: vue7,
    rawString_React: react7,
    rawString_HTML: html7,
    title: "light sidebar with off-white background",
  },
  {
    id: 8,
    component: base8,
    rawString_VUE: vue8,
    rawString_React: react8,
    rawString_HTML: html8,
    title: "light sidebar",
  },
];

const SidebarLayouts = () => {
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
            height={`100vh`}
          />
        );
      })}
    </>
  );
};
export default SidebarLayouts;
