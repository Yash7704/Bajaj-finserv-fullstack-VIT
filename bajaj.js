const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

const FULL_NAME = "john_doe";
const DOB = "17091999";
const EMAIL = "john@xyz.com";
const ROLL_NUMBER = "ABCD123";

app.use(express.json());

app.post("/bfhl", (req, res) => {
  try {
    const { data } = req.body;

    if (!Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        user_id: `${FULL_NAME}_${DOB}`,
        email: EMAIL,
        roll_number: ROLL_NUMBER,
      });
    }

    let odd_numbers = [];
    let even_numbers = [];
    let alphabets = [];
    let special_characters = [];
    let numbers = [];
    let sum = 0;
    let alphabet_concat_arr = [];

    data.forEach((item) => {
      if (/^-?\d+$/.test(item)) {
        numbers.push(item);
        let num = parseInt(item, 10);
        sum += num;
        if (num % 2 === 0) {
          even_numbers.push(item);
        } else {
          odd_numbers.push(item);
        }
      } else if (/^[a-zA-Z]+$/.test(item)) {
        alphabets.push(item.toUpperCase());
        alphabet_concat_arr.push(item);
      } else {
        special_characters.push(item);
      }
    });
    let concat_string = "";
    let all_alpha = alphabet_concat_arr.join("");
    all_alpha = all_alpha.split("").reverse();
    for (let i = 0; i < all_alpha.length; i++) {
      let ch =
        i % 2 === 0 ? all_alpha[i].toUpperCase() : all_alpha[i].toLowerCase();
      concat_string += ch;
    }

    res.status(200).json({
      is_success: true,
      user_id: `${FULL_NAME}_${DOB}`,
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: sum.toString(),
      concat_string,
    });
  } catch (error) {
    res.status(500).json({
      is_success: false,
      user_id: `${FULL_NAME}_${DOB}`,
      email: EMAIL,
      roll_number: ROLL_NUMBER,
    });
  }
});

app.get("/", (req, res) => {
  res.send("BFHL API running!");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
