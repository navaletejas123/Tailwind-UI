import React from "react";

import thumbnail from "../../Assets/demoThum.png";
import {
  FormLayoutImg,
  InputGroupsImg,
  CheckboxesImg,
  ComboboxesImg,
  ActionPanelsImg,
  SelectMenusImg,
  SignInFormsImg,
  TextAreasImg,
  TogglesImg,
  RadioGroupsImg,
  AvatarsImg,
  BadgesImg,
  DropdownsImg,
  ButtonsImg,
  ButtonGroupsImg,
  ContainersImg,
  DividersImg,
  ListContainersImg,
  MediaObjectsImg,
  PanelsImg,
  DetailScreensImg,
  HomeScreensImg,
  SettingsScreensImg,
  heroes,
  feature,
  cta,
  pricing,
  newsletter,
  headers,
  stats,
  testimonials,
  blog,
  contact,
  team,
  content,
  logo,
  faq,
  footers,
  header,
  flyout,
  banners,
  feedback,
  landing,
  pricingPages,
  about,
  stacked,
  sidebar,
  multi,
  page,
  card,
  section,
  description,
  stats2,
  calendars,
  stackedlists,
  tables,
  grid,
  feeds,
  alerts,
  empty,
  navbars,
  pagination,
  tabs,
  vertical,
  sidebarnavigation,
  breadcrumbs,
  steps,
  command,
  modals,
  slideovers,
  notifications,
  productoverviews,
  productlists,
  categorypreviews,
  shoppingcarts,
  categoryfilters,
  productquickviews,
  productfeatures,
  storenavigation,
  promo,
  checkout,
  reviews,
  ordersummaries,
  orderhistory,
  incentives,
  storefront,
  productpages,
  categorypages,
  shoppingcartpages,
  checkoutpages,
  orderdetailpages,
  orderhistorypages,
} from "../../common/Images";

import lock from "../../Assets/lockCard.svg";

