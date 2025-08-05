
import React, { useState } from 'react';
import { GeneratedResume, GeneratedCoverLetter } from '../types';
import Card from './ui/Card';
import { DownloadIcon } from './icons/DownloadIcon';
import { ClipboardIcon } from './icons/ClipboardIcon';

interface GeneratedContentProps {
  resume: GeneratedResume | null;
  coverLetter: GeneratedCoverLetter | null;
  isLoading: boolean;
  userName: string;
}

type ActiveTab = 'resume' | 'coverLetter';

const GeneratedContent: React.FC<GeneratedContentProps> = ({ resume, coverLetter, isLoading, userName }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('resume');
  const [copied, setCopied] = useState(false);

  const handlePrint = () => {
    window.print();
  };
  
  const handleCopyToClipboard = (content: string) => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getResumeAsText = (): string => {
      if (!resume) return '';
      let text = ``;
      text += `${userName}\n\n`;
      text += `SUMMARY\n${resume.summary}\n\n`;
      text += `EXPERIENCE\n`;
      resume.experience.forEach(exp => {
          text += `${exp.role} | ${exp.company} | ${exp.duration}\n`;
          exp.points.forEach(point => text += `- ${point}\n`);
          text += '\n';
      });
      text += `EDUCATION\n`;
      resume.education.forEach(edu => {
          text += `${edu.degree} | ${edu.institution} | ${edu.duration}\n`;
      });
      text += `\nSKILLS\n`;
      text += `Technical: ${resume.skills.technical.join(', ')}\n`;
      text += `Soft: ${resume.skills.soft.join(', ')}\n`;
      return text;
  }
  
  const getCoverLetterAsText = (): string => {
      return coverLetter?.letter || '';
  }

  const renderInitialState = () => (
    <div className="text-center p-10">
      <svg className="mx-auto h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
      <h3 className="mt-2 text-lg font-medium text-slate-800">No content generated yet</h3>
      <p className="mt-1 text-sm text-slate-500">Fill out your details and the job description, then click "Generate" to see the magic happen.</p>
    </div>
  );

  const renderLoadingState = () => (
    <div className="flex items-center justify-center p-10">
      <div className="flex flex-col items-center gap-4">
        <svg className="animate-spin h-10 w-10 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="text-slate-600 font-medium">The AI is crafting your documents...</p>
      </div>
    </div>
  );

  const renderResume = () => {
    if (!resume) return <div className="p-6 text-slate-500">Resume content is not available.</div>;
    return (
      <div id="print-area" className="p-6 space-y-6 text-sm text-slate-700">
        <div className="text-center border-b pb-4">
          <h2 className="text-3xl font-bold text-slate-800">{userName}</h2>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-indigo-700 border-b-2 border-indigo-200 pb-1 mb-2">PROFESSIONAL SUMMARY</h3>
          <p className="text-slate-600 leading-relaxed">{resume.summary}</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-indigo-700 border-b-2 border-indigo-200 pb-1 mb-2">WORK EXPERIENCE</h3>
          {resume.experience.map((exp, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between items-baseline">
                <h4 className="text-md font-bold text-slate-800">{exp.role}</h4>
                <p className="text-xs font-medium text-slate-500">{exp.duration}</p>
              </div>
              <p className="text-md font-semibold text-slate-600 italic">{exp.company}</p>
              <ul className="mt-2 list-disc list-inside space-y-1 text-slate-600">
                {exp.points.map((point, i) => <li key={i}>{point}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-indigo-700 border-b-2 border-indigo-200 pb-1 mb-2">EDUCATION</h3>
          {resume.education.map((edu, index) => (
            <div key={index} className="flex justify-between items-baseline">
              <div>
                <h4 className="text-md font-bold text-slate-800">{edu.institution}</h4>
                <p className="text-slate-600">{edu.degree}</p>
              </div>
              <p className="text-xs font-medium text-slate-500">{edu.duration}</p>
            </div>
          ))}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-indigo-700 border-b-2 border-indigo-200 pb-1 mb-2">SKILLS</h3>
          <div className="flex gap-8">
            <div>
                <h4 className="text-md font-bold text-slate-800">Technical</h4>
                <p className="text-slate-600">{resume.skills.technical.join(', ')}</p>
            </div>
             <div>
                <h4 className="text-md font-bold text-slate-800">Soft</h4>
                <p className="text-slate-600">{resume.skills.soft.join(', ')}</p>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  const renderCoverLetter = () => {
    if (!coverLetter) return <div className="p-6 text-slate-500">Cover letter content is not available.</div>;
    return (
        <div className="p-6 space-y-4 text-sm text-slate-700 leading-relaxed">
            {coverLetter.letter.split('\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
            ))}
        </div>
    );
  };

  return (
    <Card className="min-h-[600px] flex flex-col">
      {isLoading ? renderLoadingState() : (!resume && !coverLetter) ? renderInitialState() : (
        <>
          <div className="flex border-b border-slate-200 no-print">
            <button
              onClick={() => setActiveTab('resume')}
              className={`py-3 px-6 font-semibold text-sm transition-colors duration-200 ${activeTab === 'resume' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-slate-500 hover:bg-slate-100'}`}
            >
              AI-Generated Resume
            </button>
            <button
              onClick={() => setActiveTab('coverLetter')}
              className={`py-3 px-6 font-semibold text-sm transition-colors duration-200 ${activeTab === 'coverLetter' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-slate-500 hover:bg-slate-100'}`}
            >
              AI-Generated Cover Letter
            </button>
            <div className="flex-grow"></div>
            <div className="flex items-center gap-2 pr-4">
               <button onClick={() => handleCopyToClipboard(activeTab === 'resume' ? getResumeAsText() : getCoverLetterAsText())} className="p-2 text-slate-500 hover:bg-slate-200 rounded-md transition-colors">
                 {copied ? <span className="text-xs text-indigo-600">Copied!</span> : <ClipboardIcon className="w-5 h-5"/>}
               </button>
               <button onClick={handlePrint} className="p-2 text-slate-500 hover:bg-slate-200 rounded-md transition-colors" title="Print or Save as PDF">
                 <DownloadIcon className="w-5 h-5"/>
               </button>
            </div>
          </div>
          <div className="flex-grow">
            {activeTab === 'resume' ? renderResume() : renderCoverLetter()}
          </div>
        </>
      )}
    </Card>
  );
};

export default GeneratedContent;
