import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'

export default function LoadData({data, setdata}) {

    useEffect(() => {
        fetch("http://localhost:3000/loadDB", {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        })
            .then(res => res.json()).then(json => {
                setdata(json)
            })
    })

    return (
        <div>
            {
                data.map(row => {})
            }
        </div>
    )
}
