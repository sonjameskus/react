import { Link } from "react-router";

const SingleView = (props) => {
  const { item } = props;

  if (!item) {
    return null;
  }

  return (
    console.log(item)
  );
};

export default SingleView;
