import Navbar from "~/components/Navbar";
import type { Route } from "./+types/home";
import { resumes } from "~/constants";
import ResumeCard from "~/components/resumeCard";
import { usePuterStore } from "~/lib/puter";
import { useNavigate } from "react-router";
import { useEffect } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resumind" },
    { name: "description", content: "Smart Feedback for your dream job" },
  ];
}

export default function Home() {
  const { auth } = usePuterStore();
  const navigate = useNavigate();
  useEffect(() => {
    if(!auth.isAuthenticated) navigate("/auth?next=/");
  }, [auth.isAuthenticated])
  
  return <main className="bg-[url('/images/bg-main.svg')] bg-cover">
    <Navbar/>
    <section className="main-section">
      <div className="page-heading">
        <h1 className="text-5xl font-bold text-gradient">
          Smart Feedback for your dream job
        </h1>
        <h2 className="text-lg text-gray-600 dark:text-gray-400">
          We are here to help you find your dream job
        </h2>
      </div>
  
    {resumes.length > 0 && (
      <div className="resumes-section">
         {resumes.map((resume) => (
      <ResumeCard key={resume.id} resume={resume} />
    ))}
      </div>
    )}
     </section>
  </main> ;
}
