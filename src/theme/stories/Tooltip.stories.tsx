import { Box, Button, Tooltip, TooltipProps } from "@mui/material";
import { Meta, StoryObj } from "@storybook/nextjs";

const meta: Meta<TooltipProps> = {
  title: "Components/Atoms/Tooltip",
  component: Tooltip,
  argTypes: {
    children: { control: false },
    title: {
      control: "text",
      defaultValue: "Tooltip title",
    },
    followCursor: { control: "boolean" },
    arrow: { control: "boolean" },
    placement: {
      control: { type: "select" },
      options: [
        "bottom-end",
        "bottom-start",
        "bottom",
        "left-end",
        "left-start",
        "left",
        "right-end",
        "right-start",
        "right",
        "top-end",
        "top-start",
        "top",
      ],
    },
  },
};

export default meta;

type Story = StoryObj<TooltipProps & { children?: React.ReactNode }>;

export const Default: Story = {
  name: "Tooltip",
  args: {
    title: "Tooltip title",
    arrow: true,
    followCursor: false,
    placement: "top",
    children: <Button>Tooltip</Button>,
  },
  render: (args) => {
    const { children, ...tooltipProps } = args;

    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: 200,
          width: "100%",
        }}
      >
        <Tooltip {...tooltipProps}>{children}</Tooltip>
      </Box>
    );
  },
};
