
import React from 'react';
import { Education } from '../types';
import Card from './ui/Card';
import Input from './ui/Input';
import Button from './ui/Button';
import { PlusIcon } from './icons/PlusIcon';
import { TrashIcon } from './icons/TrashIcon';

interface EducationFormProps {
  education: Education[];
  setEducation: React.Dispatch<React.SetStateAction<Education[]>>;
}

const EducationForm: React.FC<EducationFormProps> = ({ education, setEducation }) => {
  const handleChange = (id: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEducation(prev => prev.map(edu => (edu.id === id ? { ...edu, [name]: value } : edu)));
  };

  const addEducation = () => {
    setEducation(prev => [...prev, { id: Date.now(), institution: '', degree: '', duration: '' }]);
  };

  const removeEducation = (id: number) => {
    setEducation(prev => prev.filter(edu => edu.id !== id));
  };

  return (
    <Card>
      <h2 className="text-xl font-bold mb-4 text-slate-700">Education</h2>
      {education.map(edu => (
        <div key={edu.id} className="mb-6 p-4 border border-slate-200 rounded-lg relative">
           {education.length > 1 && (
            <button onClick={() => removeEducation(edu.id)} className="absolute top-2 right-2 text-slate-400 hover:text-red-500">
                <TrashIcon className="w-5 h-5" />
            </button>
           )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Institution" name="institution" value={edu.institution} onChange={e => handleChange(edu.id, e)} placeholder="e.g., University of Technology" />
            <Input label="Degree / Major" name="degree" value={edu.degree} onChange={e => handleChange(edu.id, e)} placeholder="e.g., B.S. in Computer Science" />
            <Input label="Duration" name="duration" value={edu.duration} onChange={e => handleChange(edu.id, e)} placeholder="e.g., Aug 2016 - May 2020" className="md:col-span-2" />
          </div>
        </div>
      ))}
      <Button onClick={addEducation} variant="secondary" className="w-full flex items-center justify-center gap-2">
        <PlusIcon className="w-5 h-5" />
        Add Education
      </Button>
    </Card>
  );
};

export default EducationForm;
