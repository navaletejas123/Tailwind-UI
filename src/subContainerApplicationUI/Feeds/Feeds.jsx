import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import base1 from "../../components/application-ui/lists/feeds/simple_with_icons";
import base2 from "../../components/application-ui/lists/feeds/with_comments";
import base3 from "../../components/application-ui/lists/feeds/with_multiple_item_types";

// =============================== React as raw String ============================
import react1 from "!!raw-loader!../../components/application-ui/lists/feeds/simple_with_icons";
import react2 from "!!raw-loader!../../components/application-ui/lists/feeds/with_comments";
import react3 from "!!raw-loader!../../components/application-ui/lists/feeds/with_multiple_item_types";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import vue1 from "!!raw-loader!../../vue/components/application-ui/lists/feeds/simple_with_icons.vue";
import vue2 from "!!raw-loader!../../vue/components/application-ui/lists/feeds/with_comments.vue";
import vue3 from "!!raw-loader!../../vue/components/application-ui/lists/feeds/with_multiple_item_types.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import html1 from "!!raw-loader!../../html/components/application-ui/lists/feeds/simple_with_icons.html";
import html2 from "!!raw-loader!../../html/components/application-ui/lists/feeds/with_comments.html";
import html3 from "!!raw-loader!../../html/components/application-ui/lists/feeds/with_multiple_item_types.html";
// =============================== HTML as raw String ============================

const ComponentData = [
  {
    id: 1,
    component: base1,
    rawString_VUE: vue1,
    rawString_React: react1,
    rawString_HTML: html1,
    title: "simple with icons",
  },
  {
    id: 2,
    component: base2,
    rawString_VUE: vue2,
    rawString_React: react2,
    rawString_HTML: html2,
    title: "with comments",
  },
  {
    id: 3,
    component: base3,
    rawString_VUE: vue3,
    rawString_React: react3,
    rawString_HTML: html3,
    title: "with multiple item types",
  },
];

const Feeds = () => {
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
export default Feeds;
