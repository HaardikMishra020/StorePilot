import { useState, useEffect } from "react";
import { getBrandHex } from "./colors";

export function useBrandColors(shades: { [key: string]: string }) {
  const [colors, setColors] = useState<Record<string, string>>({});

  useEffect(() => {
    const fetchColors = () => {
      const newColors: Record<string, string> = {};
      let allFound = true;
      for (const key in shades) {
        const hex = getBrandHex(shades[key]);
        if (hex) {
          newColors[key] = hex;
        } else {
          allFound = false;
        }
      }

      if (allFound) {
        setColors(newColors);
      } else {
        // Retry after a short delay if colors are not found yet
        setTimeout(fetchColors, 100);
      }
    };

    fetchColors();
  }, [shades]);

  return colors;
}
