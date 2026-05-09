import { UpdateUserAction } from '@/lib/actions';
import { getUserById } from '@/lib/data';
import { Button, Input, Label, TextField } from '@heroui/react';


const UpdateUserPage = async({params}) => {
    const {userId}= await params
    const user = await getUserById(userId)
    console.log(user)


    const updateUserWrapper =async(formData)=>{
      'use server'
      return UpdateUserAction(userId,formData)
    }
    return (
      <div className='w-1/2 mx-auto my-32 border rounded-3xl p-8'>
        <h1 className='text-center text-2xl font-semibold mb-4'>Update User Data</h1>
           <form  className="flex flex-col gap-4" action={updateUserWrapper}>
                          <TextField className="w-full" name="name" type="text" defaultValue={user.name}>
                            <Label>Name</Label>
                            <Input placeholder="Enter your name" />
                          </TextField>
                         
                         
                          <TextField className="w-full" name="role" defaultValue={user.role}>
                            <Label>Role</Label>
                            <Input placeholder="Enter role" />
                          </TextField>
                          
                    <div className='flex gap-3'>
                          <Button slot="close" variant="secondary">
                        Cancel
                      </Button>
                      <Button type="submit" slot="close">Update user</Button>
                    </div>
                   
                        </form>
      </div>
    );
};

export default UpdateUserPage;