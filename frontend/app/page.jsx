import Sidebar from "../components/Sidebar";

export default function Home() {
  return (
    <div className="h-full md:hidden mobile-slide-in-left">
      <Sidebar />
    </div>
  );
}
