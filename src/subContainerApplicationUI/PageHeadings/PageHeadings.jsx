import React from "react";

import PreviewCodeSection from "../../subcomponent/PreviewCode/PreviceCodeSection";

import base1 from "../../components/application-ui/headings/page-headings/with_meta_and_actions";
import base2 from "../../components/application-ui/headings/page-headings/with_actions";
import base3 from "../../components/application-ui/headings/page-headings/with_actions_on_dark";
import base4 from "../../components/application-ui/headings/page-headings/with_actions_and_breadcrumbs";
import base5 from "../../components/application-ui/headings/page-headings/with_actions_and_breadcrumbs_on_dark";
import base6 from "../../components/application-ui/headings/page-headings/with_meta_and_actions_on_dark";
import base7 from "../../components/application-ui/headings/page-headings/with_banner_image";
import base8 from "../../components/application-ui/headings/page-headings/with_avatar_and_actions";
import base9 from "../../components/application-ui/headings/page-headings/card_with_avatar_and_stats";
import base10 from "../../components/application-ui/headings/page-headings/with_meta__actions__and_breadcrumbs";
import base11 from "../../components/application-ui/headings/page-headings/with_meta__actions__and_breadcrumbs_on_dark";
import base12 from "../../components/application-ui/headings/page-headings/with_filters_and_action";
import base13 from "../../components/application-ui/headings/page-headings/with_logo__meta_and_actions";

// =============================== React as raw String ============================
import react1 from "!!raw-loader!../../components/application-ui/headings/page-headings/with_meta_and_actions";
import react2 from "!!raw-loader!../../components/application-ui/headings/page-headings/with_actions";
import react3 from "!!raw-loader!../../components/application-ui/headings/page-headings/with_actions_on_dark";
import react4 from "!!raw-loader!../../components/application-ui/headings/page-headings/with_actions_and_breadcrumbs";
import react5 from "!!raw-loader!../../components/application-ui/headings/page-headings/with_actions_and_breadcrumbs_on_dark";
import react6 from "!!raw-loader!../../components/application-ui/headings/page-headings/with_meta_and_actions_on_dark";
import react7 from "!!raw-loader!../../components/application-ui/headings/page-headings/with_banner_image";
import react8 from "!!raw-loader!../../components/application-ui/headings/page-headings/with_avatar_and_actions";
import react9 from "!!raw-loader!../../components/application-ui/headings/page-headings/card_with_avatar_and_stats";
import react10 from "!!raw-loader!../../components/application-ui/headings/page-headings/with_meta__actions__and_breadcrumbs";
import react11 from "!!raw-loader!../../components/application-ui/headings/page-headings/with_meta__actions__and_breadcrumbs_on_dark";
import react12 from "!!raw-loader!../../components/application-ui/headings/page-headings/with_filters_and_action";
import react13 from "!!raw-loader!../../components/application-ui/headings/page-headings/with_logo__meta_and_actions";
// =============================== React as raw String ============================

// =============================== VUE as raw String ============================
import vue1 from "!!raw-loader!../../vue/components/application-ui/headings/page-headings/with_meta_and_actions.vue";
import vue2 from "!!raw-loader!../../vue/components/application-ui/headings/page-headings/with_actions.vue";
import vue3 from "!!raw-loader!../../vue/components/application-ui/headings/page-headings/with_actions_on_dark.vue";
import vue4 from "!!raw-loader!../../vue/components/application-ui/headings/page-headings/with_actions_and_breadcrumbs.vue";
import vue5 from "!!raw-loader!../../vue/components/application-ui/headings/page-headings/with_actions_and_breadcrumbs_on_dark.vue";
import vue6 from "!!raw-loader!../../vue/components/application-ui/headings/page-headings/with_meta_and_actions_on_dark.vue";
import vue7 from "!!raw-loader!../../vue/components/application-ui/headings/page-headings/with_banner_image.vue";
import vue8 from "!!raw-loader!../../vue/components/application-ui/headings/page-headings/with_avatar_and_actions.vue";
import vue9 from "!!raw-loader!../../vue/components/application-ui/headings/page-headings/card_with_avatar_and_stats.vue";
import vue10 from "!!raw-loader!../../vue/components/application-ui/headings/page-headings/with_meta__actions__and_breadcrumbs.vue";
import vue11 from "!!raw-loader!../../vue/components/application-ui/headings/page-headings/with_meta__actions__and_breadcrumbs_on_dark.vue";
import vue12 from "!!raw-loader!../../vue/components/application-ui/headings/page-headings/with_filters_and_action.vue";
import vue13 from "!!raw-loader!../../vue/components/application-ui/headings/page-headings/with_logo__meta_and_actions.vue";
// =============================== Vue as raw String ============================

