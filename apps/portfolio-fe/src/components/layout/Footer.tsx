/* ===================================================================
   ABID FOOTER
   Server component — static footer with CTA, contact, and watermark.
   =================================================================== */

export default function AbidFooter() {
  return (
    <footer
      className="py-20 px-6 md:px-24 relative overflow-hidden"
      style={{ background: "var(--footer-red)", color: "var(--footer-text)" }}
    >
      <div className="relative z-10 max-w-5xl">
        <h3 className="text-3xl md:text-5xl font-extrabold heading-abid footer-cta mb-8 italic">
          Let&apos;s <br />
          <span className="abid-yellow">Collaborate.</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Contact column */}
          <div className="flex flex-col gap-4">
            <span className="text-sm uppercase tracking-widest opacity-40">
              Contact
            </span>
            <a
              href="mailto:abid.faiz2003@gmail.com"
              className="font-extrabold text-lg border-b border-white/20 pb-2 hover:abid-yellow transition-all"
            >
              abid.faiz2003@gmail.com
            </a>
            <div className="font-mono text-base opacity-70 mt-1">
              LinkedIn: linkedin.com/in/your-profile
            </div>
            <div className="font-mono text-base opacity-70">
              Phone: +62 823-3867-0766
            </div>
          </div>

          {/* Availability column */}
          <div className="flex flex-col gap-4">
            <span className="text-[10px] uppercase tracking-widest opacity-40">
              Availability
            </span>
            <div className="bg-[#f2c94c] text-black p-4 border-2 border-white font-black text-xs uppercase -rotate-12 inline-block">
              Open to opportunities
            </div>
          </div>
        </div>
      </div>

      {/* Watermark */}
      <div className="absolute -bottom-6 -right-6 font-black opacity-[0.04] uppercase pointer-events-none heading-abid watermark">
        Abid Faiz
      </div>
    </footer>
  );
}
