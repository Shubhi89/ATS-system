import { resumes } from "~/constants";
import type { Route } from "./+types/home";
import Navbar from "~/components/navbar";
import ResumeCard from "~/components/resumeCard";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Screenify" },
    { name: "description", content: "Smart AI Powered ATS" },
  ];
}

export default function Home() {
  return (
    <main className="bg-[url('./images/bg-main.svg')] bg-cover">
      <Navbar/>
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
  )
}
