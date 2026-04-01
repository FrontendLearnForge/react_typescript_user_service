import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom'; 
import UserPage from './components/UsersPage';
import TodosPage from './components/TodosPage';
import { Link } from 'react-router-dom';
import UserItemsPage from './components/UserItemsPage';
import TodoItemPage from './components/TodoItemPage';

function App() {

  return (
    <BrowserRouter>
      <div>
        <Link to="/users">Пользователи</Link>
        <Link to="/todos">Список дел</Link>
      </div>
      <Routes>
        <Route path={'/users'} element={<UserPage/>}/>
        <Route path={'/todos'} element={<TodosPage/>}/>
        <Route path={'/users/:id'} element={<UserItemsPage/>}/>
        <Route path={'/todos/:id'} element={<TodoItemPage/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
