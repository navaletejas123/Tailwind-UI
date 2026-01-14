import React from "react";
import { capitalizeString } from "../../../common/StringOpration/capitalizeString";
import BlockBreadCrumb from "../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../subcomponent/PreviewCode/PreviceCodeSection";

import Checkboxes1 from "../../../components/application-ui/forms/checkboxes/list_with_checkbox_on_right";
import Checkboxes2 from "../../../components/application-ui/forms/checkboxes/list_with_description";
import Checkboxes3 from "../../../components/application-ui/forms/checkboxes/list_with_inline_description";
import Checkboxes4 from "../../../components/application-ui/forms/checkboxes/simple_list_with_heading";

// Dynamic changes based on the number of import statements
import CheckboxesReact1 from "!!raw-loader!!../../../components/application-ui/forms/checkboxes/list_with_checkbox_on_right";
import CheckboxesReact2 from "!!raw-loader!!../../../components/application-ui/forms/checkboxes/list_with_description";
import CheckboxesReact3 from "!!raw-loader!!../../../components/application-ui/forms/checkboxes/list_with_inline_description";
import CheckboxesReact4 from "!!raw-loader!!../../../components/application-ui/forms/checkboxes/simple_list_with_heading";

// Second changes
import CheckboxesVUE1 from "!!raw-loader!!../../../vue/components/application-ui/forms/checkboxes/list_with_checkbox_on_right.vue";
import CheckboxesVUE2 from "!!raw-loader!!../../../vue/components/application-ui/forms/checkboxes/list_with_description.vue";
import CheckboxesVUE3 from "!!raw-loader!!../../../vue/components/application-ui/forms/checkboxes/list_with_inline_description.vue";
import CheckboxesVUE4 from "!!raw-loader!!../../../vue/components/application-ui/forms/checkboxes/simple_list_with_heading.vue";

// Third changes
import CheckboxesHTML1 from "!!raw-loader!!../../../html/components/application-ui/forms/checkboxes/list_with_checkbox_on_right.html";
import CheckboxesHTML2 from "!!raw-loader!!../../../html/components/application-ui/forms/checkboxes/list_with_description.html";
import CheckboxesHTML3 from "!!raw-loader!!../../../html/components/application-ui/forms/checkboxes/list_with_inline_description.html";
import CheckboxesHTML4 from "!!raw-loader!!../../../html/components/application-ui/forms/checkboxes/simple_list_with_heading.html";

const ComponentData = [
  {
    id: 1,
    component: Checkboxes1,
    rawString_VUE: CheckboxesVUE1,
    rawString_React: CheckboxesReact1,
    rawString_HTML: CheckboxesHTML1,
    title: capitalizeString("list_with_checkbox_on_right"),
  },
  {
    id: 2,
    component: Checkboxes2,
    rawString_VUE: CheckboxesVUE2,
    rawString_React: CheckboxesReact2,
    rawString_HTML: CheckboxesHTML2,
    title: capitalizeString("list_with_description"),
  },
  {
    id: 3,
    component: Checkboxes3,
    rawString_VUE: CheckboxesVUE3,
    rawString_React: CheckboxesReact3,
    rawString_HTML: CheckboxesHTML3,
    title: capitalizeString("list_with_inline_description"),
  },
  {
    id: 4,
    component: Checkboxes4,
    rawString_VUE: CheckboxesVUE4,
    rawString_React: CheckboxesReact4,
    rawString_HTML: CheckboxesHTML4,
    title: capitalizeString("simple_list_with_heading"),
  },
];

// Additional changes or modifications can be made as per your requirements.

const Checkboxes = () => {
  return (
    <>
      <BlockBreadCrumb title={"Checkbox "} />
      {ComponentData.map((obj) => {
        return (
          <PreviewCodeSection
            key={obj?.id}
            Component={obj?.component}
            rawString_VUE={obj?.rawString_VUE}
            rawString_React={obj?.rawString_React}
            rawString_HTML={obj?.rawString_HTML}
            title={obj?.title}
            classList={"flex justify-center  py-16 "}
          />
        );
      })}
    </>
  );
};

export default Checkboxes;
