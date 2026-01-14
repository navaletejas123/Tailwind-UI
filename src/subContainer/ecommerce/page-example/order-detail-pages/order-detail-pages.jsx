import React from "react";
import BlockBreadCrumb from "../../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../../subcomponent/PreviewCode/PreviceCodeSection";
import { capitalizeString } from "../../../../common/StringOpration/capitalizeString";

import OrderDetailPages1 from "../../../../components/ecommerce/page-examples/order-detail-pages/simple_with_full_order_details";
import OrderDetailPages2 from "../../../../components/ecommerce/page-examples/order-detail-pages/with_large_images_and_progress_bars";
import OrderDetailPages3 from "../../../../components/ecommerce/page-examples/order-detail-pages/with_progress_bars";

// Dynamic changes based on the number of import statements
import OrderDetailPagesReact1 from "!!raw-loader!!../../../../components/ecommerce/page-examples/order-detail-pages/simple_with_full_order_details";
import OrderDetailPagesReact2 from "!!raw-loader!!../../../../components/ecommerce/page-examples/order-detail-pages/with_large_images_and_progress_bars";
import OrderDetailPagesReact3 from "!!raw-loader!!../../../../components/ecommerce/page-examples/order-detail-pages/with_progress_bars";

// Second changes
import OrderDetailPagesVUE1 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/order-detail-pages/simple_with_full_order_details.vue";
import OrderDetailPagesVUE2 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/order-detail-pages/with_large_images_and_progress_bars.vue";
import OrderDetailPagesVUE3 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/order-detail-pages/with_progress_bars.vue";

// Third changes
import OrderDetailPagesHTML1 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/order-detail-pages/simple_with_full_order_details.html";
import OrderDetailPagesHTML2 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/order-detail-pages/with_large_images_and_progress_bars.html";
import OrderDetailPagesHTML3 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/order-detail-pages/with_progress_bars.html";

const ComponentData = [
  {
    id: 1,
    component: OrderDetailPages1,
    rawString_VUE: OrderDetailPagesVUE1,
    rawString_React: OrderDetailPagesReact1,
    rawString_HTML: OrderDetailPagesHTML1,
    title: capitalizeString("simple_with_full_order_details"),
  },
  {
    id: 2,
    component: OrderDetailPages2,
    rawString_VUE: OrderDetailPagesVUE2,
    rawString_React: OrderDetailPagesReact2,
    rawString_HTML: OrderDetailPagesHTML2,
    title: capitalizeString("with_large_images_and_progress_bars"),
  },
  {
    id: 3,
    component: OrderDetailPages3,
    rawString_VUE: OrderDetailPagesVUE3,
    rawString_React: OrderDetailPagesReact3,
    rawString_HTML: OrderDetailPagesHTML3,
    title: capitalizeString("with_progress_bars"),
  },
];

// Additional changes or modifications can be made as per your requirements.

const OrderDetailPages = () => {
  return (
    <>
      <BlockBreadCrumb title={"Order Details Pages"} />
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

export default OrderDetailPages;
