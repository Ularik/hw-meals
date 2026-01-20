import MealForm from "../../components/MealForm/MealForm";
import { Box } from "@mui/material";
import { Typography } from "@mui/material";
import Spinner from "../../components/UI/Spinner/Spinner";
import { useState } from "react";
import axiosAPI from "../../axiosAPI";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";


const CreateNewMeal = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const createMeal = async (form: Meal) => {
        try {
            setIsLoading(true);
            await axiosAPI.post(`/meals.json`, form);
            navigate('/');
            toast.success('Meal is created')
        } catch(err) {  
            console.log(err);
        } finally {
            setIsLoading(false); 
        };
    };

    return (
      <Box sx={{ py: "25px" }}>
        <Typography component={"h2"} fontSize={"22px"}>
          Add new Meal
        </Typography>
        <MealForm onSubmitForm={createMeal} />
        { isLoading && <Spinner />}
      </Box>
    );
};

export default CreateNewMeal;