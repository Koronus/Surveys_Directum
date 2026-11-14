import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { SurveysPage } from './pages/SurveysPage';
import { SelectParticipantsPage } from './pages/SelectParticipantsPage';
import { ResultsPage } from './pages/ResultsPage';
import { TemplatesPage } from './pages/TemplatesPage';
import { SettingsPage } from './pages/SettingsPage';
import { CreateSurveyPage } from './pages/CreateSurveyPage';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Общий каркас с меню */}
        <Route path="/" element={<Layout />}>
          
          {/* Если пользователь зашел на главную (/), перенаправляем его на /surveys */}
          <Route index element={<Navigate to="/surveys" replace />} />
          
          {/* Страница опросов доступна по адресу /surveys */}
          <Route path="surveys" element={<SurveysPage />} />
          <Route path="employees" element={<SelectParticipantsPage />} />
          <Route path="results" element={<ResultsPage />}/>
          <Route path="templates" element={<TemplatesPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="surveys/create" element={<CreateSurveyPage />} />
          

          {<Route path="templates" element={<TemplatesPage />} /> }
          
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;