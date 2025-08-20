import Greeting from "./Greeting";
import OrderStatus from "./OrderStatus";
import ShoppingList from "./ShoppingList";

function App() {
  const products = ["Iphone 16 Pro Max", "Samsung", "Xiaomi", "LG"];
  const orders = [
    { orderId: 101, status: "обработан" },
    { orderId: 102, status: "в пути" },
    { orderId: 103, status: "доставлен" },
  ];
  return (
    <div className="App">
      <Greeting name="Anna" />

      <ShoppingList items={products} />
      <ShoppingList />

      <h1>Статусы заказов</h1>
      {orders.map((order) => (
        <OrderStatus
          key={order.orderId}
          orderId={order.orderId}
          status={order.status}
        />
      ))}
    </div>
  );
}

export default App;
