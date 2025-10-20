import {
  Box,
  ContainerProps,
  Container as MUIContainer,
  Typography,
  useTheme,
} from '@mui/material';
import { ArgTypes, Meta } from '@storybook/nextjs';

const meta: Meta<ArgTypes> = {
  title: 'Tokens/Container',
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

const ContainerStory = () => {
  const theme = useTheme();

  const containerSizes: Array<ContainerProps['maxWidth']> = [
    'xs',
    'sm',
    'md',
    'lg',
    'xl',
    false, // false means 'fixed' in MUI terminology
  ];

  // Breakpoint değerlerini temadan al
  const containerWidths = Object.fromEntries(
    Object.entries(theme.breakpoints.values).map(([key, value]) => [key, `${value}px`]),
  ) as Record<string, string>;

  containerWidths['fixed'] = '100%';

  const renderGroup = (label: string, value: ContainerProps['maxWidth']) => {
    const widthLabel = containerWidths[value?.toString() || 'fixed'];

    return (
      <Box sx={{ mb: 4 }}>
        <Typography variant='subtitle1' sx={{ mb: 1 }}>
          Container {widthLabel ? label?.toUpperCase() : 'Fixed'}
          {label !== 'lg' || ' (Default)'}
        </Typography>
        <MUIContainer
          maxWidth={value}
          fixed={value === false}
          sx={{
            backgroundColor: 'var(--mui-palette-colors-neutrals-30)',
            height: 80,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--mui-palette-colors-neutrals-1200)',
            border: '1px dashed var(--mui-palette-colors-neutrals-300)',
          }}
        >
          {widthLabel ? value?.toString() : 'Fixed'} – {widthLabel || '100%'}
        </MUIContainer>
      </Box>
    );
  };

  return (
    <Box sx={{ p: 2 }}>
      {containerSizes.map((size) => renderGroup(size?.toString() || '', size))}
    </Box>
  );
};

export const Default = {
  name: 'Container',
  render: () => <ContainerStory />,
};
