import React from 'react'
import BlockBreadCrumb from "../../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../../subcomponent/PreviewCode/PreviceCodeSection";
import { capitalizeString } from "../../../../common/StringOpration/capitalizeString";

import ProductQuickViews1 from "../../../../components/ecommerce/components/product-quickviews/with_color_and_size_selector";
import ProductQuickViews2 from "../../../../components/ecommerce/components/product-quickviews/with_color_selector__size_selector__and_details_link";
import ProductQuickViews3 from "../../../../components/ecommerce/components/product-quickviews/with_color_selector_and_description";
import ProductQuickViews4 from "../../../../components/ecommerce/components/product-quickviews/with_large_size_selector";

// Dynamic changes based on the number of import statements
import ProductQuickViewsReact1 from "!!raw-loader!!../../../../components/ecommerce/components/product-quickviews/with_color_and_size_selector";
import ProductQuickViewsReact2 from "!!raw-loader!!../../../../components/ecommerce/components/product-quickviews/with_color_selector__size_selector__and_details_link";
import ProductQuickViewsReact3 from "!!raw-loader!!../../../../components/ecommerce/components/product-quickviews/with_color_selector_and_description";
import ProductQuickViewsReact4 from "!!raw-loader!!../../../../components/ecommerce/components/product-quickviews/with_large_size_selector";

// Second changes
import ProductQuickViewsVUE1 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-quickviews/with_color_and_size_selector.vue";
import ProductQuickViewsVUE2 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-quickviews/with_color_selector__size_selector__and_details_link.vue";
import ProductQuickViewsVUE3 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-quickviews/with_color_selector_and_description.vue";
import ProductQuickViewsVUE4 from "!!raw-loader!!../../../../vue/components/ecommerce/components/product-quickviews/with_large_size_selector.vue";

// Third changes
import ProductQuickViewsHTML1 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-quickviews/with_color_and_size_selector.html";
import ProductQuickViewsHTML2 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-quickviews/with_color_selector__size_selector__and_details_link.html";
import ProductQuickViewsHTML3 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-quickviews/with_color_selector_and_description.html";
import ProductQuickViewsHTML4 from "!!raw-loader!!../../../../html/components/ecommerce/components/product-quickviews/with_large_size_selector.html";



const ComponentData = [
  {
    id: 1,
    component: ProductQuickViews1,
    rawString_VUE: ProductQuickViewsVUE1,
    rawString_React: ProductQuickViewsReact1,
    rawString_HTML: ProductQuickViewsHTML1,
    title: capitalizeString("with_color_and_size_selector"),
  },
  {
    id: 2,
    component: ProductQuickViews2,
    rawString_VUE: ProductQuickViewsVUE2,
    rawString_React: ProductQuickViewsReact2,
    rawString_HTML: ProductQuickViewsHTML2,
    title: capitalizeString("with_color_selector__size_selector__and_details_link"),
  },
  {
    id: 3,
    component: ProductQuickViews3,
    rawString_VUE: ProductQuickViewsVUE3,
    rawString_React: ProductQuickViewsReact3,
    rawString_HTML: ProductQuickViewsHTML3,
    title: capitalizeString("with_color_selector_and_description"),
  },
  {
    id: 4,
    component: ProductQuickViews4,
    rawString_VUE: ProductQuickViewsVUE4,
    rawString_React: ProductQuickViewsReact4,
    rawString_HTML: ProductQuickViewsHTML4,
    title: capitalizeString("with_large_size_selector"),
  },
];



// Additional changes or modifications can be made as per your requirements.

const ProductQuickViews = () => {
  return (
    <>
      <BlockBreadCrumb title={"Product Quick views"} />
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

export default ProductQuickViews