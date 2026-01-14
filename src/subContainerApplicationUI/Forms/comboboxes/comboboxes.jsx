import React from "react";
import { capitalizeString } from "../../../common/StringOpration/capitalizeString";
import BlockBreadCrumb from "../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../subcomponent/PreviewCode/PreviceCodeSection";

import Comboboxes1 from "../../../components/application-ui/forms/comboboxes/simple";
import Comboboxes2 from "../../../components/application-ui/forms/comboboxes/with_check_on_left";
import Comboboxes3 from "../../../components/application-ui/forms/comboboxes/with_image";
import Comboboxes4 from "../../../components/application-ui/forms/comboboxes/with_secondary_text";
import Comboboxes5 from "../../../components/application-ui/forms/comboboxes/with_status_indicator";

// Dynamic changes based on the number of import statements
import ComboboxesReact1 from "!!raw-loader!!../../../components/application-ui/forms/comboboxes/simple";
import ComboboxesReact2 from "!!raw-loader!!../../../components/application-ui/forms/comboboxes/with_check_on_left";
import ComboboxesReact3 from "!!raw-loader!!../../../components/application-ui/forms/comboboxes/with_image";
import ComboboxesReact4 from "!!raw-loader!!../../../components/application-ui/forms/comboboxes/with_secondary_text";
import ComboboxesReact5 from "!!raw-loader!!../../../components/application-ui/forms/comboboxes/with_status_indicator";

// Second changes
import ComboboxesVUE1 from "!!raw-loader!!../../../vue/components/application-ui/forms/comboboxes/simple.vue";
import ComboboxesVUE2 from "!!raw-loader!!../../../vue/components/application-ui/forms/comboboxes/with_check_on_left.vue";
import ComboboxesVUE3 from "!!raw-loader!!../../../vue/components/application-ui/forms/comboboxes/with_image.vue";
import ComboboxesVUE4 from "!!raw-loader!!../../../vue/components/application-ui/forms/comboboxes/with_secondary_text.vue";
import ComboboxesVUE5 from "!!raw-loader!!../../../vue/components/application-ui/forms/comboboxes/with_status_indicator.vue";

// Third changes
import ComboboxesHTML1 from "!!raw-loader!!../../../html/components/application-ui/forms/comboboxes/simple.html";
import ComboboxesHTML2 from "!!raw-loader!!../../../html/components/application-ui/forms/comboboxes/with_check_on_left.html";
import ComboboxesHTML3 from "!!raw-loader!!../../../html/components/application-ui/forms/comboboxes/with_image.html";
import ComboboxesHTML4 from "!!raw-loader!!../../../html/components/application-ui/forms/comboboxes/with_secondary_text.html";
import ComboboxesHTML5 from "!!raw-loader!!../../../html/components/application-ui/forms/comboboxes/with_status_indicator.html";

const ComponentData = [
  {
    id: 1,
    component: Comboboxes1,
    rawString_VUE: ComboboxesVUE1,
    rawString_React: ComboboxesReact1,
    rawString_HTML: ComboboxesHTML1,
    title: capitalizeString("simple"),
  },
  {
    id: 2,
    component: Comboboxes2,
    rawString_VUE: ComboboxesVUE2,
    rawString_React: ComboboxesReact2,
    rawString_HTML: ComboboxesHTML2,
    title: capitalizeString("with_check_on_left"),
  },
  {
    id: 3,
    component: Comboboxes3,
    rawString_VUE: ComboboxesVUE3,
    rawString_React: ComboboxesReact3,
    rawString_HTML: ComboboxesHTML3,
    title: capitalizeString("with_image"),
  },
  {
    id: 4,
    component: Comboboxes4,
    rawString_VUE: ComboboxesVUE4,
    rawString_React: ComboboxesReact4,
    rawString_HTML: ComboboxesHTML4,
    title: capitalizeString("with_secondary_text"),
  },
  {
    id: 5,
    component: Comboboxes5,
    rawString_VUE: ComboboxesVUE5,
    rawString_React: ComboboxesReact5,
    rawString_HTML: ComboboxesHTML5,
    title: capitalizeString("with_status_indicator"),
  },
];

// Additional changes or modifications can be made as per your requirements.

const Comboboxes = () => {
  return (
    <>
      <BlockBreadCrumb title={"Comboboxes"} />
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

export default Comboboxes;
