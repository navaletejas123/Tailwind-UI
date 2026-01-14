import React from "react";
import BlockBreadCrumb from "../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../subcomponent/PreviewCode/PreviceCodeSection";

import Containers1 from "../../../components/application-ui/layout/containers/constrained_to_breakpoint_with_padded_content";
import Containers2 from "../../../components/application-ui/layout/containers/constrained_with_padded_content";
import Containers3 from "../../../components/application-ui/layout/containers/full_width_on_mobile__constrained_to_breakpoint_with_padded_content_above_mobile";
import Containers4 from "../../../components/application-ui/layout/containers/full_width_on_mobile__constrained_with_padded_content_above";
import Containers5 from "../../../components/application-ui/layout/containers/narrow_constrained_with_padded_content";

// First changes
import ContainersReact1 from "!!raw-loader!!../../../components/application-ui/layout/containers/constrained_to_breakpoint_with_padded_content";
import ContainersReact2 from "!!raw-loader!!../../../components/application-ui/layout/containers/constrained_with_padded_content";
import ContainersReact3 from "!!raw-loader!!../../../components/application-ui/layout/containers/full_width_on_mobile__constrained_to_breakpoint_with_padded_content_above_mobile";
import ContainersReact4 from "!!raw-loader!!../../../components/application-ui/layout/containers/full_width_on_mobile__constrained_with_padded_content_above";
import ContainersReact5 from "!!raw-loader!!../../../components/application-ui/layout/containers/narrow_constrained_with_padded_content";

// Second changes
import ContainersVUE1 from "!!raw-loader!!../../../vue/components/application-ui/layout/containers/constrained_to_breakpoint_with_padded_content.vue";
import ContainersVUE2 from "!!raw-loader!!../../../vue/components/application-ui/layout/containers/constrained_with_padded_content.vue";
import ContainersVUE3 from "!!raw-loader!!../../../vue/components/application-ui/layout/containers/full_width_on_mobile__constrained_to_breakpoint_with_padded_content_above_mobile.vue";
import ContainersVUE4 from "!!raw-loader!!../../../vue/components/application-ui/layout/containers/full_width_on_mobile__constrained_with_padded_content_above.vue";
import ContainersVUE5 from "!!raw-loader!!../../../vue/components/application-ui/layout/containers/narrow_constrained_with_padded_content.vue";

// Third changes
import ContainersHTML1 from "!!raw-loader!!../../../html/components/application-ui/layout/containers/constrained_to_breakpoint_with_padded_content.html";
import ContainersHTML2 from "!!raw-loader!!../../../html/components/application-ui/layout/containers/constrained_with_padded_content.html";
import ContainersHTML3 from "!!raw-loader!!../../../html/components/application-ui/layout/containers/full_width_on_mobile__constrained_to_breakpoint_with_padded_content_above_mobile.html";
import ContainersHTML4 from "!!raw-loader!!../../../html/components/application-ui/layout/containers/full_width_on_mobile__constrained_with_padded_content_above.html";
import ContainersHTML5 from "!!raw-loader!!../../../html/components/application-ui/layout/containers/narrow_constrained_with_padded_content.html";

const ComponentData = [
  {
    id: 1,
    component: Containers1,
    rawString_VUE: ContainersVUE1,
    rawString_React: ContainersReact1,
    rawString_HTML: ContainersHTML1,
    title: "Constrained to Breakpoint with Padded Content",
  },
  {
    id: 2,
    component: Containers2,
    rawString_VUE: ContainersVUE2,
    rawString_React: ContainersReact2,
    rawString_HTML: ContainersHTML2,
    title: "Constrained with Padded Content",
  },
  {
    id: 3,
    component: Containers3,
    rawString_VUE: ContainersVUE3,
    rawString_React: ContainersReact3,
    rawString_HTML: ContainersHTML3,
    title:
      "Full Width on Mobile, Constrained to Breakpoint with Padded Content Above Mobile",
  },
  {
    id: 4,
    component: Containers4,
    rawString_VUE: ContainersVUE4,
    rawString_React: ContainersReact4,
    rawString_HTML: ContainersHTML4,
    title: "Full Width on Mobile, Constrained with Padded Content Above",
  },
  {
    id: 5,
    component: Containers5,
    rawString_VUE: ContainersVUE5,
    rawString_React: ContainersReact5,
    rawString_HTML: ContainersHTML5,
    title: "Narrow Constrained with Padded Content",
  },
];

// Use ComponentDataContainers as needed in your application

const Containers = () => {
  return (
    <>
      <BlockBreadCrumb title={"Buttons "} />
      {ComponentData.map((obj) => {
        return (
          <PreviewCodeSection
            key={obj?.id}
            Component={obj?.component}
            rawString_VUE={obj?.rawString_VUE}
            rawString_React={obj?.rawString_React}
            rawString_HTML={obj?.rawString_HTML}
            title={obj?.title}
            //   height={"20vh"}
            DarkTheme={obj?.Dark}
            classList={" flex justify-center items-center gap-16 "}
          />
        );
      })}
    </>
  );
};

export default Containers;
