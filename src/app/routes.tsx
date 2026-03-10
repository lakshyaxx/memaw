import { createBrowserRouter } from "react-router";
import { HomePage } from "./pages/home-page";
import { ServicesPage } from "./pages/services-page";
import { PricingPage } from "./pages/pricing-page";
import { ContactPage } from "./pages/contact-page";
import { RootLayout } from "./components/root-layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "services", Component: ServicesPage },
      { path: "pricing", Component: PricingPage },
      { path: "contact", Component: ContactPage },
    ],
  },
]);