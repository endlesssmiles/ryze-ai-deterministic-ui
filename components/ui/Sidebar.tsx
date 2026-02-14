export default function Sidebar({ children }: { children?: React.ReactNode }) {
  return (
    <div className="w-64 h-full border-r p-4 bg-gray-50">
      {children}
    </div>
  );
}
