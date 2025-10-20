import { Box, Stack, Typography, useTheme } from '@mui/material';
import { Meta } from '@storybook/nextjs';

// Meta bilgisi
export default {
  title: 'Tokens/Palette',
} as Meta;

function rgbToHex(rgb: string): string {
  const result = rgb.match(/\d+(\.\d+)?/g);
  if (!result || result.length < 3) return rgb;

  const [r, g, b]: any = result;
  const toHex = (n: number) => Math.round(Number(n)).toString(16).padStart(2, '0');

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

const ColorBox = ({ name, color }: { name: string; color: string }) => (
  <Box
    sx={{
      width: '150px',
      height: '150px',
      bgcolor: color,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      color: '#fff',
      fontSize: 24,
      border: '0.5px solid #ccc',
      textAlign: 'center',
      textShadow: '1px 1px 0.5px #ccc',
    }}
  >
    <Typography variant='caption' sx={{ fontSize: 16, lineHeight: 1, mb: '10px' }}>
      {name}
    </Typography>
    <Typography variant='caption' sx={{ fontSize: 12, lineHeight: 1 }}>
      {color}
    </Typography>
  </Box>
);

export const CustomColors = () => {
  const theme = useTheme();
  const palette = theme.palette;

  const renderColorGroup = (sectionName: string, section?: any) => {
    if (!section)
      return (
        <Box key={sectionName} sx={{ mb: 2 }}>
          <Typography variant='h6' sx={{ mb: 1 }}>
            {sectionName.toUpperCase()}
          </Typography>
        </Box>
      );
    const excludedKeys = ['contrastText', 'onBackground', 'background'];

    const colors = Object.entries(section)
      .filter(([key, value]) => {
        if (typeof value !== 'string') return false;
        if (excludedKeys.includes(key)) return false;
        // Değer rgb() veya # ile başlamıyorsa dahil etme
        if (!(value.startsWith('rgb') || value.startsWith('#'))) return false;
        return true;
      })
      ?.map(([key, value]) => {
        const stringValue = value as string;
        const isRgb = stringValue.startsWith('rgb');
        const hex = isRgb ? rgbToHex(stringValue) : stringValue.toUpperCase();

        return {
          name: key,
          color: hex,
        };
      });

    if (colors.length === 0) return null;

    return (
      <Box key={sectionName} sx={{ mb: 4 }}>
        <Typography variant='subtitle1' sx={{ mb: 1 }}>
          {sectionName.toUpperCase()}
        </Typography>
        <Stack direction='row' flexWrap='wrap' gap={1}>
          {colors.map(({ name, color }) => (
            <ColorBox key={`${sectionName}.${name}`} name={name} color={color} />
          ))}
        </Stack>
      </Box>
    );
  };

  return (
    <Box sx={{ p: 2 }}>
      {renderColorGroup('Custom Colors')}
      {renderColorGroup('blue', palette.colors.blue)}
      {renderColorGroup('green', palette.colors.green)}
      {renderColorGroup('red', palette.colors.red)}
      {renderColorGroup('orange', palette.colors.orange)}
      {renderColorGroup('neutrals', palette.colors.neutrals)}
    </Box>
  );
};

export const SystemColors = () => {
  const theme = useTheme();
  const palette = theme.palette;

  const renderColorGroup = (sectionName: string, section?: any) => {
    if (!section)
      return (
        <Box key={sectionName} sx={{ mb: 2 }}>
          <Typography variant='h6' sx={{ mb: 1 }}>
            {sectionName.toUpperCase()}
          </Typography>
        </Box>
      );
    const excludedKeys = ['contrastText', 'onBackground', 'background'];

    const colors = Object.entries(section)
      .filter(([key, value]) => {
        if (typeof value !== 'string') return false;
        if (excludedKeys.includes(key)) return false;
        // Değer rgb() veya # ile başlamıyorsa dahil etme
        if (!(value.startsWith('rgb') || value.startsWith('#'))) return false;
        return true;
      })
      ?.map(([key, value]) => {
        const stringValue = value as string;
        const isRgb = stringValue.startsWith('rgb');
        const hex = isRgb ? rgbToHex(stringValue) : stringValue.toUpperCase();

        return {
          name: key,
          color: hex,
        };
      });

    if (colors.length === 0) return null;

    return (
      <Box key={sectionName} sx={{ mb: 4 }}>
        <Typography variant='subtitle1' sx={{ mb: 1 }}>
          {sectionName.toUpperCase()}
        </Typography>
        <Stack direction='row' flexWrap='wrap' gap={1}>
          {colors.map(({ name, color }) => (
            <ColorBox key={`${sectionName}.${name}`} name={name} color={color} />
          ))}
        </Stack>
      </Box>
    );
  };

  return (
    <Box sx={{ p: 2 }}>
      {renderColorGroup('System Colors')}
      {renderColorGroup('primary', palette.primary)}
      {renderColorGroup('secondary', palette.secondary)}
      {renderColorGroup('error', palette.error)}
      {renderColorGroup('warning', palette.warning)}
      {renderColorGroup('info', palette.info)}
      {renderColorGroup('success', palette.success)}
      {/* {renderColorGroup("grey", palette.grey)}
      {renderColorGroup("text", palette.text)}
      {renderColorGroup("common", palette.common)} */}
      {/* Tekil renk: divider */}
      {/* {palette.divider && (
        <Box sx={{ mb: 4 }}>
          <Typography variant="subtitle1" sx={{ mb: 1 }}>
            DIVIDER
          </Typography>
          <ColorBox name="divider" color={palette.divider as string} />
        </Box>
      )} */}
    </Box>
  );
};

SystemColors.parameters = {
  docs: {
    description: {
      story: 'Bu bölümde MUI sistem renk paleti görselleştirilmektedir.',
    },
  },
};

CustomColors.parameters = {
  docs: {
    description: {
      story:
        'Bu bölümde `theme.palette.customColors` altında tanımlı özel renkleri görebilirsiniz. Renkler MUI ThemeProvider ile tema üzerinden alınmaktadır.',
    },
  },
  // design: {
  //   type: "figma",
  //   url: "https://www.figma.com/design/5azD3Aklm2qVdzRHOqmI40/MUI-v7-Color-Theme",
  // },
};
