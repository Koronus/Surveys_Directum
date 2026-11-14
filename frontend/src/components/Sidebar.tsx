import { Box, Drawer, List, ListItem, ListItemButton, ListItemText, Typography } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';

const drawerWidth = 240;

export const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation(); 

  const menuItems = [
    { text: 'Опросы', path: '/surveys' },
    { text: 'Шаблоны', path: '/templates' },
    { text: 'Сотрудники', path: '/employees' },
    { text: 'Результаты', path: '/results' },
    { text: 'Настройки', path: '/settings' },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          backgroundColor: '#F4F5F7',
          borderRight: 'none',
        },
      }}
    >
      <Box sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Directum</Typography>
      </Box>
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              onClick={() => navigate(item.path)}
              sx={{
                backgroundColor: location.pathname === item.path ? '#E5E7EB' : 'transparent',
                '&:hover': { backgroundColor: '#E5E7EB' },
                borderRadius: '4px',
                mx: 2,
                my: 0.5
              }}
            >
              <ListItemText 
                primary={item.text} 
                slotProps={{ primary: { sx: { fontSize: '14px' } } }} 
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
};