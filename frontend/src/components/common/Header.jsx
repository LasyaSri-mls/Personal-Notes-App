import { useContext} from 'react'
import {Link ,useNavigate} from 'react-router-dom';
import {useClerk,useUser} from '@clerk/clerk-react';
import {UserContextObj} from '../../contexts/userContext'

function Header() {
  const {isSignedIn,user,isLoaded} = useUser();
  const {signOut} = useClerk();
  const {currentUser,setCurrentUser} = useContext(UserContextObj);
  const navigate=useNavigate();

  async function handleSignout(){
    try{
      await signOut();
      setCurrentUser(null);
      navigate('/');
    }
    catch(err){
      console.log("Error during signout: ",err);
    } 
  }

  return (
    <div>
      <nav className=' header-nav'>
        <div className='logo'>
          <Link to="/">
            📝
          </Link>
        </div>
        <ul className='text-white header-ul'>
          {
            !isSignedIn ?
            <>
              <li>
                <Link to="/" className='link me-4'>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/signup" className='link me-4'>
                  Signup
                </Link>
              </li>
              <li>
                <Link to="/signin" className='link me-4'>
                  Signin
                </Link>
              </li>
            </>:
            <div className='user-btn'>
              <div style={{position:"relative"}} className='pic-name'>
                <img src={user?.imageUrl} width='40px' className='user-pic'/>
                {/* <p className='user-name' style={{position:"absolute"}}>{currentUser?.firstName}</p> */}
              </div>
              <button className="btn btn-danger bg-primary" onClick={handleSignout}>Signout</button>
            </div>
          }
        </ul>
      </nav>
    </div>
  )
}

export default Header