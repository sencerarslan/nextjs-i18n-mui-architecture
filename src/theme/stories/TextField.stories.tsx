import { TextField } from "@mui/material";
import { ArgTypes, Meta, StoryObj } from "@storybook/nextjs";
import AddIcon from "@mui/icons-material/Add";

const meta: Meta<ArgTypes> = {
  title: "Components/Molecules/TextField",
  component: TextField,
  argTypes: {
    variant: {
      control: { type: "radio" },
      options: ["outlined", "filled", "standard"],
    },
    label: { control: "text" },
    placeholder: { control: "text" },
    helperText: { control: "text" },
    size: {
      control: { type: "radio" },
      options: ["small", "medium"],
    },
    multiline: { control: "boolean" },
    fullWidth: { control: "boolean" },
    disabled: { control: "boolean" },
    error: { control: "boolean" },
    required: { control: "boolean" },
    startAdornment: {
      name: "startIcon",
      control: "boolean",
      defaultValue: false,
    },
    endAdornment: {
      name: "endIcon",
      control: "boolean",
      defaultValue: false,
    },
  },
};

export default meta;

type Story = StoryObj<ArgTypes>;

export const Default: Story = {
  name: "TextField",
  args: {
    variant: "outlined",
    label: "Label",
    placeholder: "",
    helperText: "",
    size: "medium",
    multiline: false,
    fullWidth: false,
    disabled: false,
    error: false,
    required: false,
    startAdornment: false,
    endAdornment: false,
  },
  render: (args: ArgTypes) => (
    <TextField
      {...args}
      slotProps={{
        input: {
          startAdornment: args.startAdornment ? <AddIcon /> : undefined,
          endAdornment: args.endAdornment ? <AddIcon /> : undefined,
        },
      }}
    />
  ),
};
