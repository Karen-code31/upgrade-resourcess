export const metadata = {
  title: "Upgrade Resources — Commercial Mechanical, Staffing Sales & Industrial Ops Recruiting",
  description: "Results, not résumés. We recruit commercial mechanical & building systems pros, staffing sales leaders, and industrial operations managers.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-gray-900">{children}</body>
    </html>
  );
}
