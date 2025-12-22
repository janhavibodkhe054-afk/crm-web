import TopNavbar from "./TopNavbar";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <TopNavbar />

      <div className="p-6">
        {children}
      </div>
    </div>
  );
}
