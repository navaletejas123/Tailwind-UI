import React from "react";
import BlockBreadCrumb from "../../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../../subcomponent/PreviewCode/PreviceCodeSection";
import { capitalizeString } from "../../../../common/StringOpration/capitalizeString";

import OrderHistoryPages1 from "../../../../components/ecommerce/page-examples/order-history-pages/simple";
import OrderHistoryPages2 from "../../../../components/ecommerce/page-examples/order-history-pages/with_invoice_list";
import OrderHistoryPages3 from "../../../../components/ecommerce/page-examples/order-history-pages/with_invoice_list_and_quick_actions";
import OrderHistoryPages4 from "../../../../components/ecommerce/page-examples/order-history-pages/with_invoice_panels";
import OrderHistoryPages5 from "../../../../components/ecommerce/page-examples/order-history-pages/with_invoice_tables";

// Dynamic changes based on the number of import statements
import OrderHistoryPagesReact1 from "!!raw-loader!!../../../../components/ecommerce/page-examples/order-history-pages/simple";
import OrderHistoryPagesReact2 from "!!raw-loader!!../../../../components/ecommerce/page-examples/order-history-pages/with_invoice_list";
import OrderHistoryPagesReact3 from "!!raw-loader!!../../../../components/ecommerce/page-examples/order-history-pages/with_invoice_list_and_quick_actions";
import OrderHistoryPagesReact4 from "!!raw-loader!!../../../../components/ecommerce/page-examples/order-history-pages/with_invoice_panels";
import OrderHistoryPagesReact5 from "!!raw-loader!!../../../../components/ecommerce/page-examples/order-history-pages/with_invoice_tables";

// Second changes
import OrderHistoryPagesVUE1 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/order-history-pages/simple.vue";
import OrderHistoryPagesVUE2 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/order-history-pages/with_invoice_list.vue";
import OrderHistoryPagesVUE3 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/order-history-pages/with_invoice_list_and_quick_actions.vue";
import OrderHistoryPagesVUE4 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/order-history-pages/with_invoice_panels.vue";
import OrderHistoryPagesVUE5 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/order-history-pages/with_invoice_tables.vue";

// Third changes
import OrderHistoryPagesHTML1 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/order-history-pages/simple.html";
import OrderHistoryPagesHTML2 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/order-history-pages/with_invoice_list.html";
import OrderHistoryPagesHTML3 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/order-history-pages/with_invoice_list_and_quick_actions.html";
import OrderHistoryPagesHTML4 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/order-history-pages/with_invoice_panels.html";
import OrderHistoryPagesHTML5 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/order-history-pages/with_invoice_tables.html";

const ComponentData = [
  {
    id: 1,
    component: OrderHistoryPages1,
    rawString_VUE: OrderHistoryPagesVUE1,
    rawString_React: OrderHistoryPagesReact1,
    rawString_HTML: OrderHistoryPagesHTML1,
    title: capitalizeString("simple"),
  },
  {
    id: 2,
    component: OrderHistoryPages2,
    rawString_VUE: OrderHistoryPagesVUE2,
    rawString_React: OrderHistoryPagesReact2,
    rawString_HTML: OrderHistoryPagesHTML2,
    title: capitalizeString("with_invoice_list"),
  },
  {
    id: 3,
    component: OrderHistoryPages3,
    rawString_VUE: OrderHistoryPagesVUE3,
    rawString_React: OrderHistoryPagesReact3,
    rawString_HTML: OrderHistoryPagesHTML3,
    title: capitalizeString("with_invoice_list_and_quick_actions"),
  },
  {
    id: 4,
    component: OrderHistoryPages4,
    rawString_VUE: OrderHistoryPagesVUE4,
    rawString_React: OrderHistoryPagesReact4,
    rawString_HTML: OrderHistoryPagesHTML4,
    title: capitalizeString("with_invoice_panels"),
  },
  {
    id: 5,
    component: OrderHistoryPages5,
    rawString_VUE: OrderHistoryPagesVUE5,
    rawString_React: OrderHistoryPagesReact5,
    rawString_HTML: OrderHistoryPagesHTML5,
    title: capitalizeString("with_invoice_tables"),
  },
];

// Additional changes or modifications can be made as per your requirements.

const OrderHistoryPages = () => {
  return (
    <>
      <BlockBreadCrumb title={"Order History Pages"} />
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

export default OrderHistoryPages;
