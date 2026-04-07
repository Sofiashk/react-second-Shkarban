import Card from "./components/Card/Card";
import photo from "./assets/photo.jpg"; 
function App() {
  return (
    <Card
      name="Шкарбан Софія"
      description="Лабораторні робота 15"
      image={photo}
    />
  );
}

export default App;