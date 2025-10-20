import { Components } from "@mui/material/styles";

const MuiTooltip: Components["MuiTooltip"] = {
  styleOverrides: {
    tooltip: {
      borderRadius: 4,
      backgroundColor: "var(--mui-palette-colors-neutrals-20)",
      color: "var(--mui-palette-colors-neutrals-800)",
    },
    arrow: {
      color: "var(--mui-palette-colors-neutrals-20)",
    },
  },
};

export default MuiTooltip;
