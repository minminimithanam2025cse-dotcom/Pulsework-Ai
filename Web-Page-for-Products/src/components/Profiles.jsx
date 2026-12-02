import React, { useEffect, useState } from 'react'
import Header from './Header'
 import ProfileCard from './ProfileCard';
import axios from 'axios';
//  import TiltedCard, { TiltedCardLayer } from './TiltedCard';

function Profiles() {
    let [user,setUser] = useState([])
    useEffect(()=>{
        axios.get("http://dummyjson.com/users?limit=15")
        .then((data)=>{
            console.log(data.data.users)
            setUser(data.data.users)

        })
        .catch((error)=>{
            console.log(error)

        })
    },[])
  return (
    <>
    <Header/>
    <h1>Profiles</h1>
    <div className="user-cont"> 
   
{

user.map((element)=>(
 

/* <TiltedCard
  imageSrc="https://images.unsplash.com/photo-1778849097774-0ab2a873a858?w=900&q=80&auto=format&fit=crop"
  altText="Sunset clouds"
  captionText="Afterglow"
  containerHeight="320px"
  containerWidth="320px"
  imageHeight="320px"
  imageWidth="320px"
  rotateAmplitude={12}
  scaleOnHover={1.05}
  glare={0.5}
  shadow={0.5}
  backContent={<p style={{ padding: 20 }}>The back of the card</p>}
>
  <TiltedCardLayer depth={30}>
    <h3 style={{ position: 'absolute', left: 20, bottom: 16, color: '#fff' }}>Afterglow</h3>
  </TiltedCardLayer>
</TiltedCard> */
<ProfileCard
  name={element.firstName}
  title={element.company.title}
  handle={element.email}
  status="Online"
  contactText={element.phone}
 avatarUrl={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZhyn3vQuw1R5kYeb9WLdp256WgfEyhNlFSQtTAYHo7Q&s=10"}
  iconUrl="/assets/demo/iconpattern.png"
  holo={0}
  glare={0.5}
  tiltStrength={12}
  parallax={8}
  radius={16}
  enableTilt
  intro
  showUserInfo
  enableMobileTilt={false}
  theme="dark"
  onContactClick={() => console.log('Contact clicked')}
/>
))
}
</div>
    </>
  )
}

export default Profiles