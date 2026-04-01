import React from 'react';
import Card, { CardVariant } from './components/Card';

function App() {
  return (
    <div>
      <Card onClick={()=>{console.log("Скебоб")}}variant={CardVariant.outlined} width='200px' height='200px'>
        <button>Кнопка</button>
      </Card>
    </div>
  );
}

export default App;
