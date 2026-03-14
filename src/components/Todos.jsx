import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getTodos } from "../store/store.js";
import styled from "styled-components";

function Todos() {
  const dispatch = useDispatch();
  const todos = useSelector((state) => state.todos.items);

  useEffect(() => {
    if (todos.length === 0) {
      dispatch(getTodos());
    }
  }, [dispatch, todos.length]);

  return (
    <div>
      <h2>Todos</h2>
      <Container>
        {todos.map((todo) => (
          <Item key={todo.id}>
            {todo.completed ? "✅" : "❌"} {todo.title}
          </Item>
        ))}
      </Container>
    </div>
  );
}

export default Todos;

const Container = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 30px;
`;

const Item = styled.div`
  width: 300px;
  padding: 20px;
  border: 1px solid white;
  border-radius: 5px;
  color: white;
`;
