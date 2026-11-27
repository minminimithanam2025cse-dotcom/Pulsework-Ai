import Card from "./Card";

function Mobiles(){
    return(
        <>
        <h1>Mobiles</h1>
        <div className="cont">
            <Card name="vivo" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyQwtRMcqH-haVB5avz_buvVud36bFSGhX8XXyF0z_SA&s=10"/>
            <Card name="Google" image="https://www.compareandrecycle.co.uk/_next/image?url=https%3A%2F%2Fwww.datocms-assets.com%2F27942%2F1772621249-latest-android-phones.png&w=3840&q=75"/>
            <Card name="iPhone" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqEhQYHI-FoV6kBuD2T-x2IFH82f4lZjisTS5yu_BsBw&s=10"/>

        </div>
        </>
    )
}

export default Mobiles;