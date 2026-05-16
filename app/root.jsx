import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  Link,
} from "react-router";

import "./app.css";

export function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <Meta />
        <Links />
      </head>

      <body>
        <nav className="navbar">
          <h1>Recipe Gallery</h1>

          <div>
            <Link to="/">Home</Link>
            <Link to="/gallery">Gallery</Link>
          </div>
        </nav>

        <main className="container">
          {children}
        </main>

        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}
