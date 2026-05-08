import { Button, Table } from "@heroui/react";
import Link from "next/link";


const UserTable = ({users}) => {
    console.log(users.name)
    return (
           <Table>
      <Table.ScrollContainer>
        <Table.Content aria-label="Team members" className="min-w-150">
          <Table.Header>
            <Table.Column isRowHeader>Name</Table.Column>
            <Table.Column>Role</Table.Column>
            <Table.Column>Action</Table.Column>
         
          </Table.Header>
          <Table.Body>
         {
            users.map(user=><Table.Row key={user.id}>
              <Table.Cell>{user.name}</Table.Cell>
              <Table.Cell>{user.role}</Table.Cell>
              <Table.Cell className='flex gap-4'>
                <Link href={`/users/${users.id}`}>
                 <Button variant="outline">Details</Button>
                </Link>
                <Link href={`/users/${users.id}`}>
                 <Button variant="outline">Edit</Button>
                </Link>
                    <Button variant="danger">Delete</Button>
             
                
                
                </Table.Cell> 
            
            
            </Table.Row> )

         } 
           
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
    );
};

export default UserTable;