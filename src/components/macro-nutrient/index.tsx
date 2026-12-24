import React from "react";

interface MacroNutrientProps {
  name: string;
  amount?: number;
  units?: string;
}

const MacroNutrient: React.FC<MacroNutrientProps> = ({
  name,
  amount = 0,
  units = "",
}) => {
  return (
    <div className="macroNutrient">
      <div>{({ Calories: "熱量", Proteins: "蛋白質", Carbs: "碳水化合物", Fats: "脂肪", Fat: "脂肪" } as Record<string, string>)[name] || name}</div>
      <div>
        {amount} {units}
      </div>
    </div>
  );
};

export default MacroNutrient;
