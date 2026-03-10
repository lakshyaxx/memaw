import { RouterProvider } from "react-router";
import { router } from "./routes";
import { SmoothScrollProvider } from "./components/smooth-scroll-provider";

export default function App() {
  return (
    <SmoothScrollProvider>
      <RouterProvider router={router} />
    </SmoothScrollProvider>
  );
}