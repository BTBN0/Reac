import Header from './components/header';
import Card from './components/card';
import User from './components/user';
import Counter from './components/counter';
import CounterWithDecrease from './components/counterWithDecrease';
import ToggleText from './components/toggletext';
import LikeButton from './components/likeButton';
import React from 'react';
function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Task 1: Header компонент дуудаж байна */}
      <Header />

      <div className="container mx-auto py-8">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            React Даалгаврууд
          </h2>

          {/* Task 2: title props дамжуулж байна */}
          <div className="mb-6">
            <h3 className="text-xl font-bold text-gray-700 mb-2">Task 2: Props ашиглах</h3>
            <Card title="My first card" />
          </div>

          {/* Task 3: name болон age props дамжуулж байна */}
          <div className="mb-6">
            <h3 className="text-xl font-bold text-gray-700 mb-2">Task 3: Олон props</h3>
            <User name="Болд" age={25} />
            <User name="Дорж" age={30} />
          </div>

          {/* Task 4: useState үндсэн ашиглалт */}
          <div className="mb-6">
            <h3 className="text-xl font-bold text-gray-700 mb-2">Task 4: useState - Тоолуур</h3>
            <Counter />
          </div>

          {/* Task 5: State update - нэмэх ба хасах */}
          <div className="mb-6">
            <h3 className="text-xl font-bold text-gray-700 mb-2">Task 5: Хасах товч нэмэх</h3>
            <CounterWithDecrease />
          </div>

          {/* Task 6: Boolean state */}
          <div className="mb-6">
            <h3 className="text-xl font-bold text-gray-700 mb-2">Task 6: Текст солих</h3>
            <ToggleText />
          </div>

          {/* Task 7: Props + useState хамтад нь */}
          <div className="mb-6">
            <h3 className="text-xl font-bold text-gray-700 mb-2">Task 7: Props + useState</h3>
            <LikeButton initialLikes={10} />
            <LikeButton initialLikes={5} />
          </div>
        </div>
      </div>
    </div>
  );
}
export default App;