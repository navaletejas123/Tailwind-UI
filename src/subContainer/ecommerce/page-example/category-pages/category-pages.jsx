import React from "react";
import BlockBreadCrumb from "../../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../../subcomponent/PreviewCode/PreviceCodeSection";
import { capitalizeString } from "../../../../common/StringOpration/capitalizeString";

import CategoryPages1 from "../../../../components/ecommerce/page-examples/category-pages/with_image_header_and_detail_product_grid";
import CategoryPages2 from "../../../../components/ecommerce/page-examples/category-pages/with_large_images_and_filters_sidebar";
import CategoryPages3 from "../../../../components/ecommerce/page-examples/category-pages/with_product_grid_and_pagination";
import CategoryPages4 from "../../../../components/ecommerce/page-examples/category-pages/with_text_header_and_image_product_grid";
import CategoryPages5 from "../../../../components/ecommerce/page-examples/category-pages/with_text_header_and_simple_product_grid";

// Dynamic changes based on the number of import statements
import CategoryPagesReact1 from "!!raw-loader!!../../../../components/ecommerce/page-examples/category-pages/with_image_header_and_detail_product_grid";
import CategoryPagesReact2 from "!!raw-loader!!../../../../components/ecommerce/page-examples/category-pages/with_large_images_and_filters_sidebar";
import CategoryPagesReact3 from "!!raw-loader!!../../../../components/ecommerce/page-examples/category-pages/with_product_grid_and_pagination";
import CategoryPagesReact4 from "!!raw-loader!!../../../../components/ecommerce/page-examples/category-pages/with_text_header_and_image_product_grid";
import CategoryPagesReact5 from "!!raw-loader!!../../../../components/ecommerce/page-examples/category-pages/with_text_header_and_simple_product_grid";

// Second changes
import CategoryPagesVUE1 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/category-pages/with_image_header_and_detail_product_grid.vue";
import CategoryPagesVUE2 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/category-pages/with_large_images_and_filters_sidebar.vue";
import CategoryPagesVUE3 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/category-pages/with_product_grid_and_pagination.vue";
import CategoryPagesVUE4 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/category-pages/with_text_header_and_image_product_grid.vue";
import CategoryPagesVUE5 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/category-pages/with_text_header_and_simple_product_grid.vue";

// Third changes
import CategoryPagesHTML1 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/category-pages/with_image_header_and_detail_product_grid.html";
import CategoryPagesHTML2 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/category-pages/with_large_images_and_filters_sidebar.html";
import CategoryPagesHTML3 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/category-pages/with_product_grid_and_pagination.html";
import CategoryPagesHTML4 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/category-pages/with_text_header_and_image_product_grid.html";
import CategoryPagesHTML5 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/category-pages/with_text_header_and_simple_product_grid.html";

const ComponentData = [
  {
    id: 1,
    component: CategoryPages1,
    rawString_VUE: CategoryPagesVUE1,
    rawString_React: CategoryPagesReact1,
    rawString_HTML: CategoryPagesHTML1,
    title: capitalizeString("with_image_header_and_detail_product_grid"),
  },
  {
    id: 2,
    component: CategoryPages2,
    rawString_VUE: CategoryPagesVUE2,
    rawString_React: CategoryPagesReact2,
    rawString_HTML: CategoryPagesHTML2,
    title: capitalizeString("with_large_images_and_filters_sidebar"),
  },
  {
    id: 3,
    component: CategoryPages3,
    rawString_VUE: CategoryPagesVUE3,
    rawString_React: CategoryPagesReact3,
    rawString_HTML: CategoryPagesHTML3,
    title: capitalizeString("with_product_grid_and_pagination"),
  },
  {
    id: 4,
    component: CategoryPages4,
    rawString_VUE: CategoryPagesVUE4,
    rawString_React: CategoryPagesReact4,
    rawString_HTML: CategoryPagesHTML4,
    title: capitalizeString("with_text_header_and_image_product_grid"),
  },
  {
    id: 5,
    component: CategoryPages5,
    rawString_VUE: CategoryPagesVUE5,
    rawString_React: CategoryPagesReact5,
    rawString_HTML: CategoryPagesHTML5,
    title: capitalizeString("with_text_header_and_simple_product_grid"),
  },
];

// Additional changes or modifications can be made as per your requirements.

const CategoryPages = () => {
  return (
    <>
      <BlockBreadCrumb title={"Category Pages"} />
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

export default CategoryPages;
