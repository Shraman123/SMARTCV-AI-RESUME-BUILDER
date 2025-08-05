
import React, { useState, useCallback } from 'react';
import { UserInfo, Experience, Education, Skills, GeneratedResume, GeneratedCoverLetter } from './types';
import { generateResume, generateCoverLetter } from './services/geminiService';
import Header from './components/Header';
import InfoForm from './components/InfoForm';
import ExperienceForm from './components/ExperienceForm';
import EducationForm from './components/EducationForm';
import SkillsForm from './components/SkillsForm';
import JobDescriptionForm from './components/JobDescriptionForm';
import GeneratedContent from './components/GeneratedContent';
import { SparklesIcon } from './components/icons/SparklesIcon';

const App: React.FC = () => {
  const [userInfo, setUserInfo] = useState<UserInfo>({ name: '', email: '', phone: '', address: '', linkedin: '' });
  const [experience, setExperience] = useState<Experience[]>([{ id: 1, role: '', company: '', duration: '', responsibilities: '' }]);
  const [education, setEducation] = useState<Education[]>([{ id: 1, institution: '', degree: '', duration: '' }]);
  const [skills, setSkills] = useState<Skills>({ technical: '', soft: '' });
  const [jobDescription, setJobDescription] = useState<string>('');
  
  const [generatedResume, setGeneratedResume] = useState<GeneratedResume | null>(null);
  const [generatedCoverLetter, setGeneratedCoverLetter] = useState<GeneratedCoverLetter | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!jobDescription.trim()) {
      setError('Job description is required to generate tailored content.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedResume(null);
    setGeneratedCoverLetter(null);

    const fullData = { userInfo, experience, education, skills, jobDescription };

    try {
      const [resumeResponse, coverLetterResponse] = await Promise.all([
        generateResume(fullData),
        generateCoverLetter(fullData)
      ]);

      if (resumeResponse) {
        setGeneratedResume(resumeResponse);
      } else {
        setError('Failed to generate resume.');
      }

      if (coverLetterResponse) {
          setGeneratedCoverLetter(coverLetterResponse);
      } else {
          setError(prev => prev ? `${prev} And failed to generate cover letter.` : 'Failed to generate cover letter.');
      }
      
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [userInfo, experience, education, skills, jobDescription]);

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column: Forms */}
          <div className="flex flex-col gap-8">
            <InfoForm userInfo={userInfo} setUserInfo={setUserInfo} />
            <ExperienceForm experience={experience} setExperience={setExperience} />
            <EducationForm education={education} setEducation={setEducation} />
            <SkillsForm skills={skills} setSkills={setSkills} />
            <JobDescriptionForm jobDescription={jobDescription} setJobDescription={setJobDescription} />
            
            <div className="mt-4">
              <button
                onClick={handleGenerate}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generating...
                  </>
                ) : (
                  <>
                    <SparklesIcon className="w-6 h-6" />
                    Generate AI Resume & Cover Letter
                  </>
                )}
              </button>
              {error && <p className="text-red-500 mt-4 text-center">{error}</p>}
            </div>
          </div>

          {/* Right Column: Generated Content */}
          <div className="sticky top-8 self-start">
             <GeneratedContent
                resume={generatedResume}
                coverLetter={generatedCoverLetter}
                isLoading={isLoading}
                userName={userInfo.name}
              />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
