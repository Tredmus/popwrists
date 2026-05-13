export type Colorway = {
    id: string;
    name: string;
    case: string; // CSS color
    strap: string;
    dial?: string;
  };
  
  export const COLORWAYS: Colorway[] = [
    { id: "black-white", name: "Tuxedo", case: "var(--cw-white)", strap: "var(--cw-black)", dial: "var(--cw-black)" },
    { id: "navy-orange", name: "Game Day", case: "var(--cw-navy)", strap: "var(--cw-navy)", dial: "var(--cw-orange)" },
    { id: "pink-red", name: "Bubblegum", case: "var(--cw-red)", strap: "var(--cw-pink)", dial: "var(--cw-pink)" },
    { id: "yellow-teal", name: "Lagoon", case: "var(--cw-yellow)", strap: "var(--cw-pink)", dial: "var(--cw-teal)" },
    { id: "lightblue-blue", name: "Atlantic", case: "var(--cw-lightblue)", strap: "var(--cw-blue)", dial: "var(--cw-blue)" },
    { id: "white-multi", name: "Confetti", case: "var(--cw-white)", strap: "var(--cw-multi)", dial: "var(--cw-multi)" },
    { id: "yellowgreen-grey", name: "Citrus", case: "var(--cw-yellowgreen)", strap: "var(--cw-grey)", dial: "var(--cw-yellowgreen)" },
    { id: "green-green", name: "Emerald", case: "var(--cw-green)", strap: "var(--cw-green)", dial: "var(--cw-green)" },
  ];