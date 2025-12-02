import React from "react";
import Posts from "../components/Posts.jsx";

const AllPosts = ({ postService }) => (
  <Posts postService={postService} addable={true} />
);

export default AllPosts;
