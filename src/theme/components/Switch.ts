import { Components } from "@mui/material/styles";

const MuiSwitch: Components["MuiSwitch"] = {
  styleOverrides: {
    root: {
      padding: 0,
      margin: 8,
    },
    switchBase: {
      padding: 0,
      transitionDuration: "300ms",
      "&.Mui-checked": {
        color: "#fff",
        "& + .MuiSwitch-track": {
          opacity: 1,
          border: 0,
        },
      },
      "&.Mui-disabled .MuiSwitch-thumb": {
        color: "#fff",
      },
      "&.Mui-disabled + .MuiSwitch-track": {
        backgroundColor: "var(--mui-palette-colors-neutrals-30)",
        opacity: 1,
      },
    },
    thumb: {
      boxSizing: "border-box",
    },
    track: {
      borderRadius: 999,
      backgroundColor: "var(--mui-palette-colors-neutrals-100)",
      opacity: 1,
      transition: "background-color 500ms",
    },

    sizeSmall: {
      width: 32,
      height: 16,
      "& .MuiSwitch-thumb": {
        width: 12,
        height: 12,
      },
      "& .MuiSwitch-switchBase": {
        padding: 2,
        "&.Mui-checked": {
          transform: "translateX(16px)",
        },
      },
    },
    sizeMedium: {
      width: 38,
      height: 18,
      "& .MuiSwitch-thumb": {
        width: 14,
        height: 14,
      },
      "& .MuiSwitch-switchBase": {
        padding: 2,
        "&.Mui-checked": {
          transform: "translateX(20px)",
        },
      },
    },
  },
};

export default MuiSwitch;
