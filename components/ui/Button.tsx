type ButtonProps = {
  label?: string;
  onClick?: () => void;
};

export default function Button({ label = "Button", onClick }: ButtonProps) {
  return (
    <button 
      className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800 transition"
      onClick={onClick}
    >
      {label}
    </button>
  );
}
