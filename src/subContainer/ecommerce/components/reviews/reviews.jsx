import React from "react";
import BlockBreadCrumb from "../../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../../subcomponent/PreviewCode/PreviceCodeSection";
import { capitalizeString } from "../../../../common/StringOpration/capitalizeString";

import Reviews1 from "../../../../components/ecommerce/components/reviews/avatars_with_separate_description";
import Reviews2 from "../../../../components/ecommerce/components/reviews/multi_column";
import Reviews3 from "../../../../components/ecommerce/components/reviews/simple_with_avatars";
import Reviews4 from "../../../../components/ecommerce/components/reviews/with_summary_chart";

// Dynamic changes based on the number of import statements
import ReviewsReact1 from "!!raw-loader!!../../../../components/ecommerce/components/reviews/avatars_with_separate_description";
import ReviewsReact2 from "!!raw-loader!!../../../../components/ecommerce/components/reviews/multi_column";
import ReviewsReact3 from "!!raw-loader!!../../../../components/ecommerce/components/reviews/simple_with_avatars";
import ReviewsReact4 from "!!raw-loader!!../../../../components/ecommerce/components/reviews/with_summary_chart";

// Second changes
import ReviewsVUE1 from "!!raw-loader!!../../../../vue/components/ecommerce/components/reviews/avatars_with_separate_description.vue";
import ReviewsVUE2 from "!!raw-loader!!../../../../vue/components/ecommerce/components/reviews/multi_column.vue";
import ReviewsVUE3 from "!!raw-loader!!../../../../vue/components/ecommerce/components/reviews/simple_with_avatars.vue";
import ReviewsVUE4 from "!!raw-loader!!../../../../vue/components/ecommerce/components/reviews/with_summary_chart.vue";

// Third changes
import ReviewsHTML1 from "!!raw-loader!!../../../../html/components/ecommerce/components/reviews/avatars_with_separate_description.html";
import ReviewsHTML2 from "!!raw-loader!!../../../../html/components/ecommerce/components/reviews/multi_column.html";
import ReviewsHTML3 from "!!raw-loader!!../../../../html/components/ecommerce/components/reviews/simple_with_avatars.html";
import ReviewsHTML4 from "!!raw-loader!!../../../../html/components/ecommerce/components/reviews/with_summary_chart.html";



const ComponentData = [
  {
    id: 1,
    component: Reviews1,
    rawString_VUE: ReviewsVUE1,
    rawString_React: ReviewsReact1,
    rawString_HTML: ReviewsHTML1,
    title: capitalizeString("avatars_with_separate_description"),
  },
  {
    id: 2,
    component: Reviews2,
    rawString_VUE: ReviewsVUE2,
    rawString_React: ReviewsReact2,
    rawString_HTML: ReviewsHTML2,
    title: capitalizeString("multi_column"),
  },
  {
    id: 3,
    component: Reviews3,
    rawString_VUE: ReviewsVUE3,
    rawString_React: ReviewsReact3,
    rawString_HTML: ReviewsHTML3,
    title: capitalizeString("simple_with_avatars"),
  },
  {
    id: 4,
    component: Reviews4,
    rawString_VUE: ReviewsVUE4,
    rawString_React: ReviewsReact4,
    rawString_HTML: ReviewsHTML4,
    title: capitalizeString("with_summary_chart"),
  },
];

// Additional changes or modifications can be made as per your requirements.


// Additional changes or modifications can be made as per your requirements.

const Reviews = () => {
  return (
    <>
      <BlockBreadCrumb title={"Reviews"} />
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

export default Reviews;
