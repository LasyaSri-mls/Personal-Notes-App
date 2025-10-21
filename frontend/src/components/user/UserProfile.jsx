import React, { useContext } from 'react'
import { NavLink,Outlet } from 'react-router-dom'
import { useUser } from '@clerk/clerk-react';
import { UserContextObj } from '../../contexts/userContext';

function UserProfile() {
   const {isSignedIn,user,isLoaded} = useUser();   
  const {currentUser,setCurrentUser} = useContext(UserContextObj);

  return (
    <div className='user-profile'>
      <ul className='user-profile-link'>
        
        <li>
          <NavLink to='notes' className="nav-link">Notes</NavLink>
        </li>
        <li>
          <NavLink to='note' className="nav-link">Add new Notes</NavLink>
        </li>
      </ul>
      <div>
        <Outlet/>
      </div>
    </div>
  )
}

export default UserProfile