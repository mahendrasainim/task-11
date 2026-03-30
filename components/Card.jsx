export default function Card({ title, content, 'data-testid': testId }) {
  return (
    <div data-testid={testId || 'card'} className="border rounded-lg shadow-sm p-4 bg-white">
      {title && <h2 className="text-xl font-bold mb-2">{title}</h2>}
      <div className="text-gray-700">{content}</div>
    </div>
  );
}
