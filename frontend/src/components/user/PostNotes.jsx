import React, { useContext } from 'react'
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { UserContextObj } from '../../contexts/userContext';
import { useNavigate } from 'react-router-dom';



function PostNotes() {

  
  const {register, handleSubmit, formState:{errors}}=useForm();
  const {currentUser}=useContext(UserContextObj);
  const navigate=useNavigate();

   if (!currentUser || !currentUser.email) {
      console.error("User not logged in or user data missing!");
      alert("User not logged in or user data missing!");
      return;
    }

  async function postNotes(notesObj) {
    //create notes obj as per schema
    const userData={
      firstName:currentUser.firstName,
      userId:currentUser.userId, 
      email:currentUser.email,
    }
    //notesObj.userData=userData;
    notesObj.notesId=Date.now();
    notesObj.userId=currentUser.userId;
    notesObj.dateOfCreation=new Date().getDate()+"-"+(new Date().getMonth()+1)+"-"+new Date().getFullYear()+" "+new Date().toLocaleTimeString("en-US",{hour12:true});
    notesObj.dateOfModification=new Date().getDate()+"-"+(new Date().getMonth()+1)+"-"+new Date().getFullYear()+" "+new Date().toLocaleTimeString("en-US",{hour12:true});
    console.log(notesObj);
    console.log(currentUser?.email);
    
          try {
          console.log("Posting note for:", currentUser?.email);

          // make POST request to backend
          const res = await axios.post(`http://localhost:5000/user/${currentUser.email}/notes`, notesObj);


          console.log("res status", res.status);
          if (res.status === 201 || res.status === 200) { // handle 201 or 200
            navigate(`/user/${currentUser.email}`);
          } else {
            console.error("Unexpected response:", res);
          }
        } catch (err) {
          console.error("Error while posting:", err);
        }

  }

  return (
    <div className="write-article-page">
      <div className="container">
        <div className="row justify-content-center mt-5">
          <div className="col-lg-8 col-md-8 col-sm-10">
            <div className="card shadow">
              <div className="card-title text-center border-bottom">
                <h2 className="p-3 title-text">Write an Article</h2>
              </div>
              <div className="card-body bg-light">
                <form onSubmit={handleSubmit(postNotes)}>
                  <div className="mb-4">
                    <label htmlFor="title" className="form-label">
                      Title
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="title"
                      {...register("title", { required: true })}
                      placeholder="Enter your note title"
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="category" className="form-label">
                      Select a category
                    </label>
                    <select
                      {...register("category", { required: true })}
                      id="category"
                      className="form-select"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        -- Choose category --
                      </option>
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
                      {...register("content", { required: true })}
                      className="form-control"
                      id="content"
                      rows="10"
                      placeholder="Write your note here..."
                    ></textarea>
                  </div>

                  <div className="text-end">
                    <button type="submit" className="add-article-btn">
                      Post
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PostNotes