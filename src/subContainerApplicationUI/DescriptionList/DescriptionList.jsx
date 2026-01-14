import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import base1 from "../../components/application-ui/data-display/description-lists/left_aligned";
import base2 from "../../components/application-ui/data-display/description-lists/left_aligned_on_dark";
import base3 from "../../components/application-ui/data-display/description-lists/left_aligned_in_card";
import base4 from "../../components/application-ui/data-display/description-lists/left_aligned_striped";
import base5 from "../../components/application-ui/data-display/description-lists/two_column";
import base6 from "../../components/application-ui/data-display/description-lists/left_aligned_with_inline_actions";
import base7 from "../../components/application-ui/data-display/description-lists/narrow_with_hidden_labels";

// =============================== React as raw String ============================
import react1 from "!!raw-loader!../../components/application-ui/data-display/description-lists/left_aligned";
import react2 from "!!raw-loader!../../components/application-ui/data-display/description-lists/left_aligned_on_dark";
import react3 from "!!raw-loader!../../components/application-ui/data-display/description-lists/left_aligned_in_card";
import react4 from "!!raw-loader!../../components/application-ui/data-display/description-lists/left_aligned_striped";
import react5 from "!!raw-loader!../../components/application-ui/data-display/description-lists/two_column";
import react6 from "!!raw-loader!../../components/application-ui/data-display/description-lists/left_aligned_with_inline_actions";
import react7 from "!!raw-loader!../../components/application-ui/data-display/description-lists/narrow_with_hidden_labels";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import vue1 from "!!raw-loader!../../vue/components/application-ui/data-display/description-lists/left_aligned.vue";
import vue2 from "!!raw-loader!../../vue/components/application-ui/data-display/description-lists/left_aligned_on_dark.vue";
import vue3 from "!!raw-loader!../../vue/components/application-ui/data-display/description-lists/left_aligned_in_card.vue";
import vue4 from "!!raw-loader!../../vue/components/application-ui/data-display/description-lists/left_aligned_striped.vue";
import vue5 from "!!raw-loader!../../vue/components/application-ui/data-display/description-lists/two_column.vue";
import vue6 from "!!raw-loader!../../vue/components/application-ui/data-display/description-lists/left_aligned_with_inline_actions.vue";
import vue7 from "!!raw-loader!../../vue/components/application-ui/data-display/description-lists/narrow_with_hidden_labels.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import html1 from "!!raw-loader!../../html/components/application-ui/data-display/description-lists/left_aligned.html";
import html2 from "!!raw-loader!../../html/components/application-ui/data-display/description-lists/left_aligned_on_dark.html";
import html3 from "!!raw-loader!../../html/components/application-ui/data-display/description-lists/left_aligned_in_card.html";
import html4 from "!!raw-loader!../../html/components/application-ui/data-display/description-lists/left_aligned_striped.html";
import html5 from "!!raw-loader!../../html/components/application-ui/data-display/description-lists/two_column.html";
import html6 from "!!raw-loader!../../html/components/application-ui/data-display/description-lists/left_aligned_with_inline_actions.html";
import html7 from "!!raw-loader!../../html/components/application-ui/data-display/description-lists/narrow_with_hidden_labels.html";
// =============================== HTML as raw String ============================

const ComponentData = [
  {
    id: 1,
    component: base1,
    rawString_VUE: vue1,
    rawString_React: react1,
    rawString_HTML: html1,
    title: "left aligned",
  },
  {
    id: 2,
    component: base2,
    rawString_VUE: vue2,
    rawString_React: react2,
    rawString_HTML: html2,
    title: "left aligned on dark",
  },
  {
    id: 3,
    component: base3,
    rawString_VUE: vue3,
    rawString_React: react3,
    rawString_HTML: html3,
    title: "left aligned in card",
  },
  {
    id: 4,
    component: base4,
    rawString_VUE: vue4,
    rawString_React: react4,
    rawString_HTML: html4,
    title: "left aligned striped",
  },
  {
    id: 5,
    component: base5,
    rawString_VUE: vue5,
    rawString_React: react5,
    rawString_HTML: html5,
    title: "two column",
  },
  {
    id: 6,
    component: base6,
    rawString_VUE: vue6,
    rawString_React: react6,
    rawString_HTML: html6,
    title: "left aligned with inline actions",
  },
  {
    id: 7,
    component: base7,
    rawString_VUE: vue7,
    rawString_React: react7,
    rawString_HTML: html7,
    title: "narrow with hidden labels",
  },
];

const DescriptionList = () => {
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
export default DescriptionList;
