import React from 'react'
import { capitalizeString } from "../../../common/StringOpration/capitalizeString";
import PreviewCodeSection from "../../../subcomponent/PreviewCode/PreviceCodeSection";
import BlockBreadCrumb from "../../../subcomponent/block-breadcrumb/block-breadcrumb";

import Feedback1 from "../../../components/marketing/feedback/404-pages/simple";
import Feedback2 from "../../../components/marketing/feedback/404-pages/split_with_image";
import Feedback3 from "../../../components/marketing/feedback/404-pages/with_background_image";
import Feedback4 from "../../../components/marketing/feedback/404-pages/with_navbar_and_footer";
import Feedback5 from "../../../components/marketing/feedback/404-pages/with_popular_pages";


// Dynamic changes based on the number of import statements
import FeedbackReact1 from "!!raw-loader!!../../../components/marketing/feedback/404-pages/simple";
import FeedbackReact2 from "!!raw-loader!!../../../components/marketing/feedback/404-pages/split_with_image";
import FeedbackReact3 from "!!raw-loader!!../../../components/marketing/feedback/404-pages/with_background_image";
import FeedbackReact4 from "!!raw-loader!!../../../components/marketing/feedback/404-pages/with_navbar_and_footer";
import FeedbackReact5 from "!!raw-loader!!../../../components/marketing/feedback/404-pages/with_popular_pages";

// Second changes
import FeedbackVUE1 from "!!raw-loader!!../../../vue/components/marketing/feedback/404-pages/simple.vue";
import FeedbackVUE2 from "!!raw-loader!!../../../vue/components/marketing/feedback/404-pages/split_with_image.vue";
import FeedbackVUE3 from "!!raw-loader!!../../../vue/components/marketing/feedback/404-pages/with_background_image.vue";
import FeedbackVUE4 from "!!raw-loader!!../../../vue/components/marketing/feedback/404-pages/with_navbar_and_footer.vue";
import FeedbackVUE5 from "!!raw-loader!!../../../vue/components/marketing/feedback/404-pages/with_popular_pages.vue";

// Third changes
import FeedbackHTML1 from "!!raw-loader!!../../../html/components/marketing/feedback/404-pages/simple.html";
import FeedbackHTML2 from "!!raw-loader!!../../../html/components/marketing/feedback/404-pages/split_with_image.html";
import FeedbackHTML3 from "!!raw-loader!!../../../html/components/marketing/feedback/404-pages/with_background_image.html";
import FeedbackHTML4 from "!!raw-loader!!../../../html/components/marketing/feedback/404-pages/with_navbar_and_footer.html";
import FeedbackHTML5 from "!!raw-loader!!../../../html/components/marketing/feedback/404-pages/with_popular_pages.html";




const ComponentData = [
  {
    id: 1,
    component: Feedback1,
    rawString_VUE: FeedbackVUE1,
    rawString_React: FeedbackReact1,
    rawString_HTML: FeedbackHTML1,
    title: capitalizeString("simple"),
  },
  {
    id: 2,
    component: Feedback2,
    rawString_VUE: FeedbackVUE2,
    rawString_React: FeedbackReact2,
    rawString_HTML: FeedbackHTML2,
    title: capitalizeString("split_with_image"),
  },
  {
    id: 3,
    component: Feedback3,
    rawString_VUE: FeedbackVUE3,
    rawString_React: FeedbackReact3,
    rawString_HTML: FeedbackHTML3,
    title: capitalizeString("with_background_image"),
  },
  {
    id: 4,
    component: Feedback4,
    rawString_VUE: FeedbackVUE4,
    rawString_React: FeedbackReact4,
    rawString_HTML: FeedbackHTML4,
    title: capitalizeString("with_navbar_and_footer"),
  },
  {
    id: 5,
    component: Feedback5,
    rawString_VUE: FeedbackVUE5,
    rawString_React: FeedbackReact5,
    rawString_HTML: FeedbackHTML5,
    title: capitalizeString("with_popular_pages"),
  },
];


const Feedback = () => {
  return (
    <>
    <BlockBreadCrumb title={"Feedback Pages"} />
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

export default Feedback