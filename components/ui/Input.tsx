export default function Input({ placeholder }: { placeholder?: string }) {
  return (
    <input
      className="border rounded px-3 py-2 w-full"
      placeholder={placeholder}
    />
  );
}
