import React from "react";
import { Route, Routes, Link } from "react-router-dom";
import CategoryFilters from "../../../subContainer/ecommerce/components/category-filters/category-filters";

const CategoryFiltersRoute = () => {
  return (
    <Routes>
      <Route path="/category-filters" element={<CategoryFilters />} />
    </Routes>
  );
};

export default CategoryFiltersRoute;
