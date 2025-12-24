import Link from 'next/link';
import React from 'react';

const StoryDetailsPage = async ({params}) => {
    const {id} = await params ;
     const devStories = [
  {
    id: 1,
    name: "Tazmin Suva",
    designation: "Frontend Developer",
    company: "Freelance",
    experience: "2 Years",
    skills: ["HTML, CSS, Tailwind, JavaScript, React"],
    story: "Passionate frontend developer focused on building clean and responsive user interfaces.",
    img: "images (9).jpeg"
  },
  {
    id: 2,
    name: "Rahim Uddin",
    designation: "MERN Stack Developer",
    company: "TechNova Ltd",
    experience: "3 Years",
    skills: "MongoDB, Express.js, React, Node.js",
    story: "MERN stack developer experienced in creating scalable web applications.",
    img: "images (8).jpeg"
  },
  {
    id: 3,
    name: "Ayesha Akter",
    designation: "UI/UX Designer",
    company: "Creative Studio",
    experience: "2.5 Years",
    skills: "Figma, Adobe XD, Wireframing, Prototyping",
    story: "Creative UI/UX designer who enjoys turning ideas into intuitive designs.",
    img: "images (6).jpeg"
  },
  {
    id: 4,
    name: "Kamrul Hasan",
    designation: "Digital Marketer",
    company: "MarketPro Agency",
    experience: "4 Years",
    skills: "Facebook Ads, Google Ads, SEO, Email Marketing",
    story: "Results-driven digital marketer with strong expertise in lead generation.",
    img: "images (5).jpeg"
  },
  {
    id: 5,
    name: "Nusrat Jahan",
    designation: "Software Engineer",
    company: "Brain Station 23",
    experience: "5 Years",
    skills: "JavaScript, TypeScript, Next.js, REST API",
    story: "Software engineer with a passion for modern web technologies.",
    img: "images (4).jpeg"
  },
  {
    id: 6,
    name: "Imran Hossain",
    designation: "Backend Developer",
    company: "CodeCraft",
    experience: "3.5 Years",
    skills: "Node.js, Express.js, PostgreSQL, API Development",
    story: "Backend developer specialized in building secure and efficient server-side systems.",
    img: "images (3).jpeg"
  },
  {
    id: 7,
    name: "Farzana Islam",
    designation: "QA Engineer",
    company: "SoftTest Ltd",
    experience: "2 Years",
    skills: "Manual Testing, Automation Testing, Selenium",
    story: "Detail-oriented QA engineer focused on delivering bug-free software.",
    img: "images (2).jpeg"
  },
  {
    id: 8,
    name: "Tanvir Ahmed",
    designation: "DevOps Engineer",
    company: "CloudBase",
    experience: "4.5 Years",
    skills: "AWS, Docker, Kubernetes, CI/CD",
    story: "DevOps engineer experienced in cloud infrastructure and automation.",
    img: "images (1).jpeg"
  },
  {
    id: 9,
    name: "Sabila Noor",
    designation: "Content Writer",
    company: "WriteWell",
    experience: "3 Years",
    skills: "SEO Writing, Blog Writing, Copywriting",
    story: "Creative content writer with strong SEO-focused storytelling skills.",
    img: "360_F_550456541_mMBkyPx1G6XtqPYrT8mG12O8Uz5XBTCZ.jpg"
  },
  {
    id: 10,
    name: "Arif Mahmud",
    designation: "Project Manager",
    company: "AgileWorks",
    experience: "6 Years",
    skills: "Agile, Scrum, Team Management, Client Communication",
    story: "Project manager skilled in leading teams and delivering projects on time.",
    img: "360_F_193842588_Oe7qZ7HejoIzyXZwaIiQBY6sjuU96nPK.jpg"
  }
];
const story = devStories.find(story => story.id == id);

  if (!story) return <h2>Story Not Found</h2>;

  const shortStory = story.story.split("    ").slice(0, 20).join("") + "...";
return (
            <div className=' max-w-3xl mx-auto shadow-md  p-6 border border-gray-200'>
      <div className="flex items-center gap-4">
        <img  src={`/svimg/${story.img}`} 
          alt={story.name}
          className="w-24 h-24 rounded-full object-cover"
        />
        <div>
          <h2 className="font-semibold text-2xl">{story.name}</h2>
          <p className=" text-gray-600">{story.designation}</p>
          <p className=" text-blue-600">{story.company}</p>
         <p className=" text-gray-600">Experience:{story.experience}</p>

        </div>
      </div>

<div className= "mt-6">
    <h2 className="text-xl font-semibold mb-2">Learning Story</h2>
  <p className=" text-gray-700 leading-relaxed">{shortStory}</p>

</div>
      <Link
        href={`/stories/${story.id}`}
        className="inline-block mt-3 bg-blue-600 text-white px-4 py-2 rounded-md text-sm"
      >
        Read Full Story
      </Link>
    </div>
  );
}

  

export default StoryDetailsPage;