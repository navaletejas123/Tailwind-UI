import React from "react";
import { capitalizeString } from "../../../common/StringOpration/capitalizeString";
import BlockBreadCrumb from "../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../subcomponent/PreviewCode/PreviceCodeSection";

import Checkboxes1 from "../../../components/application-ui/forms/form-layouts/labels_on_left";
import Checkboxes2 from "../../../components/application-ui/forms/form-layouts/stacked";
import Checkboxes3 from "../../../components/application-ui/forms/form-layouts/stacked_on_dark";
import Checkboxes4 from "../../../components/application-ui/forms/form-layouts/two_column";
import Checkboxes5 from "../../../components/application-ui/forms/form-layouts/two_column_with_cards";

// Dynamic changes based on the number of import statements
import CheckboxesReact1 from "!!raw-loader!!../../../components/application-ui/forms/form-layouts/labels_on_left";
import CheckboxesReact2 from "!!raw-loader!!../../../components/application-ui/forms/form-layouts/stacked";
import CheckboxesReact3 from "!!raw-loader!!../../../components/application-ui/forms/form-layouts/stacked_on_dark";
import CheckboxesReact4 from "!!raw-loader!!../../../components/application-ui/forms/form-layouts/two_column";
import CheckboxesReact5 from "!!raw-loader!!../../../components/application-ui/forms/form-layouts/two_column_with_cards";

// Second changes
import CheckboxesVUE1 from "!!raw-loader!!../../../vue/components/application-ui/forms/form-layouts/labels_on_left.vue";
import CheckboxesVUE2 from "!!raw-loader!!../../../vue/components/application-ui/forms/form-layouts/stacked.vue";
import CheckboxesVUE3 from "!!raw-loader!!../../../vue/components/application-ui/forms/form-layouts/stacked_on_dark.vue";
import CheckboxesVUE4 from "!!raw-loader!!../../../vue/components/application-ui/forms/form-layouts/two_column.vue";
import CheckboxesVUE5 from "!!raw-loader!!../../../vue/components/application-ui/forms/form-layouts/two_column_with_cards.vue";

// Third changes
import CheckboxesHTML1 from "!!raw-loader!!../../../html/components/application-ui/forms/form-layouts/labels_on_left.html";
import CheckboxesHTML2 from "!!raw-loader!!../../../html/components/application-ui/forms/form-layouts/stacked.html";
import CheckboxesHTML3 from "!!raw-loader!!../../../html/components/application-ui/forms/form-layouts/stacked_on_dark.html";
import CheckboxesHTML4 from "!!raw-loader!!../../../html/components/application-ui/forms/form-layouts/two_column.html";
import CheckboxesHTML5 from "!!raw-loader!!../../../html/components/application-ui/forms/form-layouts/two_column_with_cards.html";

const ComponentData = [
  {
    id: 1,
    component: Checkboxes1,
    rawString_VUE: CheckboxesVUE1,
    rawString_React: CheckboxesReact1,
    rawString_HTML: CheckboxesHTML1,
    title: capitalizeString("labels_on_left"),
    classList: "flex justify-center  py-16 px-8  ",
  },
  {
    id: 2,
    component: Checkboxes2,
    rawString_VUE: CheckboxesVUE2,
    rawString_React: CheckboxesReact2,
    rawString_HTML: CheckboxesHTML2,
    title: capitalizeString("stacked"),
    classList: "flex justify-center  py-16 px-8 ",
  },
  {
    id: 3,
    component: Checkboxes3,
    rawString_VUE: CheckboxesVUE3,
    rawString_React: CheckboxesReact3,
    rawString_HTML: CheckboxesHTML3,
    title: capitalizeString("stacked_on_dark"),
    classList: "flex justify-center  py-16 px-8 bg-[rgb(17,24,39)]",
  },
  {
    id: 4,
    component: Checkboxes4,
    rawString_VUE: CheckboxesVUE4,
    rawString_React: CheckboxesReact4,
    rawString_HTML: CheckboxesHTML4,
    title: capitalizeString("two_column"),
    classList: "flex justify-center  py-16 px-8 ",
  },
  {
    id: 5,
    component: Checkboxes5,
    rawString_VUE: CheckboxesVUE5,
    rawString_React: CheckboxesReact5,
    rawString_HTML: CheckboxesHTML5,
    title: capitalizeString("two_column_with_cards"),
    classList: "flex justify-center  py-16 px-8 bg-[#f9fafb] ",
  },
];

// Additional changes or modifications can be made as per your requirements.

const FormLayouts = () => {
  return (
    <>
      <BlockBreadCrumb title={"Form Layouts "} />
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

export default FormLayouts;
