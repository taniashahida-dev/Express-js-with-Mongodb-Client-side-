export const UserData=async()=>{
const res = await fetch('http://localhost:4000/users')
return res.json()
}