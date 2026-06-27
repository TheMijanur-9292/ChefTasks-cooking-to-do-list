import "./globals.css";

export const metadata = {
  title: "ChefTasks — Premium Cooking To-Do List & Prep Assistant",
  description: "Organize your recipes, track ingredient prep (mise en place), scale portions, and manage multiple cooking timers simultaneously. Persisted in your browser.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body>{children}</body>
    </html>
  );
}
