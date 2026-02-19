import React from 'react'
import { useRef } from 'react'

export default function Search({ data }) {
    const textSearch = useRef()
    const yearB = useRef()
    const yearS = useRef()
    function serach() {
        
    }

    return (
        <form onSubmit={serach}>
            <input ref={textSearch} type="text" placeholder='search by Country or by City' />
            <input ref={yearB} type="number" placeholder='year' />
            <>{">"}</>
            <input ref={yearS} type="number" placeholder='year' />
            <button type='submit'>sende</button>
        </form>
    )
}
