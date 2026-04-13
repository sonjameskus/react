import { useLocation } from "react-router";
import { useNavigate } from "react-router";

const Single = () => {
  const { state } = useLocation();
  const { item } = state || {};
  const navigate = useNavigate();

  if (!item) {
    return null;
  }

  return (
    <div>
      <button onClick={() => navigate(-1)}>Takaisin</button>
      <h2>{item.title}</h2>
      <p>Owner: {item.username}</p>
      <img src={item.thumbnail} alt={item.description} />
    </div>
  );
};

export default Single;
