interface ShellProps {
  children: React.ReactNode;
  className?: string;
}

export function Shell({ children, className = "" }: ShellProps) {
  return <div className={`mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-12 ${className}`}>{children}</div>;
}
