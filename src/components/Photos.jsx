import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getPhotos } from "../store/store.js";
import styled from "styled-components";

function Photos() {
  const dispatch = useDispatch();
  const photos = useSelector((state) => state.photos.items);

  useEffect(() => {
    if (photos.length === 0) {
      dispatch(getPhotos());
    }
  }, [dispatch, photos.length]);

  return (
    <div>
      <h2>Photos</h2>
      <Container>
        {photos.map((photo) => (
          <Item key={photo.id}>
            <img src={photo.thumbnailUrl} alt={photo.title} />
            <p>{photo.title}</p>
          </Item>
        ))}
      </Container>
    </div>
  );
}

export default Photos;

const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 30px;
  color: white;
  margin: 50px;
`;

const Item = styled.div`
  border: 1px solid white;
  padding: 30px;
`;
