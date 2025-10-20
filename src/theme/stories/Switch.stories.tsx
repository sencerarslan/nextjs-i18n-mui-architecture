import { Switch } from "@mui/material";
import { Meta, StoryObj } from "@storybook/nextjs";

const meta: Meta<typeof Switch> = {
  title: "Components/Atoms/Switch",
  component: Switch,
  argTypes: {
    defaultChecked: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
    size: {
      control: { type: "radio" },
      options: ["small", "medium"],
    },
    color: {
      control: { type: "select" },
      options: [
        "default",
        "primary",
        "secondary",
        "error",
        "info",
        "success",
        "warning",
      ],
    },
  },
};

export default meta;

type Story = StoryObj<typeof Switch>;

export const Default: Story = {
  name: "Switch",
  args: {
    defaultChecked: true,
    disabled: false,
    size: "medium",
    color: "primary",
  },
  render: (args) => {
    const { ...props } = args;

    return (
      <>
        <div>
          {/* <Typography variant="subtitle1">Default</Typography> */}
          <Switch {...props} />
        </div>
      </>
    );
  },
};
