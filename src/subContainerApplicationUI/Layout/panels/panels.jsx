import React from "react";
import BlockBreadCrumb from "../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../subcomponent/PreviewCode/PreviceCodeSection";

import Panels1 from "../../../components/application-ui/layout/panels/basic_card";
import Panels2 from "../../../components/application-ui/layout/panels/card__edge_to_edge_on_mobile";
import Panels3 from "../../../components/application-ui/layout/panels/card_with_footer";
import Panels4 from "../../../components/application-ui/layout/panels/card_with_gray_body";
import Panels5 from "../../../components/application-ui/layout/panels/card_with_gray_footer";
import Panels6 from "../../../components/application-ui/layout/panels/card_with_header";
import Panels7 from "../../../components/application-ui/layout/panels/card_with_header_and_footer";
import Panels8 from "../../../components/application-ui/layout/panels/well";
import Panels9 from "../../../components/application-ui/layout/panels/well__edge_to_edge_on_mobile";
import Panels10 from "../../../components/application-ui/layout/panels/well_on_gray";

// First changes
import PanelsReact1 from "!!raw-loader!!../../../components/application-ui/layout/panels/basic_card";
import PanelsReact2 from "!!raw-loader!!../../../components/application-ui/layout/panels/card__edge_to_edge_on_mobile";
import PanelsReact3 from "!!raw-loader!!../../../components/application-ui/layout/panels/card_with_footer";
import PanelsReact4 from "!!raw-loader!!../../../components/application-ui/layout/panels/card_with_gray_body";
import PanelsReact5 from "!!raw-loader!!../../../components/application-ui/layout/panels/card_with_gray_footer";
import PanelsReact6 from "!!raw-loader!!../../../components/application-ui/layout/panels/card_with_header";
import PanelsReact7 from "!!raw-loader!!../../../components/application-ui/layout/panels/card_with_header_and_footer";
import PanelsReact8 from "!!raw-loader!!../../../components/application-ui/layout/panels/well";
import PanelsReact9 from "!!raw-loader!!../../../components/application-ui/layout/panels/well__edge_to_edge_on_mobile";
import PanelsReact10 from "!!raw-loader!!../../../components/application-ui/layout/panels/well_on_gray";

// Second changes
import PanelsVUE1 from "!!raw-loader!!../../../vue/components/application-ui/layout/panels/basic_card.vue";
import PanelsVUE2 from "!!raw-loader!!../../../vue/components/application-ui/layout/panels/card__edge_to_edge_on_mobile.vue";
import PanelsVUE3 from "!!raw-loader!!../../../vue/components/application-ui/layout/panels/card_with_footer.vue";
import PanelsVUE4 from "!!raw-loader!!../../../vue/components/application-ui/layout/panels/card_with_gray_body.vue";
import PanelsVUE5 from "!!raw-loader!!../../../vue/components/application-ui/layout/panels/card_with_gray_footer.vue";
import PanelsVUE6 from "!!raw-loader!!../../../vue/components/application-ui/layout/panels/card_with_header.vue";
import PanelsVUE7 from "!!raw-loader!!../../../vue/components/application-ui/layout/panels/card_with_header_and_footer.vue";
import PanelsVUE8 from "!!raw-loader!!../../../vue/components/application-ui/layout/panels/well.vue";
import PanelsVUE9 from "!!raw-loader!!../../../vue/components/application-ui/layout/panels/well__edge_to_edge_on_mobile.vue";
import PanelsVUE10 from "!!raw-loader!!../../../vue/components/application-ui/layout/panels/well_on_gray.vue";

// Third changes
import PanelsHTML1 from "!!raw-loader!!../../../html/components/application-ui/layout/panels/basic_card.html";
import PanelsHTML2 from "!!raw-loader!!../../../html/components/application-ui/layout/panels/card__edge_to_edge_on_mobile.html";
import PanelsHTML3 from "!!raw-loader!!../../../html/components/application-ui/layout/panels/card_with_footer.html";
import PanelsHTML4 from "!!raw-loader!!../../../html/components/application-ui/layout/panels/card_with_gray_body.html";
import PanelsHTML5 from "!!raw-loader!!../../../html/components/application-ui/layout/panels/card_with_gray_footer.html";
import PanelsHTML6 from "!!raw-loader!!../../../html/components/application-ui/layout/panels/card_with_header.html";
import PanelsHTML7 from "!!raw-loader!!../../../html/components/application-ui/layout/panels/card_with_header_and_footer.html";
import PanelsHTML8 from "!!raw-loader!!../../../html/components/application-ui/layout/panels/well.html";
import PanelsHTML9 from "!!raw-loader!!../../../html/components/application-ui/layout/panels/well__edge_to_edge_on_mobile.html";
import PanelsHTML10 from "!!raw-loader!!../../../html/components/application-ui/layout/panels/well_on_gray.html";

const ComponentData = [
  {
    id: 1,
    component: Panels1,
    rawString_VUE: PanelsVUE1,
    rawString_React: PanelsReact1,
    rawString_HTML: PanelsHTML1,
    title: "Basic Card",
  },
  {
    id: 2,
    component: Panels2,
    rawString_VUE: PanelsVUE2,
    rawString_React: PanelsReact2,
    rawString_HTML: PanelsHTML2,
    title: "Card - Edge to Edge on Mobile",
  },
  {
    id: 3,
    component: Panels3,
    rawString_VUE: PanelsVUE3,
    rawString_React: PanelsReact3,
    rawString_HTML: PanelsHTML3,
    title: "Card with Footer",
  },
  {
    id: 4,
    component: Panels4,
    rawString_VUE: PanelsVUE4,
    rawString_React: PanelsReact4,
    rawString_HTML: PanelsHTML4,
    title: "Card with Gray Body",
  },
  {
    id: 5,
    component: Panels5,
    rawString_VUE: PanelsVUE5,
    rawString_React: PanelsReact5,
    rawString_HTML: PanelsHTML5,
    title: "Card with Gray Footer",
  },
  {
    id: 6,
    component: Panels6,
    rawString_VUE: PanelsVUE6,
    rawString_React: PanelsReact6,
    rawString_HTML: PanelsHTML6,
    title: "Card with Header",
  },
  {
    id: 7,
    component: Panels7,
    rawString_VUE: PanelsVUE7,
    rawString_React: PanelsReact7,
    rawString_HTML: PanelsHTML7,
    title: "Card with Header and Footer",
  },
  {
    id: 8,
    component: Panels8,
    rawString_VUE: PanelsVUE8,
    rawString_React: PanelsReact8,
    rawString_HTML: PanelsHTML8,
    title: "Well",
  },
  {
    id: 9,
    component: Panels9,
    rawString_VUE: PanelsVUE9,
    rawString_React: PanelsReact9,
    rawString_HTML: PanelsHTML9,
    title: "Well - Edge to Edge on Mobile",
  },
  {
    id: 10,
    component: Panels10,
    rawString_VUE: PanelsVUE10,
    rawString_React: PanelsReact10,
    rawString_HTML: PanelsHTML10,
    title: "Well on Gray",
  },
];

// Use ComponentDataPanels as needed in your application

const Panels = () => {
  return (
    <>
      <BlockBreadCrumb title={"Panels "} />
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
            classList={" childComp flex justify-center items-center gap-16 "}
          />
        );
      })}
    </>
  );
};

export default Panels;
