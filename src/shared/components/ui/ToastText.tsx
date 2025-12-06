interface ToastTextProps {
  reaction: string;
  text: string;
}

export function ToastText({ reaction, text }: ToastTextProps) {
  return (
    <div className="flex items-center">
      <span className="font-fira pl-2 text-base font-bold">{reaction}</span>
      <span className="font-source pl-6 text-sm font-semibold">{text}</span>
    </div>
  );
}
