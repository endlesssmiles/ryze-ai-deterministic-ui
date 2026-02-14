type NavbarProps = {
  title?: string;
};

export default function Navbar({ title = "Navigation" }: NavbarProps) {
  return (
    <div className="w-full border-b px-4 py-2 bg-white font-semibold">
      {title}
    </div>
  );
}
