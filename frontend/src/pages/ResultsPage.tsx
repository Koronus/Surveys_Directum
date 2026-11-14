import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockResults, mockEmployees } from '../lib/mockData';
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
  MenuItem,
  Select,
  FormControl,
} from '@mui/material';

export const ResultsPage = () => {
  const navigate = useNavigate();
  // По умолчанию открываем "Отдел разработки", как на макете руководителя
  const [departmentFilter, setDepartmentFilter] = useState('Отдел разработки');

  // --- ЛОГИКА ВЫБОРА ДАННЫХ В ЗАВИСИМОСТИ ОТ ПОДРАЗДЕЛЕНИЯ ---
  // Для примера делаем разные цифры для разных отделов, чтобы было видно, что фильтр работает
  const getStatsAndData = () => {
    if (departmentFilter === 'Отдел разработки') {
      return {
        title: 'Обратная связь по обучению — Отдел разработки',
        participants: 18,
        answers: 15,
        results: [
          { text: 'Очень полезным', count: 10 },
          { text: 'Скорее полезным', count: 4 },
          { text: 'Не полезным', count: 1 },
        ]
      };
    } else if (departmentFilter === 'Отдел продаж') {
      return {
        title: 'Обратная связь по обучению — Отдел продаж',
        participants: 24,
        answers: 21,
        results: [
          { text: 'Очень полезным', count: 14 },
          { text: 'Скорее полезным', count: 5 },
          { text: 'Не полезным', count: 2 },
        ]
      };
    } else {
      // "Все подразделения" (как было в самом первом макете HR)
      return {
        title: 'Обратная связь по обучению — Все подразделения',
        participants: 42,
        answers: 36,
        results: mockResults,
      };
    }
  };

  const currentData = getStatsAndData();

  // Фильтруем текстовые ответы (берем сотрудников из нужного отдела)
  const filteredTextAnswers = mockEmployees
    .filter(emp => departmentFilter === 'Все подразделения' || emp.department === departmentFilter)
    .slice(0, 3)
    .map(emp => ({
      name: emp.name,
      text: emp.id === '1' ? 'Добавить больше практических заданий.' :
            emp.id === '2' ? 'Предоставлять материалы после встречи.' :
            'Оставлять больше времени на вопросы.'
    }));


  return (
    <>
      {/* Шапка с экспортом */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 4 }}>
        <Box>
          <Typography variant="h5" sx={{ mb: 1, fontWeight: 'bold' }}>Результаты опросов</Typography>
          <Typography variant="body2" color="text.secondary">Просмотр ответов и экспорт результатов</Typography>
        </Box>
        
        {/* Блок экспорта */}
        <Box sx={{ display: 'flex', gap: 2 }}>
          <FormControl size="small" sx={{ width: 100 }}>
            <Select defaultValue="PDF">
              <MenuItem value="PDF">PDF</MenuItem>
              <MenuItem value="DOCX">DOCX</MenuItem>
            </Select>
          </FormControl>
          <Button variant="outlined" sx={{ textTransform: 'none', color: '#000', borderColor: '#ccc' }}>
            Экспортировать
          </Button>
        </Box>
      </Box>

      {/* Заголовок, который меняется в зависимости от отдела */}
      <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>{currentData.title}</Typography>

      {/* Карточки со статистикой (меняются в зависимости от отдела) */}
      <Box sx={{ display: 'flex', gap: 3, mb: 4 }}>
        <Paper variant="outlined" sx={{ p: 2, flex: 1, borderRadius: 2 }}>
          <Typography variant="h5" sx={{ fontWeight: 'bold' }}>{currentData.participants}</Typography>
          <Typography variant="body2" color="text.secondary">Участника</Typography>
        </Paper>
        <Paper variant="outlined" sx={{ p: 2, flex: 1, borderRadius: 2 }}>
          <Typography variant="h5" sx={{ fontWeight: 'bold' }}>{currentData.answers}</Typography>
          <Typography variant="body2" color="text.secondary">Получено ответов</Typography>
        </Paper>
        <Paper variant="outlined" sx={{ p: 2, flex: 1, borderRadius: 2 }}>
          <Typography variant="h5" sx={{ fontWeight: 'bold' }}>Завершён</Typography>
          <Typography variant="body2" color="text.secondary">Статус опроса</Typography>
        </Paper>
      </Box>

      {/* Фильтр по подразделению */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'bold' }}>Подразделение</Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <FormControl size="small" sx={{ width: 250 }}>
            <Select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
            >
              <MenuItem value="Все подразделения">Все подразделения</MenuItem>
              <MenuItem value="Отдел разработки">Отдел разработки</MenuItem>
              <MenuItem value="Отдел продаж">Отдел продаж</MenuItem>
            </Select>
          </FormControl>
          <Typography variant="body2" color="text.secondary">
            Показаны ответы: {departmentFilter}
          </Typography>
        </Box>
      </Box>

      {/* Вопрос 1: С выбором варианта */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 0.5 }}>1. Насколько полезным было обучение?</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Один вариант ответа · {currentData.answers} ответов
        </Typography>
        
        <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #E0E0E0' }}>
          <Table>
            <TableHead sx={{ backgroundColor: '#F9FAFB' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold', color: '#555', width: '70%' }}>Вариант ответа</TableCell>
                <TableCell sx={{ fontWeight: 'bold', color: '#555' }}>Ответов</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {currentData.results.map((row, idx) => (
                <TableRow key={idx} sx={{ '&:last-child td': { border: 0 } }}>
                  <TableCell>{row.text}</TableCell>
                  <TableCell>{row.count}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      {/* Вопрос 2: Текстовый ответ */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 0.5 }}>2. Что можно улучшить в обучении?</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Текстовый ответ · Показаны {filteredTextAnswers.length} примера из {currentData.answers} ответов
        </Typography>
        
        <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #E0E0E0' }}>
          <Table>
            <TableHead sx={{ backgroundColor: '#F9FAFB' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold', color: '#555', width: '30%' }}>Сотрудник</TableCell>
                <TableCell sx={{ fontWeight: 'bold', color: '#555' }}>Ответ</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredTextAnswers.map((row, idx) => (
                <TableRow key={idx} sx={{ '&:last-child td': { border: 0 } }}>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.text}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      {/* Подвал страницы */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 4 }}>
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