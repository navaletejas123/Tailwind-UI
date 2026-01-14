import React from "react";
import { capitalizeString } from "../../../common/StringOpration/capitalizeString";
import BlockBreadCrumb from "../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../subcomponent/PreviewCode/PreviceCodeSection";


import ActionPanels1 from "../../../components/application-ui/forms/action-panels/simple";
import ActionPanels2 from "../../../components/application-ui/forms/action-panels/simple_well";
import ActionPanels3 from "../../../components/application-ui/forms/action-panels/with_button_at_top_right";
import ActionPanels4 from "../../../components/application-ui/forms/action-panels/with_button_on_right";
import ActionPanels5 from "../../../components/application-ui/forms/action-panels/with_input";
import ActionPanels6 from "../../../components/application-ui/forms/action-panels/with_link";
import ActionPanels7 from "../../../components/application-ui/forms/action-panels/with_toggle";
import ActionPanels8 from "../../../components/application-ui/forms/action-panels/with_well";

// Dynamic changes based on the number of import statements
import ActionPanelsReact1 from "!!raw-loader!!../../../components/application-ui/forms/action-panels/simple";
import ActionPanelsReact2 from "!!raw-loader!!../../../components/application-ui/forms/action-panels/simple_well";
import ActionPanelsReact3 from "!!raw-loader!!../../../components/application-ui/forms/action-panels/with_button_at_top_right";
import ActionPanelsReact4 from "!!raw-loader!!../../../components/application-ui/forms/action-panels/with_button_on_right";
import ActionPanelsReact5 from "!!raw-loader!!../../../components/application-ui/forms/action-panels/with_input";
import ActionPanelsReact6 from "!!raw-loader!!../../../components/application-ui/forms/action-panels/with_link";
import ActionPanelsReact7 from "!!raw-loader!!../../../components/application-ui/forms/action-panels/with_toggle";
import ActionPanelsReact8 from "!!raw-loader!!../../../components/application-ui/forms/action-panels/with_well";

// Second changes
import ActionPanelsVUE1 from "!!raw-loader!!../../../vue/components/application-ui/forms/action-panels/simple.vue";
import ActionPanelsVUE2 from "!!raw-loader!!../../../vue/components/application-ui/forms/action-panels/simple_well.vue";
import ActionPanelsVUE3 from "!!raw-loader!!../../../vue/components/application-ui/forms/action-panels/with_button_at_top_right.vue";
import ActionPanelsVUE4 from "!!raw-loader!!../../../vue/components/application-ui/forms/action-panels/with_button_on_right.vue";
import ActionPanelsVUE5 from "!!raw-loader!!../../../vue/components/application-ui/forms/action-panels/with_input.vue";
import ActionPanelsVUE6 from "!!raw-loader!!../../../vue/components/application-ui/forms/action-panels/with_link.vue";
import ActionPanelsVUE7 from "!!raw-loader!!../../../vue/components/application-ui/forms/action-panels/with_toggle.vue";
import ActionPanelsVUE8 from "!!raw-loader!!../../../vue/components/application-ui/forms/action-panels/with_well.vue";

// Third changes
import ActionPanelsHTML1 from "!!raw-loader!!../../../html/components/application-ui/forms/action-panels/simple.html";
import ActionPanelsHTML2 from "!!raw-loader!!../../../html/components/application-ui/forms/action-panels/simple_well.html";
import ActionPanelsHTML3 from "!!raw-loader!!../../../html/components/application-ui/forms/action-panels/with_button_at_top_right.html";
import ActionPanelsHTML4 from "!!raw-loader!!../../../html/components/application-ui/forms/action-panels/with_button_on_right.html";
import ActionPanelsHTML5 from "!!raw-loader!!../../../html/components/application-ui/forms/action-panels/with_input.html";
import ActionPanelsHTML6 from "!!raw-loader!!../../../html/components/application-ui/forms/action-panels/with_link.html";
import ActionPanelsHTML7 from "!!raw-loader!!../../../html/components/application-ui/forms/action-panels/with_toggle.html";
import ActionPanelsHTML8 from "!!raw-loader!!../../../html/components/application-ui/forms/action-panels/with_well.html";


const ComponentData = [
  {
    id: 1,
    component: ActionPanels1,
    rawString_VUE: ActionPanelsVUE1,
    rawString_React: ActionPanelsReact1,
    rawString_HTML: ActionPanelsHTML1,
    title: capitalizeString("simple"),
  },
  {
    id: 2,
    component: ActionPanels2,
    rawString_VUE: ActionPanelsVUE2,
    rawString_React: ActionPanelsReact2,
    rawString_HTML: ActionPanelsHTML2,
    title: capitalizeString("simple_well"),
  },
  {
    id: 3,
    component: ActionPanels3,
    rawString_VUE: ActionPanelsVUE3,
    rawString_React: ActionPanelsReact3,
    rawString_HTML: ActionPanelsHTML3,
    title: capitalizeString("with_button_at_top_right"),
  },
  {
    id: 4,
    component: ActionPanels4,
    rawString_VUE: ActionPanelsVUE4,
    rawString_React: ActionPanelsReact4,
    rawString_HTML: ActionPanelsHTML4,
    title: capitalizeString("with_button_on_right"),
  },
  {
    id: 5,
    component: ActionPanels5,
    rawString_VUE: ActionPanelsVUE5,
    rawString_React: ActionPanelsReact5,
    rawString_HTML: ActionPanelsHTML5,
    title: capitalizeString("with_input"),
  },
  {
    id: 6,
    component: ActionPanels6,
    rawString_VUE: ActionPanelsVUE6,
    rawString_React: ActionPanelsReact6,
    rawString_HTML: ActionPanelsHTML6,
    title: capitalizeString("with_link"),
  },
  {
    id: 7,
    component: ActionPanels7,
    rawString_VUE: ActionPanelsVUE7,
    rawString_React: ActionPanelsReact7,
    rawString_HTML: ActionPanelsHTML7,
    title: capitalizeString("with_toggle"),
  },
  {
    id: 8,
    component: ActionPanels8,
    rawString_VUE: ActionPanelsVUE8,
    rawString_React: ActionPanelsReact8,
    rawString_HTML: ActionPanelsHTML8,
    title: capitalizeString("with_well"),
  },
];

// Additional changes or modifications can be made as per your requirements.

const ActionPanels = () => {
  return (
    <>
    <BlockBreadCrumb title={"Action Panel"} />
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

  )
};

export default ActionPanels;
