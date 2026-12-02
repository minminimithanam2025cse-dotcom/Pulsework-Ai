import React, { useEffect, useState } from 'react'
import Header from './Header'

function Gallery() {
    let [photo,setPhoto] = useState([])
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/photos?_limit=100")
        .then((data)=>{
            return data.json();
        })
         .then((res)=>{
             console.log(res)
             setPhoto(res)
         })
        .catch((error)=>{
            console.log(error)
        })
    },[])
    console.log(photo)
  return (
    <>
    <Header/>
    <h1>Gallery</h1>
    <div className="cont">
    {
        photo.map((element,index,array)=>{
        return(
            <div className='photo-box'>
                <h2>{index + 1}</h2>
        
                <img src={element.thumbnailUrl}/>
                <h2>{element.title}</h2>

            </div>
        )

        })
    }
    </div>
    </>
  )
}

export default Gallery