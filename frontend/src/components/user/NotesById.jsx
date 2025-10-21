import React, { useContext, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { UserContextObj } from '../../contexts/userContext';
import { useUser} from '@clerk/clerk-react'
import { useForm } from 'react-hook-form';
import { useAuth  } from '@clerk/clerk-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function NotesById() {

  const {state}=useLocation();
  const {currentUser}=useContext(UserContextObj);
  const{user}=useUser();
  const{register,handleSubmit}=useForm()
  const[editNoteStatus,setEditNoteStatus]=useState(false);
  const {getToken}=useAuth();
  const navigate=useNavigate();

  function enableEdit(){
    setEditNoteStatus(true);
  }

  async function onSave(modifiedNote){
    const noteAfterChanges = { ...state, ...modifiedNote }
    const token = await getToken()
    const currentDate = new Date();
    noteAfterChanges.dateOfModification = currentDate.getDate() + "-" + (currentDate.getMonth()+1) + "-" + currentDate.getFullYear()
      try {
    const res = await axios.put(
      `http://localhost:5000/user/${currentUser.email}/notes/${state.notesId}`,
      noteAfterChanges,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    console.log(res.data);
    if (res.data.message === "Note updated") {
      setEditNoteStatus(false);
      navigate(`/user/${currentUser.email}/notes`, { state: res.data.payload });
    }
  } catch (err) {
    console.error("Error updating note:", err);
  }
}

  async function deleteNote() {

  try {
    const token = await getToken();
    const res = await axios.delete(
      `http://localhost:5000/user/${currentUser.email}/notes/${state.notesId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    if (res.data.message === "Note deleted") {
      alert("Note deleted successfully");
      navigate(`/user/${currentUser.email}/notes`);
    }
  } catch (err) {
    console.error("Error deleting note:", err);
    alert("Failed to delete note. Please try again.");
  }
}


  return (
    <div className='note-by-id'>
      {
        editNoteStatus===false?

        <>
        <div>
      <div className='note-head'>
      <div >
        <p className='note-title'>{state.title}</p>
        <span>
          <small>Created on:{state.dateOfCreation}</small><br></br>
          <small>Modified on:{state.dateOfModification}</small>
        </span>
      </div>
      <div>
        <div>
          <img src={user.imageUrl} width='40px' className='rounded-circle' alt="" />
          <p>by  {currentUser.firstName}</p>
        </div>
      </div>
    </div>
    <div>
        <p className="note-content" style={{ whiteSpace: "pre-line" }}>
            {state.content}
        </p>
        <div className=''>
            <button type="button" className='edit' onClick={enableEdit}>Edit</button>
            <button type="button" className='delete' onClick={deleteNote}>Delete</button>
        </div>
    </div>
    </div>
        </>:


        <form style={{margin:'10px'}} onSubmit={handleSubmit(onSave)}>
            <div className="mb-4">
              <label htmlFor="title" className="form-label">
                Title
              </label>
              <input
                type="text"
                className="form-control"
                id="title"
                defaultValue={state.title}
                {...register("title")}
              />
            </div>

            <div className="mb-4">
              <label htmlFor="category" className="form-label">
                Select a category
              </label>
              <select
                {...register("category")}
                id="category"
                className="form-select"
                defaultValue={state.category}
              >
              <option value="Code">Code</option>
              <option value="Class notes">Class Note</option>
              <option value="Journal">Journal</option>
              </select>
            </div>
            <div className="mb-4">
              <label htmlFor="content" className="form-label">
                Content
              </label>
              <textarea
                {...register("content")}
                className="form-control"
                id="content"
                rows="10"
                defaultValue={state.content}
              ></textarea>
            </div>

            <div className="text-end">
              <button type="submit" className="btn btn-success">
                Save
              </button>
            </div>
          </form>
      }

    </div>
  )
}

export default NotesById