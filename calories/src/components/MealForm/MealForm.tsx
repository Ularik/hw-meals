import { Box } from "@mui/material";
import { useState } from "react";
import InputLabel from "@mui/material/InputLabel";
import { TextField } from "@mui/material";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { type SelectChangeEvent } from "@mui/material/Select";
import GlobalTypesOfMeal from "../../GlobalTypesOfMeal";
import { Button } from "@mui/material";
import { toast } from "react-toastify";


interface Props {
    defaultValue?: Meal | null;
    onSubmitForm: (form: Meal) => void;
}

const MealForm: React.FC<Props> = ({ defaultValue = null, onSubmitForm }) => {
    const newMealPattern: Meal = defaultValue ? defaultValue : {
      typeOfMeal: "Breakfast",
      desc: "",
      calories: 0,
    };
    
    const [mealForm, setMealForm] = useState(newMealPattern);

    const onChangeForm = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | SelectChangeEvent) => {
        const { name, value } = e.target;
        setMealForm(prevState => ({...prevState, [name]: value}));
    };

    const onSubmitMeal = (e: React.FormEvent) => {
        e.preventDefault();
        if ( mealForm.desc.trim() === '' || mealForm.calories === 0) {
          toast.error('Fill all fields!');
          return;
        }

        onSubmitForm({ ...mealForm });
    }

    return (
      <Box onSubmit={onSubmitMeal} component={"form"} sx={{ my: "25px" }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <Box sx={{ maxWidth: "400px" }}>
            <FormControl fullWidth>
              <InputLabel id="demo-simple-select-label">
                Type of Meal
              </InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                name="typeOfMeal"
                value={mealForm.typeOfMeal}
                label="Type of Meal"
                onChange={onChangeForm}
              >
                {GlobalTypesOfMeal.map((typeOfMeal) => (
                  <MenuItem key={typeOfMeal} value={typeOfMeal}>
                    {typeOfMeal}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          <Box>
            <TextField
              id="outlined-multiline-static"
              label="Description"
              variant="outlined"
              multiline
              name="desc"
              required
              onChange={onChangeForm}
              value={mealForm.desc}
              rows={4}
            />
          </Box>

          <Box>
            <TextField
              id="outlined-basic"
              type="number"
              label="Calories"
              variant="outlined"
              required
              onChange={onChangeForm}
              name="calories"
              value={mealForm.calories}
            />
          </Box>

          <Box>
            <Button type="submit" variant="contained">
              {defaultValue ? "Update" : "Save"}
            </Button>
          </Box>
        </Box>
      </Box>
    );
};

export default MealForm;