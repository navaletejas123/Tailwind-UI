import React from "react";
import { capitalizeString } from "../../../common/StringOpration/capitalizeString";
import PreviewCodeSection from "../../../subcomponent/PreviewCode/PreviceCodeSection";
import BlockBreadCrumb from "../../../subcomponent/block-breadcrumb/block-breadcrumb";

import Header1 from "../../../components/marketing/elements/headers/constrained";
import Header2 from "../../../components/marketing/elements/headers/full_width";
import Header3 from "../../../components/marketing/elements/headers/on_brand_background";
import Header4 from "../../../components/marketing/elements/headers/on_dark_background";
import Header5 from "../../../components/marketing/elements/headers/with_call_to_action";
import Header6 from "../../../components/marketing/elements/headers/with_centered_logo";
import Header7 from "../../../components/marketing/elements/headers/with_full_width_flyout_menu";
import Header8 from "../../../components/marketing/elements/headers/with_icons_in_mobile_menu";
import Header9 from "../../../components/marketing/elements/headers/with_left_aligned_nav";
import Header10 from "../../../components/marketing/elements/headers/with_multiple_flyout_menus";
import Header11 from "../../../components/marketing/elements/headers/with_right_aligned_nav";
import Header12 from "../../../components/marketing/elements/headers/with_stacked_flyout_menu";

// =========================== VUE as raw String ====================================================
import HeaderVUE1 from "!!raw-loader!../../../vue/components/marketing/elements/headers/constrained.vue";
import HeaderVUE2 from "!!raw-loader!../../../vue/components/marketing/elements/headers/full_width.vue";
import HeaderVUE3 from "!!raw-loader!../../../vue/components/marketing/elements/headers/on_brand_background.vue";
import HeaderVUE4 from "!!raw-loader!../../../vue/components/marketing/elements/headers/on_dark_background.vue";
import HeaderVUE5 from "!!raw-loader!../../../vue/components/marketing/elements/headers/with_call_to_action.vue";
import HeaderVUE6 from "!!raw-loader!../../../vue/components/marketing/elements/headers/with_centered_logo.vue";
import HeaderVUE7 from "!!raw-loader!../../../vue/components/marketing/elements/headers/with_full_width_flyout_menu.vue";
import HeaderVUE8 from "!!raw-loader!../../../vue/components/marketing/elements/headers/with_icons_in_mobile_menu.vue";
import HeaderVUE9 from "!!raw-loader!../../../vue/components/marketing/elements/headers/with_left_aligned_nav.vue";
import HeaderVUE10 from "!!raw-loader!../../../vue/components/marketing/elements/headers/with_multiple_flyout_menus.vue";
import HeaderVUE11 from "!!raw-loader!../../../vue/components/marketing/elements/headers/with_right_aligned_nav.vue";
import HeaderVUE12 from "!!raw-loader!../../../vue/components/marketing/elements/headers/with_stacked_flyout_menu.vue";

// =========================== VUE as raw String ====================================================

// ================================= HTML as raw String ==================================

import HeaderHTML1 from "!!raw-loader!../../../html/components/marketing/elements/headers/constrained.html";
import HeaderHTML2 from "!!raw-loader!../../../html/components/marketing/elements/headers/full_width.html";
import HeaderHTML3 from "!!raw-loader!../../../html/components/marketing/elements/headers/on_brand_background.html";
import HeaderHTML4 from "!!raw-loader!../../../html/components/marketing/elements/headers/on_dark_background.html";
import HeaderHTML5 from "!!raw-loader!../../../html/components/marketing/elements/headers/with_call_to_action.html";
import HeaderHTML6 from "!!raw-loader!../../../html/components/marketing/elements/headers/with_centered_logo.html";
import HeaderHTML7 from "!!raw-loader!../../../html/components/marketing/elements/headers/with_full_width_flyout_menu.html";
import HeaderHTML8 from "!!raw-loader!../../../html/components/marketing/elements/headers/with_icons_in_mobile_menu.html";
import HeaderHTML9 from "!!raw-loader!../../../html/components/marketing/elements/headers/with_left_aligned_nav.html";
import HeaderHTML10 from "!!raw-loader!../../../html/components/marketing/elements/headers/with_multiple_flyout_menus.html";
import HeaderHTML11 from "!!raw-loader!../../../html/components/marketing/elements/headers/with_right_aligned_nav.html";
import HeaderHTML12 from "!!raw-loader!../../../html/components/marketing/elements/headers/with_stacked_flyout_menu.html";



