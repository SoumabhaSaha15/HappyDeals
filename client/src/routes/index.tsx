import { createFileRoute } from "@tanstack/react-router";
import { ComponentExample } from "@/components/component-example";

function RouteComponent() {
  return <ComponentExample />;
}
export const Route = createFileRoute('/')({
  component: RouteComponent,
})
