import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_app/stores/')({
  component: RouteComponent,
});

function RouteComponent() {
  return <div className="text-black">Hello "/stores"!</div>;
}
//