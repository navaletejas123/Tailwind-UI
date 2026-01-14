import React from "react";

import BlockBreadCrumb from "../../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../../subcomponent/PreviewCode/PreviceCodeSection";
import { capitalizeString } from "../../../../common/StringOpration/capitalizeString";

import CheckoutForms1 from "../../../../components/ecommerce/components/checkout-forms/multi_step";
import CheckoutForms2 from "../../../../components/ecommerce/components/checkout-forms/single_step_with_order_summary";
import CheckoutForms3 from "../../../../components/ecommerce/components/checkout-forms/split_with_order_summary";
import CheckoutForms4 from "../../../../components/ecommerce/components/checkout-forms/with_mobile_order_summary_overlay";
import CheckoutForms5 from "../../../../components/ecommerce/components/checkout-forms/with_order_summary_sidebar";

// Dynamic changes based on the number of import statements
import CheckoutFormsReact1 from "!!raw-loader!!../../../../components/ecommerce/components/checkout-forms/multi_step";
import CheckoutFormsReact2 from "!!raw-loader!!../../../../components/ecommerce/components/checkout-forms/single_step_with_order_summary";
import CheckoutFormsReact3 from "!!raw-loader!!../../../../components/ecommerce/components/checkout-forms/split_with_order_summary";
import CheckoutFormsReact4 from "!!raw-loader!!../../../../components/ecommerce/components/checkout-forms/with_mobile_order_summary_overlay";
import CheckoutFormsReact5 from "!!raw-loader!!../../../../components/ecommerce/components/checkout-forms/with_order_summary_sidebar";

// Second changes
import CheckoutFormsVUE1 from "!!raw-loader!!../../../../vue/components/ecommerce/components/checkout-forms/multi_step.vue";
import CheckoutFormsVUE2 from "!!raw-loader!!../../../../vue/components/ecommerce/components/checkout-forms/single_step_with_order_summary.vue";
import CheckoutFormsVUE3 from "!!raw-loader!!../../../../vue/components/ecommerce/components/checkout-forms/split_with_order_summary.vue";
import CheckoutFormsVUE4 from "!!raw-loader!!../../../../vue/components/ecommerce/components/checkout-forms/with_mobile_order_summary_overlay.vue";
import CheckoutFormsVUE5 from "!!raw-loader!!../../../../vue/components/ecommerce/components/checkout-forms/with_order_summary_sidebar.vue";

// Third changes
import CheckoutFormsHTML1 from "!!raw-loader!!../../../../html/components/ecommerce/components/checkout-forms/multi_step.html";
import CheckoutFormsHTML2 from "!!raw-loader!!../../../../html/components/ecommerce/components/checkout-forms/single_step_with_order_summary.html";
import CheckoutFormsHTML3 from "!!raw-loader!!../../../../html/components/ecommerce/components/checkout-forms/split_with_order_summary.html";
import CheckoutFormsHTML4 from "!!raw-loader!!../../../../html/components/ecommerce/components/checkout-forms/with_mobile_order_summary_overlay.html";
import CheckoutFormsHTML5 from "!!raw-loader!!../../../../html/components/ecommerce/components/checkout-forms/with_order_summary_sidebar.html";

const ComponentData = [
  {
    id: 1,
    component: CheckoutForms1,
    rawString_VUE: CheckoutFormsVUE1,
    rawString_React: CheckoutFormsReact1,
    rawString_HTML: CheckoutFormsHTML1,
    title: capitalizeString("multi_step"),
  },
  {
    id: 2,
    component: CheckoutForms2,
    rawString_VUE: CheckoutFormsVUE2,
    rawString_React: CheckoutFormsReact2,
    rawString_HTML: CheckoutFormsHTML2,
    title: capitalizeString("single_step_with_order_summary"),
  },
  {
    id: 3,
    component: CheckoutForms3,
    rawString_VUE: CheckoutFormsVUE3,
    rawString_React: CheckoutFormsReact3,
    rawString_HTML: CheckoutFormsHTML3,
    title: capitalizeString("split_with_order_summary"),
  },
  {
    id: 4,
    component: CheckoutForms4,
    rawString_VUE: CheckoutFormsVUE4,
    rawString_React: CheckoutFormsReact4,
    rawString_HTML: CheckoutFormsHTML4,
    title: capitalizeString("with_mobile_order_summary_overlay"),
  },
  {
    id: 5,
    component: CheckoutForms5,
    rawString_VUE: CheckoutFormsVUE5,
    rawString_React: CheckoutFormsReact5,
    rawString_HTML: CheckoutFormsHTML5,
    title: capitalizeString("with_order_summary_sidebar"),
  },
];

const CheckoutForms = () => {
  return (
    <>
      <BlockBreadCrumb title={"Checkout Form"} />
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

export default CheckoutForms;
