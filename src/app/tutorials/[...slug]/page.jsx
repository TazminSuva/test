import Title from "@/app/components/Title";
import React from "react";

const TutorialPage = async ({ params }) => {
  // const {technology, topic, page_no, subject} = await params;
  //  console.log(result);
  const { slug } = await params;
  const { technology, topic, page_no, subject } = await slug;

  console.log(slug);

  return (
    <div>
      <Title> {technology} tutorials </Title>
      <h2> {topic} </h2> <hr />
      <div className="flex justify-between">
        <h3 className="font-bold"> {subject} </h3>
        <p>Page no: {page_no}</p>
      </div>
    </div>
  );
};

export default TutorialPage;