const Section = () => {
  const sections = [
    {
      heading: "Marketing",
      id: "marketing",
      description:
        "Heroes, feature sections, newsletter sign up forms — everything you need to build beautiful marketing websites.",
      subComponentsHeading: "Page Sections",
      subComponents: [
        {
          thumbnail: heroes,
          title: "Hero Section",
          route: "/components/marketing/sections/heroes",
          noOfComponents: 12,
        },
        {
          thumbnail: feature,
          title: "Feature Section",
          route: "/components/marketing/sections/feature-sections",
          noOfComponents: 18,
        },
        {
          thumbnail: cta,
          title: "CTA Section",
          route: "/components/marketing/sections/cta-sections",
          noOfComponents: 11,
        },
        {
          thumbnail: pricing,
          title: "Pricing Section",
          route: "/components/marketing/sections/pricing",
          noOfComponents: 13,
        },
        {
          thumbnail: headers,
          title: "Header Section",
          route: "/components/marketing/sections/header",
          noOfComponents: 10,
        },
        {
          thumbnail: newsletter,
          title: "Newsletter Section",
          route: "/components/marketing/sections/newsletter-sections",
          noOfComponents: 7,
        },
        {
          thumbnail: stats,
          title: "Stats",
          route: "/components/marketing/sections/stats-sections",
          noOfComponents: 10,
        },
        {
          thumbnail: testimonials,
          title: "Testimonials",
          route: "/components/marketing/sections/testimonials",
          noOfComponents: 9,
        },
        {
          thumbnail: blog,
          title: "Blog Sections",
          route: "/components/marketing/sections/blog-sections",
          noOfComponents: 7,
        },
        {
          thumbnail: contact,
          title: "Contact Sections",
          route: "/components/marketing/sections/contact-sections",
          noOfComponents: 8,
        },
        {
          thumbnail: team,
          title: "Team Sections",
          route: "/components/marketing/sections/team-sections",
          noOfComponents: 9,
        },
        {
          thumbnail: content,
          title: "Content Sections",
          route: "/components/marketing/sections/content-sections",
          noOfComponents: 6,
        },
        {
          thumbnail: logo,
          title: "Logo Clouds",
          route: "/components/marketing/sections/logo-clouds",
          noOfComponents: 12,
        },
        {
          thumbnail: faq,
          title: "FAQs",
          route: "/components/marketing/sections/faq-sections",
          noOfComponents: 10,
        },
        {
          thumbnail: footers,
          title: "Footers",
          route: "/components/marketing/sections/footers",
          noOfComponents: 10,
        },
      ],
    },
    {
      subComponentsHeading: "Elements",
      subComponents: [
        {
          thumbnail: header,
          title: "Headers",
          route: "/components/marketing/elements/header_elements",
          noOfComponents: 12,
        },
        {
          thumbnail: flyout,
          title: "Flyout Menus",
          route: "/components/marketing/elements/flyout-menus",
          noOfComponents: 7,
        },
        {
          thumbnail: banners,
          title: "Banners",
          route: "/components/marketing/elements/banners",
          noOfComponents: 13,
        },
      ],
    },
    {
      subComponentsHeading: "Feedback",
      subComponents: [
        {
          thumbnail: feedback,
          title: "404 Pages",
          route: "/components/marketing/feedback/404-pages",
          noOfComponents: 5,
        },
      ],
    },
    {
      subComponentsHeading: "Page Examples",
      subComponents: [
        {
          thumbnail: landing,
          title: "Landing Pages",
          route: "/components/marketing/page-examples/landing-pages",
          noOfComponents: 4,
        },
        {
          thumbnail: pricingPages,
          title: "Pricing Pages",
          route: "/components/marketing/page-examples/pricing-pages",
          noOfComponents: 3,
        },
        {
          thumbnail: about,
          title: "About Pages",
          route: "/components/marketing/page-examples/about-pages",
          noOfComponents: 3,
        },
      ],
    },
    {
      heading: "Application UI",
      id: "applicationui",
      description:
        "Form layouts, tables, modal dialogs — everything you need to build beautiful responsive web applications.",
      subComponentsHeading: "Application Shells",
      subComponents: [
        {
          thumbnail: stacked,
          title: "Stacked Layouts",
          route: "/components/application-ui/application-shells/stacked",
          noOfComponents: 9,
        },
        {
          thumbnail: sidebar,
          title: "Sidebar Layouts",
          route: "/components/application-ui/application-shells/sidebar",
          noOfComponents: 8,
        },
        {
          thumbnail: multi,
          title: "Multi-Column Layouts",
          route: "/components/application-ui/application-shells/multi-column",
          noOfComponents: 6,
        },
      ],
    },
    {
      subComponentsHeading: "Headings",
      subComponents: [
        {
          thumbnail: page,
          title: "Page Headings",
          route: "/components/application-ui/headings/page-headings",
          noOfComponents: 13,
        },
        {
          thumbnail: card,
          title: "Card Headings",
          route: "/components/application-ui/headings/card-headings",
          noOfComponents: 6,
        },
        {
          thumbnail: section,
          title: "Section Headings",
          route: "/components/application-ui/headings/section-headings",
          noOfComponents: 10,
        },
      ],
    },
    {
      subComponentsHeading: "Data Display",
      subComponents: [
        {
          thumbnail: description,
          title: "Description Lists",
          route: "/components/application-ui/data-display/description-lists",
          noOfComponents: 7,
        },
        {
          thumbnail: stats2,
          title: "Stats",
          route: "/components/application-ui/data-display/stats",
          noOfComponents: 5,
        },
        {
          thumbnail: calendars,
          title: "Calendars",
          route: "/components/application-ui/data-display/calendars",
          noOfComponents: 8,
        },
      ],
    },
    {
      subComponentsHeading: "Lists",
      subComponents: [
        {
          thumbnail: stackedlists,
          title: "Stacked Lists",
          route: "/components/application-ui/lists/stacked-lists",
          noOfComponents: 17,
        },
        {
          thumbnail: tables,
          title: "Tables",
          route: "/components/application-ui/lists/tables",
          noOfComponents: 20,
        },
        {
          thumbnail: grid,
          title: "Grid Lists",
          route: "/components/application-ui/lists/grid-lists",
          noOfComponents: 7,
        },
        {
          thumbnail: feeds,
          title: "Feeds",
          route: "/components/application-ui/lists/feeds",
          noOfComponents: 3,
        },
      ],
    },
    {
      subComponentsHeading: "Forms",
      subComponents: [
        {
          thumbnail: FormLayoutImg,
          title: "Form Layouts",
          route: "/components/application-ui/forms/form-layouts",
          noOfComponents: 5,
        },
        {
          thumbnail: InputGroupsImg,
          title: "Input Groups",
          route: "/components/application-ui/forms/input-groups",
          noOfComponents: 21,
        },
        {
          thumbnail: SelectMenusImg,
          title: "Select Menus",
          route: "/components/application-ui/forms/select-menus",
          noOfComponents: 7,
        },
        {
          thumbnail: SignInFormsImg,
          title: "Sign-in and Registration",
          route: "/components/application-ui/forms/sign-in-forms",
          noOfComponents: 5,
        },
        {
          thumbnail: TextAreasImg,
          title: "Textareas",
          route: "/components/application-ui/forms/textareas",
          noOfComponents: 5,
        },
        {
          thumbnail: RadioGroupsImg,
          title: "Radio Groups",
          route: "/components/application-ui/forms/radio-groups",
          noOfComponents: 12,
        },
        {
          thumbnail: CheckboxesImg,
          title: "Checkboxes",
          route: "/components/application-ui/forms/checkboxes",
          noOfComponents: 4,
        },
        {
          thumbnail: TogglesImg,
          title: "Toggles",
          route: "/components/application-ui/forms/toggles",
          noOfComponents: 5,
        },
        {
          thumbnail: ActionPanelsImg,
          title: "Action Panels",
          route: "/components/application-ui/forms/action-panels",
          noOfComponents: 8,
        },
        {
          thumbnail: ComboboxesImg,
          title: "Comboboxes",
          route: "/components/application-ui/forms/comboboxes",
          noOfComponents: 5,
        },
      ],
    },
    {
      subComponentsHeading: "Feedback",
      subComponents: [
        {
          thumbnail: alerts,
          title: "Alerts",
          route: "/components/application-ui/feedback/alerts",
          noOfComponents: 6,
        },
        {
          thumbnail: empty,
          title: "Empty States",
          route: "/components/application-ui/feedback/empty-states",
          noOfComponents: 6,
        },
      ],
    },
    {
      subComponentsHeading: "Navigation",
      subComponents: [
        {
          thumbnail: navbars,
          title: "Navbars",
          route: "/components/application-ui/navigation/navbars",
          noOfComponents: 11,
        },
        {
          thumbnail: pagination,
          title: "Pagination",
          route: "/components/application-ui/navigation/pagination",
          noOfComponents: 3,
        },
        {
          thumbnail: tabs,
          title: "Tabs",
          route: "/components/application-ui/navigation/tabs",
          noOfComponents: 9,
        },
        {
          thumbnail: vertical,
          title: "Vertical Navigation",
          route: "/components/application-ui/navigation/vertical-navigation",
          noOfComponents: 6,
        },
        {
          thumbnail: sidebarnavigation,
          title: "Sidebar Navigation",
          route: "/components/application-ui/navigation/sidebar-navigation",
          noOfComponents: 5,
        },
        {
          thumbnail: breadcrumbs,
          title: "Breadcrumbs",
          route: "/components/application-ui/navigation/breadcrumbs",
          noOfComponents: 4,
        },
        {
          thumbnail: steps,
          title: "Steps",
          route: "/components/application-ui/navigation/steps",
          noOfComponents: 8,
        },
        {
          thumbnail: command,
          title: "Command Palettes",
          route: "/components/application-ui/navigation/command-palettes",
          noOfComponents: 9,
        },
      ],
    },
    {
      subComponentsHeading: "Overlays",
      subComponents: [
        {
          thumbnail: modals,
          title: "Modals",
          route: "/components/application-ui/overlays/modals",
          noOfComponents: 6,
        },
        {
          thumbnail: slideovers,
          title: "Slide-overs",
          route: "/components/application-ui/overlays/slide-overs",
          noOfComponents: 12,
        },
        {
          thumbnail: notifications,
          title: "Notifications",
          route: "/components/application-ui/overlays/notifications",
          noOfComponents: 6,
        },
      ],
    },
    {
      subComponentsHeading: "Elements",
      subComponents: [
        {
          thumbnail: AvatarsImg,
          title: "Avatars",
          route: "/components/application-ui/elements/avatars",
          noOfComponents: 11,
        },
        {
          thumbnail: BadgesImg,
          title: "Badges",
          route: "/components/application-ui/elements/badges",
          noOfComponents: 18,
        },
        {
          thumbnail: DropdownsImg,
          title: "Dropdowns",
          route: "/components/application-ui/elements/dropdowns",
          noOfComponents: 5,
        },
        {
          thumbnail: ButtonsImg,
          title: "Buttons",
          route: "/components/application-ui/elements/buttons",
          noOfComponents: 10,
        },
        {
          thumbnail: ButtonGroupsImg,
          title: "Button Groups",
          route: "/components/application-ui/elements/button-groups",
          noOfComponents: 5,
        },
      ],
    },
    {
      subComponentsHeading: "Layout",
      subComponents: [
        {
          thumbnail: ContainersImg,
          title: "Containers",
          route: "/components/application-ui/layout/containers",
          noOfComponents: 5,
        },
        {
          thumbnail: PanelsImg,
          title: "Panels",
          route: "/components/application-ui/layout/panels",
          noOfComponents: 10,
        },
        {
          thumbnail: ListContainersImg,
          title: "List containers",
          route: "/components/application-ui/layout/list-containers",
          noOfComponents: 7,
        },
        {
          thumbnail: MediaObjectsImg,
          title: "Media Objects",
          route: "/components/application-ui/layout/media-objects",
          noOfComponents: 8,
        },
        {
          thumbnail: DividersImg,
          title: "Dividers  ",
          route: "/components/application-ui/layout/dividers",
          noOfComponents: 8,
        },
      ],
    },
    {
      subComponentsHeading: "Page Examples",
      subComponents: [
        {
          thumbnail: HomeScreensImg,
          title: "Home Screens",
          route: "/components/application-ui/page-examples/home-screens",
          noOfComponents: 2,
        },
        {
          thumbnail: DetailScreensImg,
          title: "Detail Screens",
          route: "/components/application-ui/page-examples/detail-screens",
          noOfComponents: 2,
        },
        {
          thumbnail: SettingsScreensImg,
          title: "Settings Screens",
          route: "/components/application-ui/page-examples/settings-screens",
          noOfComponents: 2,
        },
      ],
    },
    {
      heading: "Ecommerce",
      id: "ecommerce",
      description:
        "Checkout forms, shopping carts, product views — everything you need to build your next ecommerce front-end.",
      subComponentsHeading: "Components",
      subComponents: [
        {
          thumbnail: productoverviews,
          title: "Product Overviews",
          route: "/components/ecommerce/components/product-overviews",
          noOfComponents: 5,
        },
        {
          thumbnail: productlists,
          title: "Product Lists",
          route: "/components/ecommerce/components/product-lists",
          noOfComponents: 11,
        },
        {
          thumbnail: categorypreviews,
          title: "Category Previews",
          route: "/components/ecommerce/components/category-previews",
          noOfComponents: 6,
        },
        {
          thumbnail: shoppingcarts,
          title: "Shopping Carts",
          route: "/components/ecommerce/components/shopping-carts",
          noOfComponents: 6,
        },
        {
          thumbnail: categoryfilters,
          title: "Category Filters",
          route: "/components/ecommerce/components/category-filters",
          noOfComponents: 5,
        },
        {
          thumbnail: productquickviews,
          title: "Product Quickviews",
          route: "/components/ecommerce/components/product-quickviews",
          noOfComponents: 4,
        },
        {
          thumbnail: productfeatures,
          title: "Product Features",
          route: "/components/ecommerce/components/product-features",
          noOfComponents: 9,
        },
        {
          thumbnail: storenavigation,
          title: "Store Navigation",
          route: "/components/ecommerce/components/store-navigation",
          noOfComponents: 5,
        },
        {
          thumbnail: promo,
          title: "Promo Sections",
          route: "/components/ecommerce/components/promo-sections",
          noOfComponents: 8,
        },
        {
          thumbnail: checkout,
          title: "Checkout Forms",
          route: "/components/ecommerce/components/checkout-forms",
          noOfComponents: 5,
        },
        {
          thumbnail: reviews,
          title: "Reviews",
          route: "/components/ecommerce/components/reviews",
          noOfComponents: 4,
        },
        {
          thumbnail: ordersummaries,
          title: "Order Summaries",
          route: "/components/ecommerce/components/order-summaries",
          noOfComponents: 4,
        },
        {
          thumbnail: orderhistory,
          title: "Order History",
          route: "/components/ecommerce/components/order-history",
          noOfComponents: 4,
        },
        {
          thumbnail: incentives,
          title: "Incentives",
          route: "/components/ecommerce/components/incentives",
          noOfComponents: 8,
        },
      ],
    },
    {
      subComponentsHeading: "Page Examples",
      subComponents: [
        {
          thumbnail: storefront,
          title: "Storefront Pages",
          route: "/components/ecommerce/page-examples/storefront-pages",
          noOfComponents: 4,
        },
        {
          thumbnail: productpages,
          title: "Product Pages",
          route: "/components/ecommerce/page-examples/product-pages",
          noOfComponents: 5,
        },
        {
          thumbnail: categorypages,
          title: "Category Pages",
          route: "/components/ecommerce/page-examples/category-pages",
          noOfComponents: 5,
        },
        {
          thumbnail: shoppingcartpages,
          title: "Shopping Cart Pages",
          route: "/components/ecommerce/page-examples/shopping-cart-pages",
          noOfComponents: 3,
        },
        {
          thumbnail: checkoutpages,
          title: "Checkout Pages",
          route: "/components/ecommerce/page-examples/checkout-pages",
          noOfComponents: 5,
        },
        {
          thumbnail: orderdetailpages,
          title: "Order Detail Pages",
          route: "/components/ecommerce/page-examples/order-detail-pages",
          noOfComponents: 3,
        },
        {
          thumbnail: orderhistorypages,
          title: "Order History Pages",
          route: "/components/ecommerce/page-examples/order-history-pages",
          noOfComponents: 5,
        },
      ],
    },
  ];

  return (
    <>
      <div class="relative mx-auto w-full max-w-container space-y-20 px-4 pt-20 sm:px-6 lg:px-8 pb-20">
        {sections.map((item, index) => {
          return (
            <section id="product-marketing" class="scroll-mt-28" key={index}>
              {item.heading && (
                <h2
                  class="text-xl font-bold text-slate-900"
                  id={item.id && item.id}
                >
                  {item.heading}
                </h2>
              )}
              {item.description && (
                <p class="mt-3 text-sm leading-7 text-slate-500">
                  {item.description}
                </p>
              )}
              <div class="mt-10 divide-y divide-slate-100 border-t border-slate-100 lg:mt-12">
                <section
                  id="product-marketing-sections"
                  class="grid scroll-mt-12 grid-cols-1 gap-x-8 gap-y-10 py-10 lg:py-12 xl:grid-cols-4"
                >
                  <h3 class="text-base font-semibold text-slate-900">
                    {item.subComponentsHeading}
                  </h3>
                  <ul class="col-span-3 grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 sm:gap-y-10 md:grid-cols-3 xl:gap-x-8">
                    {item.subComponents.map((data, index2) => {
                      return (
                        <li>
                          <div class="group relative before:absolute before:-inset-2.5 before:rounded-[20px] before:bg-gray-50 before:opacity-0 hover:before:opacity-100">
                            <div class="relative aspect-[2/1] overflow-hidden rounded-lg bg-gray-100 ring-1 ring-gray-900/10">
                              <img
                                src={data.thumbnail}
                                alt=""
                                class="absolute inset-0 h-full w-full object-contain"
                              />
                            </div>
                            <h4 class="mt-4 text-sm font-medium text-slate-900 group-hover:text-indigo-600">
                              <a href={data.route}>
                                <span class="absolute -inset-2.5 z-10"></span>
                                <span class="relative">{data.title}</span>
                              </a>
                            </h4>
                            <p class="relative mt-1.5 text-xs font-medium text-slate-500">
                              {data.noOfComponents} components
                            </p>
                            {data.locked === true && (
                              <>
                                <p class="pointer-events-none absolute right-3 top-3 z-10 flex items-center justify-center rounded-full bg-gray-900 bg-opacity-30 p-1 text-white">
                                  <span class="sr-only">
                                    PNG previews only, upgrade to get the HTML.
                                  </span>
                                  <img src={lock} alt="" class="h-6 w-6" />
                                </p>
                              </>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
};

export default Section;
