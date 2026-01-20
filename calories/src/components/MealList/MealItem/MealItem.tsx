import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import EditSquareIcon from "@mui/icons-material/EditSquare";
import DeleteIcon from "@mui/icons-material/Delete";
import { NavLink, useNavigate } from "react-router";
import Spinner from "../../UI/Spinner/Spinner";
import { useState } from "react";
import axiosAPI from "../../../axiosAPI";


interface Props {
  meal: Meal;
  deleteMeal: (id: string | undefined) => void;
}

const MealItem: React.FC<Props> = ({ meal, deleteMeal }) => {
  return (
    <Card
      sx={{ width: "100%", display: "flex", justifyContent: "space-between" }}
    >
      <CardContent>
        <Typography gutterBottom sx={{ color: "text.secondary", fontSize: 14 }}>
          {meal.typeOfMeal}
        </Typography>
        <Typography variant="h5" component="div">
          {meal.desc}
        </Typography>
      </CardContent>

      <CardActions sx={{ display: "flex" }}>
        <Typography>{meal.calories} kcal</Typography>
        <Box>
          <Button
            size="small"
            component={NavLink}
            to={`/meals/${meal.id}/edit`}
          >
            <EditSquareIcon />
          </Button>
          <Button onClick={() => deleteMeal(meal.id)} sx={{ display: "block" }}>
            <DeleteIcon />
          </Button>
        </Box>
      </CardActions>
    </Card>
  );
};

export default MealItem;
