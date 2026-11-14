// --- ИНТЕРФЕЙСЫ (совпадают с контрактами API) ---

export interface Survey {
  id: string;
  title: string;
  status: 'Черновик' | 'Активен' | 'Завершён';
  createdAt: string;
  participants: number;
  answers: number;
  access?: 'granted' | 'request' | 'requested';
}

export interface Employee {
  id: string;
  name: string;
  department: string;
  position: string;
}

export interface QuestionResult {
  text: string;
  count: number;
}

export interface Template {
  id: string;
  title: string;
  author: string;
  questionsCount: number;
  updatedAt: string;
  status: 'Активен' | 'Архив';
}

// --- МОКОВЫЕ ДАННЫЕ ---

// Для страницы SurveysPage (HR)
export const mockSurveysList: Survey[] = [
  { id: '1', title: 'Адаптация новых сотрудников', status: 'Активен', createdAt: '10.11.2026', participants: 25, answers: 0 },
  { id: '2', title: 'Оценка условий труда', status: 'Черновик', createdAt: '8.11.2026', participants: 0, answers: 0 },
  { id: '3', title: 'Обратная связь по обучению', status: 'Завершён', createdAt: '1.11.2026', participants: 42, answers: 36 },
];

// Для страницы SelectParticipantsPage
export const mockEmployees: Employee[] = [
  { id: '1', name: 'Иванова Анна Сергеевна', department: 'Отдел разработки', position: 'Разработчик' },
  { id: '2', name: 'Петров Дмитрий Олегович', department: 'Отдел разработки', position: 'Тестировщик' },
  { id: '3', name: 'Смирнова Мария Игоревна', department: 'Отдел персонала', position: 'HR-специалист' },
  { id: '4', name: 'Кузнецов Алексей Павлович', department: 'Отдел продаж', position: 'Менеджер по продажам' },
  { id: '5', name: 'Волкова Елена Андреевна', department: 'Отдел разработки', position: 'Системный аналитик' },
  { id: '6', name: 'Соколов Илья Романович', department: 'Отдел продаж', position: 'Менеджер по продажам' },
];

// Для страницы ResultsPage (HR)
export const mockResults: QuestionResult[] = [
  { text: 'Очень полезным', count: 24 },
  { text: 'Скорее полезным', count: 9 },
  { text: 'Не полезным', count: 3 },
];

// Для страницы DepartmentResultsPage (Руководитель)
export const mockDepartmentSurveys: Survey[] = [
  { id: '1', title: 'Обратная связь по обучению', status: 'Завершён', createdAt: '1.11.2026', participants: 18, answers: 15, access: 'granted' },
  { id: '2', title: 'Оценка условий труда — октябрь', status: 'Завершён', createdAt: '15.10.2026', participants: 18, answers: 16, access: 'request' },
  { id: '3', title: 'Адаптация новых сотрудников', status: 'Активен', createdAt: '10.11.2026', participants: 5, answers: 3, access: 'requested' },
];

export const mockDepartmentResults: QuestionResult[] = [
  { text: 'Очень полезным', count: 10 },
  { text: 'Скорее полезным', count: 4 },
  { text: 'Не полезным', count: 1 },
];

export const mockTemplates: Template[] = [
  { id: '1', title: 'Адаптация новичка (3 месяца)', author: 'Иванов И.И.', questionsCount: 10, updatedAt: '01.11.2026', status: 'Активен' },
  { id: '2', title: 'Оценка наставника', author: 'Петров П.П.', questionsCount: 5, updatedAt: '15.10.2026', status: 'Активен' },
  { id: '3', title: 'Опрос 360 градусов (Базовый)', author: 'Иванов И.И.', questionsCount: 15, updatedAt: '20.09.2026', status: 'Архив' },
];

