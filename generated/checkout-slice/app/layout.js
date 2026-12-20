import './globals.css';

export const metadata = {
  title: 'Checkout slice dashboard',
  description: 'Dashboard for the Checkout slice'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
