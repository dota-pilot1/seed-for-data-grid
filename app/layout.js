export const metadata = {
  title: 'Seed React Data Grid',
  description: 'Next.js app scaffold',
};

import './globals.css';
import 'react-data-grid/lib/styles.css';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
