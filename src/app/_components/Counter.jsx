'use client'

import { useState } from 'react'

export default function Counter() {
  const [value, setValue] = useState(0)

  return (
    <div className='w-fit text-center'>
      <h1>{value}</h1>
      <div className='flex gap-2 mt-2'>
        <button
          className='p-1 border rounded-2xl hover:cursor-pointer'
          onClick={() => setValue(value + 1)}
        >
          Increase
        </button>
        <button
          className='p-1 border rounded-2xl hover:cursor-pointer'
          onClick={() => setValue(value - 1)}
        >
          Decrease
        </button>
      </div>
    </div>
  )
}
