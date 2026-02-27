import Greeting from "./component/greeting";
import UserCard from "./component/usercard";
import Product from "./component/product";
import Button from "./component/button";
import Header from "./component/header";
import StudentCard from "./component/studentcard";
import './component/header.css';
import './component/studentcard.css';
import './component/product.css';
import './component/usercard.css';
import './component/button.css';
import './component/greeting.css';


function App() {
  const products = [
    { id: 1, title: "Laptop", price: 2500000 },
    { id: 2, title: "Phone", price: 1500000 },
    { id: 3, title: "Tablet", price: 800000 }
  ];

  return (
    <div style={{
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>

      <section style={{ marginBottom: '30px' }}>
        <h2 style={{ color: '#1976D2' }}>📝 Task 1 - Greeting Component</h2>
        <Greeting name="Болд" />
        <Greeting name="Сарнай" />
      </section>

      <hr style={{ margin: '30px 0', border: 'none', borderTop: '2px solid #ddd' }} />

      <section style={{ marginBottom: '30px' }}>
        <h2 style={{ color: '#1976D2' }}>📝 Task 2 - UserCard Component</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          <UserCard
            name="Дорж"
            age={25}
            hobby="Хөгжим сонсох"
          />
          <UserCard
            name="Туяа"
            age={22}
            hobby="Уншиж унших"
          />
        </div>
      </section>

      <hr style={{ margin: '30px 0', border: 'none', borderTop: '2px solid #ddd' }} />


      <section style={{ marginBottom: '30px' }}>
        <h2 style={{ color: '#1976D2' }}>📝 Task 3 - Product List</h2>
        <div style={{ maxWidth: '600px' }}>
          {products.map((product) => (
            <Product
              key={product.id}
              title={product.title}
              price={product.price}
            />
          ))}
        </div>
      </section>

      <hr style={{ margin: '30px 0', border: 'none', borderTop: '2px solid #ddd' }} />

      <section style={{ marginBottom: '30px' }}>
        <h2 style={{ color: '#1976D2' }}>📝 Task 4 - Button Component</h2>
        <div>
          <Button text="Save" />
          <Button text="Delete" />
          <Button text="Cancel" />
        </div>
      </section>

      <hr style={{ margin: '30px 0', border: 'none', borderTop: '2px solid #ddd' }} />

      <section style={{ marginBottom: '30px' }}>
        <h2 style={{ color: '#1976D2' }}>📝 Task 5 - Student Profile Gallery</h2>
        <Header title="Оюутны Профайл" />
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
          <StudentCard
            name="Батбаяр"
            grade="12-р анги"
            skill="React Development"
          />
          <StudentCard
            name="Оюунцэцэг"
            grade="11-р анги"
            skill="UI/UX Design"
          />
          <StudentCard
            name="Энхболд"
            grade="12-р анги"
            skill="Backend Development"
          />
        </div>
      </section>

    </div>
  );
}

export default App;