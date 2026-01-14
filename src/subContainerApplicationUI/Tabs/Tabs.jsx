import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import base1 from "../../components/application-ui/navigation/tabs/tabs_with_underline";
import base2 from "../../components/application-ui/navigation/tabs/tabs_with_underline_and_icons";
import base3 from "../../components/application-ui/navigation/tabs/tabs_in_pills";
import base4 from "../../components/application-ui/navigation/tabs/tabs_in_pills_on_gray";
import base5 from "../../components/application-ui/navigation/tabs/tabs_in_pills_with_brand_color";
import base6 from "../../components/application-ui/navigation/tabs/full_width_tabs_with_underline";
import base7 from "../../components/application-ui/navigation/tabs/bar_with_underline";
import base8 from "../../components/application-ui/navigation/tabs/tabs_with_underline_and_badges";
import base9 from "../../components/application-ui/navigation/tabs/simple_on_dark";

// =============================== React as raw String ============================
import react1 from "!!raw-loader!../../components/application-ui/navigation/tabs/tabs_with_underline";
import react2 from "!!raw-loader!../../components/application-ui/navigation/tabs/tabs_with_underline_and_icons";
import react3 from "!!raw-loader!../../components/application-ui/navigation/tabs/tabs_in_pills";
import react4 from "!!raw-loader!../../components/application-ui/navigation/tabs/tabs_in_pills_on_gray";
import react5 from "!!raw-loader!../../components/application-ui/navigation/tabs/tabs_in_pills_with_brand_color";
import react6 from "!!raw-loader!../../components/application-ui/navigation/tabs/full_width_tabs_with_underline";
import react7 from "!!raw-loader!../../components/application-ui/navigation/tabs/bar_with_underline";
import react8 from "!!raw-loader!../../components/application-ui/navigation/tabs/tabs_with_underline_and_badges";
import react9 from "!!raw-loader!../../components/application-ui/navigation/tabs/simple_on_dark";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import vue1 from "!!raw-loader!../../vue/components/application-ui/navigation/tabs/tabs_with_underline.vue";
import vue2 from "!!raw-loader!../../vue/components/application-ui/navigation/tabs/tabs_with_underline_and_icons.vue";
import vue3 from "!!raw-loader!../../vue/components/application-ui/navigation/tabs/tabs_in_pills.vue";
import vue4 from "!!raw-loader!../../vue/components/application-ui/navigation/tabs/tabs_in_pills_on_gray.vue";
import vue5 from "!!raw-loader!../../vue/components/application-ui/navigation/tabs/tabs_in_pills_with_brand_color.vue";
import vue6 from "!!raw-loader!../../vue/components/application-ui/navigation/tabs/full_width_tabs_with_underline.vue";
import vue7 from "!!raw-loader!../../vue/components/application-ui/navigation/tabs/bar_with_underline.vue";
import vue8 from "!!raw-loader!../../vue/components/application-ui/navigation/tabs/tabs_with_underline_and_badges.vue";
import vue9 from "!!raw-loader!../../vue/components/application-ui/navigation/tabs/simple_on_dark.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import html1 from "!!raw-loader!../../html/components/application-ui/navigation/tabs/tabs_with_underline.html";
import html2 from "!!raw-loader!../../html/components/application-ui/navigation/tabs/tabs_with_underline_and_icons.html";
import html3 from "!!raw-loader!../../html/components/application-ui/navigation/tabs/tabs_in_pills.html";
import html4 from "!!raw-loader!../../html/components/application-ui/navigation/tabs/tabs_in_pills_on_gray.html";
import html5 from "!!raw-loader!../../html/components/application-ui/navigation/tabs/tabs_in_pills_with_brand_color.html";
import html6 from "!!raw-loader!../../html/components/application-ui/navigation/tabs/full_width_tabs_with_underline.html";
import html7 from "!!raw-loader!../../html/components/application-ui/navigation/tabs/bar_with_underline.html";
import html8 from "!!raw-loader!../../html/components/application-ui/navigation/tabs/tabs_with_underline_and_badges.html";
import html9 from "!!raw-loader!../../html/components/application-ui/navigation/tabs/simple_on_dark.html";
// =============================== HTML as raw String ============================

const ComponentData = [
  {
    id: 1,
    component: base1,
    rawString_VUE: vue1,
    rawString_React: react1,
    rawString_HTML: html1,
    title: "tabs with underline",
  },
  {
    id: 2,
    component: base2,
    rawString_VUE: vue2,
    rawString_React: react2,
    rawString_HTML: html2,
    title: "tabs with underline and icons",
  },
  {
    id: 3,
    component: base3,
    rawString_VUE: vue3,
    rawString_React: react3,
    rawString_HTML: html3,
    title: "tabs in pills",
  },
  {
    id: 4,
    component: base4,
    rawString_VUE: vue4,
    rawString_React: react4,
    rawString_HTML: html4,
    title: "tabs in pills on gray",
  },
  {
    id: 5,
    component: base5,
    rawString_VUE: vue5,
    rawString_React: react5,
    rawString_HTML: html5,
    title: "tabs in pills with brand color",
  },
  {
    id: 6,
    component: base6,
    rawString_VUE: vue6,
    rawString_React: react6,
    rawString_HTML: html6,
    title: "full width tabs with underline",
  },
  {
    id: 7,
    component: base7,
    rawString_VUE: vue7,
    rawString_React: react7,
    rawString_HTML: html7,
    title: "bar with underline",
  },
  {
    id: 8,
    component: base8,
    rawString_VUE: vue8,
    rawString_React: react8,
    rawString_HTML: html8,
    title: "tabs with underline and badges",
  },
  {
    id: 9,
    component: base9,
    rawString_VUE: vue9,
    rawString_React: react9,
    rawString_HTML: html9,
    title: "simple on dark",
  },
];

const Tabs = () => {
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
export default Tabs;
