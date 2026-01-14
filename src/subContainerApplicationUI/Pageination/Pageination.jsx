import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import base1 from "../../components/application-ui/navigation/pagination/card_footer_with_page_buttons";
import base2 from "../../components/application-ui/navigation/pagination/centered_page_numbers";
import base3 from "../../components/application-ui/navigation/pagination/simple_card_footer";

// =============================== React as raw String ============================
import react1 from "!!raw-loader!../../components/application-ui/navigation/pagination/card_footer_with_page_buttons";
import react2 from "!!raw-loader!../../components/application-ui/navigation/pagination/centered_page_numbers";
import react3 from "!!raw-loader!../../components/application-ui/navigation/pagination/simple_card_footer";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import vue1 from "!!raw-loader!../../vue/components/application-ui/navigation/pagination/card_footer_with_page_buttons.vue";
import vue2 from "!!raw-loader!../../vue/components/application-ui/navigation/pagination/centered_page_numbers.vue";
import vue3 from "!!raw-loader!../../vue/components/application-ui/navigation/pagination/simple_card_footer.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import html1 from "!!raw-loader!../../html/components/application-ui/navigation/pagination/card_footer_with_page_buttons.html";
import html2 from "!!raw-loader!../../html/components/application-ui/navigation/pagination/centered_page_numbers.html";
import html3 from "!!raw-loader!../../html/components/application-ui/navigation/pagination/simple_card_footer.html";
// =============================== HTML as raw String ============================

const ComponentData = [
  {
    id: 1,
    component: base1,
    rawString_VUE: vue1,
    rawString_React: react1,
    rawString_HTML: html1,
    title: "card footer with page buttons",
  },
  {
    id: 2,
    component: base2,
    rawString_VUE: vue2,
    rawString_React: react2,
    rawString_HTML: html2,
    title: "centered page numbers",
  },
  {
    id: 3,
    component: base3,
    rawString_VUE: vue3,
    rawString_React: react3,
    rawString_HTML: html3,
    title: "simple card footer",
  },
];

const Pageination = () => {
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
export default Pageination;
