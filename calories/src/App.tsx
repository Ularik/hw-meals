import { Route, Routes } from "react-router";
import Header from "./components/Header/Header";
import Home from "./containers/Home/Home";
import CreateNewMeal from "./containers/CreateNewMeal/CreateNewMeal";
import { Container } from "@mui/material";
import EditMeal from "./containers/EditMeal/EditMeal";


const App = () => {

  return (
    <>
      <Header />
      <Container maxWidth="lg">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/meals/new" element={<CreateNewMeal/>}/>
          <Route path="meals/:id/edit" element={<EditMeal/>} />
        </Routes>
      </Container>
    </>
  );
};

export default App;
