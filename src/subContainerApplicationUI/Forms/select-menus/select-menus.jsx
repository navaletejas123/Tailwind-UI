import React from "react";
import { capitalizeString } from "../../../common/StringOpration/capitalizeString";
import BlockBreadCrumb from "../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../subcomponent/PreviewCode/PreviceCodeSection";

import SelectMenus1 from "../../../components/application-ui/forms/select-menus/branded_with_supported_text";
import SelectMenus2 from "../../../components/application-ui/forms/select-menus/custom_with_avatar";
import SelectMenus3 from "../../../components/application-ui/forms/select-menus/custom_with_check_on_left";
import SelectMenus4 from "../../../components/application-ui/forms/select-menus/custom_with_status_indicator";
import SelectMenus5 from "../../../components/application-ui/forms/select-menus/simple_custom";
import SelectMenus6 from "../../../components/application-ui/forms/select-menus/simple_native";
import SelectMenus7 from "../../../components/application-ui/forms/select-menus/with_secondary_text";

// First changes
import SelectMenusReact1 from "!!raw-loader!!../../../components/application-ui/forms/select-menus/branded_with_supported_text";
import SelectMenusReact2 from "!!raw-loader!!../../../components/application-ui/forms/select-menus/custom_with_avatar";
import SelectMenusReact3 from "!!raw-loader!!../../../components/application-ui/forms/select-menus/custom_with_check_on_left";
import SelectMenusReact4 from "!!raw-loader!!../../../components/application-ui/forms/select-menus/custom_with_status_indicator";
import SelectMenusReact5 from "!!raw-loader!!../../../components/application-ui/forms/select-menus/simple_custom";
import SelectMenusReact6 from "!!raw-loader!!../../../components/application-ui/forms/select-menus/simple_native";
import SelectMenusReact7 from "!!raw-loader!!../../../components/application-ui/forms/select-menus/with_secondary_text";

// Second changes
import SelectMenusVUE1 from "!!raw-loader!!../../../vue/components/application-ui/forms/select-menus/branded_with_supported_text.vue";
import SelectMenusVUE2 from "!!raw-loader!!../../../vue/components/application-ui/forms/select-menus/custom_with_avatar.vue";
import SelectMenusVUE3 from "!!raw-loader!!../../../vue/components/application-ui/forms/select-menus/custom_with_check_on_left.vue";
import SelectMenusVUE4 from "!!raw-loader!!../../../vue/components/application-ui/forms/select-menus/custom_with_status_indicator.vue";
import SelectMenusVUE5 from "!!raw-loader!!../../../vue/components/application-ui/forms/select-menus/simple_custom.vue";
import SelectMenusVUE6 from "!!raw-loader!!../../../vue/components/application-ui/forms/select-menus/simple_native.vue";
import SelectMenusVUE7 from "!!raw-loader!!../../../vue/components/application-ui/forms/select-menus/with_secondary_text.vue";

// Third changes
import SelectMenusHTML1 from "!!raw-loader!!../../../html/components/application-ui/forms/select-menus/branded_with_supported_text.html";
import SelectMenusHTML2 from "!!raw-loader!!../../../html/components/application-ui/forms/select-menus/custom_with_avatar.html";
import SelectMenusHTML3 from "!!raw-loader!!../../../html/components/application-ui/forms/select-menus/custom_with_check_on_left.html";
import SelectMenusHTML4 from "!!raw-loader!!../../../html/components/application-ui/forms/select-menus/custom_with_status_indicator.html";
import SelectMenusHTML5 from "!!raw-loader!!../../../html/components/application-ui/forms/select-menus/simple_custom.html";
import SelectMenusHTML6 from "!!raw-loader!!../../../html/components/application-ui/forms/select-menus/simple_native.html";
import SelectMenusHTML7 from "!!raw-loader!!../../../html/components/application-ui/forms/select-menus/with_secondary_text.html";

const ComponentData = [
  {
    id: 1,
    component: SelectMenus1,
    rawString_VUE: SelectMenusVUE1,
    rawString_React: SelectMenusReact1,
    rawString_HTML: SelectMenusHTML1,
    title: "Branded with Supported Text", // You can customize the title as needed
  },
  {
    id: 2,
    component: SelectMenus2,
    rawString_VUE: SelectMenusVUE2,
    rawString_React: SelectMenusReact2,
    rawString_HTML: SelectMenusHTML2,
    title: "Custom with Avatar",
  },
  {
    id: 3,
    component: SelectMenus3,
    rawString_VUE: SelectMenusVUE3,
    rawString_React: SelectMenusReact3,
    rawString_HTML: SelectMenusHTML3,
    title: "Custom with Check on Left",
  },
  {
    id: 4,
    component: SelectMenus4,
    rawString_VUE: SelectMenusVUE4,
    rawString_React: SelectMenusReact4,
    rawString_HTML: SelectMenusHTML4,
    title: "Custom with Status Indicator",
  },
  {
    id: 5,
    component: SelectMenus5,
    rawString_VUE: SelectMenusVUE5,
    rawString_React: SelectMenusReact5,
    rawString_HTML: SelectMenusHTML5,
    title: "Simple Custom",
  },
  {
    id: 6,
    component: SelectMenus6,
    rawString_VUE: SelectMenusVUE6,
    rawString_React: SelectMenusReact6,
    rawString_HTML: SelectMenusHTML6,
    title: "Simple Native",
  },
  {
    id: 7,
    component: SelectMenus7,
    rawString_VUE: SelectMenusVUE7,
    rawString_React: SelectMenusReact7,
    rawString_HTML: SelectMenusHTML7,
    title: "With Secondary Text",
  },
];

// Use ComponentDataSelectMenus as needed in your application

const SelectMenus = () => {
  return (
    <>
      <BlockBreadCrumb title={"Select Menus "} />
      {ComponentData.map((obj) => {
        return (
          <PreviewCodeSection
            key={obj?.id}
            Component={obj?.component}
            rawString_VUE={obj?.rawString_VUE}
            rawString_React={obj?.rawString_React}
            rawString_HTML={obj?.rawString_HTML}
            title={obj?.title}
            classList={
              "flex  flex-[1/2]  py-16 px-8 bg-[#f9fafb] flex-col"
            }
          />
        );
      })}
    </>
  );
};

export default SelectMenus;
