import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import base1 from "../../components/application-ui/data-display/calendars/small_with_meetings";
import base2 from "../../components/application-ui/data-display/calendars/month_view";
import base3 from "../../components/application-ui/data-display/calendars/week_view";
import base4 from "../../components/application-ui/data-display/calendars/day_view";
import base5 from "../../components/application-ui/data-display/calendars/year_view";
import base6 from "../../components/application-ui/data-display/calendars/double";
import base7 from "../../components/application-ui/data-display/calendars/borderless_stacked";
import base8 from "../../components/application-ui/data-display/calendars/borderless_side_by_side";

// =============================== React as raw String ============================
import react1 from "!!raw-loader!../../components/application-ui/data-display/calendars/small_with_meetings";
import react2 from "!!raw-loader!../../components/application-ui/data-display/calendars/month_view";
import react3 from "!!raw-loader!../../components/application-ui/data-display/calendars/week_view";
import react4 from "!!raw-loader!../../components/application-ui/data-display/calendars/day_view";
import react5 from "!!raw-loader!../../components/application-ui/data-display/calendars/year_view";
import react6 from "!!raw-loader!../../components/application-ui/data-display/calendars/double";
import react7 from "!!raw-loader!../../components/application-ui/data-display/calendars/borderless_stacked";
import react8 from "!!raw-loader!../../components/application-ui/data-display/calendars/borderless_side_by_side";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import vue1 from "!!raw-loader!../../vue/components/application-ui/data-display/calendars/small_with_meetings.vue";
import vue2 from "!!raw-loader!../../vue/components/application-ui/data-display/calendars/month_view.vue";
import vue3 from "!!raw-loader!../../vue/components/application-ui/data-display/calendars/week_view.vue";
import vue4 from "!!raw-loader!../../vue/components/application-ui/data-display/calendars/day_view.vue";
import vue5 from "!!raw-loader!../../vue/components/application-ui/data-display/calendars/year_view.vue";
import vue6 from "!!raw-loader!../../vue/components/application-ui/data-display/calendars/double.vue";
import vue7 from "!!raw-loader!../../vue/components/application-ui/data-display/calendars/borderless_stacked.vue";
import vue8 from "!!raw-loader!../../vue/components/application-ui/data-display/calendars/borderless_side_by_side.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import html1 from "!!raw-loader!../../html/components/application-ui/data-display/calendars/small_with_meetings.html";
import html2 from "!!raw-loader!../../html/components/application-ui/data-display/calendars/month_view.html";
import html3 from "!!raw-loader!../../html/components/application-ui/data-display/calendars/week_view.html";
import html4 from "!!raw-loader!../../html/components/application-ui/data-display/calendars/day_view.html";
import html5 from "!!raw-loader!../../html/components/application-ui/data-display/calendars/year_view.html";
import html6 from "!!raw-loader!../../html/components/application-ui/data-display/calendars/double.html";
import html7 from "!!raw-loader!../../html/components/application-ui/data-display/calendars/borderless_stacked.html";
import html8 from "!!raw-loader!../../html/components/application-ui/data-display/calendars/borderless_side_by_side.html";
// =============================== HTML as raw String ============================

const ComponentData = [
  {
    id: 1,
    component: base1,
    rawString_VUE: vue1,
    rawString_React: react1,
    rawString_HTML: html1,
    title: "small with meetings",
  },
  {
    id: 2,
    component: base2,
    rawString_VUE: vue2,
    rawString_React: react2,
    rawString_HTML: html2,
    title: "month view",
  },
  {
    id: 3,
    component: base3,
    rawString_VUE: vue3,
    rawString_React: react3,
    rawString_HTML: html3,
    title: "week view",
  },
  {
    id: 4,
    component: base4,
    rawString_VUE: vue4,
    rawString_React: react4,
    rawString_HTML: html4,
    title: "day view",
  },
  {
    id: 5,
    component: base5,
    rawString_VUE: vue5,
    rawString_React: react5,
    rawString_HTML: html5,
    title: "year view",
  },
  {
    id: 6,
    component: base6,
    rawString_VUE: vue6,
    rawString_React: react6,
    rawString_HTML: html6,
    title: "double",
  },
  {
    id: 7,
    component: base7,
    rawString_VUE: vue7,
    rawString_React: react7,
    rawString_HTML: html7,
    title: "borderless stacked",
  },
  {
    id: 8,
    component: base8,
    rawString_VUE: vue8,
    rawString_React: react8,
    rawString_HTML: html8,
    title: "borderless side by side",
  },
];

const Calenders = () => {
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
export default Calenders;
