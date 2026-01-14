import React from "react";
import { capitalizeString } from "../../../common/StringOpration/capitalizeString";
import BlockBreadCrumb from "../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../subcomponent/PreviewCode/PreviceCodeSection";

import TextAreas1 from "../../../components/application-ui/forms/textareas/simple";
import TextAreas2 from "../../../components/application-ui/forms/textareas/with_avatar_and_actions";
import TextAreas3 from "../../../components/application-ui/forms/textareas/with_preview_button";
import TextAreas4 from "../../../components/application-ui/forms/textareas/with_title_and_pill_actions";
import TextAreas5 from "../../../components/application-ui/forms/textareas/with_underline_and_actions";

// First changes
import TextAreasReact1 from "!!raw-loader!!../../../components/application-ui/forms/textareas/simple";
import TextAreasReact2 from "!!raw-loader!!../../../components/application-ui/forms/textareas/with_avatar_and_actions";
import TextAreasReact3 from "!!raw-loader!!../../../components/application-ui/forms/textareas/with_preview_button";
import TextAreasReact4 from "!!raw-loader!!../../../components/application-ui/forms/textareas/with_title_and_pill_actions";
import TextAreasReact5 from "!!raw-loader!!../../../components/application-ui/forms/textareas/with_underline_and_actions";

// Second changes
import TextAreasVUE1 from "!!raw-loader!!../../../vue/components/application-ui/forms/textareas/simple.vue";
import TextAreasVUE2 from "!!raw-loader!!../../../vue/components/application-ui/forms/textareas/with_avatar_and_actions.vue";
import TextAreasVUE3 from "!!raw-loader!!../../../vue/components/application-ui/forms/textareas/with_preview_button.vue";
import TextAreasVUE4 from "!!raw-loader!!../../../vue/components/application-ui/forms/textareas/with_title_and_pill_actions.vue";
import TextAreasVUE5 from "!!raw-loader!!../../../vue/components/application-ui/forms/textareas/with_underline_and_actions.vue";

// Third changes
import TextAreasHTML1 from "!!raw-loader!!../../../html/components/application-ui/forms/textareas/simple.html";
import TextAreasHTML2 from "!!raw-loader!!../../../html/components/application-ui/forms/textareas/with_avatar_and_actions.html";
import TextAreasHTML3 from "!!raw-loader!!../../../html/components/application-ui/forms/textareas/with_preview_button.html";
import TextAreasHTML4 from "!!raw-loader!!../../../html/components/application-ui/forms/textareas/with_title_and_pill_actions.html";
import TextAreasHTML5 from "!!raw-loader!!../../../html/components/application-ui/forms/textareas/with_underline_and_actions.html";

const ComponentData = [
  {
    id: 1,
    component: TextAreas1,
    rawString_VUE: TextAreasVUE1,
    rawString_React: TextAreasReact1,
    rawString_HTML: TextAreasHTML1,
    title: "Simple", // You can customize the title as needed
    classList: "  py-24  sm:px-96",
  },
  {
    id: 2,
    component: TextAreas2,
    rawString_VUE: TextAreasVUE2,
    rawString_React: TextAreasReact2,
    rawString_HTML: TextAreasHTML2,
    title: "With Avatar and Actions",
    classList: "  py-24  sm:px-96",
  },
  {
    id: 3,
    component: TextAreas3,
    rawString_VUE: TextAreasVUE3,
    rawString_React: TextAreasReact3,
    rawString_HTML: TextAreasHTML3,
    title: "With Preview Button",
    classList: "  py-24  sm:px-96",
  },
  {
    id: 4,
    component: TextAreas4,
    rawString_VUE: TextAreasVUE4,
    rawString_React: TextAreasReact4,
    rawString_HTML: TextAreasHTML4,
    title: "With Title and Pill Actions",
    classList: "  py-24  sm:px-96",
  },
  {
    id: 5,
    component: TextAreas5,
    rawString_VUE: TextAreasVUE5,
    rawString_React: TextAreasReact5,
    rawString_HTML: TextAreasHTML5,
    title: "With Underline and Actions",
    classList: "  py-24  sm:px-96",
  },
];

const TextAreas = () => {
  return (
    <>
      <BlockBreadCrumb title={"Text Areas"} />
      {ComponentData.map((obj) => {
        return (
          <PreviewCodeSection
            key={obj?.id}
            Component={obj?.component}
            rawString_VUE={obj?.rawString_VUE}
            rawString_React={obj?.rawString_React}
            rawString_HTML={obj?.rawString_HTML}
            title={obj?.title}
            classList={obj?.classList}
          />
        );
      })}
    </>
  );
};

export default TextAreas;
