import { Components } from "@mui/material/styles";

const MuiButton: Components["MuiButton"] = {
  defaultProps: {
    disableElevation: true,
  },
  styleOverrides: {
    root: {},
  },
};

export default MuiButton;
