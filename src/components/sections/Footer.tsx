import React from "react";

export default function Footer() {
  return (
    <footer className="section pb-10 pt-4">
      <div className="flex flex-col justify-between gap-3 border-t border-[#efe9dd]/10 pt-6 sm:flex-row">
        <p className="label">© {new Date().getFullYear()} Suraj Mishra</p>
        <p className="label">Delhi → Gurugram → wherever the data is</p>
        <p className="label">Next.js · Three.js · Tailwind</p>
      </div>
    </footer>
  );
}
