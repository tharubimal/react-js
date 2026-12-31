import { useState, useEffect } from "react";

const UserList = () => {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );
        // console.log("users response", response);

        //* parse response body stream to object
        const users = await response.json();
        // console.log("users data", users);
        console.log("users data", users);
        setUsers(users);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };
    fetchUsers();
  }, []);
  return (
    <div>
      <h1>User List</h1>
      {/* map users */}
      <div>
        {users?.map((user) => {
         return <UserCard key={user.id} user={user} />;
        })}
      </div>
    </div>
  );
};

const UserCard = ({ user: { name, phone, email, address, website } }) => {
  return (
    <div style={{ border: "1px solid black", padding: "10px", margin: "10px" }}>
      <p>Name: {name}</p>
      <p>Phone: {phone}</p>
      <p>Email: {email}</p>
      <p>
        Address: {address.city}, {address.street}
      </p>
      <p>
        Website: {""}
        <a href={`http://${website}`} target="_blank" >
          {website}
        </a>
      </p>
    </div>
  );
};

export default UserList;
