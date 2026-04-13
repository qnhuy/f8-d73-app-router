export default async function ProductDetailPage({ params }) {
  const { id } = await params

  return <div>The product has ID: {id}</div>
}
