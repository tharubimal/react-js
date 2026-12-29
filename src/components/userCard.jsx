// const UserCard = (props) => {
const UserCard = ({ name, email, phone, role = "Guest" }) => {
  // console.log(props);
  // props.name = "abc";
  // let { name, email, phone, role } = props;
  // name = "abc";
  return (
    <div>
      <p>Name: {name}</p>
      <p>Email: {email}</p>
      <p>Phone: {phone}</p>
      <p>Role: {role}</p>
    </div>
  );
};

export default UserCard;
