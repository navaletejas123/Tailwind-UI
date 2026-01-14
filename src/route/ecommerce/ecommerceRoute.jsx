import React from "react";
import { Route, Routes } from "react-router-dom";
import CategoryFiltersRoute from "./category-filters/category-filters";
import CategoryPreviews from "../../subContainer/ecommerce/components/category-previews/category-previews";
import CheckoutForms from "../../subContainer/ecommerce/components/checkout-forms/checkout-forms";
import Incentives from "../../subContainer/ecommerce/components/incentives/incentives";
import OrderHistory from "../../subContainer/ecommerce/components/order-history/order-history";
import OrderSummaries from "../../subContainer/ecommerce/components/order-summaries/order-summaries";
import ProductFeatures from "../../subContainer/ecommerce/components/product-features/product-features";
import ProductLists from "../../subContainer/ecommerce/components/product-lists/product-lists";
import ProductOverviews from "../../subContainer/ecommerce/components/product-overviews/product-overviews";
import ProductQuickViews from "../../subContainer/ecommerce/components/product-quickviews/product-quickviews";
import PromoSections from "../../subContainer/ecommerce/components/promo-sections/promo-sections";
import Reviews from "../../subContainer/ecommerce/components/reviews/reviews";
import ShoppingCarts from "../../subContainer/ecommerce/components/shopping-carts/shopping-carts";
import StoreNavigation from "../../subContainer/ecommerce/components/store-navigation/store-navigation";
import CategoryPages from "../../subContainer/ecommerce/page-example/category-pages/category-pages";
import CheckoutPages from "../../subContainer/ecommerce/page-example/checkout-pages/checkout-pages";
import OrderDetailPages from "../../subContainer/ecommerce/page-example/order-detail-pages/order-detail-pages";
import ProductPages from "../../subContainer/ecommerce/page-example/product-pages/product-pages";
import ShoppingCartPages from "../../subContainer/ecommerce/page-example/shopping-cart-pages/shopping-cart-pages";
import StorefrontPages from "../../subContainer/ecommerce/page-example/storefront-pages/storefront-pages";
import OrderHistoryPages from "../../subContainer/ecommerce/page-example/order-history-pages/order-history-pages";

const EcommerceRoute = () => {
  return (
    <Routes>
      <Route path="/components/*" element={<CategoryFiltersRoute />} />
      <Route
        path="/components/category-previews"
        element={<CategoryPreviews />}
      />
      <Route path="/components/checkout-forms" element={<CheckoutForms />} />
      <Route path="/components/incentives" element={<Incentives />} />
      <Route path="/components/order-history" element={<OrderHistory />} />
      <Route path="/components/order-summaries" element={<OrderSummaries />} />
      <Route
        path="/components/product-features"
        element={<ProductFeatures />}
      />
      <Route path="/components/product-lists" element={<ProductLists />} />
      <Route
        path="/components/product-overviews"
        element={<ProductOverviews />}
      />
      <Route
        path="/components/product-quickviews"
        element={<ProductQuickViews />}
      />
      <Route path="/components/promo-sections" element={<PromoSections />} />
      <Route path="/components/reviews" element={<Reviews />} />
      <Route path="/components/shopping-carts" element={<ShoppingCarts />} />
      <Route
        path="/components/store-navigation"
        element={<StoreNavigation />}
      />
      {/* ============================= Pages Examples ========================= */}

      <Route path="/page-examples/category-pages" element={<CategoryPages />} />
      <Route path="/page-examples/checkout-pages" element={<CheckoutPages />} />
      <Route
        path="/page-examples/order-detail-pages"
        element={<OrderDetailPages />}
      />
      <Route path="/page-examples/product-pages" element={<ProductPages />} />
      <Route
        path="/page-examples/order-history-pages"
        element={<OrderHistoryPages />}
      />
      <Route
        path="/page-examples/shopping-cart-pages"
        element={<ShoppingCartPages />}
      />
      <Route
        path="/page-examples/storefront-pages"
        element={<StorefrontPages />}
      />
    </Routes>
  );
};

export default EcommerceRoute;
