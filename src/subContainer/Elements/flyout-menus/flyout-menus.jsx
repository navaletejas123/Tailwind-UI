import React from "react";
import { capitalizeString } from "../../../common/StringOpration/capitalizeString";
import PreviewCodeSection from "../../../subcomponent/PreviewCode/PreviceCodeSection";
import BlockBreadCrumb from "../../../subcomponent/block-breadcrumb/block-breadcrumb";

import FlyoutMenus1 from "../../../components/marketing/elements/flyout-menus/simple";
import FlyoutMenus2 from "../../../components/marketing/elements/flyout-menus/full_width";
import FlyoutMenus3 from "../../../components/marketing/elements/flyout-menus/full_width_two_columns";
import FlyoutMenus4 from "../../../components/marketing/elements/flyout-menus/simple_with_descriptions";
import FlyoutMenus5 from "../../../components/marketing/elements/flyout-menus/stacked_with_footer_actions";
import FlyoutMenus6 from "../../../components/marketing/elements/flyout-menus/stacked_with_footer_list";
import FlyoutMenus7 from "../../../components/marketing/elements/flyout-menus/two_column";

// ================================== REact as string =========================
import FlyoutMenusReact1 from "!!raw-loader!../../../components/marketing/elements/flyout-menus/simple";
import FlyoutMenusReact2 from "!!raw-loader!../../../components/marketing/elements/flyout-menus/full_width";
import FlyoutMenusReact3 from "!!raw-loader!../../../components/marketing/elements/flyout-menus/full_width_two_columns";
import FlyoutMenusReact4 from "!!raw-loader!../../../components/marketing/elements/flyout-menus/simple_with_descriptions";
import FlyoutMenusReact5 from "!!raw-loader!../../../components/marketing/elements/flyout-menus/stacked_with_footer_actions";
import FlyoutMenusReact6 from "!!raw-loader!../../../components/marketing/elements/flyout-menus/stacked_with_footer_list";
import FlyoutMenusReact7 from "!!raw-loader!../../../components/marketing/elements/flyout-menus/two_column";
// ================================== REact as string =========================

// ================================== VUW  as string =========================
import FlyoutMenusVUE1 from "!!raw-loader!../../../vue/components/marketing/elements/flyout-menus/simple.vue";
import FlyoutMenusVUE2 from "!!raw-loader!../../../vue/components/marketing/elements/flyout-menus/full_width.vue";
import FlyoutMenusVUE3 from "!!raw-loader!../../../vue/components/marketing/elements/flyout-menus/full_width_two_columns.vue";
import FlyoutMenusVUE4 from "!!raw-loader!../../../vue/components/marketing/elements/flyout-menus/simple_with_descriptions.vue";
import FlyoutMenusVUE5 from "!!raw-loader!../../../vue/components/marketing/elements/flyout-menus/stacked_with_footer_actions.vue";
import FlyoutMenusVUE6 from "!!raw-loader!../../../vue/components/marketing/elements/flyout-menus/stacked_with_footer_list.vue";
import FlyoutMenusVUE7 from "!!raw-loader!../../../vue/components/marketing/elements/flyout-menus/two_column.vue";

// ================================== VUE as string =========================

// =================================== Html ===============================
import FlyoutMenusHTML1 from "!!raw-loader!../../../html/components/marketing/elements/flyout-menus/simple.html";
import FlyoutMenusHTML2 from "!!raw-loader!../../../html/components/marketing/elements/flyout-menus/full_width.html";
import FlyoutMenusHTML3 from "!!raw-loader!../../../html/components/marketing/elements/flyout-menus/full_width_two_columns.html";
import FlyoutMenusHTML4 from "!!raw-loader!../../../html/components/marketing/elements/flyout-menus/simple_with_descriptions.html";
import FlyoutMenusHTML5 from "!!raw-loader!../../../html/components/marketing/elements/flyout-menus/stacked_with_footer_actions.html";
import FlyoutMenusHTML6 from "!!raw-loader!../../../html/components/marketing/elements/flyout-menus/stacked_with_footer_list.html";
import FlyoutMenusHTML7 from "!!raw-loader!../../../html/components/marketing/elements/flyout-menus/two_column.html";

// =================================== Html ===============================

const ComponentData = [
  {
    id: 1,
    component: FlyoutMenus1,
    rawString_VUE: FlyoutMenusVUE1,
    rawString_React: FlyoutMenusReact1,
    rawString_HTML: FlyoutMenusHTML1,
    title: capitalizeString("simple"),
  },
  {
    id: 2,
    component: FlyoutMenus2,
    rawString_VUE: FlyoutMenusVUE2,
    rawString_React: FlyoutMenusReact2,
    rawString_HTML: FlyoutMenusHTML2,
    title: capitalizeString("full_width"),
  },
  {
    id: 3,
    component: FlyoutMenus3,
    rawString_VUE: FlyoutMenusVUE3,
    rawString_React: FlyoutMenusReact3,
    rawString_HTML: FlyoutMenusHTML3,
    title: capitalizeString("full_width_two_columns"),
  },
  {
    id: 4,
    component: FlyoutMenus4,
    rawString_VUE: FlyoutMenusVUE4,
    rawString_React: FlyoutMenusReact4,
    rawString_HTML: FlyoutMenusHTML4,
    title: capitalizeString("simple_with_descriptions"),
  },
  {
    id: 5,
    component: FlyoutMenus5,
    rawString_VUE: FlyoutMenusVUE5,
    rawString_React: FlyoutMenusReact5,
    rawString_HTML: FlyoutMenusHTML5,
    title: capitalizeString("stacked_with_footer_actions"),
  },
  {
    id: 6,
    component: FlyoutMenus6,
    rawString_VUE: FlyoutMenusVUE6,
    rawString_React: FlyoutMenusReact6,
    rawString_HTML: FlyoutMenusHTML6,
    title: capitalizeString("stacked_with_footer_list"),
  },
  {
    id: 7,
    component: FlyoutMenus7,
    rawString_VUE: FlyoutMenusVUE7,
    rawString_React: FlyoutMenusReact7,
    rawString_HTML: FlyoutMenusHTML7,
    title: capitalizeString("two_column"),
  },
];

const FlyoutMenus = () => {
  return (
    <>
      <BlockBreadCrumb title={"Flyout Menus"} />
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

export default FlyoutMenus;
