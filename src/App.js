import logo from "./logo.svg";
import "./App.css";
import { Fragment, useState } from "react";
import { Dialog, Disclosure, Transition } from "@headlessui/react";
import Navbar from "./subcomponent/Navbar/navbar";
import Home from "./subContainer/Home/home";
import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import Heros from "./subContainer/heros/Heros";
import Headers from "./subContainer/headers/Headers";
import Pricing from "./subContainer/pricing/Pricing";
import CTA from "./subContainer/CTA/CTA";
import NewsLetter from "./subContainer/NewsLetter/NewsLetter";
import Stats from "./subContainer/Stats/Stats";
import Testimonials from "./subContainer/Testimonials/Testimonials";
import BlogSections from "./subContainer/BlogSections/BlogSections";
import ContactSection from "./subContainer/ContactSection/ContactSection";
import TeamSection from "./subContainer/TeamSection/TeamSection";
import ContentSection from "./subContainer/ContentSection/ContentSection";
import LogoClouds from "./subContainer/LogoClouds/LogoClouds";
import FaqSection from "./subContainer/FaqSection/FaqSection";
import HeadersElement from "./subContainer/Elements/Headers/Headers";
import FlyoutMenus from "./subContainer/Elements/flyout-menus/flyout-menus";
import Banners from "./subContainer/Elements/banners/banners";

