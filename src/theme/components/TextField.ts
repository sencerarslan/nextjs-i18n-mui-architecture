import { Components } from "@mui/material/styles";

const MuiTextField: Components["MuiTextField"] = {
  styleOverrides: {
    root: {},
  },
};

const MuiOutlinedInput: Components["MuiOutlinedInput"] = {
  styleOverrides: {
    root: {
      "& input:-webkit-autofill": {
        boxShadow: "0 0 0 1000px transparent inset !important",
        WebkitTextFillColor: "#000 !important",
        transition: "background-color 5000s ease-in-out 0s",
      },
      variants: [
        {
          props: {
            size: "small",
          },
          style: {
            height: "44px",
          },
        },
      ],
    },
  },
};

const MuiFormLabel: Components["MuiFormLabel"] = {
  styleOverrides: {
    root: {
      marginBottom: "6px",
    },
  },
};

export default MuiTextField;
export { MuiFormLabel, MuiOutlinedInput };
