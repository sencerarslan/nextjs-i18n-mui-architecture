'use client';

import { useLanguage } from '@/hooks/useLanguage';
import CloseIcon from '@mui/icons-material/Close';
import MenuIcon from '@mui/icons-material/Menu';
import {
  Button,
  Divider,
  Drawer,
  IconButton,
  MenuItem,
  Select,
  SelectChangeEvent,
  Typography,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { StyledDrawer, StyledHeader, StyledRoot, StyledToolbar } from './index.styles';

export default function Header() {
  const { locale, locales, changeLanguage } = useLanguage();
  const pathname = usePathname();
  const t = useTranslations('component.header');
  const [open, setOpen] = useState(false);

  const navItems = [
    { label: t('nav.home'), href: '/' },
    { label: t('nav.about'), href: '/about' },
    { label: t('nav.contact'), href: '/contact' },
  ];

  const handleDrawerToggle = () => setOpen((prev) => !prev);
  const handleChange = (event: SelectChangeEvent) =>
    changeLanguage(event.target.value as (typeof locales)[number]);

  return (
    <StyledHeader position="sticky">
      <StyledToolbar>
        <StyledRoot>
          <Link href="/" className="logo" passHref>
            <Typography variant="h6">LOGO</Typography>
          </Link>

          <nav className="nav">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Button
                  key={item.href}
                  href={item.href}
                  color="inherit"
                  className={`nav-item ${isActive ? 'active' : ''}`}
                >
                  {item.label}
                </Button>
              );
            })}
          </nav>

          <div className="right">
            <Select
              value={locale}
              onChange={handleChange}
              size="small"
              variant="outlined"
              className="lang-select"
            >
              {locales.map((lng) => (
                <MenuItem key={lng} value={lng}>
                  {t(`language.options.${lng}`)}
                </MenuItem>
              ))}
            </Select>

            <IconButton className="menu-btn" onClick={handleDrawerToggle}>
              <MenuIcon />
            </IconButton>
          </div>
        </StyledRoot>
      </StyledToolbar>

      <Drawer
        anchor="right"
        open={open}
        onClose={handleDrawerToggle}
        PaperProps={{ sx: { backgroundColor: '#0d1117', width: 280 } }}
      >
        <StyledDrawer>
          <div className="drawer-header">
            <Typography variant="h6" fontWeight={600}>
              LOGO
            </Typography>
            <IconButton onClick={handleDrawerToggle} className="drawer-close">
              <CloseIcon />
            </IconButton>
          </div>

          <Divider className="drawer-divider" />

          <div className="drawer-content">
            <nav className="drawer-nav">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Button
                    key={item.href}
                    href={item.href}
                    color="inherit"
                    className={`drawer-link ${isActive ? 'active' : ''}`}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </nav>

            <Divider className="drawer-divider" />

            <Select
              value={locale}
              onChange={handleChange}
              size="small"
              variant="outlined"
              fullWidth
              className="drawer-lang"
              MenuProps={{
                PaperProps: { className: 'drawer-lang-menu' },
                disableScrollLock: true,
              }}
            >
              {locales.map((lng) => (
                <MenuItem key={lng} value={lng}>
                  {t(`language.options.${lng}`)}
                </MenuItem>
              ))}
            </Select>
          </div>
        </StyledDrawer>
      </Drawer>
    </StyledHeader>
  );
}
