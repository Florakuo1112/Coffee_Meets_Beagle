import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  lazyRouteComponent,
} from "@tanstack/react-router";

import LoadingFallback from "./components/LoadingFallBack";
import Layout from "./layouts/Layout.jsx";

function App() {
  // Layout
  const rootRoute = createRootRoute({ component: () => <Layout /> });
  // Routes

  const routeTree = rootRoute.addChildren([
    createRoute({
      getParentRoute: () => rootRoute,
      path: "/",
      component: lazyRouteComponent(() => import("./pages/Home")),
    }),
    createRoute({
      getParentRoute: () => rootRoute,
      path: "/profile",
      component: lazyRouteComponent(() => import("./pages/Profile")),
    }),
    createRoute({
      getParentRoute: () => rootRoute,
      path: "/foster-dashboard",
      component: lazyRouteComponent(() => import("./pages/FosterDashBoard")),
    }),
    createRoute({
      getParentRoute: () => rootRoute,
      path: "/view-submission",
      component: lazyRouteComponent(() => import("./pages/ViewSubmission")),
    }),
    createRoute({
      getParentRoute: () => rootRoute,
      path: "/explore",
      component: lazyRouteComponent(() => import("./pages/Explore")),
    }),
    createRoute({
      getParentRoute: () => rootRoute,
      path: "/myLikes",
      component: lazyRouteComponent(() => import("./pages/MyLikes")),
    }),
    createRoute({
      getParentRoute: () => rootRoute,
      path: "*",
      component: lazyRouteComponent(() => import("./pages/Error404")),
    }),
  ]);

  const router = createRouter({
    routeTree,
    basepath: "/Coffee_Meets_Beagle",
    defaultPendingComponent: () => <LoadingFallback />,
  });

  return <RouterProvider router={router} />;
}

export default App;
