
import React from 'react';
import Card from './ui/Card';
import Textarea from './ui/Textarea';

interface JobDescriptionFormProps {
  jobDescription: string;
  setJobDescription: React.Dispatch<React.SetStateAction<string>>;
}

const JobDescriptionForm: React.FC<JobDescriptionFormProps> = ({ jobDescription, setJobDescription }) => {
  return (
    <Card>
      <h2 className="text-xl font-bold mb-4 text-slate-700">Target Job Description</h2>
      <Textarea
        label="Paste Job Description Here"
        name="jobDescription"
        value={jobDescription}
        onChange={e => setJobDescription(e.target.value)}
        placeholder="Paste the full job description to tailor your resume and cover letter..."
        rows={10}
        helpText="The AI will analyze this to highlight relevant keywords and skills."
        required
      />
    </Card>
  );
};

export default JobDescriptionForm;
