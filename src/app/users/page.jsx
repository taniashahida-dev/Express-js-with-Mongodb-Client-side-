import AddUserModal from '@/components/AddUserModal';
import UserTable from '@/components/UserTable';
import { AddUserAction, deleteAction } from '@/lib/actions';
import { UserData } from '@/lib/data';


const UsersPage =async () => {
    const users = await UserData()

    return (
        <div className='w-10/12 mx-auto'>

            <div className='flex justify-between my-10 mx-20'>

            <h1 className='text-3xl font-semibold '>Users Management :{users.length}</h1>
            <AddUserModal createUserAction={AddUserAction}></AddUserModal>
            </div>
            <UserTable users={users} deleteuser={deleteAction}></UserTable>
        </div>
    );
};

export default UsersPage;