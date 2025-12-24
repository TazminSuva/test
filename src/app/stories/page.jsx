import StoryCard from "@/app/components/StoryCard";
import Title from "@/app/components/Title";
import React from "react";

const Stories = () => {
  const devStories = [
    {
      id: 1,
      name: "Tazmin Suva",
      designation: "Frontend Developer",
      company: "Freelance",
      experience: "2 Years",
      skills: ["HTML, CSS, Tailwind, JavaScript, React"],
      story:
        "Passionate frontend developer focused on building clean and responsive user interfaces.",
      img: "images (9).jpeg",
    },
    {
      id: 2,
      name: "Rahim Uddin",
      designation: "MERN Stack Developer",
      company: "TechNova Ltd",
      experience: "3 Years",
      skills: "MongoDB, Express.js, React, Node.js",
      story:
        "MERN stack developer experienced in creating scalable web applications.",
      img: "images (8).jpeg",
    },
    {
      id: 3,
      name: "Ayesha Akter",
      designation: "UI/UX Designer",
      company: "Creative Studio",
      experience: "2.5 Years",
      skills: "Figma, Adobe XD, Wireframing, Prototyping",
      story:
        "Creative UI/UX designer who enjoys turning ideas into intuitive designs.",
      img: "images (6).jpeg",
    },
    {
      id: 4,
      name: "Kamrul Hasan",
      designation: "Digital Marketer",
      company: "MarketPro Agency",
      experience: "4 Years",
      skills: "Facebook Ads, Google Ads, SEO, Email Marketing",
      story:
        "Results-driven digital marketer with strong expertise in lead generation.",
      img: "images (5).jpeg",
    },
    {
      id: 5,
      name: "Nusrat Jahan",
      designation: "Software Engineer",
      company: "Brain Station 23",
      experience: "5 Years",
      skills: "JavaScript, TypeScript, Next.js, REST API",
      story: "Software engineer with a passion for modern web technologies.",
      img: "images (4).jpeg",
    },
    {
      id: 6,
      name: "Imran Hossain",
      designation: "Backend Developer",
      company: "CodeCraft",
      experience: "3.5 Years",
      skills: "Node.js, Express.js, PostgreSQL, API Development",
      story:
        "Backend developer specialized in building secure and efficient server-side systems.",
      img: "images (3).jpeg",
    },
    {
      id: 7,
      name: "Farzana Islam",
      designation: "QA Engineer",
      company: "SoftTest Ltd",
      experience: "2 Years",
      skills: "Manual Testing, Automation Testing, Selenium",
      story:
        "Detail-oriented QA engineer focused on delivering bug-free software.",
      img: "images (2).jpeg",
    },
    {
      id: 8,
      name: "Tanvir Ahmed",
      designation: "DevOps Engineer",
      company: "CloudBase",
      experience: "4.5 Years",
      skills: "AWS, Docker, Kubernetes, CI/CD",
      story:
        "DevOps engineer experienced in cloud infrastructure and automation.",
      img: "images (1).jpeg",
    },
    {
      id: 9,
      name: "Sabila Noor",
      designation: "Content Writer",
      company: "WriteWell",
      experience: "3 Years",
      skills: "SEO Writing, Blog Writing, Copywriting",
      story:
        "Creative content writer with strong SEO-focused storytelling skills.",
      img: "360_F_550456541_mMBkyPx1G6XtqPYrT8mG12O8Uz5XBTCZ.jpg",
    },
    {
      id: 10,
      name: "Arif Mahmud",
      designation: "Project Manager",
      company: "AgileWorks",
      experience: "6 Years",
      skills: "Agile, Scrum, Team Management, Client Communication",
      story:
        "Project manager skilled in leading teams and delivering projects on time.",
      img: "360_F_193842588_Oe7qZ7HejoIzyXZwaIiQBY6sjuU96nPK.jpg",
    },
  ];

  return (
    <div>
      <Title>Explore Stories of Developer</Title>
      <div className="mt-5">
        {devStories.map((story) => (
          <StoryCard key={story.id} story={story}></StoryCard>
        ))}
      </div>
    </div>
  );
};

export default Stories;
