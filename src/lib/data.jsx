export const UserData=async()=>{
const res = await fetch('http://localhost:4000/users')
return res.json()
}
export const getUserById=async(userId)=>{
const res = await fetch(`http://localhost:4000/users/${userId}`)
const data= await res.json()
return data
}