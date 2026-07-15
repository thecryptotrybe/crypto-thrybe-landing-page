import { usePageContext } from "vike-react/usePageContext";

export default function Page() {
  const { is404 } = usePageContext();
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="font-display text-4xl font-bold text-white md:text-5xl">
        {is404 ? "Page Not Found" : "Internal Error"}
      </h1>
      <p className="mt-4 font-body text-muted">
        {is404 ? "This page could not be found." : "Something went wrong."}
      </p>
      <a href="/" className="btn-primary mt-8">
        Back home
      </a>
    </div>
  );
}
