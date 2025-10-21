import React from 'react'
import { SignUp } from '@clerk/clerk-react'

function Signup() {
  return (
    <div  style={{minHeight:"90vh", display:"flex",justifyContent:"center",alignItems:"center"  , backgroundColor:"#d6d9daff"}}>
      <SignUp />
    </div>
  )
}

export default Signup