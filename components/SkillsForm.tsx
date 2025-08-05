
import React from 'react';
import { Skills } from '../types';
import Card from './ui/Card';
import Textarea from './ui/Textarea';

interface SkillsFormProps {
  skills: Skills;
  setSkills: React.Dispatch<React.SetStateAction<Skills>>;
}

const SkillsForm: React.FC<SkillsFormProps> = ({ skills, setSkills }) => {
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setSkills(prev => ({ ...prev, [name]: value }));
  };

  return (
    <Card>
      <h2 className="text-xl font-bold mb-4 text-slate-700">Skills</h2>
      <div className="grid grid-cols-1 gap-4">
        <Textarea
          label="Technical Skills"
          name="technical"
          value={skills.technical}
          onChange={handleChange}
          placeholder="e.g., JavaScript, React, Node.js, Python, SQL"
          rows={3}
          helpText="Comma-separated list of your technical skills."
        />
        <Textarea
          label="Soft Skills"
          name="soft"
          value={skills.soft}
          onChange={handleChange}
          placeholder="e.g., Communication, Teamwork, Problem Solving, Agile"
          rows={3}
          helpText="Comma-separated list of your soft skills."
        />
      </div>
    </Card>
  );
};

export default SkillsForm;
