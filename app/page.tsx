import Link from "next/link";

export const metadata = {
  title: "My App Page Title",
};

export default function Page() {
  return (
    <div>
      <h1>Hello App Page</h1>
      <ul>
        <li>
          <Link className="highlight" href="/client-component">
            Page with <strong>Client Component</strong> usage
          </Link>
        </li>
        <li>
          <Link className="highlight" href="/server-component">
            <strong>Server Component only</strong> Sample
          </Link>
        </li>
        <li>
          <Link className="highlight" href="/server-action">
            Page with <strong>Server Action</strong> usage
          </Link>
        </li>
      </ul>
    </div>
  );
}