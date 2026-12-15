import Nav from "@/components/nav";
import "../styles/globals.css";
import Footer from "@/components/footer";

export const metadata = {
  title: "Code For Community | CGIT Raipur",
  description:
    "Code For Community is a student-led developer community at CGIT Raipur (Chhattisgarh Institute of Technology) dedicated to learning, collaboration, and building impactful technology together.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-primary min-h-screen flex flex-col bg-[#F6F9FF] text-[#0A1A3C] selection:bg-blue-100 selection:text-blue-900">
        <header className="sticky top-0 z-50">
          <Nav />
        </header>
        <div className="flex-1 w-full">{children}</div>
        <footer className="mt-auto">
          <Footer />
        </footer>
      </body>
    </html>
  );
}