// =============================== HTML as raw String ============================
import html1 from "!!raw-loader!../../html/components/application-ui/headings/page-headings/with_meta_and_actions.html";
import html2 from "!!raw-loader!../../html/components/application-ui/headings/page-headings/with_actions.html";
import html3 from "!!raw-loader!../../html/components/application-ui/headings/page-headings/with_actions_on_dark.html";
import html4 from "!!raw-loader!../../html/components/application-ui/headings/page-headings/with_actions_and_breadcrumbs.html";
import html5 from "!!raw-loader!../../html/components/application-ui/headings/page-headings/with_actions_and_breadcrumbs_on_dark.html";
import html6 from "!!raw-loader!../../html/components/application-ui/headings/page-headings/with_meta_and_actions_on_dark.html";
import html7 from "!!raw-loader!../../html/components/application-ui/headings/page-headings/with_banner_image.html";
import html8 from "!!raw-loader!../../html/components/application-ui/headings/page-headings/with_avatar_and_actions.html";
import html9 from "!!raw-loader!../../html/components/application-ui/headings/page-headings/card_with_avatar_and_stats.html";
import html10 from "!!raw-loader!../../html/components/application-ui/headings/page-headings/with_meta__actions__and_breadcrumbs.html";
import html11 from "!!raw-loader!../../html/components/application-ui/headings/page-headings/with_meta__actions__and_breadcrumbs_on_dark.html";
import html12 from "!!raw-loader!../../html/components/application-ui/headings/page-headings/with_filters_and_action.html";
import html13 from "!!raw-loader!../../html/components/application-ui/headings/page-headings/with_logo__meta_and_actions.html";
// =============================== HTML as raw String ============================

const ComponentData = [
  {
    id: 1,
    component: base1,
    rawString_VUE: vue1,
    rawString_React: react1,
    rawString_HTML: html1,
    title: "with meta and actions",
  },
  {
    id: 2,
    component: base2,
    rawString_VUE: vue2,
    rawString_React: react2,
    rawString_HTML: html2,
    title: "with actions",
  },
  {
    id: 3,
    component: base3,
    rawString_VUE: vue3,
    rawString_React: react3,
    rawString_HTML: html3,
    title: "with actions on dark",
  },
  {
    id: 4,
    component: base4,
    rawString_VUE: vue4,
    rawString_React: react4,
    rawString_HTML: html4,
    title: "with actions and breadcrumbs",
  },
  {
    id: 5,
    component: base5,
    rawString_VUE: vue5,
    rawString_React: react5,
    rawString_HTML: html5,
    title: "with actions and breadcrumbs on dark",
  },
  {
    id: 6,
    component: base6,
    rawString_VUE: vue6,
    rawString_React: react6,
    rawString_HTML: html6,
    title: "with meta and actions on dark",
  },
  {
    id: 7,
    component: base7,
    rawString_VUE: vue7,
    rawString_React: react7,
    rawString_HTML: html7,
    title: "with banner image",
  },
  {
    id: 8,
    component: base8,
    rawString_VUE: vue8,
    rawString_React: react8,
    rawString_HTML: html8,
    title: "with avatar and actions",
  },
  {
    id: 9,
    component: base9,
    rawString_VUE: vue9,
    rawString_React: react9,
    rawString_HTML: html9,
    title: "card with avatar and stats",
  },
  {
    id: 10,
    component: base10,
    rawString_VUE: vue10,
    rawString_React: react10,
    rawString_HTML: html10,
    title: "with meta, actions, and breadcrumbs",
  },
  {
    id: 11,
    component: base11,
    rawString_VUE: vue11,
    rawString_React: react11,
    rawString_HTML: html11,
    title: "with meta, actions, and breadcrumbs on dark",
  },
  {
    id: 12,
    component: base12,
    rawString_VUE: vue12,
    rawString_React: react12,
    rawString_HTML: html12,
    title: "with filters and action",
  },
  {
    id: 13,
    component: base13,
    rawString_VUE: vue13,
    rawString_React: react13,
    rawString_HTML: html13,
    title: "with logo, meta, and actions",
  },
];

const PageHeadings = () => {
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
export default PageHeadings;
