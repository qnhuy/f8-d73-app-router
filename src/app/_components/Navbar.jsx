import Link from 'next/link'

export default function Navbar() {
  return (
    <ul className='flex gap-5 py-3'>
      <li>
        <Link href={`/`}>Home</Link>
      </li>
      <li>
        <Link href={`/about`}>About</Link>
      </li>
      <li>
        <Link href={`/contact`}>Contact</Link>
      </li>
      <li>
        <Link href={`/products`}>Products</Link>
      </li>
    </ul>
  )
}
