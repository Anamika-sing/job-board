// Sample jobs database me daalne ke liye: node seed.js
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/user");
const Job = require("./models/job");

const EMPLOYER = {
  name: "Demo Employer",
  email: "demo.employer@jobboard.com",
  password: "Employer@123",
};

const jobs = [
  {
    title: "Frontend React Developer",
    company: "NovaTech",
    location: "Bengaluru",
    salary: "₹8–12 LPA",
    type: "Full-time",
    skills: ["React", "JavaScript", "CSS", "Git"],
    description:
      "We are looking for a Frontend Developer to build fast and beautiful web apps.\n\nResponsibilities:\n- Build reusable React components\n- Work with designers and backend developers\n- Write clean, tested code\n\nRequirements:\n- 1+ year of React experience\n- Good knowledge of HTML, CSS and JavaScript",
  },
  {
    title: "UI/UX Designer",
    company: "PixelCraft",
    location: "Remote",
    salary: "₹6–10 LPA",
    type: "Full-time",
    skills: ["Figma", "Prototyping", "User Research"],
    description:
      "Design simple and delightful experiences for web and mobile products.\n\nResponsibilities:\n- Create wireframes and prototypes\n- Run usability tests\n- Maintain our design system\n\nRequirements:\n- Strong portfolio\n- Experience with Figma",
  },
  {
    title: "Node.js Backend Developer",
    company: "CloudCore",
    location: "Hyderabad",
    salary: "₹10–16 LPA",
    type: "Full-time",
    skills: ["Node.js", "Express", "MongoDB", "REST APIs"],
    description:
      "Join our backend team to build scalable APIs.\n\nResponsibilities:\n- Design and build REST APIs\n- Optimize database queries\n- Write unit and integration tests\n\nRequirements:\n- 2+ years with Node.js and MongoDB\n- Understanding of JWT authentication",
  },
  {
    title: "Marketing Intern",
    company: "GrowthLab",
    location: "Delhi",
    salary: "₹20k–30k/month",
    type: "Internship",
    skills: ["Social Media", "Content Writing", "SEO"],
    description:
      "A 6-month internship to learn digital marketing hands-on.\n\nYou will:\n- Create social media content\n- Help run email campaigns\n- Track campaign performance\n\nRequirements:\n- Good written English\n- Curiosity and willingness to learn",
  },
  {
    title: "Java Developer",
    company: "TechWorld",
    location: "Pune",
    salary: "₹7–11 LPA",
    type: "Full-time",
    skills: ["Java", "Spring Boot", "MySQL", "DSA"],
    description:
      "Build enterprise applications using Java and Spring Boot.\n\nResponsibilities:\n- Develop and maintain backend services\n- Fix bugs and improve performance\n- Participate in code reviews\n\nRequirements:\n- Strong Java fundamentals\n- Knowledge of OOP and DSA",
  },
  {
    title: "MERN Stack Developer",
    company: "CodeNest",
    location: "Bhopal",
    salary: "₹5–9 LPA",
    type: "Full-time",
    skills: ["MongoDB", "Express", "React", "Node.js"],
    description:
      "We need a full-stack developer to work on our SaaS products.\n\nResponsibilities:\n- Build features end-to-end\n- Integrate third-party APIs\n- Deploy and monitor applications\n\nRequirements:\n- Hands-on MERN projects\n- Good problem solving skills",
  },
  {
    title: "Web Development Intern",
    company: "StartupHub",
    location: "Indore",
    salary: "₹10k–15k/month",
    type: "Internship",
    skills: ["HTML", "CSS", "JavaScript"],
    description:
      "Great opportunity for freshers to work on real projects.\n\nYou will:\n- Build landing pages and small features\n- Learn React and Git in a team\n- Get mentorship from senior developers\n\nRequirements:\n- Basics of HTML, CSS and JavaScript\n- A few personal projects",
  },
  {
    title: "Data Analyst",
    company: "InsightWorks",
    location: "Mumbai",
    salary: "₹6–10 LPA",
    type: "Full-time",
    skills: ["Python", "SQL", "Excel", "Power BI"],
    description:
      "Turn data into decisions for our clients.\n\nResponsibilities:\n- Clean and analyze large datasets\n- Build dashboards and reports\n- Present insights to stakeholders\n\nRequirements:\n- Good SQL and Excel skills\n- Python or Power BI is a plus",
  },
  {
    title: "Python Developer",
    company: "DataBridge",
    location: "Remote",
    salary: "₹8–14 LPA",
    type: "Full-time",
    skills: ["Python", "Django", "PostgreSQL"],
    description:
      "Work on data-heavy web applications using Django.\n\nResponsibilities:\n- Build APIs and background jobs\n- Write clean and documented code\n- Improve existing systems\n\nRequirements:\n- 2+ years of Python experience\n- Familiarity with Django or Flask",
  },
  {
    title: "Android Developer",
    company: "AppForge",
    location: "Noida",
    salary: "₹9–15 LPA",
    type: "Full-time",
    skills: ["Kotlin", "Android SDK", "Jetpack"],
    description:
      "Build and ship Android apps used by thousands of people.\n\nResponsibilities:\n- Develop new app features\n- Fix crashes and improve performance\n- Work closely with the design team\n\nRequirements:\n- Experience with Kotlin\n- Published apps are a plus",
  },
  {
    title: "Content Writer",
    company: "WordSmiths",
    location: "Remote",
    salary: "₹25k–40k/month",
    type: "Part-time",
    skills: ["Writing", "SEO", "Research"],
    description:
      "Write blogs, case studies and website copy for tech clients.\n\nResponsibilities:\n- Research topics and write articles\n- Edit and proofread content\n- Follow SEO guidelines\n\nRequirements:\n- Excellent English writing\n- Portfolio of published work",
  },
  {
    title: "DevOps Engineer",
    company: "InfraLabs",
    location: "Gurugram",
    salary: "₹12–20 LPA",
    type: "Full-time",
    skills: ["AWS", "Docker", "CI/CD", "Linux"],
    description:
      "Own our cloud infrastructure and deployment pipelines.\n\nResponsibilities:\n- Manage AWS infrastructure\n- Build CI/CD pipelines\n- Monitor uptime and performance\n\nRequirements:\n- Experience with Docker and AWS\n- Strong Linux knowledge",
  },
  {
    title: "Graphic Designer",
    company: "BrandBox",
    location: "Jaipur",
    salary: "₹3–6 LPA",
    type: "Contract",
    skills: ["Photoshop", "Illustrator", "Branding"],
    description:
      "3-month contract to design social media creatives and brand assets.\n\nResponsibilities:\n- Design posts, banners and logos\n- Follow brand guidelines\n- Deliver on tight timelines\n\nRequirements:\n- Proficiency in Photoshop and Illustrator\n- Creative portfolio",
  },
  {
    title: "Customer Support Executive",
    company: "HelpDesk Pro",
    location: "Satna",
    salary: "₹2.5–4 LPA",
    type: "Full-time",
    skills: ["Communication", "Hindi", "English", "Problem Solving"],
    description:
      "Help our customers through chat and email.\n\nResponsibilities:\n- Answer customer queries quickly\n- Escalate technical issues\n- Maintain good customer satisfaction\n\nRequirements:\n- Good communication in Hindi and English\n- Basic computer skills",
  },
  {
    title: "Machine Learning Intern",
    company: "NeuralWorks",
    location: "Bengaluru",
    salary: "₹15k–25k/month",
    type: "Internship",
    skills: ["Python", "NumPy", "Pandas", "OpenCV"],
    description:
      "Work with our AI team on computer vision projects.\n\nYou will:\n- Prepare and label image datasets\n- Train and test simple models\n- Document your experiments\n\nRequirements:\n- Python basics\n- Interest in ML and OpenCV",
  },
  {
    title: "QA Test Engineer",
    company: "QualityFirst",
    location: "Chennai",
    salary: "₹5–8 LPA",
    type: "Full-time",
    skills: ["Manual Testing", "Selenium", "Postman"],
    description:
      "Make sure our products ship without bugs.\n\nResponsibilities:\n- Write and run test cases\n- Report and track bugs\n- Automate regression tests\n\nRequirements:\n- Knowledge of testing concepts\n- Selenium or Postman is a plus",
  },
];

async function seed() {
  if (!process.env.MONGO_URI) throw new Error("MONGO_URI is missing from .env");

  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected");

  let employer = await User.findOne({ email: EMPLOYER.email });
  if (!employer) {
    employer = await User.create({
      name: EMPLOYER.name,
      email: EMPLOYER.email,
      password: await bcrypt.hash(EMPLOYER.password, 10),
      role: "employer",
    });
    console.log("Demo employer created");
  }

  // Pehle ki demo jobs hata do, taaki dobara chalane par duplicate na bane
  await Job.deleteMany({ employer: employer._id });
  await Job.insertMany(jobs.map((j) => ({ ...j, employer: employer._id })));

  console.log(`${jobs.length} jobs added`);
  console.log(`Demo employer login: ${EMPLOYER.email} / ${EMPLOYER.password}`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});