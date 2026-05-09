import { getUserById, UserDetailsData } from '@/lib/data';
import React from 'react';

const UserDetails =async ({params}) => {
    const {userId}= await params

    const details =await getUserById(userId)
   
    return (
        <div>
            <h1>Name : {details.name}</h1>
            <p>Role: {details.role}</p>
        </div>
    );
};

export default UserDetails;