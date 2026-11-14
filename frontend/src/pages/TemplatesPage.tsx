import React from 'react';
import { useNavigate } from 'react-router-dom';
import { mockTemplates } from '../lib/mockData'; // Импортируем данные из lib
import {
  Box,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import ArchiveIcon from '@mui/icons-material/Archive';

export const TemplatesPage = () => {
  const navigate = useNavigate();

  return (
    <>
      {/* Шапка */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 4 }}>
        <Box>
          <Typography variant="h5" sx={{ mb: 1, fontWeight: 'bold' }}>Шаблоны опросов</Typography>
          <Typography variant="body2" color="text.secondary">Библиотека готовых заготовок для быстрого запуска</Typography>
        </Box>
        <Button 
          variant="outlined" 
          sx={{ textTransform: 'none', color: '#000', borderColor: '#ccc' }}
          onClick={() => navigate('/surveys/create')} // Ведем на создание
        >
          Создать шаблон
        </Button>
      </Box>

      {/* Таблица шаблонов */}
      <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #E0E0E0' }}>
        <Table>
          <TableHead sx={{ backgroundColor: '#F9FAFB' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', color: '#555' }}>Название шаблона</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#555' }}>Автор</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#555' }}>Вопросов</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#555' }}>Обновлён</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#555' }}>Статус</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#555' }} align="right">Действия</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {mockTemplates.map((row) => (
              <TableRow key={row.id} sx={{ '&:last-child td': { border: 0 } }}>
                <TableCell sx={{ fontWeight: 'medium' }}>{row.title}</TableCell>
                <TableCell>{row.author}</TableCell>
                <TableCell>{row.questionsCount}</TableCell>
                <TableCell>{row.updatedAt}</TableCell>
                <TableCell>
                  <Chip 
                    label={row.status} 
                    size="small" 
                    color={row.status === 'Активен' ? 'success' : 'default'} 
                    variant="outlined"
                  />
                </TableCell>
                <TableCell align="right">
                  <IconButton size="small" title="Редактировать">
                    <EditIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small" title="В архив">
                    <ArchiveIcon fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Кнопка назад */}
      <Box sx={{ mt: 4 }}>
        <Button 
          variant="outlined" 
          sx={{ textTransform: 'none', color: '#000', borderColor: '#ccc' }}
          onClick={() => navigate('/surveys')}
        >
          К списку опросов
        </Button>
      </Box>
    </>
  );
};