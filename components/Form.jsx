'use client';

import { useState } from 'react';
import InputField from './InputField';
import Button from './Button';

export default function Form({ onSubmit }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name, email });
  };

  return (
    <form aria-label="user-form" onSubmit={handleSubmit} className="flex flex-col gap-4 p-4 border rounded max-w-sm">
      <InputField
        label="Name"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        data-testid="name-input"
      />
      <InputField
        label="Email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        data-testid="email-input"
      />
      <Button type="submit">Submit</Button>
      <div data-testid="form-preview">
        Preview: {name} - {email}
      </div>
    </form>
  );
}
