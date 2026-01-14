import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import base1 from "../../components/application-ui/application-shells/stacked/dark_nav_with_white_page_header";
import base2 from "../../components/application-ui/application-shells/stacked/light_nav_with_bottom_border";
import base3 from "../../components/application-ui/application-shells/stacked/light_nav_on_gray_background";
import base4 from "../../components/application-ui/application-shells/stacked/branded_nav_with_compact_white_page_header";
import base5 from "../../components/application-ui/application-shells/stacked/dark_nav_with_overlap";
// import base6 from "../../components/application-ui/application-shells/stacked/brand_nav_with_overlap";
import base7 from "../../components/application-ui/application-shells/stacked/branded_nav_with_white_page_header";
import base8 from "../../components/application-ui/application-shells/stacked/dark_nav_with_compact_white_page_header";
import base9 from "../../components/application-ui/application-shells/stacked/two_row_navigation_with_overlap";

// =============================== React as raw String ============================
import react1 from "!!raw-loader!../../components/application-ui/application-shells/stacked/dark_nav_with_white_page_header";
import react2 from "!!raw-loader!../../components/application-ui/application-shells/stacked/light_nav_with_bottom_border";
import react3 from "!!raw-loader!../../components/application-ui/application-shells/stacked/light_nav_on_gray_background";
import react4 from "!!raw-loader!../../components/application-ui/application-shells/stacked/branded_nav_with_compact_white_page_header";
import react5 from "!!raw-loader!../../components/application-ui/application-shells/stacked/dark_nav_with_overlap";
// import react6 from "!!raw-loader!../../components/application-ui/application-shells/stacked/brand_nav_with_overlap";
import react7 from "!!raw-loader!../../components/application-ui/application-shells/stacked/branded_nav_with_white_page_header";
import react8 from "!!raw-loader!../../components/application-ui/application-shells/stacked/dark_nav_with_compact_white_page_header";
import react9 from "!!raw-loader!../../components/application-ui/application-shells/stacked/two_row_navigation_with_overlap";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import vue1 from "!!raw-loader!../../vue/components/application-ui/application-shells/stacked/dark_nav_with_white_page_header.vue";
import vue2 from "!!raw-loader!../../vue/components/application-ui/application-shells/stacked/light_nav_with_bottom_border.vue";
import vue3 from "!!raw-loader!../../vue/components/application-ui/application-shells/stacked/light_nav_on_gray_background.vue";
import vue4 from "!!raw-loader!../../vue/components/application-ui/application-shells/stacked/branded_nav_with_compact_white_page_header.vue";
import vue5 from "!!raw-loader!../../vue/components/application-ui/application-shells/stacked/dark_nav_with_overlap.vue";
// import vue6 from "!!raw-loader!../../vue/components/application-ui/application-shells/stacked/brand_nav_with_overlap.vue";
import vue7 from "!!raw-loader!../../vue/components/application-ui/application-shells/stacked/branded_nav_with_white_page_header.vue";
import vue8 from "!!raw-loader!../../vue/components/application-ui/application-shells/stacked/dark_nav_with_compact_white_page_header.vue";
import vue9 from "!!raw-loader!../../vue/components/application-ui/application-shells/stacked/two_row_navigation_with_overlap.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import html1 from "!!raw-loader!../../html/components/application-ui/application-shells/stacked/dark_nav_with_white_page_header.html";
import html2 from "!!raw-loader!../../html/components/application-ui/application-shells/stacked/light_nav_with_bottom_border.html";
import html3 from "!!raw-loader!../../html/components/application-ui/application-shells/stacked/light_nav_on_gray_background.html";
import html4 from "!!raw-loader!../../html/components/application-ui/application-shells/stacked/branded_nav_with_compact_white_page_header.html";
import html5 from "!!raw-loader!../../html/components/application-ui/application-shells/stacked/dark_nav_with_overlap.html";
// import html6 from "!!raw-loader!../../html/components/application-ui/application-shells/stacked/brand_nav_with_overlap.html";
import html7 from "!!raw-loader!../../html/components/application-ui/application-shells/stacked/branded_nav_with_white_page_header.html";
import html8 from "!!raw-loader!../../html/components/application-ui/application-shells/stacked/dark_nav_with_compact_white_page_header.html";
import html9 from "!!raw-loader!../../html/components/application-ui/application-shells/stacked/two_row_navigation_with_overlap.html";
// =============================== HTML as raw String ============================

const ComponentData = [
  {
    id: 1,
    component: base1,
    rawString_VUE: vue1,
    rawString_React: react1,
    rawString_HTML: html1,
    title: "dark nav with white page header",
  },
  {
    id: 2,
    component: base2,
    rawString_VUE: vue2,
    rawString_React: react2,
    rawString_HTML: html2,
    title: "light nav with bottom border",
  },
  {
    id: 3,
    component: base3,
    rawString_VUE: vue3,
    rawString_React: react3,
    rawString_HTML: html3,
    title: "light nav on gray background",
  },
  {
    id: 4,
    component: base4,
    rawString_VUE: vue4,
    rawString_React: react4,
    rawString_HTML: html4,
    title: "branded nav with compact white page header",
  },
  {
    id: 5,
    component: base5,
    rawString_VUE: vue5,
    rawString_React: react5,
    rawString_HTML: html5,
    title: "dark nav with overlap",
  },
  // {
  //   id: 6,
  //   component: base6,
  //   rawString_VUE: vue6,
  //   rawString_React: react6,
  //   rawString_HTML: html6,
  //   title: "brand nav with overlap",
  // },
  {
    id: 7,
    component: base7,
    rawString_VUE: vue7,
    rawString_React: react7,
    rawString_HTML: html7,
    title: "branded nav with white page header",
  },
  {
    id: 8,
    component: base8,
    rawString_VUE: vue8,
    rawString_React: react8,
    rawString_HTML: html8,
    title: "dark nav with compact white page header",
  },
  {
    id: 9,
    component: base9,
    rawString_VUE: vue9,
    rawString_React: react9,
    rawString_HTML: html9,
    title: "two-row navigation with overlap",
  },
];

const StackedLayouts = () => {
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
export default StackedLayouts;
