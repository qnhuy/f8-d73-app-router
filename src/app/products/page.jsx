export default async function ProductsPage({ searchParams }) {
  const { page = 1 } = await searchParams
  return (
    <div>
      <h1>Products</h1>
      <p>Current page: {page}</p>
    </div>
  )
}
