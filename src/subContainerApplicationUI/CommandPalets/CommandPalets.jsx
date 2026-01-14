import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import base1 from "../../components/application-ui/navigation/command-palettes/simple";
import base2 from "../../components/application-ui/navigation/command-palettes/simple_with_padding";
import base3 from "../../components/application-ui/navigation/command-palettes/with_preview";
import base4 from "../../components/application-ui/navigation/command-palettes/with_images_and_descriptions";
import base5 from "../../components/application-ui/navigation/command-palettes/with_icons";
import base6 from "../../components/application-ui/navigation/command-palettes/semi_transparent_with_icons";
import base7 from "../../components/application-ui/navigation/command-palettes/dark_with_icons";
import base8 from "../../components/application-ui/navigation/command-palettes/with_groups";
import base9 from "../../components/application-ui/navigation/command-palettes/with_footer";

// =============================== React as raw String ============================
import react1 from "!!raw-loader!../../components/application-ui/navigation/command-palettes/simple";
import react2 from "!!raw-loader!../../components/application-ui/navigation/command-palettes/simple_with_padding";
import react3 from "!!raw-loader!../../components/application-ui/navigation/command-palettes/with_preview";
import react4 from "!!raw-loader!../../components/application-ui/navigation/command-palettes/with_images_and_descriptions";
import react5 from "!!raw-loader!../../components/application-ui/navigation/command-palettes/with_icons";
import react6 from "!!raw-loader!../../components/application-ui/navigation/command-palettes/semi_transparent_with_icons";
import react7 from "!!raw-loader!../../components/application-ui/navigation/command-palettes/dark_with_icons";
import react8 from "!!raw-loader!../../components/application-ui/navigation/command-palettes/with_groups";
import react9 from "!!raw-loader!../../components/application-ui/navigation/command-palettes/with_footer";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import vue1 from "!!raw-loader!../../vue/components/application-ui/navigation/command-palettes/simple.vue";
import vue2 from "!!raw-loader!../../vue/components/application-ui/navigation/command-palettes/simple_with_padding.vue";
import vue3 from "!!raw-loader!../../vue/components/application-ui/navigation/command-palettes/with_preview.vue";
import vue4 from "!!raw-loader!../../vue/components/application-ui/navigation/command-palettes/with_images_and_descriptions.vue";
import vue5 from "!!raw-loader!../../vue/components/application-ui/navigation/command-palettes/with_icons.vue";
import vue6 from "!!raw-loader!../../vue/components/application-ui/navigation/command-palettes/semi_transparent_with_icons.vue";
import vue7 from "!!raw-loader!../../vue/components/application-ui/navigation/command-palettes/dark_with_icons.vue";
import vue8 from "!!raw-loader!../../vue/components/application-ui/navigation/command-palettes/with_groups.vue";
import vue9 from "!!raw-loader!../../vue/components/application-ui/navigation/command-palettes/with_footer.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import html1 from "!!raw-loader!../../html/components/application-ui/navigation/command-palettes/simple.html";
import html2 from "!!raw-loader!../../html/components/application-ui/navigation/command-palettes/simple_with_padding.html";
import html3 from "!!raw-loader!../../html/components/application-ui/navigation/command-palettes/with_preview.html";
import html4 from "!!raw-loader!../../html/components/application-ui/navigation/command-palettes/with_images_and_descriptions.html";
import html5 from "!!raw-loader!../../html/components/application-ui/navigation/command-palettes/with_icons.html";
import html6 from "!!raw-loader!../../html/components/application-ui/navigation/command-palettes/semi_transparent_with_icons.html";
import html7 from "!!raw-loader!../../html/components/application-ui/navigation/command-palettes/dark_with_icons.html";
import html8 from "!!raw-loader!../../html/components/application-ui/navigation/command-palettes/with_groups.html";
import html9 from "!!raw-loader!../../html/components/application-ui/navigation/command-palettes/with_footer.html";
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
  // {
  //   id: 2,
  //   component: base2,
  //   rawString_VUE: vue2,
  //   rawString_React: react2,
  //   rawString_HTML: html2,
  //   title: "simple with padding",
  // },
  // {
  //   id: 3,
  //   component: base3,
  //   rawString_VUE: vue3,
  //   rawString_React: react3,
  //   rawString_HTML: html3,
  //   title: "with preview",
  // },
  // {
  //   id: 4,
  //   component: base4,
  //   rawString_VUE: vue4,
  //   rawString_React: react4,
  //   rawString_HTML: html4,
  //   title: "with images and descriptions",
  // },
  // {
  //   id: 5,
  //   component: base5,
  //   rawString_VUE: vue5,
  //   rawString_React: react5,
  //   rawString_HTML: html5,
  //   title: "with icons",
  // },
  // {
  //   id: 6,
  //   component: base6,
  //   rawString_VUE: vue6,
  //   rawString_React: react6,
  //   rawString_HTML: html6,
  //   title: "semi-transparent with icons",
  // },
  // {
  //   id: 7,
  //   component: base7,
  //   rawString_VUE: vue7,
  //   rawString_React: react7,
  //   rawString_HTML: html7,
  //   title: "dark with icons",
  // },
  // {
  //   id: 8,
  //   component: base8,
  //   rawString_VUE: vue8,
  //   rawString_React: react8,
  //   rawString_HTML: html8,
  //   title: "with groups",
  // },
  // {
  //   id: 9,
  //   component: base9,
  //   rawString_VUE: vue9,
  //   rawString_React: react9,
  //   rawString_HTML: html9,
  //   title: "with footer",
  // },
];

const CommandPalets = () => {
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
export default CommandPalets;
