import Nav from "../Navigation/Nav";
import type { LayoutProps } from "../../types";

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Nav />
      <main className="flex-grow flex items-center justify-center p-4">
        {children}
      </main>
    </div>
  );
};

export default Layout;
