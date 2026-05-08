import UserTable from '@/components/UserTable';
import { UserData } from '@/lib/data';


const UsersPage =async () => {
    const users = await UserData()

    return (
        <div className=''>
            <h1 className='text-3xl font-semibold my-10 text-center'>Users Management :{users.length}</h1>
            <UserTable users={users}></UserTable>
        </div>
    );
};

export default UsersPage;