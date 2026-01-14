import React from "react";
import BlockBreadCrumb from "../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../subcomponent/PreviewCode/PreviceCodeSection";

import Dropdowns1 from "../../../components/application-ui/elements/dropdowns/simple";
import Dropdowns2 from "../../../components/application-ui/elements/dropdowns/with_dividers";
import Dropdowns3 from "../../../components/application-ui/elements/dropdowns/with_icons";
import Dropdowns4 from "../../../components/application-ui/elements/dropdowns/with_minimal_menu_icon";
import Dropdowns5 from "../../../components/application-ui/elements/dropdowns/with_simple_header";

// First changes
import DropdownsReact1 from "!!raw-loader!!../../../components/application-ui/elements/dropdowns/simple";
import DropdownsReact2 from "!!raw-loader!!../../../components/application-ui/elements/dropdowns/with_dividers";
import DropdownsReact3 from "!!raw-loader!!../../../components/application-ui/elements/dropdowns/with_icons";
import DropdownsReact4 from "!!raw-loader!!../../../components/application-ui/elements/dropdowns/with_minimal_menu_icon";
import DropdownsReact5 from "!!raw-loader!!../../../components/application-ui/elements/dropdowns/with_simple_header";

// Second changes
import DropdownsVUE1 from "!!raw-loader!!../../../vue/components/application-ui/elements/dropdowns/simple.vue";
import DropdownsVUE2 from "!!raw-loader!!../../../vue/components/application-ui/elements/dropdowns/with_dividers.vue";
import DropdownsVUE3 from "!!raw-loader!!../../../vue/components/application-ui/elements/dropdowns/with_icons.vue";
import DropdownsVUE4 from "!!raw-loader!!../../../vue/components/application-ui/elements/dropdowns/with_minimal_menu_icon.vue";
import DropdownsVUE5 from "!!raw-loader!!../../../vue/components/application-ui/elements/dropdowns/with_simple_header.vue";

// Third changes
import DropdownsHTML1 from "!!raw-loader!!../../../html/components/application-ui/elements/dropdowns/simple.html";
import DropdownsHTML2 from "!!raw-loader!!../../../html/components/application-ui/elements/dropdowns/with_dividers.html";
import DropdownsHTML3 from "!!raw-loader!!../../../html/components/application-ui/elements/dropdowns/with_icons.html";
import DropdownsHTML4 from "!!raw-loader!!../../../html/components/application-ui/elements/dropdowns/with_minimal_menu_icon.html";
import DropdownsHTML5 from "!!raw-loader!!../../../html/components/application-ui/elements/dropdowns/with_simple_header.html";

const ComponentData = [
  {
    id: 1,
    component: Dropdowns1,
    rawString_VUE: DropdownsVUE1,
    rawString_React: DropdownsReact1,
    rawString_HTML: DropdownsHTML1,
    title: "Simple",
    height: "20vh",
    classList: " flex justify-center py-12 gap-16 bg-[#f3f4f6] ",
  },
  {
    id: 2,
    component: Dropdowns2,
    rawString_VUE: DropdownsVUE2,
    rawString_React: DropdownsReact2,
    rawString_HTML: DropdownsHTML2,
    title: "With Dividers",
    classList: " flex justify-center py-12 gap-16 bg-[#f3f4f6] ",
  },
  {
    id: 3,
    component: Dropdowns3,
    rawString_VUE: DropdownsVUE3,
    rawString_React: DropdownsReact3,
    rawString_HTML: DropdownsHTML3,
    title: "With Icons",
    classList: " flex justify-center py-12 gap-16 bg-[#f3f4f6] ",
  },
  {
    id: 4,
    component: Dropdowns4,
    rawString_VUE: DropdownsVUE4,
    rawString_React: DropdownsReact4,
    rawString_HTML: DropdownsHTML4,
    title: "With Minimal Menu Icon",
    classList: " flex justify-center py-12 gap-16 bg-[#f3f4f6] ",
  },
  {
    id: 5,
    component: Dropdowns5,
    rawString_VUE: DropdownsVUE5,
    rawString_React: DropdownsReact5,
    rawString_HTML: DropdownsHTML5,
    title: "With Simple Header",
    classList: " flex justify-center py-12 gap-16 bg-[#f3f4f6] ",
  },
];

// Use ComponentDataDropdowns as needed in your application

const Dropdowns = () => {
  return (
    <>
      <BlockBreadCrumb title={"Dropdowns "} />
      {ComponentData.map((obj) => {
        return (
          <PreviewCodeSection
            key={obj?.id}
            Component={obj?.component}
            rawString_VUE={obj?.rawString_VUE}
            rawString_React={obj?.rawString_React}
            rawString_HTML={obj?.rawString_HTML}
            title={obj?.title}
            height={"55vh"}
            classList={obj?.classList}
          />
        );
      })}
    </>
  );
};

export default Dropdowns;
