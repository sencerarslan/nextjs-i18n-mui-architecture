import { Box, Typography, Divider, Stack, Button } from "@mui/material";
import { Meta, StoryObj } from "@storybook/nextjs";

const meta: Meta = {
  title: "Welcome",
  parameters: {
    layout: "centered",
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  name: "Welcome",
  render: () => {
    return (
      <Box
        sx={{
          textAlign: "center",
          maxWidth: 520,
          px: 4,
          py: 6,
          borderRadius: 3,
          bgcolor: "background.paper",
          boxShadow: 2,
        }}
      >
        <Typography variant="h4" fontWeight={600} gutterBottom>
          Welcome to Your Storybook 👋
        </Typography>

        <Typography variant="subtitle1" color="text.secondary" gutterBottom>
          This is the starting page of your Storybook setup.
        </Typography>

        <Divider sx={{ my: 3 }} />

        <Stack spacing={1.2}>
          <Typography variant="body1">
            🚀 Explore the components from the left panel.
          </Typography>
          <Typography variant="body1">
            🧱 Each story demonstrates design and behavior of UI elements.
          </Typography>
          <Typography variant="body1">
            🎨 Modify props interactively using the <b>Controls</b> tab.
          </Typography>
        </Stack>

        <Divider sx={{ my: 3 }} />

        <Button
          variant="contained"
          color="primary"
          onClick={() =>
            window.open(
              "https://storybook.js.org/docs/react/get-started/whats-a-story",
              "_blank"
            )
          }
        >
          Learn more about Storybook
        </Button>

        <Typography
          variant="caption"
          color="text.disabled"
          sx={{ display: "block", mt: 3 }}
        >
          Built with Next.js & MUI — powered by Storybook
        </Typography>
      </Box>
    );
  },
};
