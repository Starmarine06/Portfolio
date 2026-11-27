"use client";
import React, { useEffect, useState } from "react";

// Rupees for visitors whose device is on Indian time, US dollars for everyone else.
// Uses the time zone only, so no location lookup or permission prompt.
const Price = ({ inr, usd }: { inr: string; usd: string }) => {
  const [isIndia, setIsIndia] = useState(false);

  useEffect(() => {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    setIsIndia(zone === "Asia/Kolkata" || zone === "Asia/Calcutta");
  }, []);

  return <>From {isIndia ? inr : usd}</>;
};

export default Price;
