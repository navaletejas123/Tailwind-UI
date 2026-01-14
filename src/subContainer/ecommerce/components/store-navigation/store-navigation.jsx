import React from "react";
import BlockBreadCrumb from "../../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../../subcomponent/PreviewCode/PreviceCodeSection";
import { capitalizeString } from "../../../../common/StringOpration/capitalizeString";

import StoreNavigation1 from "../../../../components/ecommerce/components/store-navigation/with_centered_logo_and_featured_categories";
import StoreNavigation2 from "../../../../components/ecommerce/components/store-navigation/with_double_column_and_persistent_mobile_nav";
import StoreNavigation3 from "../../../../components/ecommerce/components/store-navigation/with_featured_categories";
import StoreNavigation4 from "../../../../components/ecommerce/components/store-navigation/with_image_grid";
import StoreNavigation5 from "../../../../components/ecommerce/components/store-navigation/with_simple_menu_and_promo";

// Dynamic changes based on the number of import statements
import StoreNavigationReact1 from "!!raw-loader!!../../../../components/ecommerce/components/store-navigation/with_centered_logo_and_featured_categories";
import StoreNavigationReact2 from "!!raw-loader!!../../../../components/ecommerce/components/store-navigation/with_double_column_and_persistent_mobile_nav";
import StoreNavigationReact3 from "!!raw-loader!!../../../../components/ecommerce/components/store-navigation/with_featured_categories";
import StoreNavigationReact4 from "!!raw-loader!!../../../../components/ecommerce/components/store-navigation/with_image_grid";
import StoreNavigationReact5 from "!!raw-loader!!../../../../components/ecommerce/components/store-navigation/with_simple_menu_and_promo";

// Second changes
import StoreNavigationVUE1 from "!!raw-loader!!../../../../vue/components/ecommerce/components/store-navigation/with_centered_logo_and_featured_categories.vue";
import StoreNavigationVUE2 from "!!raw-loader!!../../../../vue/components/ecommerce/components/store-navigation/with_double_column_and_persistent_mobile_nav.vue";
import StoreNavigationVUE3 from "!!raw-loader!!../../../../vue/components/ecommerce/components/store-navigation/with_featured_categories.vue";
import StoreNavigationVUE4 from "!!raw-loader!!../../../../vue/components/ecommerce/components/store-navigation/with_image_grid.vue";
import StoreNavigationVUE5 from "!!raw-loader!!../../../../vue/components/ecommerce/components/store-navigation/with_simple_menu_and_promo.vue";

// Third changes
import StoreNavigationHTML1 from "!!raw-loader!!../../../../html/components/ecommerce/components/store-navigation/with_centered_logo_and_featured_categories.html";
import StoreNavigationHTML2 from "!!raw-loader!!../../../../html/components/ecommerce/components/store-navigation/with_double_column_and_persistent_mobile_nav.html";
import StoreNavigationHTML3 from "!!raw-loader!!../../../../html/components/ecommerce/components/store-navigation/with_featured_categories.html";
import StoreNavigationHTML4 from "!!raw-loader!!../../../../html/components/ecommerce/components/store-navigation/with_image_grid.html";
import StoreNavigationHTML5 from "!!raw-loader!!../../../../html/components/ecommerce/components/store-navigation/with_simple_menu_and_promo.html";

const ComponentData = [
  {
    id: 1,
    component: StoreNavigation1,
    rawString_VUE: StoreNavigationVUE1,
    rawString_React: StoreNavigationReact1,
    rawString_HTML: StoreNavigationHTML1,
    title: capitalizeString("with_centered_logo_and_featured_categories"),
    height: "185vh"
  },
  {
    id: 2,
    component: StoreNavigation2,
    rawString_VUE: StoreNavigationVUE2,
    rawString_React: StoreNavigationReact2,
    rawString_HTML: StoreNavigationHTML2,
    title: capitalizeString("with_double_column_and_persistent_mobile_nav"),
  },
  {
    id: 3,
    component: StoreNavigation3,
    rawString_VUE: StoreNavigationVUE3,
    rawString_React: StoreNavigationReact3,
    rawString_HTML: StoreNavigationHTML3,
    title: capitalizeString("with_featured_categories"),
  },
  {
    id: 4,
    component: StoreNavigation4,
    rawString_VUE: StoreNavigationVUE4,
    rawString_React: StoreNavigationReact4,
    rawString_HTML: StoreNavigationHTML4,
    title: capitalizeString("with_image_grid"),
    height : "78vh"
  },
  {
    id: 5,
    component: StoreNavigation5,
    rawString_VUE: StoreNavigationVUE5,
    rawString_React: StoreNavigationReact5,
    rawString_HTML: StoreNavigationHTML5,
    title: capitalizeString("with_simple_menu_and_promo"),
  },
];

// Additional changes or modifications can be made as per your requirements.

const StoreNavigation = () => {
  return (
    <>
      <BlockBreadCrumb title={"Store Navigation"} />
      {ComponentData.map((obj) => {
        return (
          <PreviewCodeSection
            key={obj?.id}
            Component={obj?.component}
            rawString_VUE={obj?.rawString_VUE}
            rawString_React={obj?.rawString_React}
            rawString_HTML={obj?.rawString_HTML}
            title={obj?.title}
            height  = {obj?.height}
          />
        );
      })}
    </>
  );
};

export default StoreNavigation;
