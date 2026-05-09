import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export const AddUserAction =async(formData)=>{
    'use server'
    const newUser = Object.fromEntries(formData.entries())
const res = await fetch(`http://localhost:4000/users`,{
method : 'POST',
headers: {
    'Content-type':'application/json'
},
body: JSON.stringify(newUser)
})
const data = await res.json()
if (data.insertedId) {
    revalidatePath('/users')
}
console.log('after delete ',data)
return data
}
export const UpdateUserAction =async(userId,formData)=>{
    'use server'
    const updateUser = Object.fromEntries(formData.entries())
const res = await fetch(`http://localhost:4000/users/${userId}`,{
method : 'PATCH',
headers: {
    'Content-type':'application/json'
},
body: JSON.stringify(updateUser)
})
const data = await res.json()
if (data. modifiedCount>0) {
    revalidatePath('/users')
    redirect('/users')
}
console.log('after delete ',data)

return data
}


export const deleteAction =async(userId)=>{
    'use server'
const res = await fetch(`http://localhost:4000/users/${userId}`,{
method : 'DELETE'
})
const data = await res.json()
if (data.deletedCount>0) {
    revalidatePath('/users')
}
console.log('after delete ',data)
return data
}