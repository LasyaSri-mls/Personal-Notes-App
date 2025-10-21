import React from 'react'
import { SignIn } from '@clerk/clerk-react'

function Signin() {
  return (
    <div  style={{minHeight:"90vh", display:"flex",justifyContent:"center",alignItems:"center"  , backgroundColor:"#d6d9daff"}}>
      <SignIn />
    </div>
  )
}

export default Signin