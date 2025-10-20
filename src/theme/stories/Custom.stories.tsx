import { Box, Stack, Typography, useTheme } from '@mui/material';
import { ArgTypes, Meta } from '@storybook/nextjs';

const meta: Meta<ArgTypes> = {
  title: 'Tokens',
};

export default meta;

const PreviewBox = ({ label, style }: { label: any; style: React.CSSProperties }) => (
  <Box
    style={style}
    sx={{
      width: 100,
      height: 100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      p: 2,
      border: 'solid 1px var(--mui-palette-colors-neutrals-30)',
      color: 'var(--mui-palette-colors-neutrals-1200)',
      textAlign: 'center',
      fontSize: 12,
    }}
  >
    {label}
  </Box>
);

const CustomStory = () => {
  const theme = useTheme();
  const { radius, shadow } = theme.custom ?? {};

  const renderGroup = (
    title: string,
    values?: Record<string, number | string>,

    styleMapper?: (value: any) => React.CSSProperties,
  ) => {
    if (!values) return null;

    return (
      <Box sx={{ mb: 4 }}>
        <Typography variant='subtitle1' sx={{ mb: 1 }}>
          {title.toUpperCase()}
        </Typography>
        <Stack direction='row' flexWrap='wrap' gap={1}>
          {Object.entries(values).map(([key, value]: any) => (
            <PreviewBox
              key={key}
              label={
                <Box sx={{ textAlign: 'center' }}>
                  <Typography component={'div'} variant='subtitle1'>
                    {key}
                  </Typography>
                  <Typography variant='body2'>{value}</Typography>
                </Box>
              }
              style={styleMapper?.(value) ?? {}}
            />
          ))}
        </Stack>
      </Box>
    );
  };

  return (
    <Box sx={{ p: 2 }}>
      {renderGroup('Radius', radius, (value) => ({ borderRadius: value }))}
      {renderGroup('Shadow', shadow, (value) => ({ boxShadow: value }))}
    </Box>
  );
};

export const Default = {
  name: 'Custom',
  render: () => <CustomStory />,
};
