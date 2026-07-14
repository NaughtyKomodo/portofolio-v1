"use client";

import { useEffect } from "react";

export function Signature() {
  useEffect(() => {
    const ascii = `
    
   █████╗ ██████╗ ██╗██████╗     ███████╗ █████╗ ██╗███████╗    
  ██╔══██╗██╔══██╗██║██╔══██╗    ██╔════╝██╔══██╗██║╚══███╔╝    
  ███████║██████╔╝██║██║  ██║    █████╗  ███████║██║  ███╔╝     
  ██╔══██║██╔══██╗██║██║  ██║    ██╔══╝  ██╔══██║██║ ███╔╝      
  ██║  ██║██████╔╝██║██████╔╝    ██║     ██║  ██║██║███████╗    
  ╚═╝  ╚═╝╚═════╝ ╚═╝╚═════╝     ╚═╝     ╚═╝  ╚═╝╚═╝╚══════╝    
                                                                
  -----------------------------------------
  Built with passion & precision.
    `;
    console.log("%c" + ascii, "color: #e2622e; font-weight: bold; font-family: monospace;");
    console.log("%c👋 Greetings, fellow developer! Thanks for peeking into my code.", "color: #666; font-style: italic;");
  }, []);

  return null;
}
