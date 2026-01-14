import React from "react";
import BlockBreadCrumb from "../../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../../subcomponent/PreviewCode/PreviceCodeSection";
import { capitalizeString } from "../../../../common/StringOpration/capitalizeString";

import ShoppingCartPages1 from "../../../../components/ecommerce/page-examples/shopping-cart-pages/simple_with_policy_grid";
import ShoppingCartPages2 from "../../../../components/ecommerce/page-examples/shopping-cart-pages/with_policy_grid_and_extended_summary";
import ShoppingCartPages3 from "../../../../components/ecommerce/page-examples/shopping-cart-pages/with_related_products";

// Dynamic changes based on the number of import statements
import ShoppingCartPagesReact1 from "!!raw-loader!!../../../../components/ecommerce/page-examples/shopping-cart-pages/simple_with_policy_grid";
import ShoppingCartPagesReact2 from "!!raw-loader!!../../../../components/ecommerce/page-examples/shopping-cart-pages/with_policy_grid_and_extended_summary";
import ShoppingCartPagesReact3 from "!!raw-loader!!../../../../components/ecommerce/page-examples/shopping-cart-pages/with_related_products";

// Second changes
import ShoppingCartPagesVUE1 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/shopping-cart-pages/simple_with_policy_grid.vue";
import ShoppingCartPagesVUE2 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/shopping-cart-pages/with_policy_grid_and_extended_summary.vue";
import ShoppingCartPagesVUE3 from "!!raw-loader!!../../../../vue/components/ecommerce/page-examples/shopping-cart-pages/with_related_products.vue";

// Third changes
import ShoppingCartPagesHTML1 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/shopping-cart-pages/simple_with_policy_grid.html";
import ShoppingCartPagesHTML2 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/shopping-cart-pages/with_policy_grid_and_extended_summary.html";
import ShoppingCartPagesHTML3 from "!!raw-loader!!../../../../html/components/ecommerce/page-examples/shopping-cart-pages/with_related_products.html";



const ComponentData = [
  {
    id: 1,
    component: ShoppingCartPages1,
    rawString_VUE: ShoppingCartPagesVUE1,
    rawString_React: ShoppingCartPagesReact1,
    rawString_HTML: ShoppingCartPagesHTML1,
    title: capitalizeString("simple_with_policy_grid"),
  },
  {
    id: 2,
    component: ShoppingCartPages2,
    rawString_VUE: ShoppingCartPagesVUE2,
    rawString_React: ShoppingCartPagesReact2,
    rawString_HTML: ShoppingCartPagesHTML2,
    title: capitalizeString("with_policy_grid_and_extended_summary"),
  },
  {
    id: 3,
    component: ShoppingCartPages3,
    rawString_VUE: ShoppingCartPagesVUE3,
    rawString_React: ShoppingCartPagesReact3,
    rawString_HTML: ShoppingCartPagesHTML3,
    title: capitalizeString("with_related_products"),
  },
];

// Additional changes or modifications can be made as per your requirements.


// Additional changes or modifications can be made as per your requirements.

const ShoppingCartPages = () => {
  return (
    <>
      <BlockBreadCrumb title={"Shopping Cart Pages "} />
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

export default ShoppingCartPages;
