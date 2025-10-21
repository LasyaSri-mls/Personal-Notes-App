import React, { useContext, useEffect, useState } from 'react'
import { UserContextObj } from '../../contexts/userContext'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@clerk/clerk-react'; 

function Notes() {

  const [notes,setNotes]=useState([])
  const {currentUser}=useContext(UserContextObj)
  const [error,setError]=useState('')
  const navigate=useNavigate();
  const {getToken} = useAuth();

  console.log(currentUser)
  console.log(currentUser.email)

  async function getNotes() {
    try {
    const token =await getToken();
    const res = await axios.get(`http://localhost:5000/user/${currentUser.email}/notes`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  });
    if (res.data.message === "Notes fetched") {
      setNotes(res.data.payload);
    } else {
      setError(res.data.message);
    }
  } catch (err) {
    console.error("Error fetching notes:", err);
    setError("Failed to fetch notes");
  }
  }

  //goto specific note by id
  function gotoNoteById(noteObj){
      navigate(`../${noteObj.noteId}`,{ state:noteObj})
  }

  useEffect(()=>{
    getNotes()
  },[])

  console.log(error)
  console.log(notes)



  return (
     <div className="container">
      <div>
        {error.length !== 0 && (
          <p className="display-4 text-center mt-5 text-danger">{error}</p>
        )}
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4 gridbox">
          {notes.map((noteObj) => (
            
            <div className="col" key={noteObj.noteId}>
              <div className="card h-100 shadow-sm">
                <div className="card-body d-flex flex-column justify-content-between">
                  {/* Author Info */}
                  <div className="author-details text-end mb-3">
                    {/* <img
                      src={noteObj.authorData.profileImageUrl}
                      width="40"
                      height="40"
                      className="rounded-circle me-2"
                      alt="author"
                    /> */}
                    {/* <p className="mb-0">
                      <small className="text-secondary">
                       {currentUser.firstName} 
                      </small>
                    </p> */}
                  </div>

                  {/* Title */}
                  <h5 className="card-title">{noteObj.title}</h5>

                  {/* Preview Content */}
                  <p className="card-text">
                    {noteObj.content.substring(0, 80)}....
                  </p>

                  {/* Read More Button */}
                  <div className="mt-auto text-start">
                    <button
                      className="custom-btn btn-4"
                      onClick={() => gotoNoteById(noteObj)}
                    >
                      Read more
                    </button>
                  </div>
                </div>

                {/* Footer */}
                <div className="card-footer bg-white border-0">
                  <small className="text-body-secondary">
                    Last updated on {noteObj.dateOfModification}
                  </small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Notes