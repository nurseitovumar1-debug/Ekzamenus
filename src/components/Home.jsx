import { useState } from "react";
import Todos from "../1/Todos.jsx";
import Users from "../1/Users.jsx";
import Photos from "../1/Photos.jsx";
import styled from "styled-components";

function Home() {
  const [page, setPage] = useState("home");

  return (
    <div>
      
      <Header>
        <Button onClick={() => setPage("home")}>Home</Button>
        <Button onClick={() => setPage("todos")}>Todos</Button>
        <Button onClick={() => setPage("users")}>Users</Button>
        <Button onClick={() => setPage("photos")}>Photos</Button>
      </Header>

      <h1>Добро пожаловать!</h1>

      {page === "todos" && <Todos />}
      {page === "users" && <Users />}
      {page === "photos" && <Photos />}
      {page === "home" && <p>Вы на главной странице!</p>}
      <div style={{height: 1000}}></div>
    </div>
  );
}

export default Home;

const Header = styled.header`
  background-color: black;
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
`;

const Button = styled.button`
  background: rgb(162, 1, 1);
  opacity: 0.8;
  border: none;
  margin: 10px;
  padding: 10px 20px;
  font-size: 16px;
  cursor: pointer;
`;