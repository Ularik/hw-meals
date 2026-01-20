import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { Container } from "@mui/material";
import { useNavigate } from "react-router";


const Header = () => {
  const navigate = useNavigate();
  return (
    <AppBar position="static">
      <Container maxWidth="lg" disableGutters>
        <Toolbar>
          <Typography
            onClick={() => navigate("/")}
            variant="h6"
            component="div"
            sx={{ flexGrow: 1, cursor: "pointer" }}
          >
            Calories tracker
          </Typography>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;