import React from 'react';
import { FaTools } from 'react-icons/fa';
import lending from '../../assets/lendwise.jpg';
// import foodApplication from '../../assets/Food-Delivery.webp';
import alwinDigital from '../../assets/alwin_digital.png';
import investmentManagement from '../../assets/Investment_Management.png';
import promptPilot from '../../assets/promptpilotImage.png';

// const projects = [
//   {
//     title: "Lendwise – Smart Lending Platform UI",
//     shortDesc: "A secure and intuitive lending platform UI built with React.",
//     fullDesc:
//       "A secure and intuitive lending platform interface built using ReactJS and Bootstrap. Includes modules for loan requests, approvals, and repayment tracking. Integrated API calls for seamless data flow and JWT-based user authentication. Features an admin panel for monitoring activities, user verification, and dispute handling.",
//     image: lending,
//     url: "#"
//   },
//   {
//     title: "Alwin Digital - Branding Website",
//     shortDesc: "Responsive static site for a digital branding company.",
//     fullDesc:
//       "A custom digital branding website developed using ReactJS and Bootstrap for responsive layout and styling. Fully optimized for performance and user accessibility. Integrated React Icons, CSS animations, and Bootstrap utilities for a modern, mobile-first UI. Hosted on Firebase, with a strong focus on branding consistency and smooth user experience.",
//     image: alwinDigital,
//     url: "https://allwindigital-vadapalani.web.app"
//   },
//   {
//     title: "Food Application - Dynamic Delivery UI",
//     shortDesc: "React-based food delivery app with filterable UI and cart.",
//     fullDesc:
//       "A responsive food delivery UI built with React.js and Material-UI, featuring filterable categories, dynamic food cards, and cart management. Used Redux-Saga for smooth state handling and integrated Formik with validation. Secured with authentication, connected to RESTful APIs, and styled with pixel-perfect layouts using CSS, Bootstrap, and MUI.",
//     image: foodApplication,
//     url: "#"
//   }
// ];


const projects = [
  // {
  //   title: "Investment & Referral Management System (Freelance)",

  //   shortDesc:
  //     "A role-based investment platform with customer, referral, payment verification, and payout management.",

  //   fullDesc:
  //     "Currently developing an Investment & Referral Management System for an individual client using React.js. Built role-based dashboards for Admin, Staff, Agent, and Customer with investment, referral, payment, and payout management. Integrated REST APIs and reusable UI components while leveraging AI-assisted development.",

  //   tech: [
  //     "React.js",
  //     "JavaScript",
  //     "Redux Toolkit",
  //     "Redux Saga",
  //     "Tailwind CSS",
  //     "REST APIs",
  //     "Git"
  //   ],

  //   image: investmentManagement,
  //   url: "#"
  // },

  {
    title: "LendWise – Loan Management Web Application",

    shortDesc:
      "A responsive loan management platform with authentication and repayment tracking.",

    fullDesc:
      "Developed a responsive loan management web application using React.js, Bootstrap, Redux Saga, and REST APIs. Implemented secure authentication, loan request and approval workflows, repayment tracking, reusable UI components, and an admin dashboard. Focused on performance optimization, responsive design, and an intuitive user experience.",

    tech: [
      "React.js",
      "JavaScript",
      "Bootstrap",
      "Redux Saga",
      "REST APIs"
    ],

    image: lending,
    url: "#"
  },

  {
    title: "Allwin Digital – Freelance Business Website",

    shortDesc:
      "A modern responsive business website developed for an individual client.",

    fullDesc:
      "Designed and developed a responsive business website using React.js, HTML5, CSS3, JavaScript, and Bootstrap. Created reusable UI components, responsive layouts, interactive navigation, and optimized performance across desktop, tablet, and mobile devices. Successfully deployed the application on Firebase Hosting.",

    tech: [
      "React.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "Firebase"
    ],

    image: alwinDigital,
    url: "https://allwindigital-vadapalani.web.app"
  },

  {
    title: "PromptPilot AI – Intelligent Workflow Automation Platform",

    shortDesc:
      "An AI-powered workflow automation platform for generating and managing content using intelligent workflows.",

    fullDesc:
      "Developed an AI-powered workflow automation platform using React.js and Gemini AI, featuring automated content generation for emails, resumes, blogs, meeting summaries, and daily reports. Added workflow history, preview, download, and theme support with a responsive dashboard.",

    tech: [
      "React.js",
      "JavaScript",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Gemini API",
      "Firebase",
      "LocalStorage"
    ],

    image: promptPilot,
    url: "https://promptpilot-ai-7aa1e.web.app"
  }
];

const Projects = () => {
  return (
    <section className="py-20 px-6">
      <div className="w-full flex justify-center">
        <div
          id="projects"
          className="w-full max-w-7xl bg-[#E4D4F2] rounded-2xl py-16 px-6 flex flex-col items-center"
        >
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-3">Projects</h2>

          <p className="text-center text-gray-600 text-md mb-10 max-w-2xl mx-auto italic">
            A small collection of the things I’ve built — each one a step in my journey!{" "}
            <FaTools className="inline align-middle mb-1 text-yellow-600 text-lg" />
          </p>

          <div className="w-full flex flex-wrap justify-center gap-8 lg:mt-20">
            {projects.map((project, i) => (
              <div key={i}>


                <div className="relative bg-white rounded-2xl shadow-xl w-[280px] xxl:w-[300px] overflow-visible transition-all duration-300 hover:h-[510px] h-[270px] group hidden lg:block">

                  <div className="absolute -top-16 left-3 w-[255px] xxl:w-[300px] h-[140px] xxl:h-[160px] shadow-lg z-10 rounded-2xl overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover rounded-2xl"
                    />
                  </div>

                  <div className="relative top-24 text-center px-4 h-[110px] flex flex-col justify-center items-center">

                    <div className="transition-all duration-300 group-hover:opacity-0">
                      <h3 className="text-xl font-semibold text-cyan-700 mb-1 mt-10">{project.title}</h3>
                      <p className="text-sm text-gray-600 italic mt-3">{project.shortDesc}</p>
                      {project.url && project.url !== "#" && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cyan-500 text-sm font-medium underline hover:text-cyan-400 transition mt-3 inline-block"
                        >
                          Visit Website →
                        </a>
                      )}
                    </div>

                    <div className="absolute opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out delay-100">
                      <h3 className="text-xl font-semibold text-cyan-700 mb-1 mt-70">{project.title}</h3>
                      <p className="text-md p-5 text-gray-700">{project.fullDesc}</p>
                      {project.url && project.url !== "#" && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cyan-600 font-semibold underline hover:text-cyan-400 transition"
                        >
                          Visit Website →
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-xl w-[100%] md:w-[310px] p-5 flex flex-col gap-3 lg:hidden">

                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-[170px] object-cover rounded-xl hidden sm:block"
                  />

                  <h3 className="text-xl font-semibold text-cyan-700">{project.title}</h3>
                  <p className="text-md text-gray-700">{project.fullDesc}</p>

                  {project.url && project.url !== "#" && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-600 mt-3 font-semibold underline hover:text-cyan-400 transition"
                    >
                      Visit Website →
                    </a>
                  )}
                </div>

              </div>
            ))}

          </div>
        </div>
      </div>
    </section>

  );
};

export default Projects;