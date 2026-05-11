import RecordList from "./components/CaloriRecordSection/RecordList";
function App() {
  const records = [
    {
      date: new Date(2026, 1, 1),
      meal: "BrakeFast",
      contaent: "Eggs",
      calories: 340,
    },
    {
      date: new Date(2026, 2, 2),
      meal: "Lunch",
      contaent: "Chicken",
      calories: "600",
    },
    {
      date: new Date(2026, 3, 3),
      meal: "Dinner",
      contaent: "Cheese",
      calories: 200,
    },
    {
      date: new Date(2026, 4, 4),
      meal: "Snacks",
      contaent: "Chocolate",
      calories: 500,
    },
  ];

  return (
    <div className="App">
      <h1>Welcome to Recat With AlMdarsa</h1>
     <RecordList records={records}/>
    </div>
  );
}

export default App;
