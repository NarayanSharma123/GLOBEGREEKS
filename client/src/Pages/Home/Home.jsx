import React from "react";
import TopSection from "./TopSection";
import TopBlogs from "./TopBlogs";
import NewBlogs from "./NewBlogs";
import MainCat from "./MainCat";
import Faqs from "./Faqs";
import PopulerBlogs from "./PopulerBlogs";
import { useRef } from "react";

const Home = () => {
  const latestRef = useRef(null);

  return (
    <div className="mt-25">
      <TopSection
        scrollToLatest={() =>
          latestRef.current?.scrollIntoView({ behavior: "smooth" })
        }
      />
      <div ref={latestRef}>
        {" "}
        <NewBlogs />
      </div>
      <PopulerBlogs />
      <TopBlogs />
      <MainCat />
      <Faqs />
    </div>
  );
};

export default Home;
