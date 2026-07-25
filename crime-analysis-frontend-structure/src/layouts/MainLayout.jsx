import Sidebar from "../components/common/Sidebar";
import Navbar from "../components/common/Navbar";

function MainLayout({ children }) {
  return (
    <div className="flex min-h-screen" style={{ background: "#080E1A" }}>
      <Sidebar />
      <div className="flex-1 overflow-hidden">
        <Navbar />
        <div className="p-8">
          {children}
        </div>
      </div>
    </div>
  );
}

export default MainLayout;
