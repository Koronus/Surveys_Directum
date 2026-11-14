import React, { useState } from 'react';
import { mockSurveysList } from '../lib/mockData';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from '@mui/material';

// Моковые данные 
export const SurveysPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  // Используем импортированные данные
  const filteredSurveys = mockSurveysList.filter(survey => 
    survey.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {/* Шапка с заголовком и кнопкой */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 4 }}>
        <Box>
          <Typography variant="h5" sx={{ mb: 1, fontWeight: 'bold' }}>Опросы</Typography>
          <Typography variant="body2" color="text.secondary">Управление внутренними опросами</Typography>
        </Box>
        <Button 
            variant="outlined" 
            sx={{ textTransform: 'none', color: '#000', borderColor: '#ccc' }}
            onClick={() => navigate('/surveys/create')} // <--- ДОБАВИТЬ ВОТ ЭТУ СТРОКУ
            >
            Создать опрос
        </Button>
      </Box>

      {/* Поле поиска */}
      <TextField
        placeholder="Поиск опросов..."
        variant="outlined"
        size="small"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        sx={{ mb: 4, width: '300px' }}
      />

      {/* Таблица */}
      <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #E0E0E0' }}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead sx={{ backgroundColor: '#F9FAFB' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', color: '#555' }}>Название</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#555' }}>Статус</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#555' }}>Дата создания</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#555' }}>Участники</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredSurveys.map((row) => (
              <TableRow key={row.id} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                <TableCell component="th" scope="row">{row.title}</TableCell>
                <TableCell>{row.status}</TableCell>
                <TableCell>{row.createdAt}</TableCell>
                <TableCell>{row.participants}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};