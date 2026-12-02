import React, { useEffect, useState } from 'react'
import Header from './Header';

function Products() {
    let [prod,setProd]=useState([])
    useEffect(()=>{
        fetch("https://dummyjson.com/products")
        .then((data)=>{
           return data.json();

        })
        .then((res)=>{
            console.log(res.products)
            setProd(res.products)
        })
        .catch((error)=>{
            console.log(error)
        })
       
    },[])
  return (
    <>
    <Header/>
    <h1>Products</h1>
     <div className="cont"> 
    {
       
    prod.map((element,index,array)=>{
        return(

        <div className="prod-box">
        <h2>{element.title}</h2>
        <img src={element.thumbnail} />
        <h4>Brand : {element.brand}</h4>
        <h4>Category : {element.category}</h4>
        <h4>Price : {element.price}</h4>
        <h4>Rating : {element.rating}</h4>
        <h4>Stock : {element.stock}</h4>
        {/* <h4>DiscountPercentage : {element.discountPercentage}</h4> */}
        </div>

        )
    })
}
   
       </div>
    </>
  )
}

export default Products