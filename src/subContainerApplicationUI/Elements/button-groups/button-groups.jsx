import React from "react";
import BlockBreadCrumb from "../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../subcomponent/PreviewCode/PreviceCodeSection";

import ButtonGroups1 from "../../../components/application-ui/elements/button-groups/basic";
import ButtonGroups2 from "../../../components/application-ui/elements/button-groups/icon_only";
import ButtonGroups3 from "../../../components/application-ui/elements/button-groups/with_checkbox_and_dropdown";
import ButtonGroups4 from "../../../components/application-ui/elements/button-groups/with_dropdown";
import ButtonGroups5 from "../../../components/application-ui/elements/button-groups/with_stat";

// First changes
import ButtonGroupsReact1 from "!!raw-loader!!../../../components/application-ui/elements/button-groups/basic";
import ButtonGroupsReact2 from "!!raw-loader!!../../../components/application-ui/elements/button-groups/icon_only";
import ButtonGroupsReact3 from "!!raw-loader!!../../../components/application-ui/elements/button-groups/with_checkbox_and_dropdown";
import ButtonGroupsReact4 from "!!raw-loader!!../../../components/application-ui/elements/button-groups/with_dropdown";
import ButtonGroupsReact5 from "!!raw-loader!!../../../components/application-ui/elements/button-groups/with_stat";

// Second changes
import ButtonGroupsVUE1 from "!!raw-loader!!../../../vue/components/application-ui/elements/button-groups/basic.vue";
import ButtonGroupsVUE2 from "!!raw-loader!!../../../vue/components/application-ui/elements/button-groups/icon_only.vue";
import ButtonGroupsVUE3 from "!!raw-loader!!../../../vue/components/application-ui/elements/button-groups/with_checkbox_and_dropdown.vue";
import ButtonGroupsVUE4 from "!!raw-loader!!../../../vue/components/application-ui/elements/button-groups/with_dropdown.vue";
import ButtonGroupsVUE5 from "!!raw-loader!!../../../vue/components/application-ui/elements/button-groups/with_stat.vue";

// Third changes
import ButtonGroupsHTML1 from "!!raw-loader!!../../../html/components/application-ui/elements/button-groups/basic.html";
import ButtonGroupsHTML2 from "!!raw-loader!!../../../html/components/application-ui/elements/button-groups/icon_only.html";
import ButtonGroupsHTML3 from "!!raw-loader!!../../../html/components/application-ui/elements/button-groups/with_checkbox_and_dropdown.html";
import ButtonGroupsHTML4 from "!!raw-loader!!../../../html/components/application-ui/elements/button-groups/with_dropdown.html";
import ButtonGroupsHTML5 from "!!raw-loader!!../../../html/components/application-ui/elements/button-groups/with_stat.html";

const ComponentData = [
  {
    id: 1,
    component: ButtonGroups1,
    rawString_VUE: ButtonGroupsVUE1,
    rawString_React: ButtonGroupsReact1,
    rawString_HTML: ButtonGroupsHTML1,
    title: "Basic",
  },
  {
    id: 2,
    component: ButtonGroups2,
    rawString_VUE: ButtonGroupsVUE2,
    rawString_React: ButtonGroupsReact2,
    rawString_HTML: ButtonGroupsHTML2,
    title: "Icon Only",
  },
  {
    id: 3,
    component: ButtonGroups3,
    rawString_VUE: ButtonGroupsVUE3,
    rawString_React: ButtonGroupsReact3,
    rawString_HTML: ButtonGroupsHTML3,
    title: "With Checkbox and Dropdown",
  },
  {
    id: 4,
    component: ButtonGroups4,
    rawString_VUE: ButtonGroupsVUE4,
    rawString_React: ButtonGroupsReact4,
    rawString_HTML: ButtonGroupsHTML4,
    title: "With Dropdown",
  },
  {
    id: 5,
    component: ButtonGroups5,
    rawString_VUE: ButtonGroupsVUE5,
    rawString_React: ButtonGroupsReact5,
    rawString_HTML: ButtonGroupsHTML5,
    title: "With Stat",
  },
];

const ButtonGroups = () => {
  return (
    <>
      <BlockBreadCrumb title={"Button Groups"} />
      {ComponentData.map((obj) => {
        return (
          <PreviewCodeSection
            key={obj?.id}
            Component={obj?.component}
            rawString_VUE={obj?.rawString_VUE}
            rawString_React={obj?.rawString_React}
            rawString_HTML={obj?.rawString_HTML}
            title={obj?.title}
            height={"20vh"}
            classList={" flex justify-center items-center gap-16"}
          />
        );
      })}
    </>
  );
};

export default ButtonGroups;
