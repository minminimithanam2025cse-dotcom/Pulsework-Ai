import { useEffect, useState } from "react";
import Header from "./Header";

function Recipes(){
    let [food,setFood] = useState([])
    useEffect(()=>{
        fetch("https://dummyjson.com/recipes")
        .then((data)=>{
            return data.json();
        })
        .then((res)=>{
            console.log(res.recipes)
            setFood(res.recipes)
            
        })
        .catch((error)=>{
            console.log(error)
        })
    },[])
    console.log(food)
    return(
        <>
        <Header/>
        <h1>Recipes</h1>
          <div className="cont">
        {
           
            food.map((element,index,array)=>{
                return(
                   
                   
                    <div className="food-box">
                        <h2>{element.name}</h2>
                        <img src={element.image}/>
                        <h4>Rating {element.rating}</h4>
                        <h4>Cuisine : {element.cuisine}</h4>
                        <h4>ReviewCount : {element.reviewCount}</h4>
                        <h4>MealType : {element.mealType}</h4>
                        <h4>CaloriesPerServing : {element.caloriesPerServing}</h4>
                    
                    </div>
                   
                )

            })
        }
         </div>
        </>
    )
}

export default Recipes;