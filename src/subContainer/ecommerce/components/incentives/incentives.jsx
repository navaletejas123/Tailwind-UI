import React from "react";
import BlockBreadCrumb from "../../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../../subcomponent/PreviewCode/PreviceCodeSection";
import { capitalizeString } from "../../../../common/StringOpration/capitalizeString";

import Incentives1 from "../../../../components/ecommerce/components/incentives/2x2_grid_with_illustrations";
import Incentives2 from "../../../../components/ecommerce/components/incentives/3_column_with_icons";
import Incentives3 from "../../../../components/ecommerce/components/incentives/3_column_with_icons_and_supporting_text";
import Incentives4 from "../../../../components/ecommerce/components/incentives/3_column_with_illustrations_and_centered_text";
import Incentives5 from "../../../../components/ecommerce/components/incentives/3_column_with_illustrations_and_centered_text";
import Incentives6 from "../../../../components/ecommerce/components/incentives/3_column_with_illustrations_and_header";
import Incentives7 from "../../../../components/ecommerce/components/incentives/3_column_with_illustrations_and_split_header";
import Incentives8 from "../../../../components/ecommerce/components/incentives/4_column_with_illustrations";

// Dynamic changes based on the number of import statements
import IncentivesReact1 from "!!raw-loader!!../../../../components/ecommerce/components/incentives/2x2_grid_with_illustrations";
import IncentivesReact2 from "!!raw-loader!!../../../../components/ecommerce/components/incentives/3_column_with_icons";
import IncentivesReact3 from "!!raw-loader!!../../../../components/ecommerce/components/incentives/3_column_with_icons_and_supporting_text";
import IncentivesReact4 from "!!raw-loader!!../../../../components/ecommerce/components/incentives/3_column_with_illustrations_and_centered_text";
import IncentivesReact5 from "!!raw-loader!!../../../../components/ecommerce/components/incentives/3_column_with_illustrations_and_centered_text";
import IncentivesReact6 from "!!raw-loader!!../../../../components/ecommerce/components/incentives/3_column_with_illustrations_and_header";
import IncentivesReact7 from "!!raw-loader!!../../../../components/ecommerce/components/incentives/3_column_with_illustrations_and_split_header";
import IncentivesReact8 from "!!raw-loader!!../../../../components/ecommerce/components/incentives/4_column_with_illustrations";

// Second changes
import IncentivesVUE1 from "!!raw-loader!!../../../../vue/components/ecommerce/components/incentives/2x2_grid_with_illustrations.vue";
import IncentivesVUE2 from "!!raw-loader!!../../../../vue/components/ecommerce/components/incentives/3_column_with_icons.vue";
import IncentivesVUE3 from "!!raw-loader!!../../../../vue/components/ecommerce/components/incentives/3_column_with_icons_and_supporting_text.vue";
import IncentivesVUE4 from "!!raw-loader!!../../../../vue/components/ecommerce/components/incentives/3_column_with_illustrations_and_centered_text.vue";
import IncentivesVUE5 from "!!raw-loader!!../../../../vue/components/ecommerce/components/incentives/3_column_with_illustrations_and_centered_text.vue";
import IncentivesVUE6 from "!!raw-loader!!../../../../vue/components/ecommerce/components/incentives/3_column_with_illustrations_and_header.vue";
import IncentivesVUE7 from "!!raw-loader!!../../../../vue/components/ecommerce/components/incentives/3_column_with_illustrations_and_split_header.vue";
import IncentivesVUE8 from "!!raw-loader!!../../../../vue/components/ecommerce/components/incentives/4_column_with_illustrations.vue";

// Third changes
import IncentivesHTML1 from "!!raw-loader!!../../../../html/components/ecommerce/components/incentives/2x2_grid_with_illustrations.html";
import IncentivesHTML2 from "!!raw-loader!!../../../../html/components/ecommerce/components/incentives/3_column_with_icons.html";
import IncentivesHTML3 from "!!raw-loader!!../../../../html/components/ecommerce/components/incentives/3_column_with_icons_and_supporting_text.html";
import IncentivesHTML4 from "!!raw-loader!!../../../../html/components/ecommerce/components/incentives/3_column_with_illustrations_and_centered_text.html";
import IncentivesHTML5 from "!!raw-loader!!../../../../html/components/ecommerce/components/incentives/3_column_with_illustrations_and_centered_text.html";
import IncentivesHTML6 from "!!raw-loader!!../../../../html/components/ecommerce/components/incentives/3_column_with_illustrations_and_header.html";
import IncentivesHTML7 from "!!raw-loader!!../../../../html/components/ecommerce/components/incentives/3_column_with_illustrations_and_split_header.html";
import IncentivesHTML8 from "!!raw-loader!!../../../../html/components/ecommerce/components/incentives/4_column_with_illustrations.html";

const ComponentData = [
  {
    id: 1,
    component: Incentives1,
    rawString_VUE: IncentivesVUE1,
    rawString_React: IncentivesReact1,
    rawString_HTML: IncentivesHTML1,
    title: capitalizeString("2x2_grid_with_illustrations"),
  },
  {
    id: 2,
    component: Incentives2,
    rawString_VUE: IncentivesVUE2,
    rawString_React: IncentivesReact2,
    rawString_HTML: IncentivesHTML2,
    title: capitalizeString("3_column_with_icons"),
  },
  {
    id: 3,
    component: Incentives3,
    rawString_VUE: IncentivesVUE3,
    rawString_React: IncentivesReact3,
    rawString_HTML: IncentivesHTML3,
    title: capitalizeString("3_column_with_icons_and_supporting_text"),
  },
  {
    id: 4,
    component: Incentives4,
    rawString_VUE: IncentivesVUE4,
    rawString_React: IncentivesReact4,
    rawString_HTML: IncentivesHTML4,
    title: capitalizeString("3_column_with_illustrations_and_centered_text"),
  },
  {
    id: 5,
    component: Incentives5,
    rawString_VUE: IncentivesVUE5,
    rawString_React: IncentivesReact5,
    rawString_HTML: IncentivesHTML5,
    title: capitalizeString("3_column_with_illustrations_and_centered_text"),
  },
  {
    id: 6,
    component: Incentives6,
    rawString_VUE: IncentivesVUE6,
    rawString_React: IncentivesReact6,
    rawString_HTML: IncentivesHTML6,
    title: capitalizeString("3_column_with_illustrations_and_header"),
  },
  {
    id: 7,
    component: Incentives7,
    rawString_VUE: IncentivesVUE7,
    rawString_React: IncentivesReact7,
    rawString_HTML: IncentivesHTML7,
    title: capitalizeString("3_column_with_illustrations_and_split_header"),
  },
  {
    id: 8,
    component: Incentives8,
    rawString_VUE: IncentivesVUE8,
    rawString_React: IncentivesReact8,
    rawString_HTML: IncentivesHTML8,
    title: capitalizeString("4_column_with_illustrations"),
  },
];

const Incentives = () => {
  return (
    <>
      <BlockBreadCrumb title={"Incentives "} />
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
  );
};

export default Incentives;
