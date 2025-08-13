import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex flex-row">
        <Sidebar />
        <div className="flex-1 p-4">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Layout;