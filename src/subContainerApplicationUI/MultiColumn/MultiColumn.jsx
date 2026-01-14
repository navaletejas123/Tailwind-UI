import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import base1 from "../../components/application-ui/application-shells/multi-column/full_width_three_column";
import base2 from "../../components/application-ui/application-shells/multi-column/full_width_secondary_column_on_right";
import base3 from "../../components/application-ui/application-shells/multi-column/constrained_three_column";
import base4 from "../../components/application-ui/application-shells/multi-column/constrained_with_sticky_columns";
import base5 from "../../components/application-ui/application-shells/multi-column/full_width_with_narrow_sidebar";
import base6 from "../../components/application-ui/application-shells/multi-column/full_width_with_narrow_sidebar_and_header";

// =============================== React as raw String ============================
import react1 from "!!raw-loader!../../components/application-ui/application-shells/multi-column/full_width_three_column";
import react2 from "!!raw-loader!../../components/application-ui/application-shells/multi-column/full_width_secondary_column_on_right";
import react3 from "!!raw-loader!../../components/application-ui/application-shells/multi-column/constrained_three_column";
import react4 from "!!raw-loader!../../components/application-ui/application-shells/multi-column/constrained_with_sticky_columns";
import react5 from "!!raw-loader!../../components/application-ui/application-shells/multi-column/full_width_with_narrow_sidebar";
import react6 from "!!raw-loader!../../components/application-ui/application-shells/multi-column/full_width_with_narrow_sidebar_and_header";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import vue1 from "!!raw-loader!../../vue/components/application-ui/application-shells/multi-column/full_width_three_column.vue";
import vue2 from "!!raw-loader!../../vue/components/application-ui/application-shells/multi-column/full_width_secondary_column_on_right.vue";
import vue3 from "!!raw-loader!../../vue/components/application-ui/application-shells/multi-column/constrained_three_column.vue";
import vue4 from "!!raw-loader!../../vue/components/application-ui/application-shells/multi-column/constrained_with_sticky_columns.vue";
import vue5 from "!!raw-loader!../../vue/components/application-ui/application-shells/multi-column/full_width_with_narrow_sidebar.vue";
import vue6 from "!!raw-loader!../../vue/components/application-ui/application-shells/multi-column/full_width_with_narrow_sidebar_and_header.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import html1 from "!!raw-loader!../../html/components/application-ui/application-shells/multi-column/full_width_three_column.html";
import html2 from "!!raw-loader!../../html/components/application-ui/application-shells/multi-column/full_width_secondary_column_on_right.html";
import html3 from "!!raw-loader!../../html/components/application-ui/application-shells/multi-column/constrained_three_column.html";
import html4 from "!!raw-loader!../../html/components/application-ui/application-shells/multi-column/constrained_with_sticky_columns.html";
import html5 from "!!raw-loader!../../html/components/application-ui/application-shells/multi-column/full_width_with_narrow_sidebar.html";
import html6 from "!!raw-loader!../../html/components/application-ui/application-shells/multi-column/full_width_with_narrow_sidebar_and_header.html";
// =============================== HTML as raw String ============================

const ComponentData = [
  {
    id: 1,
    component: base1,
    rawString_VUE: vue1,
    rawString_React: react1,
    rawString_HTML: html1,
    title: "full width three column",
  },
  {
    id: 2,
    component: base2,
    rawString_VUE: vue2,
    rawString_React: react2,
    rawString_HTML: html2,
    title: "full width secondary column on right",
  },
  {
    id: 3,
    component: base3,
    rawString_VUE: vue3,
    rawString_React: react3,
    rawString_HTML: html3,
    title: "constrained three column",
  },
  {
    id: 4,
    component: base4,
    rawString_VUE: vue4,
    rawString_React: react4,
    rawString_HTML: html4,
    title: "constrained with sticky columns",
  },
  {
    id: 5,
    component: base5,
    rawString_VUE: vue5,
    rawString_React: react5,
    rawString_HTML: html5,
    title: "full width with narrow sidebar",
  },
  {
    id: 6,
    component: base6,
    rawString_VUE: vue6,
    rawString_React: react6,
    rawString_HTML: html6,
    title: "full width with narrow sidebar and header",
  },
];

const MultiColumn = () => {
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
            height={"100vh"}
          />
        );
      })}
    </>
  );
};
export default MultiColumn;
