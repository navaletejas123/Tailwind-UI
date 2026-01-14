import React from "react";
import BlockBreadCrumb from "../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../subcomponent/PreviewCode/PreviceCodeSection";

import Dividers1 from "../../../components/application-ui/layout/dividers/with_button";
import Dividers2 from "../../../components/application-ui/layout/dividers/with_icon";
import Dividers3 from "../../../components/application-ui/layout/dividers/with_label";
import Dividers4 from "../../../components/application-ui/layout/dividers/with_label_on_left";
import Dividers5 from "../../../components/application-ui/layout/dividers/with_title";
import Dividers6 from "../../../components/application-ui/layout/dividers/with_title_and_button";
import Dividers7 from "../../../components/application-ui/layout/dividers/with_title_on_left";
import Dividers8 from "../../../components/application-ui/layout/dividers/with_toolbar";

// First changes
import DividersReact1 from "!!raw-loader!!../../../components/application-ui/layout/dividers/with_button";
import DividersReact2 from "!!raw-loader!!../../../components/application-ui/layout/dividers/with_icon";
import DividersReact3 from "!!raw-loader!!../../../components/application-ui/layout/dividers/with_label";
import DividersReact4 from "!!raw-loader!!../../../components/application-ui/layout/dividers/with_label_on_left";
import DividersReact5 from "!!raw-loader!!../../../components/application-ui/layout/dividers/with_title";
import DividersReact6 from "!!raw-loader!!../../../components/application-ui/layout/dividers/with_title_and_button";
import DividersReact7 from "!!raw-loader!!../../../components/application-ui/layout/dividers/with_title_on_left";
import DividersReact8 from "!!raw-loader!!../../../components/application-ui/layout/dividers/with_toolbar";

// Second changes
import DividersVUE1 from "!!raw-loader!!../../../vue/components/application-ui/layout/dividers/with_button.vue";
import DividersVUE2 from "!!raw-loader!!../../../vue/components/application-ui/layout/dividers/with_icon.vue";
import DividersVUE3 from "!!raw-loader!!../../../vue/components/application-ui/layout/dividers/with_label.vue";
import DividersVUE4 from "!!raw-loader!!../../../vue/components/application-ui/layout/dividers/with_label_on_left.vue";
import DividersVUE5 from "!!raw-loader!!../../../vue/components/application-ui/layout/dividers/with_title.vue";
import DividersVUE6 from "!!raw-loader!!../../../vue/components/application-ui/layout/dividers/with_title_and_button.vue";
import DividersVUE7 from "!!raw-loader!!../../../vue/components/application-ui/layout/dividers/with_title_on_left.vue";
import DividersVUE8 from "!!raw-loader!!../../../vue/components/application-ui/layout/dividers/with_toolbar.vue";

// Third changes
import DividersHTML1 from "!!raw-loader!!../../../html/components/application-ui/layout/dividers/with_button.html";
import DividersHTML2 from "!!raw-loader!!../../../html/components/application-ui/layout/dividers/with_icon.html";
import DividersHTML3 from "!!raw-loader!!../../../html/components/application-ui/layout/dividers/with_label.html";
import DividersHTML4 from "!!raw-loader!!../../../html/components/application-ui/layout/dividers/with_label_on_left.html";
import DividersHTML5 from "!!raw-loader!!../../../html/components/application-ui/layout/dividers/with_title.html";
import DividersHTML6 from "!!raw-loader!!../../../html/components/application-ui/layout/dividers/with_title_and_button.html";
import DividersHTML7 from "!!raw-loader!!../../../html/components/application-ui/layout/dividers/with_title_on_left.html";
import DividersHTML8 from "!!raw-loader!!../../../html/components/application-ui/layout/dividers/with_toolbar.html";

const ComponentData = [
  {
    id: 1,
    component: Dividers1,
    rawString_VUE: DividersVUE1,
    rawString_React: DividersReact1,
    rawString_HTML: DividersHTML1,
    title: "With Button",
  },
  {
    id: 2,
    component: Dividers2,
    rawString_VUE: DividersVUE2,
    rawString_React: DividersReact2,
    rawString_HTML: DividersHTML2,
    title: "With Icon",
  },
  {
    id: 3,
    component: Dividers3,
    rawString_VUE: DividersVUE3,
    rawString_React: DividersReact3,
    rawString_HTML: DividersHTML3,
    title: "With Label",
  },
  {
    id: 4,
    component: Dividers4,
    rawString_VUE: DividersVUE4,
    rawString_React: DividersReact4,
    rawString_HTML: DividersHTML4,
    title: "With Label on Left",
  },
  {
    id: 5,
    component: Dividers5,
    rawString_VUE: DividersVUE5,
    rawString_React: DividersReact5,
    rawString_HTML: DividersHTML5,
    title: "With Title",
  },
  {
    id: 6,
    component: Dividers6,
    rawString_VUE: DividersVUE6,
    rawString_React: DividersReact6,
    rawString_HTML: DividersHTML6,
    title: "With Title and Button",
  },
  {
    id: 7,
    component: Dividers7,
    rawString_VUE: DividersVUE7,
    rawString_React: DividersReact7,
    rawString_HTML: DividersHTML7,
    title: "With Title on Left",
  },
  {
    id: 8,
    component: Dividers8,
    rawString_VUE: DividersVUE8,
    rawString_React: DividersReact8,
    rawString_HTML: DividersHTML8,
    title: "With Toolbar",
  },
];

// Use ComponentDataDividers as needed in your application

const Dividers = () => {
  return (
    <>
      <BlockBreadCrumb title={"Dividers "} />
      {ComponentData.map((obj) => {
        return (
          <PreviewCodeSection
            key={obj?.id}
            Component={obj?.component}
            rawString_VUE={obj?.rawString_VUE}
            rawString_React={obj?.rawString_React}
            rawString_HTML={obj?.rawString_HTML}
            title={obj?.title}
              height={"20vh"}
            DarkTheme={obj?.Dark}
            classList={" py-12 px-24"}
          />
        );
      })}
    </>
  );
};

export default Dividers;
