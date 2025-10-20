import { Components, Theme } from "@mui/material/styles";
import MuiAlert from "./Alert";
import MuiButton from "./Button";
import MuiChip from "./Chip";
import MuiSwitch from "./Switch";
import MuiTextField, { MuiFormLabel, MuiOutlinedInput } from "./TextField";
import MuiTooltip from "./Tooltip";

const components: Components<Theme> = {
  MuiButton,
  MuiTextField,
  MuiOutlinedInput,
  MuiFormLabel,
  MuiAlert,
  MuiChip,
  MuiSwitch,
  MuiTooltip,
};

export default components;
