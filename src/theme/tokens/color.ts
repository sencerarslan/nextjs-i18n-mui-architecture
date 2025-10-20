import { grey } from "@mui/material/colors";
import { PaletteOptions } from "@mui/material/styles";
import { generateColorScale } from "../utils/generateColorScale";

const colorTokens: PaletteOptions = {
  mode: "light",
  common: {
    black: "#000",
    white: "#fff",
  },
  colors: {
    blue: generateColorScale("#5C6BC0"),
    green: generateColorScale("#81C784"),
    red: generateColorScale("#E57373"),
    orange: generateColorScale("#FFB74D"),
    neutrals: generateColorScale("#B0BEC5"),
  },
  primary: {
    main: "#3F51B5",
    ...generateColorScale("#3F51B5"),
    contrastText: "#fff",
  },
  secondary: {
    main: "#F48FB1",
    ...generateColorScale("#F48FB1"),
    contrastText: "#fff",
  },
  error: {
    main: "#F44336",
    contrastText: "#fff",
  },
  warning: {
    main: "#E99D22",
    contrastText: "#fff",
  },
  info: {
    main: "#3267E3",
    contrastText: "#fff",
  },
  success: {
    main: "#43A047",
    contrastText: "#fff",
  },
  text: {
    primary: "#212121",
    secondary: "#757575",
    disabled: "#bdbdbd",
  },
  background: {
    default: "#fafafa",
    paper: "#ffffff",
  },
  divider: grey[300],
};

export default colorTokens;
