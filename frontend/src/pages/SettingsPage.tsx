import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  TextField,
  Switch,
  FormControlLabel,
  Divider,
  Snackbar,
  Alert
} from '@mui/material';

export const SettingsPage = () => {
  const [autoDelete, setAutoDelete] = useState(true);
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const handleSave = () => {
    setOpenSnackbar(true);
  };

  return (
    <>
      {/* Шапка */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" sx={{ mb: 1, fontWeight: 'bold' }}>Настройки системы</Typography>
        <Typography variant="body2" color="text.secondary">Управление интеграциями и политиками безопасности</Typography>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        
        {/* Карточка 1: Интеграции */}
        <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Интеграции</Typography>
          
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>SMTP-сервер (для рассылки писем)</Typography>
            <TextField label="Адрес сервера (например, smtp.directum.ru)" size="small" fullWidth defaultValue="smtp.directum.local" />
            <TextField label="Порт (например, 587)" size="small" sx={{ width: '200px' }} defaultValue="587" />
            
            <Divider sx={{ my: 1 }} />
            
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>Webhook (для приема событий от 1С)</Typography>
            <TextField label="Секретный токен" size="small" fullWidth type="password" defaultValue="super-secret-token" />
            <Typography variant="body2" color="text.secondary">
              URL для получения событий: <code>https://survey.directum.local/api/webhooks/hr-system</code>
            </Typography>
          </Box>
        </Paper>

        {/* Карточка 2: Безопасность и 152-ФЗ */}
        <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Безопасность данных (152-ФЗ)</Typography>
          
          <FormControlLabel
            control={<Switch checked={autoDelete} onChange={(e) => setAutoDelete(e.target.checked)} color="primary" />}
            label="Автоматически удалять результаты после экспорта"
            sx={{ mb: 2, display: 'block' }}
          />
          
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Если опция включена, при скачивании отчета в Word или PDF данные опроса будут безвозвратно удалены с сервера.
          </Typography>

          <TextField 
            label="Срок хранения опросов по умолчанию (дней)" 
            type="number" 
            size="small" 
            defaultValue="30" 
            sx={{ width: '300px' }}
          />
        </Paper>

        {/* Кнопка сохранения */}
        <Box>
          <Button 
            variant="contained" 
            sx={{ textTransform: 'none', px: 4, py: 1 }}
            onClick={handleSave}
          >
            Сохранить настройки
          </Button>
        </Box>
      </Box>

      {/* Всплывающее уведомление */}
      <Snackbar 
        open={openSnackbar} 
        autoHideDuration={3000} 
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" onClose={() => setOpenSnackbar(false)}>
          Настройки успешно сохранены!
        </Alert>
      </Snackbar>
    </>
  );
};