import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import base1 from "../../components/application-ui/navigation/sidebar-navigation/brand";
import base2 from "../../components/application-ui/navigation/sidebar-navigation/dark";
import base3 from "../../components/application-ui/navigation/sidebar-navigation/light";
import base4 from "../../components/application-ui/navigation/sidebar-navigation/with_expandable_sections";
import base5 from "../../components/application-ui/navigation/sidebar-navigation/with_secondary_navigation";

// =============================== React as raw String ============================
import react1 from "!!raw-loader!../../components/application-ui/navigation/sidebar-navigation/brand";
import react2 from "!!raw-loader!../../components/application-ui/navigation/sidebar-navigation/dark";
import react3 from "!!raw-loader!../../components/application-ui/navigation/sidebar-navigation/light";
import react4 from "!!raw-loader!../../components/application-ui/navigation/sidebar-navigation/with_expandable_sections";
import react5 from "!!raw-loader!../../components/application-ui/navigation/sidebar-navigation/with_secondary_navigation";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import vue1 from "!!raw-loader!../../vue/components/application-ui/navigation/sidebar-navigation/brand.vue";
import vue2 from "!!raw-loader!../../vue/components/application-ui/navigation/sidebar-navigation/dark.vue";
import vue3 from "!!raw-loader!../../vue/components/application-ui/navigation/sidebar-navigation/light.vue";
import vue4 from "!!raw-loader!../../vue/components/application-ui/navigation/sidebar-navigation/with_expandable_sections.vue";
import vue5 from "!!raw-loader!../../vue/components/application-ui/navigation/sidebar-navigation/with_secondary_navigation.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import html1 from "!!raw-loader!../../html/components/application-ui/navigation/sidebar-navigation/brand.html";
import html2 from "!!raw-loader!../../html/components/application-ui/navigation/sidebar-navigation/dark.html";
import html3 from "!!raw-loader!../../html/components/application-ui/navigation/sidebar-navigation/light.html";
import html4 from "!!raw-loader!../../html/components/application-ui/navigation/sidebar-navigation/with_expandable_sections.html";
import html5 from "!!raw-loader!../../html/components/application-ui/navigation/sidebar-navigation/with_secondary_navigation.html";
// =============================== HTML as raw String ============================

const ComponentData = [
  {
    id: 1,
    component: base1,
    rawString_VUE: vue1,
    rawString_React: react1,
    rawString_HTML: html1,
    title: "brand",
  },
  {
    id: 2,
    component: base2,
    rawString_VUE: vue2,
    rawString_React: react2,
    rawString_HTML: html2,
    title: "dark",
  },
  {
    id: 3,
    component: base3,
    rawString_VUE: vue3,
    rawString_React: react3,
    rawString_HTML: html3,
    title: "light",
  },
  {
    id: 4,
    component: base4,
    rawString_VUE: vue4,
    rawString_React: react4,
    rawString_HTML: html4,
    title: "with expandable sections",
  },
  {
    id: 5,
    component: base5,
    rawString_VUE: vue5,
    rawString_React: react5,
    rawString_HTML: html5,
    title: "with secondary navigation",
  },
];

const SidebarNavigation = () => {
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
export default SidebarNavigation;
