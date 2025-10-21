import {createContext,useEffect,useState} from 'react'
export const UserContextObj = createContext();


function UserContext({children}) {
    let [currentUser,setCurrentUser] = useState({
        firstName:"",
        lastName:"",
        email:"",
        userId:""
    });

    useEffect(()=>{
      const userInStorage=localStorage.getItem("currentuser");
      if(userInStorage){
        setCurrentUser(JSON.parse(userInStorage))
      }
    },[]);

  return (
    <UserContextObj.Provider value={{currentUser,setCurrentUser}}>
      {children}
    </UserContextObj.Provider>
  )
}

export default UserContext
