const ShoppingList = ({ items }) => {
  return (
    <ul>
      {items ? items.map((item) => <li>{item}</li>) : "Список покупок пуст"}
    </ul>
  );
};

export default ShoppingList;
