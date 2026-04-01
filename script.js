let ingredientOfChoice;
let inputAmounts;

let theResult = document.getElementById('result'); //textfältet där uträknade gram syns
let resultOfIngredientWeight; //deklarerar variabeln för resultatet i gram

//när man trycker på "räkna ut"-knappen så händer detta:
function convertToGrams() {
  ingredientOfChoice = document.getElementById('ingredientsList').value; //värdet från scroll-listan hämtas, i nuläget vetemjöl eller socker
  inputAmounts = document.getElementById('inputAmountNumber').value; //värdet på antal hämtas
  inputUnit = document.getElementById('measurecup').value; //värdet på vilket mått som ska räknas ut hämtas

  let basicWeight = getIngredientWeight(ingredientOfChoice); //genererar DL-vikten på den ingrediens som valts ut

  //konverterar vikten till gram baserat på rätt mått
  if (inputUnit === 'tsk') {
    resultOfIngredientWeight = basicWeight * inputAmounts * 0.05;
    //console.log(resultOfIngredientWeight);
  } else if (inputUnit === 'msk') {
    resultOfIngredientWeight = basicWeight * inputAmounts * 0.15;
    //console.log(resultOfIngredientWeight);
  } else {
    resultOfIngredientWeight = basicWeight * inputAmounts * 1;
    //console.log(resultOfIngredientWeight);
  }

  //visar resultatet
  theResult.innerHTML = `${resultOfIngredientWeight} gram`;
}

//hämtar värde ur listan dynamiskt, baserat på input av användare
const getIngredientWeight = function (ingredientOfChoice) {
  return ingredientsWeights[ingredientOfChoice + 'Weight'];
};

//listan med vad olika ingredienser väger i dl:
const ingredientsWeights = {
  flourWeight: 60,
  sugarWeight: 85,
  bakingpowderWeight: 60,
  vanillasugarWeight: 60,
  milkWeight: 100,
  syrupWeight: 140,
  oilWeight: 90,
  muscovadoWeight: 80,
  glucoseWeight: 140,
  cinnamonWeight: 40,
  cacaopowderWeight: 40,
  hjorthornsWeight: 60,
  saltWeight: 120,
  oatmealWeight: 35,
  almondflourWeight: 50,
};
