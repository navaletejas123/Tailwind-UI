import React from 'react'
import BlockBreadCrumb from "../../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../../subcomponent/PreviewCode/PreviceCodeSection";
import { capitalizeString } from "../../../../common/StringOpration/capitalizeString";

import ShoppingCarts1 from "../../../../components/ecommerce/components/shopping-carts/modal";
import ShoppingCarts2 from "../../../../components/ecommerce/components/shopping-carts/popover";
import ShoppingCarts3 from "../../../../components/ecommerce/components/shopping-carts/single_column";
import ShoppingCarts4 from "../../../../components/ecommerce/components/shopping-carts/slide_over";
import ShoppingCarts5 from "../../../../components/ecommerce/components/shopping-carts/two_column_with_quantity_dropdown";
import ShoppingCarts6 from "../../../../components/ecommerce/components/shopping-carts/with_extended_summary";

// Dynamic changes based on the number of import statements
import ShoppingCartsReact1 from "!!raw-loader!!../../../../components/ecommerce/components/shopping-carts/modal";
import ShoppingCartsReact2 from "!!raw-loader!!../../../../components/ecommerce/components/shopping-carts/popover";
import ShoppingCartsReact3 from "!!raw-loader!!../../../../components/ecommerce/components/shopping-carts/single_column";
import ShoppingCartsReact4 from "!!raw-loader!!../../../../components/ecommerce/components/shopping-carts/slide_over";
import ShoppingCartsReact5 from "!!raw-loader!!../../../../components/ecommerce/components/shopping-carts/two_column_with_quantity_dropdown";
import ShoppingCartsReact6 from "!!raw-loader!!../../../../components/ecommerce/components/shopping-carts/with_extended_summary";

// Second changes
import ShoppingCartsVUE1 from "!!raw-loader!!../../../../vue/components/ecommerce/components/shopping-carts/modal.vue";
import ShoppingCartsVUE2 from "!!raw-loader!!../../../../vue/components/ecommerce/components/shopping-carts/popover.vue";
import ShoppingCartsVUE3 from "!!raw-loader!!../../../../vue/components/ecommerce/components/shopping-carts/single_column.vue";
import ShoppingCartsVUE4 from "!!raw-loader!!../../../../vue/components/ecommerce/components/shopping-carts/slide_over.vue";
import ShoppingCartsVUE5 from "!!raw-loader!!../../../../vue/components/ecommerce/components/shopping-carts/two_column_with_quantity_dropdown.vue";
import ShoppingCartsVUE6 from "!!raw-loader!!../../../../vue/components/ecommerce/components/shopping-carts/with_extended_summary.vue";

// Third changes
import ShoppingCartsHTML1 from "!!raw-loader!!../../../../html/components/ecommerce/components/shopping-carts/modal.html";
import ShoppingCartsHTML2 from "!!raw-loader!!../../../../html/components/ecommerce/components/shopping-carts/popover.html";
import ShoppingCartsHTML3 from "!!raw-loader!!../../../../html/components/ecommerce/components/shopping-carts/single_column.html";
import ShoppingCartsHTML4 from "!!raw-loader!!../../../../html/components/ecommerce/components/shopping-carts/slide_over.html";
import ShoppingCartsHTML5 from "!!raw-loader!!../../../../html/components/ecommerce/components/shopping-carts/two_column_with_quantity_dropdown.html";
import ShoppingCartsHTML6 from "!!raw-loader!!../../../../html/components/ecommerce/components/shopping-carts/with_extended_summary.html";



const ComponentData = [
  {
    id: 1,
    component: ShoppingCarts1,
    rawString_VUE: ShoppingCartsVUE1,
    rawString_React: ShoppingCartsReact1,
    rawString_HTML: ShoppingCartsHTML1,
    title: capitalizeString("modal"),
    height: "120vh"
  },
  {
    id: 2,
    component: ShoppingCarts2,
    rawString_VUE: ShoppingCartsVUE2,
    rawString_React: ShoppingCartsReact2,
    rawString_HTML: ShoppingCartsHTML2,
    title: capitalizeString("popover"),
  },
  {
    id: 3,
    component: ShoppingCarts3,
    rawString_VUE: ShoppingCartsVUE3,
    rawString_React: ShoppingCartsReact3,
    rawString_HTML: ShoppingCartsHTML3,
    title: capitalizeString("single_column"),
  },
  {
    id: 4,
    component: ShoppingCarts4,
    rawString_VUE: ShoppingCartsVUE4,
    rawString_React: ShoppingCartsReact4,
    rawString_HTML: ShoppingCartsHTML4,
    title: capitalizeString("slide_over"),
  },
  {
    id: 5,
    component: ShoppingCarts5,
    rawString_VUE: ShoppingCartsVUE5,
    rawString_React: ShoppingCartsReact5,
    rawString_HTML: ShoppingCartsHTML5,
    title: capitalizeString("two_column_with_quantity_dropdown"),
  },
  {
    id: 6,
    component: ShoppingCarts6,
    rawString_VUE: ShoppingCartsVUE6,
    rawString_React: ShoppingCartsReact6,
    rawString_HTML: ShoppingCartsHTML6,
    title: capitalizeString("with_extended_summary"),
  },
];

// Additional changes or modifications can be made as per your requirements.



const ShoppingCarts = () => {
  return (
    <>
      <BlockBreadCrumb title={"Shopping Carts"} />
      {ComponentData.map((obj) => {
        return (
          <PreviewCodeSection
            key={obj?.id}
            Component={obj?.component}
            rawString_VUE={obj?.rawString_VUE}
            rawString_React={obj?.rawString_React}
            rawString_HTML={obj?.rawString_HTML}
            title={obj?.title}
            height = {obj?.height}
          />
        );
      })}
    </>
  )
}

export default ShoppingCarts