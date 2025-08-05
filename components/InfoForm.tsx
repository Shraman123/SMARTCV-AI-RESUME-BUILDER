
import React from 'react';
import { UserInfo } from '../types';
import Card from './ui/Card';
import Input from './ui/Input';

interface InfoFormProps {
  userInfo: UserInfo;
  setUserInfo: React.Dispatch<React.SetStateAction<UserInfo>>;
}

const InfoForm: React.FC<InfoFormProps> = ({ userInfo, setUserInfo }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUserInfo(prev => ({ ...prev, [name]: value }));
  };

  return (
    <Card>
      <h2 className="text-xl font-bold mb-4 text-slate-700">Personal Information</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="Full Name" name="name" value={userInfo.name} onChange={handleChange} placeholder="e.g., Jane Doe" />
        <Input label="Email" name="email" type="email" value={userInfo.email} onChange={handleChange} placeholder="e.g., jane.doe@email.com" />
        <Input label="Phone Number" name="phone" value={userInfo.phone} onChange={handleChange} placeholder="e.g., (123) 456-7890" />
        <Input label="Address" name="address" value={userInfo.address} onChange={handleChange} placeholder="e.g., City, State" />
        <Input label="LinkedIn Profile URL" name="linkedin" value={userInfo.linkedin} onChange={handleChange} placeholder="e.g., linkedin.com/in/janedoe" className="md:col-span-2" />
      </div>
    </Card>
  );
};

export default InfoForm;
