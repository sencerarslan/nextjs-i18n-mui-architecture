import Button, { ButtonProps } from "@mui/material/Button";
import { Meta, StoryObj } from "@storybook/nextjs";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";

const meta: Meta<ButtonProps> = {
  title: "Components/Atoms/Button",
  component: Button,
  argTypes: {
    variant: {
      control: { type: "radio" },
      options: ["text", "outlined", "contained"],
    },
    color: {
      control: { type: "select" },
      options: [
        "inherit",
        "primary",
        "secondary",
        "error",
        "info",
        "success",
        "warning",
      ],
    },
    size: {
      control: { type: "radio" },
      options: ["small", "medium", "large"],
    },
    disabled: { control: "boolean" },
    disableElevation: { control: "boolean" },
    fullWidth: { control: "boolean" },
    startIcon: { control: "boolean" },
    endIcon: { control: "boolean" },
  },
};
export default meta;

type Story = StoryObj<ButtonProps & { startIcon?: boolean; endIcon?: boolean }>;

export const Default: Story = {
  name: "Button",
  args: {
    variant: "contained",
    color: "primary",
    size: "medium",
    disabled: false,
    disableElevation: true,
    fullWidth: false,
    children: "Button",
    startIcon: false,
    endIcon: false,
  },
  render: (args) => {
    const iconStart = args.startIcon ? <AddIcon /> : undefined;
    const iconEnd = args.endIcon ? <CloseIcon /> : undefined;

    return (
      <Button {...args} startIcon={iconStart} endIcon={iconEnd}>
        {args.children}
      </Button>
    );
  },
};
