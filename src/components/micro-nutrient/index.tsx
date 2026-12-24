import React, { useState, useEffect } from "react";
import { Progress } from "antd";

export interface MicroNutrientData {
  raw: number;
  amount: number;
  percentage: number;
  unit: string;
  rda: number;
}

interface MicroNutrientProps {
  microNutrient: {
    name: string;
    wiki: string;
  };
  microNutrientData?: MicroNutrientData | null;
}

const MicroNutrient: React.FC<MicroNutrientProps> = ({
  microNutrient,
  microNutrientData = null,
}) => {
  const [state, setState] = useState<{
    name: string;
    wiki: string;
    percentage: number;
    raw: number;
    amount: number;
    unit: string;
    nutrientStatus: "normal" | "success" | "exception" | "active" | undefined;
  }>({
    name: "",
    wiki: "#",
    percentage: 0,
    raw: 0,
    amount: 0,
    unit: "μg",
    nutrientStatus: "normal",
  });

  const nutrientStatus = (microNutrient: {
    raw: number;
    rda: number;
  }): "normal" | "success" | "exception" | "active" => {
    let barType: "normal" | "success" | "exception" | "active" = "normal";
    if (
      microNutrient.raw >= microNutrient.rda &&
      microNutrient.raw < 1.5 * microNutrient.rda
    ) {
      barType = "success";
    } else if (microNutrient.raw >= 1.5 * microNutrient.rda) {
      barType = "exception";
    }
    return barType;
  };

  useEffect(() => {
    setState({
      name: microNutrient.name,
      wiki: microNutrient.wiki,
      percentage: microNutrientData ? microNutrientData.percentage : 0,
      raw: microNutrientData ? microNutrientData.raw : 0,
      amount: microNutrientData ? microNutrientData.amount : 0,
      unit: microNutrientData ? microNutrientData.unit : "μg",
      nutrientStatus: microNutrientData
        ? nutrientStatus({
            raw: microNutrientData.raw,
            rda: microNutrientData.rda,
          })
        : "normal",
    });
  }, [microNutrient, microNutrientData]);

  const {
    name,
    wiki,
    percentage,
    amount,
    unit,
    nutrientStatus: status,
  } = state;

  return (
    <div key={name} className="microNutrient">
      <div className="microNutrientName">
        <a target="_blank" rel="noopener noreferrer" href={wiki}>
          {({"Vitamin A":"維生素A","Vitamin B1":"維生素B1","Vitamin B2":"維生素B2","Vitamin B3":"菸鹼素（B3）","Vitamin B5":"泛酸（B5）","Vitamin B6":"維生素B6","Vitamin B7":"生物素（B7）","Vitamin B9":"葉酸（B9）","Vitamin B12":"維生素B12","Vitamin C":"維生素C","Vitamin E":"維生素E","Vitamin K":"維生素K","Choline":"膽鹼","Calcium":"鈣","Chloride":"氯","Chromium":"鉻","Copper":"銅","Iodine":"碘","Iron":"鐵","Magnesium":"鎂","Manganese":"錳","Molybdenum":"鉬","Phosphorus":"磷","Potassium":"鉀","Selenium":"硒","Sodium":"鈉","Zinc":"鋅","Isoleucine":"異白胺酸","Histidine":"組胺酸","Leucine":"白胺酸","Lysine":"離胺酸","Methionine":"甲硫胺酸","Phenylalanine":"苯丙胺酸","Tryptophan":"色胺酸","Threonine":"蘇胺酸","Valine":"纈胺酸","α-Linolenic acid":"α-次亞麻油酸","Linoleic acid":"亞麻油酸"} as Record<string, string>)[name] || name}
        </a>
      </div>
      <div className="microNutrientProgressBar">
        <Progress
          showInfo={false}
          status={status}
          percent={percentage}
          size="small"
        />
        <span>{percentage}% </span>
      </div>
      <div className="microNutrientAmount">
        {amount} {unit}
      </div>
    </div>
  );
};

export default MicroNutrient;
