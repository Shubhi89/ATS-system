import { useEffect } from "react";
import { useNavigate } from "react-router";
import { usePuterStore } from "~/lib/puter";
import { resumes } from "~/constants";
import type { Route } from "./+types/home";
import Navbar from "~/components/navbar";
import ResumeCard from "~/components/resumeCard";
import imgMain from '../images/bg-main.svg';


export function meta({}: Route.MetaArgs) {
  return [
    { title: "Screenify" },
    { name: "description", content: "Smart AI Powered ATS" },
  ];
}

export default function Home() {
  const { auth } = usePuterStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!auth.isAuthenticated) {
      navigate('/auth?next=/');
    }
  }, [auth.isAuthenticated , navigate]);

  return (
    <main className={`bg-[url('${imgMain}')] bg-cover`}>
      <Navbar />
      {/* {Window.puter.ai.chat()} */}
      <section className="main-section">
        <div className="page-heading py-16">
          <h1>Smarter resume tracking.</h1>
          <h2>Your smart AI-powered Application Tracking System</h2>
        </div>

        {resumes.length > 0 && (
          <div className="resumes-section">
            {resumes.map((resume) => (
              <ResumeCard key={resume.id} resume={resume} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
