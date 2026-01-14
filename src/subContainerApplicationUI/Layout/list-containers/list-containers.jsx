import React from "react";
import BlockBreadCrumb from "../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../subcomponent/PreviewCode/PreviceCodeSection";

import ListContainers1 from "../../../components/application-ui/layout/list-containers/card_with_dividers";
import ListContainers2 from "../../../components/application-ui/layout/list-containers/card_with_dividers__full_width_on_mobile";
import ListContainers3 from "../../../components/application-ui/layout/list-containers/flat_card_with_dividers";
import ListContainers4 from "../../../components/application-ui/layout/list-containers/separate_cards";
import ListContainers5 from "../../../components/application-ui/layout/list-containers/separate_cards__full_width_on_mobile";
import ListContainers6 from "../../../components/application-ui/layout/list-containers/simple_with_dividers";
import ListContainers7 from "../../../components/application-ui/layout/list-containers/simple_with_dividers__full_width_on_mobile";

// First changes
import ListContainersReact1 from "!!raw-loader!!../../../components/application-ui/layout/list-containers/card_with_dividers";
import ListContainersReact2 from "!!raw-loader!!../../../components/application-ui/layout/list-containers/card_with_dividers__full_width_on_mobile";
import ListContainersReact3 from "!!raw-loader!!../../../components/application-ui/layout/list-containers/flat_card_with_dividers";
import ListContainersReact4 from "!!raw-loader!!../../../components/application-ui/layout/list-containers/separate_cards";
import ListContainersReact5 from "!!raw-loader!!../../../components/application-ui/layout/list-containers/separate_cards__full_width_on_mobile";
import ListContainersReact6 from "!!raw-loader!!../../../components/application-ui/layout/list-containers/simple_with_dividers";
import ListContainersReact7 from "!!raw-loader!!../../../components/application-ui/layout/list-containers/simple_with_dividers__full_width_on_mobile";

// Second changes
import ListContainersVUE1 from "!!raw-loader!!../../../vue/components/application-ui/layout/list-containers/card_with_dividers.vue";
import ListContainersVUE2 from "!!raw-loader!!../../../vue/components/application-ui/layout/list-containers/card_with_dividers__full_width_on_mobile.vue";
import ListContainersVUE3 from "!!raw-loader!!../../../vue/components/application-ui/layout/list-containers/flat_card_with_dividers.vue";
import ListContainersVUE4 from "!!raw-loader!!../../../vue/components/application-ui/layout/list-containers/separate_cards.vue";
import ListContainersVUE5 from "!!raw-loader!!../../../vue/components/application-ui/layout/list-containers/separate_cards__full_width_on_mobile.vue";
import ListContainersVUE6 from "!!raw-loader!!../../../vue/components/application-ui/layout/list-containers/simple_with_dividers.vue";
import ListContainersVUE7 from "!!raw-loader!!../../../vue/components/application-ui/layout/list-containers/simple_with_dividers__full_width_on_mobile.vue";

// Third changes
import ListContainersHTML1 from "!!raw-loader!!../../../html/components/application-ui/layout/list-containers/card_with_dividers.html";
import ListContainersHTML2 from "!!raw-loader!!../../../html/components/application-ui/layout/list-containers/card_with_dividers__full_width_on_mobile.html";
import ListContainersHTML3 from "!!raw-loader!!../../../html/components/application-ui/layout/list-containers/flat_card_with_dividers.html";
import ListContainersHTML4 from "!!raw-loader!!../../../html/components/application-ui/layout/list-containers/separate_cards.html";
import ListContainersHTML5 from "!!raw-loader!!../../../html/components/application-ui/layout/list-containers/separate_cards__full_width_on_mobile.html";
import ListContainersHTML6 from "!!raw-loader!!../../../html/components/application-ui/layout/list-containers/simple_with_dividers.html";
import ListContainersHTML7 from "!!raw-loader!!../../../html/components/application-ui/layout/list-containers/simple_with_dividers__full_width_on_mobile.html";

const ComponentData = [
  {
    id: 1,
    component: ListContainers1,
    rawString_VUE: ListContainersVUE1,
    rawString_React: ListContainersReact1,
    rawString_HTML: ListContainersHTML1,
    title: "Card with Dividers",
  },
  {
    id: 2,
    component: ListContainers2,
    rawString_VUE: ListContainersVUE2,
    rawString_React: ListContainersReact2,
    rawString_HTML: ListContainersHTML2,
    title: "Card with Dividers - Full Width on Mobile",
  },
  {
    id: 3,
    component: ListContainers3,
    rawString_VUE: ListContainersVUE3,
    rawString_React: ListContainersReact3,
    rawString_HTML: ListContainersHTML3,
    title: "Flat Card with Dividers",
  },
  {
    id: 4,
    component: ListContainers4,
    rawString_VUE: ListContainersVUE4,
    rawString_React: ListContainersReact4,
    rawString_HTML: ListContainersHTML4,
    title: "Separate Cards",
  },
  {
    id: 5,
    component: ListContainers5,
    rawString_VUE: ListContainersVUE5,
    rawString_React: ListContainersReact5,
    rawString_HTML: ListContainersHTML5,
    title: "Separate Cards - Full Width on Mobile",
  },
  {
    id: 6,
    component: ListContainers6,
    rawString_VUE: ListContainersVUE6,
    rawString_React: ListContainersReact6,
    rawString_HTML: ListContainersHTML6,
    title: "Simple with Dividers",
  },
  {
    id: 7,
    component: ListContainers7,
    rawString_VUE: ListContainersVUE7,
    rawString_React: ListContainersReact7,
    rawString_HTML: ListContainersHTML7,
    title: "Simple with Dividers - Full Width on Mobile",
  },
];


const ListContainers = () => {
  return (
    <>
      <BlockBreadCrumb title={"List Containers "} />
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
            classList={" px-24 py-24 "}
          />
        );
      })}
    </>
  );
};

export default ListContainers;
