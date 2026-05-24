import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasConsented = localStorage.getItem("bijit-kakati-cookie-consent");
    if (!hasConsented) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("bijit-kakati-cookie-consent", "true");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-[#1A1A1A] border-t border-gray-800 text-white p-4 z-50 shadow-[0_-4px_6px_rgba(0,0,0,0.1)]">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-300 text-center sm:text-left flex-1">
          This website may use cookies to improve browsing and basic site experience. By clicking "Accept", you consent to cookie use.
        </p>
        <div className="flex gap-4 shrink-0">
          <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white" onClick={() => setIsVisible(false)}>
            Reject
          </Button>
          <Button className="bg-primary hover:bg-primary/90 text-white font-bold" onClick={handleAccept}>
            Accept
          </Button>
        </div>
      </div>
    </div>
  );
}