// ================================= HTML as raw String ==================================

// =================================== React as raw String ==============================
import HeaderReact1 from "!!raw-loader!../../../components/marketing/elements/headers/constrained";
import HeaderReact2 from "!!raw-loader!../../../components/marketing/elements/headers/full_width";
import HeaderReact3 from "!!raw-loader!../../../components/marketing/elements/headers/on_brand_background";
import HeaderReact4 from "!!raw-loader!../../../components/marketing/elements/headers/on_dark_background";
import HeaderReact5 from "!!raw-loader!../../../components/marketing/elements/headers/with_call_to_action";
import HeaderReact6 from "!!raw-loader!../../../components/marketing/elements/headers/with_centered_logo";
import HeaderReact7 from "!!raw-loader!../../../components/marketing/elements/headers/with_full_width_flyout_menu";
import HeaderReact8 from "!!raw-loader!../../../components/marketing/elements/headers/with_icons_in_mobile_menu";
import HeaderReact9 from "!!raw-loader!../../../components/marketing/elements/headers/with_left_aligned_nav";
import HeaderReact10 from "!!raw-loader!../../../components/marketing/elements/headers/with_multiple_flyout_menus";
import HeaderReact11 from "!!raw-loader!../../../components/marketing/elements/headers/with_right_aligned_nav";
import HeaderReact12 from "!!raw-loader!../../../components/marketing/elements/headers/with_stacked_flyout_menu";

// =================================== React as raw String ==============================

const ComponentData = [
  {
    id: 1,
    component: Header1,
    rawString_VUE: HeaderVUE1,
    rawString_React: HeaderReact1,
    rawString_HTML: HeaderHTML1,
    title: capitalizeString("constrained"),
  },
  {
    id: 2,
    component: Header2,
    rawString_VUE: HeaderVUE2,
    rawString_React: HeaderReact2,
    rawString_HTML: HeaderHTML2,
    title: "Full Width",
  },
  {
    id: 3,
    component: Header3,
    rawString_VUE: HeaderVUE3,
    rawString_React: HeaderReact3,
    rawString_HTML: HeaderHTML3,
    title: "on Brand Background",
  },
  {
    id: 4,
    component: Header4,
    rawString_VUE: HeaderVUE4,
    rawString_React: HeaderReact4,
    rawString_HTML: HeaderHTML4,
    title: capitalizeString("on_dark_background"),
  },
  {
    id: 5,
    component: Header5,
    rawString_VUE: HeaderVUE5,
    rawString_React: HeaderReact5,
    rawString_HTML: HeaderHTML5,
    title: capitalizeString("with_call_to_action"),
  },
  {
    id: 6,
    component: Header6,
    rawString_VUE: HeaderVUE6,
    rawString_React: HeaderReact6,
    rawString_HTML: HeaderHTML6,
    title: capitalizeString("with_centered_logo"),
  },
  {
    id: 7,
    component: Header7,
    rawString_VUE: HeaderVUE7,
    rawString_React: HeaderReact7,
    rawString_HTML: HeaderHTML7,
    title: capitalizeString("with_full_width_flyout_menu"),
  },
  {
    id: 8,
    component: Header8,
    rawString_VUE: HeaderVUE8,
    rawString_React: HeaderReact8,
    rawString_HTML: HeaderHTML8,
    title: capitalizeString("with_icons_in_mobile_menu"),
  },
  {
    id: 9,
    component: Header9,
    rawString_VUE: HeaderVUE9,
    rawString_React: HeaderReact9,
    rawString_HTML: HeaderHTML9,
    title: capitalizeString("with_left_aligned_nav"),
  },
  {
    id: 10,
    component: Header10,
    rawString_VUE: HeaderVUE10,
    rawString_React: HeaderReact10,
    rawString_HTML: HeaderHTML10,
    title: capitalizeString("with_multiple_flyout_menus"),
  },
  {
    id: 11,
    component: Header11,
    rawString_VUE: HeaderVUE11,
    rawString_React: HeaderReact11,
    rawString_HTML: HeaderHTML11,
    title: capitalizeString("with_right_aligned_nav"),
  },
  {
    id: 12,
    component: Header12,
    rawString_VUE: HeaderVUE12,
    rawString_React: HeaderReact12,
    rawString_HTML: HeaderHTML12,
    title: capitalizeString("with_stacked_flyout_menu"),
  },
];

const HeadersElement = () => {
  return (
    <>
      <BlockBreadCrumb title={"Headers"} />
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

export default HeadersElement;
