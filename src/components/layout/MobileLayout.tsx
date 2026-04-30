import { ReactNode } from "react";

interface MobileLayoutProps {
  children: ReactNode;
  className?: string;
}

const MobileLayout = ({ children, className = "" }: MobileLayoutProps) => {
  return (
    <div className="min-h-screen flex justify-center bg-background">
      <div className={`w-full max-w-[420px] min-h-screen bg-background relative ${className}`}>
        {children}
      </div>
    </div>
  );
};

export default MobileLayout;
