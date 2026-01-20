import { Box } from "@mui/material";
import { Typography } from "@mui/material";
import MealForm from "../../components/MealForm/MealForm";
import { useEffect, useCallback, useState } from "react";
import { useParams } from "react-router";
import axiosAPI from "../../axiosAPI";
import Spinner from "../../components/UI/Spinner/Spinner";
import { toast } from "react-toastify";


const EditMeal = () => {
    const params = useParams<{id: string}>();

    const [isLoading, setIsLoading] = useState(false);
    const [defaultMeal, setDefaultMeal] = useState<Meal | null>(null);

    const editMeal = async (form: Meal) => {
        try {
            setIsLoading(true);
            const result = await axiosAPI.put(`/meals/${params.id}.json`, form);
            setDefaultMeal(result.data);
            toast.success('Update meal success!')
        } catch (err) {
            console.log(err);
        } finally {
            setIsLoading(false);
        }
    };

    const fetchOneMeal = useCallback(async (id: string) => {
        try {
            setIsLoading(true);
            const result = await axiosAPI(`/meals/${id}.json`);
            setDefaultMeal(result.data);
        } catch (err) {
            console.log(err);
        } finally {
            setIsLoading(false);
        }
    }, [])

    useEffect(() => {
      if (params.id) fetchOneMeal(params.id);
    }, [params.id, fetchOneMeal]);

    return (
      <Box paddingBlock={"25px"}>
        <Typography fontSize={"22px"}>Edit Meal</Typography>
        {isLoading ? (
          <Spinner />
        ) : (
          <MealForm defaultValue={defaultMeal} onSubmitForm={editMeal} />
        )}
      </Box>
    );
};

export default EditMeal;