import React from 'react'
import BlockBreadCrumb from "../../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../../subcomponent/PreviewCode/PreviceCodeSection";
import { capitalizeString } from "../../../../common/StringOpration/capitalizeString";

import OrderSummaries1 from "../../../../components/ecommerce/components/order-summaries/simple_with_full_order_details";
import OrderSummaries2 from "../../../../components/ecommerce/components/order-summaries/with_large_images_and_progress_bars";
import OrderSummaries3 from "../../../../components/ecommerce/components/order-summaries/with_progress_bars";
import OrderSummaries4 from "../../../../components/ecommerce/components/order-summaries/with_split_image";



// Dynamic changes based on the number of import statements
import OrderSummariesReact1 from "!!raw-loader!!../../../../components/ecommerce/components/order-summaries/simple_with_full_order_details";
import OrderSummariesReact2 from "!!raw-loader!!../../../../components/ecommerce/components/order-summaries/with_large_images_and_progress_bars";
import OrderSummariesReact3 from "!!raw-loader!!../../../../components/ecommerce/components/order-summaries/with_progress_bars";
import OrderSummariesReact4 from "!!raw-loader!!../../../../components/ecommerce/components/order-summaries/with_split_image";

// Second changes
import OrderSummariesVUE1 from "!!raw-loader!!../../../../vue/components/ecommerce/components/order-summaries/simple_with_full_order_details.vue";
import OrderSummariesVUE2 from "!!raw-loader!!../../../../vue/components/ecommerce/components/order-summaries/with_large_images_and_progress_bars.vue";
import OrderSummariesVUE3 from "!!raw-loader!!../../../../vue/components/ecommerce/components/order-summaries/with_progress_bars.vue";
import OrderSummariesVUE4 from "!!raw-loader!!../../../../vue/components/ecommerce/components/order-summaries/with_split_image.vue";

// Third changes
import OrderSummariesHTML1 from "!!raw-loader!!../../../../html/components/ecommerce/components/order-summaries/simple_with_full_order_details.html";
import OrderSummariesHTML2 from "!!raw-loader!!../../../../html/components/ecommerce/components/order-summaries/with_large_images_and_progress_bars.html";
import OrderSummariesHTML3 from "!!raw-loader!!../../../../html/components/ecommerce/components/order-summaries/with_progress_bars.html";
import OrderSummariesHTML4 from "!!raw-loader!!../../../../html/components/ecommerce/components/order-summaries/with_split_image.html";



const ComponentData = [
  {
    id: 1,
    component: OrderSummaries1,
    rawString_VUE: OrderSummariesVUE1,
    rawString_React: OrderSummariesReact1,
    rawString_HTML: OrderSummariesHTML1,
    title: capitalizeString("simple_with_full_order_details"),
  },
  {
    id: 2,
    component: OrderSummaries2,
    rawString_VUE: OrderSummariesVUE2,
    rawString_React: OrderSummariesReact2,
    rawString_HTML: OrderSummariesHTML2,
    title: capitalizeString("with_large_images_and_progress_bars"),
  },
  {
    id: 3,
    component: OrderSummaries3,
    rawString_VUE: OrderSummariesVUE3,
    rawString_React: OrderSummariesReact3,
    rawString_HTML: OrderSummariesHTML3,
    title: capitalizeString("with_progress_bars"),
  },
  {
    id: 4,
    component: OrderSummaries4,
    rawString_VUE: OrderSummariesVUE4,
    rawString_React: OrderSummariesReact4,
    rawString_HTML: OrderSummariesHTML4,
    title: capitalizeString("with_split_image"),
  },
];


const OrderSummaries = () => {
  return (
    <>
    <BlockBreadCrumb title={"Order Summaries"} />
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
  )
}

export default OrderSummaries