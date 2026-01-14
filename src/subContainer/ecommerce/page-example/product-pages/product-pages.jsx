import React from "react";
import BlockBreadCrumb from "../../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../../subcomponent/PreviewCode/PreviceCodeSection";
import { capitalizeString } from "../../../../common/StringOpration/capitalizeString";

import ProductPages1 from "../../../../components/ecommerce/page-examples/product-pages/with_expandable_product_details";
import ProductPages2 from "../../../../components/ecommerce/page-examples/product-pages/with_featured_details";
import ProductPages3 from "../../../../components/ecommerce/page-examples/product-pages/with_image_grid";
import ProductPages4 from "../../../../components/ecommerce/page-examples/product-pages/with_related_products";
import ProductPages5 from "../../../../components/ecommerce/page-examples/product-pages/with_tabs_and_related_products";

// Dynamic changes based on the number of import statements
import ProductPagesReact1 from "!!raw-loader!!../../../../components/ecommerce/page-examples/product-pages/with_expandable_product_details";
import ProductPagesReact2 from "!!raw-loader!!../../../../components/ecommerce/page-examples/product-pages/with_featured_details";
import ProductPagesReact3 from "!!raw-loader!!../../../../components/ecommerce/page-examples/product-pages/with_image_grid";
import ProductPagesReact4 from "!!raw-loader!!../../../../components/ecommerce/page-examples/product-pages/with_related_products";
import ProductPagesReact5 from "!!raw-loader!!../../../../components/ecommerce/page-examples/product-pages/with_tabs_and_related_products";

// Second changes
import ProductPagesVUE1 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/product-pages/with_expandable_product_details.vue";
import ProductPagesVUE2 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/product-pages/with_featured_details.vue";
import ProductPagesVUE3 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/product-pages/with_image_grid.vue";
import ProductPagesVUE4 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/product-pages/with_related_products.vue";
import ProductPagesVUE5 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/product-pages/with_tabs_and_related_products.vue";

// Third changes
import ProductPagesHTML1 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/product-pages/with_expandable_product_details.html";
import ProductPagesHTML2 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/product-pages/with_featured_details.html";
import ProductPagesHTML3 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/product-pages/with_image_grid.html";
import ProductPagesHTML4 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/product-pages/with_related_products.html";
import ProductPagesHTML5 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/product-pages/with_tabs_and_related_products.html";

const ComponentData = [
  {
    id: 1,
    component: ProductPages1,
    rawString_VUE: ProductPagesVUE1,
    rawString_React: ProductPagesReact1,
    rawString_HTML: ProductPagesHTML1,
    title: capitalizeString("with_expandable_product_details"),
  },
  {
    id: 2,
    component: ProductPages2,
    rawString_VUE: ProductPagesVUE2,
    rawString_React: ProductPagesReact2,
    rawString_HTML: ProductPagesHTML2,
    title: capitalizeString("with_featured_details"),
  },
  {
    id: 3,
    component: ProductPages3,
    rawString_VUE: ProductPagesVUE3,
    rawString_React: ProductPagesReact3,
    rawString_HTML: ProductPagesHTML3,
    title: capitalizeString("with_image_grid"),
  },
  {
    id: 4,
    component: ProductPages4,
    rawString_VUE: ProductPagesVUE4,
    rawString_React: ProductPagesReact4,
    rawString_HTML: ProductPagesHTML4,
    title: capitalizeString("with_related_products"),
  },
  {
    id: 5,
    component: ProductPages5,
    rawString_VUE: ProductPagesVUE5,
    rawString_React: ProductPagesReact5,
    rawString_HTML: ProductPagesHTML5,
    title: capitalizeString("with_tabs_and_related_products"),
  },
];



const ProductPages = () => {
  return (
    <>
      <BlockBreadCrumb title={"Product Pages"} />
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

export default ProductPages;
