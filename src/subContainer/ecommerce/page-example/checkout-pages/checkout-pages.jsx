import React from "react";
import BlockBreadCrumb from "../../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../../subcomponent/PreviewCode/PreviceCodeSection";
import { capitalizeString } from "../../../../common/StringOpration/capitalizeString";

import CheckoutPages1 from "../../../../components/ecommerce/page-examples/checkout-pages/multi_step";
import CheckoutPages2 from "../../../../components/ecommerce/page-examples/checkout-pages/single_step_with_order_summary";
import CheckoutPages3 from "../../../../components/ecommerce/page-examples/checkout-pages/split_with_order_summary";
import CheckoutPages4 from "../../../../components/ecommerce/page-examples/checkout-pages/with_mobile_order_summary_overlay";
import CheckoutPages5 from "../../../../components/ecommerce/page-examples/checkout-pages/with_order_summary_sidebar";

// Dynamic changes based on the number of import statements
import CheckoutPagesReact1 from "!!raw-loader!!../../../../components/ecommerce/page-examples/checkout-pages/multi_step";
import CheckoutPagesReact2 from "!!raw-loader!!../../../../components/ecommerce/page-examples/checkout-pages/single_step_with_order_summary";
import CheckoutPagesReact3 from "!!raw-loader!!../../../../components/ecommerce/page-examples/checkout-pages/split_with_order_summary";
import CheckoutPagesReact4 from "!!raw-loader!!../../../../components/ecommerce/page-examples/checkout-pages/with_mobile_order_summary_overlay";
import CheckoutPagesReact5 from "!!raw-loader!!../../../../components/ecommerce/page-examples/checkout-pages/with_order_summary_sidebar";

// Second changes
import CheckoutPagesVUE1 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/checkout-pages/multi_step.vue";
import CheckoutPagesVUE2 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/checkout-pages/single_step_with_order_summary.vue";
import CheckoutPagesVUE3 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/checkout-pages/split_with_order_summary.vue";
import CheckoutPagesVUE4 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/checkout-pages/with_mobile_order_summary_overlay.vue";
import CheckoutPagesVUE5 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/checkout-pages/with_order_summary_sidebar.vue";

// Third changes
import CheckoutPagesHTML1 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/checkout-pages/multi_step.html";
import CheckoutPagesHTML2 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/checkout-pages/single_step_with_order_summary.html";
import CheckoutPagesHTML3 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/checkout-pages/split_with_order_summary.html";
import CheckoutPagesHTML4 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/checkout-pages/with_mobile_order_summary_overlay.html";
import CheckoutPagesHTML5 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/checkout-pages/with_order_summary_sidebar.html";

const ComponentData = [
  {
    id: 1,
    component: CheckoutPages1,
    rawString_VUE: CheckoutPagesVUE1,
    rawString_React: CheckoutPagesReact1,
    rawString_HTML: CheckoutPagesHTML1,
    title: capitalizeString("multi_step"),
  },
  {
    id: 2,
    component: CheckoutPages2,
    rawString_VUE: CheckoutPagesVUE2,
    rawString_React: CheckoutPagesReact2,
    rawString_HTML: CheckoutPagesHTML2,
    title: capitalizeString("single_step_with_order_summary"),
  },
  {
    id: 3,
    component: CheckoutPages3,
    rawString_VUE: CheckoutPagesVUE3,
    rawString_React: CheckoutPagesReact3,
    rawString_HTML: CheckoutPagesHTML3,
    title: capitalizeString("split_with_order_summary"),
  },
  {
    id: 4,
    component: CheckoutPages4,
    rawString_VUE: CheckoutPagesVUE4,
    rawString_React: CheckoutPagesReact4,
    rawString_HTML: CheckoutPagesHTML4,
    title: capitalizeString("with_mobile_order_summary_overlay"),
  },
  {
    id: 5,
    component: CheckoutPages5,
    rawString_VUE: CheckoutPagesVUE5,
    rawString_React: CheckoutPagesReact5,
    rawString_HTML: CheckoutPagesHTML5,
    title: capitalizeString("with_order_summary_sidebar"),
  },
];

// Additional changes or modifications can be made as per your requirements.

const CheckoutPages = () => {
  return (
    <>
      <BlockBreadCrumb title={"Checkout Pages"} />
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

export default CheckoutPages;
