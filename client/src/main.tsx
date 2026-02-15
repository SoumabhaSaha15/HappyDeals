import "./index.css"
import { StrictMode } from "react"
import ErrorPage from "./ErrorPage";
import LoadingPage from "./LoadinPage";
import NotFoundPage from "./NotFoundPage";
import { routeTree } from "./routeTree.gen";
import { createRoot } from "react-dom/client"
import { QueryClient } from "@tanstack/react-query";
import { ThemeProvider } from "@/components/theme-provider"
import { RouterProvider, createRouter } from "@tanstack/react-router";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { createAsyncStoragePersister } from "@tanstack/query-async-storage-persister";

const persister = createAsyncStoragePersister({ storage: window.localStorage });
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 15 * 60 * 1000,
    },
  },
});
const router = createRouter({
  routeTree,
  context: {
    queryClient,
  },
  defaultPendingComponent: LoadingPage,
  defaultNotFoundComponent: NotFoundPage,
  defaultErrorComponent: ErrorPage,
  defaultPreload: "intent",
  defaultPreloadStaleTime: 0,
  scrollRestoration: true,
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{ persister }}
    >
      <ThemeProvider children={
        <TooltipProvider children={

          <RouterProvider router={router} />
        } />
      } />

    </PersistQueryClientProvider>
  </StrictMode>
)
