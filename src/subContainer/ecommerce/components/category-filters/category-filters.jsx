import React from "react";
import BlockBreadCrumb from "../../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../../subcomponent/PreviewCode/PreviceCodeSection";
import { capitalizeString } from "../../../../common/StringOpration/capitalizeString";

import CategoryFilters1 from "../../../../components/ecommerce/components/category-filters/sidebar_filters";
import CategoryFilters2 from "../../../../components/ecommerce/components/category-filters/with_centered_text_and_dropdown_product_filters";
import CategoryFilters3 from "../../../../components/ecommerce/components/category-filters/with_dropdown_product_filters";
import CategoryFilters4 from "../../../../components/ecommerce/components/category-filters/with_expandable_product_filter_panel";
import CategoryFilters5 from "../../../../components/ecommerce/components/category-filters/with_inline_actions_and_expandable_sidebar_filters";

// Dynamic changes based on the number of import statements
import CategoryFiltersReact1 from "!!raw-loader!!../../../../components/ecommerce/components/category-filters/sidebar_filters";
import CategoryFiltersReact2 from "!!raw-loader!!../../../../components/ecommerce/components/category-filters/with_centered_text_and_dropdown_product_filters";
import CategoryFiltersReact3 from "!!raw-loader!!../../../../components/ecommerce/components/category-filters/with_dropdown_product_filters";
import CategoryFiltersReact4 from "!!raw-loader!!../../../../components/ecommerce/components/category-filters/with_expandable_product_filter_panel";
import CategoryFiltersReact5 from "!!raw-loader!!../../../../components/ecommerce/components/category-filters/with_inline_actions_and_expandable_sidebar_filters";

// Second changes
import CategoryFiltersVUE1 from "!!raw-loader!!../../../../vue/components/ecommerce/components/category-filters/sidebar_filters.vue";
import CategoryFiltersVUE2 from "!!raw-loader!!../../../../vue/components/ecommerce/components/category-filters/with_centered_text_and_dropdown_product_filters.vue";
import CategoryFiltersVUE3 from "!!raw-loader!!../../../../vue/components/ecommerce/components/category-filters/with_dropdown_product_filters.vue";
import CategoryFiltersVUE4 from "!!raw-loader!!../../../../vue/components/ecommerce/components/category-filters/with_expandable_product_filter_panel.vue";
import CategoryFiltersVUE5 from "!!raw-loader!!../../../../vue/components/ecommerce/components/category-filters/with_inline_actions_and_expandable_sidebar_filters.vue";

// Third changes
import CategoryFiltersHTML1 from "!!raw-loader!!../../../../html/components/ecommerce/components/category-filters/sidebar_filters.html";
import CategoryFiltersHTML2 from "!!raw-loader!!../../../../html/components/ecommerce/components/category-filters/with_centered_text_and_dropdown_product_filters.html";
import CategoryFiltersHTML3 from "!!raw-loader!!../../../../html/components/ecommerce/components/category-filters/with_dropdown_product_filters.html";
import CategoryFiltersHTML4 from "!!raw-loader!!../../../../html/components/ecommerce/components/category-filters/with_expandable_product_filter_panel.html";
import CategoryFiltersHTML5 from "!!raw-loader!!../../../../html/components/ecommerce/components/category-filters/with_inline_actions_and_expandable_sidebar_filters.html";



const ComponentData = [
  {
    id: 1,
    component: CategoryFilters1,
    rawString_VUE: CategoryFiltersVUE1,
    rawString_React: CategoryFiltersReact1,
    rawString_HTML: CategoryFiltersHTML1,
    title: capitalizeString("sidebar_filters"),
  },
  {
    id: 2,
    component: CategoryFilters2,
    rawString_VUE: CategoryFiltersVUE2,
    rawString_React: CategoryFiltersReact2,
    rawString_HTML: CategoryFiltersHTML2,
    title: capitalizeString("with_centered_text_and_dropdown_product_filters"),
  },
  {
    id: 3,
    component: CategoryFilters3,
    rawString_VUE: CategoryFiltersVUE3,
    rawString_React: CategoryFiltersReact3,
    rawString_HTML: CategoryFiltersHTML3,
    title: capitalizeString("with_dropdown_product_filters"),
  },
  {
    id: 4,
    component: CategoryFilters4,
    rawString_VUE: CategoryFiltersVUE4,
    rawString_React: CategoryFiltersReact4,
    rawString_HTML: CategoryFiltersHTML4,
    title: capitalizeString("with_expandable_product_filter_panel"),
  },
  {
    id: 5,
    component: CategoryFilters5,
    rawString_VUE: CategoryFiltersVUE5,
    rawString_React: CategoryFiltersReact5,
    rawString_HTML: CategoryFiltersHTML5,
    title: capitalizeString(
      "with_inline_actions_and_expandable_sidebar_filters"
    ),
  },
];

const CategoryFilters = () => {
  return (
    <>
      <BlockBreadCrumb title={"Category Filter"} />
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

export default CategoryFilters;
