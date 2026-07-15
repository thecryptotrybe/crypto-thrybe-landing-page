import "./tailwind.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen overflow-x-clip bg-black">{children}</div>;
}
