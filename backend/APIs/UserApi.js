const exp = require('express');
const userApp = exp.Router();
const User = require('../models/UserModel');
const Notes = require('../models/NotesModel');
const expressAsyncHandler=require('express-async-handler')
const { clerkMiddleware, requireAuth } = require('@clerk/express');

require('dotenv').config()

// ==================== USERS ==================== //

// 👉 Get all users
userApp.get('/',requireAuth({signInUrl:"unauthorized"}),expressAsyncHandler(async (req, res) => {
  try {
    const usersList = await User.find();
    res.send({ message: "Users fetched", payload: usersList });
  } catch (err) {
    res.status(500).send({ message: "Error fetching users", error: err });
  }
}));

userApp.get('/unauthorized',(req,res)=>{
  res.send({message:"UnAuthorised User... Cannot get details"})
})

// 👉 Create a new user
userApp.post('/',expressAsyncHandler( async (req, res) => {
  try {
    const newUser = new User(req.body);
    const userInDb = await User.findOne({email:newUser.email})
    if(userInDb!==null){
        res.status(200).send({message:newUser.email,payload:userInDb})
    }else{
        const savedUser = await newUser.save();
        res.send({ message: "User created", payload: savedUser });
    }
  } catch (err) {
    res.status(500).send({ message: "Error creating user", error: err });
  }
}));

// 👉 Update user
userApp.put('/:userId',expressAsyncHandler( async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.userId, // _id from MongoDB
      req.body,
      { new: true }
    );
    if (!updatedUser) {
      return res.status(404).send({ message: "User not found" });
    }
    res.send({ message: "User updated", payload: updatedUser });
  } catch (err) {
    res.status(500).send({ message: "Error updating user", error: err });
  }
}));

//delete user by id
userApp.delete('/:userId',expressAsyncHandler( async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.userId);
    if (!deletedUser) {
      return res.status(404).send({ message: "User not found" });
    }
    res.send({ message: "User deleted", payload: deletedUser });
  } catch (err) {
    res.status(500).send({ message: "Error deleting user", error: err });
  }
}));


// ==================== NOTES ==================== //

// 👉 Get all notes of a user
userApp.get('/:userId/notes',requireAuth({signInUrl:"unauthorized"}),expressAsyncHandler( async (req, res) => {
  try {
    const notes = await Notes.find({ userId: req.params.userId });
    res.send({ message: "Notes fetched", payload: notes });
  } catch (err) {
    res.status(500).send({ message: "Error fetching notes", error: err });
  }
}));

// 👉 Create a new note for a user
userApp.post('/:userId/notes', expressAsyncHandler(async (req, res) => {
  try {
    const newNote = new Notes({ ...req.body, userId: req.params.userId });
    const savedNote = await newNote.save();
    res.send({ message: "Note created", payload: savedNote });
  } catch (err) {
    res.status(500).send({ message: "Error creating note", error: err });
  }
}));

// userApp.post('/note', async (req, res) => {
//   try {
//     const newNote = await Notes.create(req.body);
//     res.status(201).send({ message: 'Note created', payload: newNote });
//   } catch (err) {
//     console.error('Error creating note:', err);
//     res.status(500).send({ message: 'Error creating note', error: err });
//   }
// });


// 👉 Update a note of a user
userApp.put('/:userId/notes/:notesId',requireAuth({signInUrl:"unauthorized"}),expressAsyncHandler( async (req, res) => {
  try {
    const updatedNote = await Notes.findOneAndUpdate(
      { userId: req.params.userId, notesId: req.params.notesId },
      req.body,
      { new: true }
    );
    res.send({ message: "Note updated", payload: updatedNote });
  } catch (err) {
    res.status(500).send({ message: "Error updating note", error: err });
  }
}));

// 👉 Delete a note of a user
userApp.delete('/:userId/notes/:notesId',expressAsyncHandler( async (req, res) => {
  try {
    const deletedNote = await Notes.findOneAndDelete({
      userId: req.params.userId,
      notesId: req.params.notesId,
    });
    res.send({ message: "Note deleted", payload: deletedNote });
  } catch (err) {
    res.status(500).send({ message: "Error deleting note", error: err });
  }
}));

module.exports = userApp;