import PageExamplesRoutes from "./route/marketing/page-examples/page-examples";
import FeedbackRoute from "./route/marketing/feedback/feedback";
import CategoryFiltersRoute from "./route/ecommerce/category-filters/category-filters";
import EcommerceRoute from "./route/ecommerce/ecommerceRoute";
import ApplicationUIRoutes from "./route/application-ui/applicationUIRoutes";
import StackedLayouts from "./subContainerApplicationUI/StackedLayouts/StackedLayouts";
import SidebarLayouts from "./subContainerApplicationUI/SidebarLayouts/SidebarLayouts";
import MultiColumn from "./subContainerApplicationUI/MultiColumn/MultiColumn";
import PageHeadings from "./subContainerApplicationUI/PageHeadings/PageHeadings";
import CardHeading from "./subContainerApplicationUI/CardHeading/CardHeading";
import SectionHeadings from "./subContainerApplicationUI/SectionHeadings/SectionHeadings";
import DescriptionList from "./subContainerApplicationUI/DescriptionList/DescriptionList";
import Calenders from "./subContainerApplicationUI/Calenders/Calenders";
import StackedLists from "./subContainerApplicationUI/StackedLists/StackedLists";
import Tables from "./subContainerApplicationUI/Tables/Tables";
import GridList from "./subContainerApplicationUI/GridList/GridList";
import Feeds from "./subContainerApplicationUI/Feeds/Feeds";
import Alerts from "./subContainerApplicationUI/Alerts/Alerts";
import EmptyStates from "./subContainerApplicationUI/EmptyStates/EmptyStates";
import Tabs from "./subContainerApplicationUI/Tabs/Tabs";
import NavbarSection from "./subContainerApplicationUI/Navbar/NavbarSection";
import VerticalNavigation from "./subContainerApplicationUI/VerticalNavigation/VerticalNavigation";
import SidebarNavigation from "./subContainerApplicationUI/SidebarNavigation/SidebarNavigation";
import Bredcrums from "./subContainerApplicationUI/Bredcrums/Bredcrums";
import Steps from "./subContainerApplicationUI/Steps/Steps";
import Features from "./subContainer/feature/Features";
import Models from "./subContainerApplicationUI/Models/Models";
import SlideOvers from "./subContainerApplicationUI/SlideOvers/SlideOvers";
import Notification from "./subContainerApplicationUI/Notification/Notification";
import CommandPalets from "./subContainerApplicationUI/CommandPalets/CommandPalets";
import Pageination from "./subContainerApplicationUI/Pageination/Pageination";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* All Marketing Routes */}
        <Route
          path="/components/marketing/sections/heroes"
          element={<Heros />}
        />

        <Route
          path="/components/marketing/sections/feature-sections"
          element={<Features />}
        />

        <Route
          path="/components/marketing/sections/cta-sections"
          element={<CTA />}
        />
        <Route
          path="/components/marketing/sections/newsletter-sections"
          element={<NewsLetter />}
        />
        <Route
          path="/components/marketing/sections/stats-sections"
          element={<Stats />}
        />
        <Route
          path="/components/marketing/sections/testimonials"
          element={<Testimonials />}
        />
        <Route
          path="/components/marketing/sections/blog-sections"
          element={<BlogSections />}
        />
        <Route
          path="/components/marketing/sections/contact-sections"
          element={<ContactSection />}
        />
        <Route
          path="/components/marketing/sections/team-sections"
          element={<TeamSection />}
        />
        <Route
          path="/components/marketing/sections/content-sections"
          element={<ContentSection />}
        />
        <Route
          path="/components/marketing/sections/logo-clouds"
          element={<LogoClouds />}
        />
        <Route
          path="/components/marketing/sections/faq-sections"
          element={<FaqSection />}
        />
        <Route
          path="components/marketing/sections/header"
          element={<Headers />}
        />
        <Route
          path="/components/marketing/sections/pricing"
          element={<Pricing />}
        />
        <Route
          path="/components/marketing/elements/header_elements"
          element={<HeadersElement />}
        />
        <Route
          path="/components/marketing/elements/flyout-menus"
          element={<FlyoutMenus />}
        />
        <Route
          path="/components/marketing/elements/banners"
          element={<Banners />}
        />
        <Route
          path="/components/marketing/page-examples/*"
          element={<PageExamplesRoutes />}
        />
        <Route
          path="/components/marketing/feedback/*"
          element={<FeedbackRoute />}
        />
        <Route path="/components/ecommerce/*" element={<EcommerceRoute />} />
        <Route
          path="/components/application-ui/*"
          element={<ApplicationUIRoutes />}
        />

        {/* All Application UI Routes */}

        <Route
          path="/components/application-ui/application-shells/stacked"
          element={<StackedLayouts />}
        />

        <Route
          path="/components/application-ui/application-shells/sidebar"
          element={<SidebarLayouts />}
        />

        <Route
          path="/components/application-ui/application-shells/multi-column"
          element={<MultiColumn />}
        />
        <Route
          path="/components/application-ui/headings/page-headings"
          element={<PageHeadings />}
        />

        <Route
          path="/components/application-ui/headings/card-headings"
          element={<CardHeading />}
        />
        <Route
          path="/components/application-ui/headings/section-headings"
          element={<SectionHeadings />}
        />

        <Route
          path="/components/application-ui/data-display/description-lists"
          element={<DescriptionList />}
        />

        <Route
          path="/components/application-ui/data-display/stats"
          element={<Stats />}
        />

        <Route
          path="/components/application-ui/data-display/calendars"
          element={<Calenders />}
        />

        <Route
          path="/components/application-ui/lists/stacked-lists"
          element={<StackedLists />}
        />

        <Route
          path="/components/application-ui/lists/tables"
          element={<Tables />}
        />

        <Route
          path="/components/application-ui/lists/grid-lists"
          element={<GridList />}
        />

        <Route
          path="/components/application-ui/lists/feeds"
          element={<Feeds />}
        />

        <Route
          path="/components/application-ui/feedback/alerts"
          element={<Alerts />}
        />

        <Route
          path="/components/application-ui/feedback/empty-states"
          element={<EmptyStates />}
        />

        <Route
          path="/components/application-ui/navigation/pagination"
          element={<Pageination />}
        />

        <Route
          path="/components/application-ui/navigation/navbars"
          element={<NavbarSection />}
        />

        <Route
          path="/components/application-ui/navigation/tabs"
          element={<Tabs />}
        />

        <Route
          path="/components/application-ui/navigation/vertical-navigation"
          element={<VerticalNavigation />}
        />

        <Route
          path="/components/application-ui/navigation/sidebar-navigation"
          element={<SidebarNavigation />}
        />

        <Route
          path="/components/application-ui/navigation/breadcrumbs"
          element={<Bredcrums />}
        />

        <Route
          path="/components/application-ui/navigation/steps"
          element={<Steps />}
        />

        <Route
          path="/components/application-ui/navigation/command-palettes"
          element={<CommandPalets />}
        />

        <Route
          path="/components/application-ui/overlays/slide-overs"
          element={<SlideOvers />}
        />
        <Route
          path="/components/application-ui/overlays/notifications"
          element={<Notification />}
        />

        <Route
          path="/components/application-ui/overlays/modals"
          element={<Models />}
        />

        {/* <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} /> */}
        <Route path="*" element={<h1>Page not found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
