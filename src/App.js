import React from "react";

function App() {
  return (
    <div className="font-sans bg-gray-50 text-gray-800">
      
      <header className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white text-center py-16 px-6">
        <h1 className="text-4xl font-bold mb-4">
          One-Stop Career & Education Advisor
        </h1>
        <p className="text-lg">
          Personalized Guidance for Every Student, Anytime, Anywhere
        </p>
      </header>

      {/* Problem Statement */}
      <section className="max-w-5xl mx-auto py-12 px-6">
        
        <p className="text-center text-gray-700 leading-relaxed">
          Many students struggle with unclear career paths, limited access to
          reliable guidance, and lack of awareness about opportunities. Our
          solution provides a personalized, one-stop platform to empower
          students, parents, and institutions.
        </p>
      </section>

      
      <section className="bg-white py-12 px-6 shadow-inner">
        <h2 className="text-2xl font-semibold text-indigo-600 text-center mb-10">
          Key Impacts & Benefits
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            "Improved Govt. College Enrollment",
            "Personalized Student Roadmap",
            "Reduced Dropouts (Class 10 & 12)",
            "Local Career Guidance Access",
            "Scholarships & Opportunity Awareness",
            "Data Security & Privacy",
          ].map((point, idx) => (
            <div
              key={idx}
              className="bg-indigo-50 p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              {point}
            </div>
          ))}
        </div>
      </section>

      
      <section className="max-w-5xl mx-auto py-12 px-6">
        <h2 className="text-2xl font-semibold text-indigo-600 text-center mb-10">
          Features
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {[
            "AI-powered career recommendations",
            "Skill development roadmap",
            "Parent & teacher insights",
            "Centralized platform for counselors",
          ].map((feature, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              {feature}
            </div>
          ))}
        </div>
      </section>

  
    </div>
  );
}

export default App;