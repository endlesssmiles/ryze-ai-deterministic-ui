type CardProps = {
  title?: string;
  children?: React.ReactNode;
};

export default function Card({ title = "Card", children }: CardProps) {
  return (
    <div className="border rounded p-4 shadow-sm bg-white">
      {title && <h3 className="font-semibold mb-2">{title}</h3>}
      {children}
    </div>
  );
}
