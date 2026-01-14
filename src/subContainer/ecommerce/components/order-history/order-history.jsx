import React from "react";
import BlockBreadCrumb from "../../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../../subcomponent/PreviewCode/PreviceCodeSection";
import { capitalizeString } from "../../../../common/StringOpration/capitalizeString";

import OrderHistory1 from "../../../../components/ecommerce/components/order-history/invoice_list";
import OrderHistory2 from "../../../../components/ecommerce/components/order-history/invoice_list_with_quick_actions";
import OrderHistory3 from "../../../../components/ecommerce/components/order-history/invoice_panels";
import OrderHistory4 from "../../../../components/ecommerce/components/order-history/invoice_table";

// Dynamic changes based on the number of import statements
import OrderHistoryReact1 from "!!raw-loader!!../../../../components/ecommerce/components/order-history/invoice_list";
import OrderHistoryReact2 from "!!raw-loader!!../../../../components/ecommerce/components/order-history/invoice_list_with_quick_actions";
import OrderHistoryReact3 from "!!raw-loader!!../../../../components/ecommerce/components/order-history/invoice_panels";
import OrderHistoryReact4 from "!!raw-loader!!../../../../components/ecommerce/components/order-history/invoice_table";

// Second changes
import OrderHistoryVUE1 from "!!raw-loader!!../../../../vue/components/ecommerce/components/order-history/invoice_list.vue";
import OrderHistoryVUE2 from "!!raw-loader!!../../../../vue/components/ecommerce/components/order-history/invoice_list_with_quick_actions.vue";
import OrderHistoryVUE3 from "!!raw-loader!!../../../../vue/components/ecommerce/components/order-history/invoice_panels.vue";
import OrderHistoryVUE4 from "!!raw-loader!!../../../../vue/components/ecommerce/components/order-history/invoice_table.vue";

// Third changes
import OrderHistoryHTML1 from "!!raw-loader!!../../../../html/components/ecommerce/components/order-history/invoice_list.html";
import OrderHistoryHTML2 from "!!raw-loader!!../../../../html/components/ecommerce/components/order-history/invoice_list_with_quick_actions.html";
import OrderHistoryHTML3 from "!!raw-loader!!../../../../html/components/ecommerce/components/order-history/invoice_panels.html";
import OrderHistoryHTML4 from "!!raw-loader!!../../../../html/components/ecommerce/components/order-history/invoice_table.html";

const ComponentData = [
  {
    id: 1,
    component: OrderHistory1,
    rawString_VUE: OrderHistoryVUE1,
    rawString_React: OrderHistoryReact1,
    rawString_HTML: OrderHistoryHTML1,
    title: capitalizeString("invoice_list"),
  },
  {
    id: 2,
    component: OrderHistory2,
    rawString_VUE: OrderHistoryVUE2,
    rawString_React: OrderHistoryReact2,
    rawString_HTML: OrderHistoryHTML2,
    title: capitalizeString("invoice_list_with_quick_actions"),
  },
  {
    id: 3,
    component: OrderHistory3,
    rawString_VUE: OrderHistoryVUE3,
    rawString_React: OrderHistoryReact3,
    rawString_HTML: OrderHistoryHTML3,
    title: capitalizeString("invoice_panels"),
  },
  {
    id: 4,
    component: OrderHistory4,
    rawString_VUE: OrderHistoryVUE4,
    rawString_React: OrderHistoryReact4,
    rawString_HTML: OrderHistoryHTML4,
    title: capitalizeString("invoice_table"),
  },
];

const OrderHistory = () => {
  return (
    <>
      <BlockBreadCrumb title={"Order History"} />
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

export default OrderHistory;
