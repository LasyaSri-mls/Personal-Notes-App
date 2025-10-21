import {useContext,useEffect, useState} from 'react'
import { UserContextObj } from '../../contexts/userContext'
import {useUser}  from '@clerk/clerk-react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Home() {
  const {currentUser,setCurrentUser} = useContext(UserContextObj);
  const {isSignedIn,user,isLoaded} = useUser();
  const {error,setError}=useState("");
  const navigate=useNavigate();

  console.log("isSignedin: ",isSignedIn);
  console.log("user: ",user);
  console.log("isLoaded: ",isLoaded);

  useEffect(()=>{
    setCurrentUser({
      ...currentUser,
      userId:user?.id,
      firstName:user?.firstName,
      lastName:user?.lastName,
      email:user?.emailAddresses[0]?.emailAddress
    })
  },[isLoaded])

  useEffect(()=>{
    if (currentUser?.email) {
    console.log("Navigating to user page:", currentUser.email);
    navigate(`/user/${currentUser.email}`);
  } else {
    console.log("Waiting for currentUser.email...");
  }
},[currentUser.email])

  useEffect(()=>{
    if(isLoaded && isSignedIn){
      sendToDb();
    }
  },[currentUser]);

  async function sendToDb(){
    try{
      let res=await axios.post("http://localhost:5000/user",currentUser)
      let {message,payload} = res.data;

      //save user to local storage
      //localStorage.setItem("currentuser",JSON.stringify(payload))

      console.log("Response from server: ", res.data);
      console.log(message);
      console.log(payload);
    }catch(err){
      console.log("User is :--- ",user);
      console.log("Current User is:--- ",currentUser);
      console.error("Error sending data to server: ", err);
    }
  }

  return (
    <div>
      {
          isSignedIn === false && (
            <div className="homepage">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>NoteNest: Your Personal Digital Notebook</h1>
          <p>Quickly capture ideas, organize thoughts, and never lose track of your notes.</p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => navigate("/signup")}>
              Get Started
            </button>
            <button className="btn btn-secondary" onClick={() => navigate("/signin")}>
              Sign In
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2>Why Choose NoteNest?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <span className="emoji">📝</span>
            <h3>Fast Notes</h3>
            <p>Jot down your thoughts instantly without distractions.</p>
          </div>
          <div className="feature-card">
            <span className="emoji">📂</span>
            <h3>Organized</h3>
            <p>Categorize and tag notes for effortless retrieval.</p>
          </div>
          <div className="feature-card">
            <span className="emoji">🔒</span>
            <h3>Secure</h3>
            <p>Your notes stay private and safe with encryption.</p>
          </div>
          <div className="feature-card">
            <span className="emoji">☁️</span>
            <h3>Cloud Sync</h3>
            <p>Access your notes from any device anytime.</p>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section">
        <h2>Ready to Organize Your Life?</h2>
        <button className="btn btn-primary" onClick={() => navigate("/signup")}>
          Start Writing
        </button>
      </section>
    </div>
          )

    }
    {

      isSignedIn === true && <div className='home-wrapper'>
        <img src={user?.imageUrl} width="100px" className='img-display' alt="" />
        
        <p className='home-title'>Welcome, {currentUser?.firstName}!</p>
        <p className='home-tagline'>Ready to manage your notes?</p>
        
      </div>
    }


    </div>
  )
}

export default Home