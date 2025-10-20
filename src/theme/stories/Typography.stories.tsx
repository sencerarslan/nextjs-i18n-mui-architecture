import Typography from "@mui/material/Typography";
import { Meta, StoryObj } from "@storybook/nextjs";

const meta: Meta<typeof Typography> = {
  title: "Tokens/Typography",
  component: Typography,
  argTypes: {
    fontWeight: {
      control: { type: "select" },
      options: [100, 200, 300, 400, 500, 600, 700, 800, 900],
      defaultValue: 600,
    },
  },
};

export default meta;

type Story = StoryObj<typeof Typography>;

export const Headings: Story = {
  name: "Typography",
  render: (args) => (
    <>
      <Typography variant="h1" fontWeight={args.fontWeight}>
        H1 Typography
      </Typography>
      <Typography variant="h2" fontWeight={args.fontWeight}>
        H2 Typography
      </Typography>
      <Typography variant="h3" fontWeight={args.fontWeight}>
        H3 Typography
      </Typography>
      <Typography variant="h4" fontWeight={args.fontWeight}>
        H4 Typography
      </Typography>
      <Typography variant="h5" fontWeight={args.fontWeight}>
        H5 Typography
      </Typography>
      <Typography variant="h6" fontWeight={args.fontWeight}>
        H6 Typography
      </Typography>
      <Typography variant="subtitle1" fontWeight={args.fontWeight}>
        Subtitle1
      </Typography>
      <Typography variant="subtitle2" fontWeight={args.fontWeight}>
        Subtitle2
      </Typography>
      <Typography variant="body1" fontWeight={args.fontWeight}>
        Body1
      </Typography>
      <Typography variant="body2" fontWeight={args.fontWeight}>
        Body2
      </Typography>
    </>
  ),
};
