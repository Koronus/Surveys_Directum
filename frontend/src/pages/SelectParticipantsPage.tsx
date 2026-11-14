import React, { useState } from 'react';
import { mockEmployees } from '../lib/mockData'; 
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
  Paper,
  Checkbox,
  MenuItem,
  Select,
  FormControl,
} from '@mui/material';

// ИСПРАВЛЕНО: Правильное имя компонента
export const SelectParticipantsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  // ИСПРАВЛЕНО: Добавлены недостающие состояния
  const [departmentFilter, setDepartmentFilter] = useState('Все подразделения');
  const [selectedIds, setSelectedIds] = useState<string[]>(['1', '2', '5']); // Выбраны по умолчанию, как на макете

  // Фильтрация данных
  const filteredEmployees = mockEmployees.filter((emp) => {
    const matchesSearch = emp.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          emp.position.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = departmentFilter === 'Все подразделения' || emp.department === departmentFilter;
    return matchesSearch && matchesDept;
  });

  // Обработка клика по чекбоксу
  const handleToggleSelect = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Обработка "Выбрать всех"
  const handleSelectAll = () => {
    const allFilteredIds = filteredEmployees.map(e => e.id);
    const isAllSelected = allFilteredIds.every(id => selectedIds.includes(id));
    
    if (isAllSelected) {
      setSelectedIds(prev => prev.filter(id => !allFilteredIds.includes(id)));
    } else {
      setSelectedIds(prev => Array.from(new Set([...prev, ...allFilteredIds])));
    }
  };

  const isAllSelected = filteredEmployees.length > 0 && filteredEmployees.every(e => selectedIds.includes(e.id));

  return (
    <>
      {/* Шапка с кнопкой сохранения черновика */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 4 }}>
        <Box>
          <Typography variant="h5" sx={{ mb: 1, fontWeight: 'bold' }}>Выбор участников</Typography>
          <Typography variant="body2" color="text.secondary">Выберите сотрудников, которым будет отправлен опрос</Typography>
        </Box>
        <Button variant="outlined" sx={{ textTransform: 'none', color: '#000', borderColor: '#ccc' }}>
          Сохранить черновик
        </Button>
      </Box>

      {/* Заголовок опроса */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Оценка условий труда</Typography>
        <Typography variant="body2" color="text.secondary">
          Черновик · После отправки сотрудники получат уникальные ссылки по почте
        </Typography>
      </Box>

      {/* Фильтры (Поиск и Подразделение) */}
      <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
        <Box sx={{ flex: 1 }}>
          <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'bold' }}>Поиск сотрудников</Typography>
          <TextField
            fullWidth
            size="small"
            placeholder="Поиск по ФИО или должности..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </Box>
        <Box sx={{ flex: 1 }}>
          <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'bold' }}>Подразделение</Typography>
          <FormControl fullWidth size="small">
            <Select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
            >
              <MenuItem value="Все подразделения">Все подразделения</MenuItem>
              <MenuItem value="Отдел разработки">Отдел разработки</MenuItem>
              <MenuItem value="Отдел персонала">Отдел персонала</MenuItem>
              <MenuItem value="Отдел продаж">Отдел продаж</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Box>

      {/* Панель "Выбрать всех" и счетчик */}
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, px: 2 }}>
        <Checkbox 
          checked={isAllSelected} 
          indeterminate={selectedIds.length > 0 && !isAllSelected}
          onChange={handleSelectAll} 
        />
        <Typography variant="body2" sx={{ mr: 'auto' }}>
          Выбрать всех сотрудников ({filteredEmployees.length})
        </Typography>
        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
          Выбрано участников: {selectedIds.length}
        </Typography>
      </Box>

      {/* Таблица сотрудников */}
      <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #E0E0E0', mb: 3 }}>
        <Table>
          <TableHead sx={{ backgroundColor: '#F9FAFB' }}>
            <TableRow>
              <TableCell padding="checkbox" />
              <TableCell sx={{ fontWeight: 'bold', color: '#555' }}>ФИО</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#555' }}>Подразделение</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#555' }}>Должность</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredEmployees.map((row) => {
              const isSelected = selectedIds.includes(row.id);
              return (
                <TableRow 
                  key={row.id} 
                  hover 
                  onClick={() => handleToggleSelect(row.id)}
                  sx={{ cursor: 'pointer', '&:last-child td': { border: 0 } }}
                >
                  <TableCell padding="checkbox">
                    <Checkbox checked={isSelected} />
                  </TableCell>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.department}</TableCell>
                  <TableCell>{row.position}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Кнопки действий */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Button variant="outlined" sx={{ textTransform: 'none', color: '#000', borderColor: '#ccc' }}>
          Назад
        </Button>
        <Button variant="contained" sx={{ textTransform: 'none' }}>
          Отправить опрос
        </Button>
      </Box>
    </>
  );
};