'use client';

import Button from '../../components/Button';
import Card from '../../components/Card';
import InputField from '../../components/InputField';
import Counter from '../../components/Counter';
import Form from '../../components/Form';
import UserProfile from '../../components/UserProfile';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 p-8 flex flex-col items-center">
      <h1 className="text-4xl font-bold mb-8 text-blue-600">Testing Suite Components</h1>
      
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Level 1 Components */}
        <div className="bg-white p-6 rounded-xl shadow-md space-y-4">
          <h2 className="text-2xl font-semibold border-b pb-2">Level 1: Basic UI</h2>
          
          <div>
            <h3 className="text-lg font-medium mb-2">Button Component</h3>
            <Button onClick={() => alert('Button Clicked!')}>Click Me</Button>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-2">Card Component</h3>
            <Card title="Hello from Card" content="This card is tested for proper rendering!" />
          </div>

          <div>
            <h3 className="text-lg font-medium mb-2">InputField Component</h3>
            <InputField label="Sample Input" placeholder="Type something..." />
          </div>
        </div>

        {/* Level 2 Components */}
        <div className="bg-white p-6 rounded-xl shadow-md space-y-4">
          <h2 className="text-2xl font-semibold border-b pb-2">Level 2: Interaction</h2>
          
          <div>
            <h3 className="text-lg font-medium mb-2">Counter Component</h3>
            <Counter />
          </div>

          <div>
            <h3 className="text-lg font-medium mb-2">Form Component</h3>
            <Form onSubmit={(data) => alert(`Form Submitted!\nName: ${data.name}\nEmail: ${data.email}`)} />
          </div>
        </div>

        {/* Level 3 Components */}
        <div className="bg-white p-6 rounded-xl shadow-md space-y-4 md:col-span-2">
          <h2 className="text-2xl font-semibold border-b pb-2">Level 3: Mocking APIs (Data Fetching)</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <h3 className="text-lg font-medium mb-2">User 1 Profile</h3>
              <UserProfile userId={1} />
            </div>
            <div>
              <h3 className="text-lg font-medium mb-2">User 2 Profile</h3>
              <UserProfile userId={2} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
