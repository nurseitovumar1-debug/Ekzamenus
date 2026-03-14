import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUsers } from "../store/store.js";
import styled from "styled-components";

function Users() {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.users.items);

  useEffect(() => {
    if (users.length === 0) {
      dispatch(getUsers());
    }
  }, [dispatch, users.length]);

  return (
    <div>
      <h2>Users</h2>
      {users.map((user) => (
        <Items key={user.id}>
          <p>{user.name}</p>
          <p>{user.email}</p>
          <p>{user.phone}</p>
        </Items>
      ))}
    </div>
  );
}

export default Users;

const Items = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  color: white;
`;
