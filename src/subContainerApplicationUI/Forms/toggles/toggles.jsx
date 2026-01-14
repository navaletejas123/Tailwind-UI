import React from "react";
import { capitalizeString } from "../../../common/StringOpration/capitalizeString";
import BlockBreadCrumb from "../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../subcomponent/PreviewCode/PreviceCodeSection";

import Toggles1 from "../../../components/application-ui/forms/toggles/short_toggle";
import Toggles2 from "../../../components/application-ui/forms/toggles/simple_toggle";
import Toggles3 from "../../../components/application-ui/forms/toggles/toggle_with_icon";
import Toggles4 from "../../../components/application-ui/forms/toggles/with_left_label_and_description";
import Toggles5 from "../../../components/application-ui/forms/toggles/with_right_label";

// First changes
import TogglesReact1 from "!!raw-loader!!../../../components/application-ui/forms/toggles/short_toggle";
import TogglesReact2 from "!!raw-loader!!../../../components/application-ui/forms/toggles/simple_toggle";
import TogglesReact3 from "!!raw-loader!!../../../components/application-ui/forms/toggles/toggle_with_icon";
import TogglesReact4 from "!!raw-loader!!../../../components/application-ui/forms/toggles/with_left_label_and_description";
import TogglesReact5 from "!!raw-loader!!../../../components/application-ui/forms/toggles/with_right_label";

// Second changes
import TogglesVUE1 from "!!raw-loader!!../../../vue/components/application-ui/forms/toggles/short_toggle.vue";
import TogglesVUE2 from "!!raw-loader!!../../../vue/components/application-ui/forms/toggles/simple_toggle.vue";
import TogglesVUE3 from "!!raw-loader!!../../../vue/components/application-ui/forms/toggles/toggle_with_icon.vue";
import TogglesVUE4 from "!!raw-loader!!../../../vue/components/application-ui/forms/toggles/with_left_label_and_description.vue";
import TogglesVUE5 from "!!raw-loader!!../../../vue/components/application-ui/forms/toggles/with_right_label.vue";

// Third changes
import TogglesHTML1 from "!!raw-loader!!../../../html/components/application-ui/forms/toggles/short_toggle.html";
import TogglesHTML2 from "!!raw-loader!!../../../html/components/application-ui/forms/toggles/simple_toggle.html";
import TogglesHTML3 from "!!raw-loader!!../../../html/components/application-ui/forms/toggles/toggle_with_icon.html";
import TogglesHTML4 from "!!raw-loader!!../../../html/components/application-ui/forms/toggles/with_left_label_and_description.html";
import TogglesHTML5 from "!!raw-loader!!../../../html/components/application-ui/forms/toggles/with_right_label.html";

const ComponentData = [
  {
    id: 1,
    component: Toggles1,
    rawString_VUE: TogglesVUE1,
    rawString_React: TogglesReact1,
    rawString_HTML: TogglesHTML1,
    title: "Short Toggle", // You can customize the title as needed
  },
  {
    id: 2,
    component: Toggles2,
    rawString_VUE: TogglesVUE2,
    rawString_React: TogglesReact2,
    rawString_HTML: TogglesHTML2,
    title: "Simple Toggle",
  },
  {
    id: 3,
    component: Toggles3,
    rawString_VUE: TogglesVUE3,
    rawString_React: TogglesReact3,
    rawString_HTML: TogglesHTML3,
    title: "Toggle with Icon",
  },
  {
    id: 4,
    component: Toggles4,
    rawString_VUE: TogglesVUE4,
    rawString_React: TogglesReact4,
    rawString_HTML: TogglesHTML4,
    title: "With Left Label and Description",
  },
  {
    id: 5,
    component: Toggles5,
    rawString_VUE: TogglesVUE5,
    rawString_React: TogglesReact5,
    rawString_HTML: TogglesHTML5,
    title: "With Right Label",
  },
];

// Use ComponentDataToggles as needed in your application

// Use ComponentDataTextAreas as needed in your application

const Toggles = () => {
  return (
    <>
      <BlockBreadCrumb title={"Toggles"} />
      {ComponentData.map((obj) => {
        return (
          <PreviewCodeSection
            key={obj?.id}
            Component={obj?.component}
            rawString_VUE={obj?.rawString_VUE}
            rawString_React={obj?.rawString_React}
            rawString_HTML={obj?.rawString_HTML}
            title={obj?.title}
            classList={"flex justify-center py-24 px-24"}
            height={"25vh"}
          />
        );
      })}
    </>
  );
};

export default Toggles;
