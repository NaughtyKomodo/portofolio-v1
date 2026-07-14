import Link from "next/link";
import { footerContent, siteConfig } from "@/data/portfolio-data";

export function Footer() {
  return (
    <footer className="pt-[clamp(4rem,12vw,8rem)] pb-12 bg-[#111111] text-[#f4f4f0]">
      <div className="container-fluid">
        <div className="grid md:grid-cols-2 gap-16 mb-24">
          <div>
            <h2 className="text-[clamp(1.5rem,4vw,2.5rem)] font-medium serif-font mb-8 tracking-tight">
              {footerContent.title}
            </h2>
            <p className="text-gray-400 font-light max-w-sm text-lg">
              {footerContent.description}
            </p>
          </div>
          <div className="flex flex-col md:items-end md:justify-end">
            <div className="text-left md:text-right">
              <p className="text-gray-500 text-[11px] mb-4 uppercase tracking-[0.3em] font-bold">
                {siteConfig.labels.letsConnect}
              </p>
              <a 
                href={`mailto:${footerContent.email}`}
                className="text-[clamp(1.5rem,4vw,3rem)] font-light hover:text-white transition-colors block mb-4 border-b border-gray-800 pb-2"
              >
                {footerContent.email}
              </a>
              <p className="text-gray-500 font-light italic serif-font text-lg">
                {footerContent.location}
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 text-[11px] text-gray-500 uppercase tracking-widest font-bold">
          <p>© {footerContent.year} {siteConfig.metadata.author}. - Made with ❤️ & precision</p>
          <div className="flex space-x-10 mt-6 md:mt-0">
            {footerContent.socials.map((social) => (
              <a 
                key={social.label} 
                href={social.href} 
                className="hover:text-white transition-colors"
                target="_blank"
                rel="noreferrer"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
