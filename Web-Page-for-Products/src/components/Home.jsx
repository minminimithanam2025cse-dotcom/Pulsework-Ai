import React from 'react'
import Header from './Header'
import DitherVeil from './DitherVeil'
import GhostFibers from './GhostFibers'


function Home() {
  return (
    <>
    <Header/> 
    <h1>Welcome to Home</h1>
    
<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <GhostFibers
    glowColor="#4fc3bf"
    layers={5}
    twist={1.4}
    threads={72}
    fiberStyle="dots"
    depthOfField={0.85}
    hoverEffect="focus"
    intro
    mouseInteraction
    lineColor="#94a3b8"
    secondaryColor="#47aecb"
    gradient="depth"
    waves={1}
    volume={1}
    spread={1}
    scale={1}
    rotation={20}
    perspective={0.65}
    density={1}
    thickness={5}
    tips={0}
    foldGlow={1}
    speed={0.7}
    flow={0.4}
    rollSpeed={0.15}
    focusDepth={0}
    particles={0.5}
    sparkle={0.5}
    glow={0.8}
    brightness={5}
    vignette={0.3}
    grain={0.06}
    mouseStrength={1}
    pulseOnClick
    lightMode={false}
/>
</div>
    
    </>
  )
}

export default Home