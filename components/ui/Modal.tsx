type ModalProps = {
  title?: string;
  children?: React.ReactNode;
};

export default function Modal({ title = "Modal", children }: ModalProps) {
  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center">
      <div className="bg-white p-4 rounded shadow w-96">
        <h2 className="font-bold mb-2">{title}</h2>
        {children}
      </div>
    </div>
  );
}
