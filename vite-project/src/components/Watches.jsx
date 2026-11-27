import Card from "./Card";

function Watches(){
    return(
        <>
        
        <h1>Watches</h1>
        <div className="cont">
        
        <Card name="Casio" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1jbUe42ajyH6lbfLwdJMX0J70DTUd6G1OzEC5M_wHLQ&s=10"/>
        <Card name="Timex" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaHWnsfUK_hFaAZe3Dn0vLNKs-pHTIDBqa2nffzEWmJQ&s=10"/>
        <Card name="Quatzs" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi1qHl2ldeVAfU8eERlH5UzLv1FGaRsTjknyuq3F3loQ&s=10"/>
        </div>
        </>
    )
}


export default Watches;