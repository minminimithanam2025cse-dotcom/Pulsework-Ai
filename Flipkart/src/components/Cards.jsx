function Cards(props){
    console.log(props)
    return(
        <>
        <div className="box">
            
            <img src={props.image}/>

        </div>
        
        </>
    )
}

export default Cards;