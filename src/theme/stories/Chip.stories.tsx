import { ArgTypes, Meta, StoryObj } from "@storybook/nextjs";
import { Chip, ChipProps, Avatar } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";

const meta: Meta<ArgTypes> = {
  title: "Components/Atoms/Chip",
  component: Chip,
  argTypes: {
    label: { control: "text" },
    variant: {
      control: { type: "radio" },
      options: ["outlined", "filled"],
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
    size: {
      control: { type: "radio" },
      options: ["small", "medium"],
    },
    clickable: { control: "boolean" },
    disabled: { control: "boolean" },
    icon: {
      control: "boolean",
      name: "Show Icon",
    },
    avatar: {
      name: "Show Avatar",
      control: { type: "radio" },
      options: ["none", "letter", "img"],
      defaultValue: "none",
    },
    deletable: {
      control: "boolean",
      name: "Enable Delete",
    },
  },
};

export default meta;

type ExtraArgs = {
  icon?: boolean;
  avatar?: "none" | "letter" | "img";
  deletable?: boolean;
};

type Story = StoryObj<ChipProps & ExtraArgs>;

export const Default: Story = {
  name: "Chip",
  args: {
    label: "Example Chip",
    variant: "filled",
    color: "primary",
    size: "medium",
    clickable: false,
    disabled: false,
    icon: false,
    avatar: "none",
    deletable: false,
  },
  render: (args) => {
    const { icon, avatar, deletable, ...rest } = args;

    const chipIcon = icon && avatar === "none" ? <AddIcon /> : undefined;
    const chipAvatar =
      avatar === "letter" ? (
        <Avatar>A</Avatar>
      ) : avatar === "img" ? (
        <Avatar src="https://mui.com/static/images/avatar/1.jpg" />
      ) : undefined;

    return (
      <Chip
        {...rest}
        icon={chipIcon}
        avatar={chipAvatar}
        onDelete={deletable ? () => alert("Deleted!") : undefined}
        deleteIcon={deletable ? <DeleteIcon /> : undefined}
      />
    );
  },
};
