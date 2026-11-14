import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  TextField,
  Paper,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  IconButton,
  Divider,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

// Типы для нашего конструктора
interface Option {
  id: string;
  text: string;
}

interface Question {
  id: string;
  text: string;
  type: 'SINGLE_CHOICE' | 'TEXT' | 'SCALE';
  options: Option[];
}

export const CreateSurveyPage = () => {
  const navigate = useNavigate();
  
  // Состояния для заголовка и описания
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  // Состояние для списка вопросов
  const [questions, setQuestions] = useState<Question[]>([
    {
      id: 'q-1',
      text: '',
      type: 'SINGLE_CHOICE',
      options: [
        { id: 'o-1', text: '' },
        { id: 'o-2', text: '' },
        { id: 'o-3', text: '' },
      ]
    }
  ]);

  // --- ФУНКЦИИ ДЛЯ РАБОТЫ С ВОПРОСАМИ ---

  const handleAddQuestion = () => {
    const newId = `q-${Date.now()}`;
    setQuestions([
      ...questions,
      { id: newId, text: '', type: 'SINGLE_CHOICE', options: [{ id: `o-${Date.now()}`, text: '' }] }
    ]);
  };

  const handleRemoveQuestion = (qId: string) => {
    setQuestions(questions.filter(q => q.id !== qId));
  };

  const handleQuestionChange = (qId: string, field: 'text' | 'type', value: string) => {
    setQuestions(questions.map(q => 
      q.id === qId ? { ...q, [field]: value } : q
    ));
  };

  // --- ФУНКЦИИ ДЛЯ РАБОТЫ С ВАРИАНТАМИ ОТВЕТОВ ---

  const handleAddOption = (qId: string) => {
    setQuestions(questions.map(q => {
      if (q.id === qId) {
        return { ...q, options: [...q.options, { id: `o-${Date.now()}`, text: '' }] };
      }
      return q;
    }));
  };

  const handleRemoveOption = (qId: string, oId: string) => {
    setQuestions(questions.map(q => {
      if (q.id === qId) {
        return { ...q, options: q.options.filter(o => o.id !== oId) };
      }
      return q;
    }));
  };

  const handleOptionChange = (qId: string, oId: string, value: string) => {
    setQuestions(questions.map(q => {
      if (q.id === qId) {
        return {
          ...q,
          options: q.options.map(o => o.id === oId ? { ...o, text: value } : o)
        };
      }
      return q;
    }));
  };

  // Сохранение (в будущем здесь будет запрос к API)
  const handleSave = () => {
    console.log({ title, description, questions });
    // После сохранения перекидываем на выбор участников
    navigate('/participants');
  };

  return (
    <>
      {/* Шапка с кнопками */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 4 }}>
        <Box>
          <Typography variant="h5" sx={{ mb: 1, fontWeight: 'bold' }}>Создание опроса</Typography>
          <Typography variant="body2" color="text.secondary">Настройка параметров и вопросов опроса</Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button variant="outlined" sx={{ textTransform: 'none', color: '#000', borderColor: '#ccc' }}>
            Предпросмотр
          </Button>
          <Button variant="outlined" sx={{ textTransform: 'none', color: '#000', borderColor: '#ccc' }} onClick={handleSave}>
            Сохранить черновик
          </Button>
        </Box>
      </Box>

      {/* Основные поля */}
      <Box sx={{ mb: 4, maxWidth: '800px' }}>
        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'bold' }}>Название опроса</Typography>
        <TextField
          fullWidth
          size="small"
          placeholder="Например, Оценка адаптации новых сотрудников"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          sx={{ mb: 3 }}
        />

        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'bold' }}>Описание</Typography>
        <TextField
          fullWidth
          multiline
          rows={3}
          size="small"
          placeholder="Кратко опишите цель и содержание опроса"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </Box>

      {/* Блок вопросов */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Вопросы</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Добавьте вопросы, на которые должны ответить участники
        </Typography>

        {questions.map((q, qIndex) => (
          <Paper key={q.id} variant="outlined" sx={{ p: 3, mb: 3, borderRadius: 2, backgroundColor: '#FAFAFA' }}>
            
            {/* Заголовок вопроса и кнопка удаления */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>Вопрос {qIndex + 1}</Typography>
              {questions.length > 1 && (
                <IconButton size="small" color="error" onClick={() => handleRemoveQuestion(q.id)}>
                  <DeleteIcon fontSize="small" />
                </IconButton>
              )}
            </Box>

            <Box sx={{ display: 'flex', gap: 3, mb: 3 }}>
              {/* Текст вопроса */}
              <Box sx={{ flex: 2 }}>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>Текст вопроса</Typography>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Введите формулировку вопроса"
                  value={q.text}
                  onChange={(e) => handleQuestionChange(q.id, 'text', e.target.value)}
                />
              </Box>
              
              {/* Тип вопроса */}
              <Box sx={{ flex: 1 }}>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>Тип ответа</Typography>
                <FormControl fullWidth size="small">
                  <Select
                    value={q.type}
                    onChange={(e) => handleQuestionChange(q.id, 'type', e.target.value)}
                  >
                    <MenuItem value="SINGLE_CHOICE">Один вариант ответа</MenuItem>
                    <MenuItem value="TEXT">Текстовый ответ</MenuItem>
                    <MenuItem value="SCALE">Шкала (1-10)</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </Box>

            {/* Варианты ответов (показываем только если тип SINGLE_CHOICE) */}
            {q.type === 'SINGLE_CHOICE' && (
              <Box sx={{ pl: 2, borderLeft: '2px solid #E0E0E0' }}>
                <Typography variant="subtitle2" sx={{ mb: 2 }}>Варианты ответа</Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Box sx={{ flex: 1 }}>
                    {q.options.map((opt, oIndex) => (
                      <Box key={opt.id} sx={{ display: 'flex', gap: 1, mb: 1 }}>
                        <TextField
                          fullWidth
                          size="small"
                          placeholder={`Вариант ${oIndex + 1}`}
                          value={opt.text}
                          onChange={(e) => handleOptionChange(q.id, opt.id, e.target.value)}
                        />
                        {q.options.length > 1 && (
                          <IconButton size="small" onClick={() => handleRemoveOption(q.id, opt.id)}>
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        )}
                      </Box>
                    ))}
                  </Box>
                  
                  <Box>
                    <Button 
                      variant="outlined" 
                      size="small" 
                      startIcon={<AddIcon />}
                      sx={{ textTransform: 'none' }}
                      onClick={() => handleAddOption(q.id)}
                    >
                      Добавить вариант
                    </Button>
                  </Box>
                </Box>
              </Box>
            )}
          </Paper>
        ))}

        <Button 
          variant="outlined" 
          startIcon={<AddIcon />}
          sx={{ textTransform: 'none', color: '#000', borderColor: '#ccc' }}
          onClick={handleAddQuestion}
        >
          Добавить вопрос
        </Button>
      </Box>

      {/* Подвал с кнопками сохранения */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 6 }}>
        <Button variant="outlined" sx={{ textTransform: 'none', color: '#000', borderColor: '#ccc' }} onClick={() => navigate('/surveys')}>
          Отмена
        </Button>
        <Button variant="outlined" sx={{ textTransform: 'none', color: '#000', borderColor: '#ccc' }} onClick={handleSave}>
          Сохранить черновик
        </Button>
        <Button variant="contained" sx={{ textTransform: 'none' }} onClick={handleSave}>
          Сохранить и запустить
        </Button>
      </Box>
    </>
  );
};