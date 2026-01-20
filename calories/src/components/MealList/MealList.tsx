import { Box } from "@mui/material";
import MealItem from "./MealItem/MealItem";

interface Props {
  mealsList: Meal[];
  deleteMeal: (id: string | undefined) => void;
}

const MealList: React.FC<Props> = ({ mealsList, deleteMeal }) => {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          alignItems: "center",
        }}
      >
        {mealsList.map((meal) => (
          <MealItem deleteMeal={deleteMeal} key={meal.id} meal={meal} />
        ))}
      </Box>
    );
};

export default MealList;