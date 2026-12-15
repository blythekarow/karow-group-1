import { useEffect } from "react";

// The Commercialization Institute launched December 2026; its site lives on Kit.
const Institute = () => {
  useEffect(() => {
    window.location.replace("https://commercializationinstitute.kit.com");
  }, []);

  return null;
};

export default Institute;
