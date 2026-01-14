import React from "react";
import { capitalizeString } from "../../../common/StringOpration/capitalizeString";
import BlockBreadCrumb from "../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../subcomponent/PreviewCode/PreviceCodeSection";

import SignInForms1 from "../../../components/application-ui/forms/sign-in-forms/simple";
import SignInForms2 from "../../../components/application-ui/forms/sign-in-forms/simple_card";
import SignInForms3 from "../../../components/application-ui/forms/sign-in-forms/simple_no_labels";
import SignInForms4 from "../../../components/application-ui/forms/sign-in-forms/simple_on_dark";
import SignInForms5 from "../../../components/application-ui/forms/sign-in-forms/split_screen";

// First changes
import SignInFormsReact1 from "!!raw-loader!!../../../components/application-ui/forms/sign-in-forms/simple";
import SignInFormsReact2 from "!!raw-loader!!../../../components/application-ui/forms/sign-in-forms/simple_card";
import SignInFormsReact3 from "!!raw-loader!!../../../components/application-ui/forms/sign-in-forms/simple_no_labels";
import SignInFormsReact4 from "!!raw-loader!!../../../components/application-ui/forms/sign-in-forms/simple_on_dark";
import SignInFormsReact5 from "!!raw-loader!!../../../components/application-ui/forms/sign-in-forms/split_screen";

// Second changes
import SignInFormsVUE1 from "!!raw-loader!!../../../vue/components/application-ui/forms/sign-in-forms/simple.vue";
import SignInFormsVUE2 from "!!raw-loader!!../../../vue/components/application-ui/forms/sign-in-forms/simple_card.vue";
import SignInFormsVUE3 from "!!raw-loader!!../../../vue/components/application-ui/forms/sign-in-forms/simple_no_labels.vue";
import SignInFormsVUE4 from "!!raw-loader!!../../../vue/components/application-ui/forms/sign-in-forms/simple_on_dark.vue";
import SignInFormsVUE5 from "!!raw-loader!!../../../vue/components/application-ui/forms/sign-in-forms/split_screen.vue";

// Third changes
import SignInFormsHTML1 from "!!raw-loader!!../../../html/components/application-ui/forms/sign-in-forms/simple.html";
import SignInFormsHTML2 from "!!raw-loader!!../../../html/components/application-ui/forms/sign-in-forms/simple_card.html";
import SignInFormsHTML3 from "!!raw-loader!!../../../html/components/application-ui/forms/sign-in-forms/simple_no_labels.html";
import SignInFormsHTML4 from "!!raw-loader!!../../../html/components/application-ui/forms/sign-in-forms/simple_on_dark.html";
import SignInFormsHTML5 from "!!raw-loader!!../../../html/components/application-ui/forms/sign-in-forms/split_screen.html";

const ComponentData = [
  {
    id: 1,
    component: SignInForms1,
    rawString_VUE: SignInFormsVUE1,
    rawString_React: SignInFormsReact1,
    rawString_HTML: SignInFormsHTML1,
    title: "Simple",
  },
  {
    id: 2,
    component: SignInForms2,
    rawString_VUE: SignInFormsVUE2,
    rawString_React: SignInFormsReact2,
    rawString_HTML: SignInFormsHTML2,
    title: "Simple Card",
    classList: "bg-[#f9fafb] py-16 px-8 ",
  },
  {
    id: 3,
    component: SignInForms3,
    rawString_VUE: SignInFormsVUE3,
    rawString_React: SignInFormsReact3,
    rawString_HTML: SignInFormsHTML3,
    title: "Simple No Labels",
  },
  {
    id: 4,
    component: SignInForms4,
    rawString_VUE: SignInFormsVUE4,
    rawString_React: SignInFormsReact4,
    rawString_HTML: SignInFormsHTML4,
    title: "Simple on Dark",
    classList: "flex justify-center  py-16 px-8 bg-[rgb(17,24,39)]  ",
  },
  {
    id: 5,
    component: SignInForms5,
    rawString_VUE: SignInFormsVUE5,
    rawString_React: SignInFormsReact5,
    rawString_HTML: SignInFormsHTML5,
    title: "Split Screen",
  },
];

// Use ComponentDataSignInForms as needed in your application

const SignInForms = () => {
  return (
    <>
      <BlockBreadCrumb title={"SignIn Forms"} />
      {ComponentData.map((obj) => {
        return (
          <PreviewCodeSection
            key={obj?.id}
            Component={obj?.component}
            rawString_VUE={obj?.rawString_VUE}
            rawString_React={obj?.rawString_React}
            rawString_HTML={obj?.rawString_HTML}
            title={obj?.title}
            classList={obj?.classList}
          />
        );
      })}
    </>
  );
};

export default SignInForms;
