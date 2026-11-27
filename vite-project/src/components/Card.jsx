function Card(props){
    console.log(props)
    return(
        <>
        <div className="box">
            <h2>{props.name}</h2>
            <img src={props.image}/>

        </div>
        </>
    )
}

export default Card;