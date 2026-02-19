import React from 'react'
import LoadData from '../components/LoadData'
import { createContext } from 'react'
import Search from '../components/Search'
import { useState } from 'react'

export const Data = createContext([])

export default function DataPage() {
  const [data, setdata] = useState([])

  return (
    <div>
      <h1>Terror Data System</h1>

      <Search data={data}/>
      <LoadData data={data} setdata={setdata}/>
    </div>
  )
}
