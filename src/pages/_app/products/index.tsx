import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/products/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
    <div className="container">
      <h1 className="text-black">Products Page</h1>
      <p className="text-black">This is the products 1 page.</p>
      <p className="text-black">This is the products 2 page.</p>
      <p className="text-black">This is the products 3 page.</p>
      <p className="text-black">This is the products 4 page.</p>
    </div>
    
    </>
  )
  
}
