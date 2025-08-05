
import React from 'react';
import { Experience } from '../types';
import Card from './ui/Card';
import Input from './ui/Input';
import Textarea from './ui/Textarea';
import Button from './ui/Button';
import { PlusIcon } from './icons/PlusIcon';
import { TrashIcon } from './icons/TrashIcon';

interface ExperienceFormProps {
  experience: Experience[];
  setExperience: React.Dispatch<React.SetStateAction<Experience[]>>;
}

const ExperienceForm: React.FC<ExperienceFormProps> = ({ experience, setExperience }) => {
  const handleChange = (id: number, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setExperience(prev => prev.map(exp => (exp.id === id ? { ...exp, [name]: value } : exp)));
  };

  const addExperience = () => {
    setExperience(prev => [...prev, { id: Date.now(), role: '', company: '', duration: '', responsibilities: '' }]);
  };

  const removeExperience = (id: number) => {
    setExperience(prev => prev.filter(exp => exp.id !== id));
  };

  return (
    <Card>
      <h2 className="text-xl font-bold mb-4 text-slate-700">Work Experience</h2>
      {experience.map((exp, index) => (
        <div key={exp.id} className="mb-6 p-4 border border-slate-200 rounded-lg relative">
          {experience.length > 1 && (
            <button onClick={() => removeExperience(exp.id)} className="absolute top-2 right-2 text-slate-400 hover:text-red-500">
              <TrashIcon className="w-5 h-5" />
            </button>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Role / Title" name="role" value={exp.role} onChange={e => handleChange(exp.id, e)} placeholder="e.g., Software Engineer" />
            <Input label="Company" name="company" value={exp.company} onChange={e => handleChange(exp.id, e)} placeholder="e.g., Tech Corp" />
            <Input label="Duration" name="duration" value={exp.duration} onChange={e => handleChange(exp.id, e)} placeholder="e.g., Jan 2020 - Present" className="md:col-span-2"/>
            <Textarea
              label="Responsibilities & Achievements"
              name="responsibilities"
              value={exp.responsibilities}
              onChange={e => handleChange(exp.id, e)}
              placeholder="Describe your key responsibilities and accomplishments. Use bullet points for clarity."
              className="md:col-span-2"
              rows={4}
            />
          </div>
        </div>
      ))}
      <Button onClick={addExperience} variant="secondary" className="w-full flex items-center justify-center gap-2">
        <PlusIcon className="w-5 h-5" />
        Add Experience
      </Button>
    </Card>
  );
};

export default ExperienceForm;
