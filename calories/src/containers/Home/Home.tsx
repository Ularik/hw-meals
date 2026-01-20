import { Box } from "@mui/material";
import { Button } from "@mui/material";
import { useState, useEffect, useCallback } from "react";
import MealList from "../../components/MealList/MealList";
import { useNavigate } from "react-router";
import axiosAPI from "../../axiosAPI";
import Spinner from "../../components/UI/Spinner/Spinner";
import { toast } from "react-toastify";


const Home = () => {
    const [mealsList, setMealsList] = useState<Meal[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [totalCalories, setTotalCalories] = useState<number>(0);
    const navigate = useNavigate();

    const fetchMeals = useCallback(async () => {
        try {
            setIsLoading(true);
            const result = await axiosAPI(`/meals.json`);
            const keys = Object.keys(result.data);
            setMealsList(
              keys.map((key) => {
                return {
                    ...result.data[key],
                    id: key           
                };
              }),
            );
            const meals: Meal[] = Object.values(result.data);
            setTotalCalories(
              meals.reduce((acc, meal) => acc + Number(meal.calories), 0),
            );
        } catch (err) {
            console.log(err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchMeals();
    }, [])

    const deleteMeal = async (id: string | undefined) => {
      try {
        setIsLoading(true);
        await axiosAPI.delete(`/meals/${id}.json`);
        toast.success('Meal delete success!')
        await fetchMeals();
      } catch (err) {
        console.log(err);
      } finally {
        setIsLoading(false);
      }
    };

    return (
      <main>
        {isLoading && <Spinner />}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            my: "25px",
          }}
        >
          <Box>Total calories: {totalCalories}</Box>
          <Box>
            <Button onClick={() => navigate("/meals/new")} variant="contained">
              Add new Meal
            </Button>
          </Box>
        </Box>

        <MealList deleteMeal={deleteMeal} mealsList={mealsList} />
      </main>
    );
};

export default Home;