import React from "react";
import logo from './logo.svg';
import './App.css';
import UserTable from './components/UserTable';

function App() {
  const users = [
    {
      id: 1,
      name: "Оля",
      age: 20,
      city: "Киев",
    },
    {
      id: 2,
      name: "Игорь",
      age: 30,
      city: "Одесса"
    },
    {
      id: 3,
      name: "Лена",
      age: 25,
      city: "Львов"
    }
  ];

  const formatAge = (age) => {
    return `${age} лет`;
  };
return (
  <div>
    <h2>Таблица пользователей</h2>
    <UserTable users = {users} formatAge = {formatAge}/>
  </div>
);
}

export default App;
