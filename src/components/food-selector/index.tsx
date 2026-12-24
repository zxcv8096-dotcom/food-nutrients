import React, { useState } from "react";
import { Select } from "antd";
import { SelectValue } from "antd/lib/select";
import { DefaultOptionType } from "antd/es/select";

interface FoodSelectorProps {
  foods: string[];
  onChange: (value: SelectValue) => void;
}

const FoodSelector: React.FC<FoodSelectorProps> = ({ foods, onChange }) => {
  const [selectedFood, setSelectedFood] = useState<SelectValue | null>(null);

  const handleChange = (value: SelectValue) => {
    onChange(value);
    setSelectedFood(null); // Reset selected food to null to show the placeholder
  };

  const handleFilterOption = (input: string, option?: DefaultOptionType) => {
    if (!option || !option.children) return false;
    return (option.children as unknown as string)
      .toLowerCase()
      .includes(input.toLowerCase());
  };

  return (
    <div className="foodSelector">
      <Select
        showSearch
        className="foodSelectorInput"
        size="large"
        value={selectedFood}
        placeholder="+ 新增食物"
        optionFilterProp="children"
        onChange={handleChange}
        filterOption={handleFilterOption}
        allowClear // Allow clearing the selection to reset to the placeholder
      >
        {foods.sort().map((foodName) => (
          <Select.Option key={foodName} value={foodName}>
            {({"Beef liver":"牛肝","Chicken liver":"雞肝","Cod liver oil":"鱈魚肝油","Tuna":"鮪魚","Goat cheese":"山羊起司","Mackerel":"鯖魚","Squid":"魷魚","Feta cheese":"菲達起司","Salmon":"鮭魚","Salmon smoked":"煙燻鮭魚","Cow milk":"牛奶","Butter":"奶油","Trout":"鱒魚","Egg":"雞蛋","Chicken":"雞肉","Carrot":"胡蘿蔔","Sweet potato":"地瓜","Grapefruit":"葡萄柚","Peanut butter":"花生醬","Seaweed Kelp":"海帶","Brewer yeast":"啤酒酵母","Pork":"豬肉","Sunflower seeds":"葵花籽","Wheat bread":"小麥麵包","Cashews":"腰果","Beans":"豆類","Almonds":"杏仁","Broccoli":"青花菜","Peanuts":"花生","Beef":"牛肉","Avocado":"酪梨","Bananas":"香蕉","Walnuts":"核桃","Hazelnut":"榛果","Strawberries":"草莓","Spinach":"菠菜","Chia":"奇亞籽","Sesame seeds":"芝麻","Pumpkin seeds":"南瓜籽","Corn":"玉米","Chickpeas":"鷹嘴豆","Pumpkin":"南瓜","Melon":"甜瓜","Watermelon":"西瓜","Watermelon seeds":"西瓜籽","Pepper":"辣椒","Pepper black":"黑胡椒","Oregano dried":"乾燥奧勒岡葉","Honey":"蜂蜜","Mango":"芒果","Rosemary fresh":"新鮮迷迭香","Rosemary dried":"乾燥迷迭香","Cinnamon":"肉桂","Raisins":"葡萄乾","Dates":"椰棗","Tomatoes":"番茄","Cabbage":"高麗菜","Onion":"洋蔥","Turmeric ground":"薑黃粉","Cucumber":"小黃瓜","Cauliflower":"白花椰菜","Raspberries":"覆盆莓","Blueberries":"藍莓","Lentils":"扁豆","Rice brown":"糙米","Pea":"豌豆","Lettuce":"萵苣","Pomegranate":"石榴","Kiwi":"奇異果","Orange":"柳橙","Yogurt":"優格","Blackberries":"黑莓","Apricot":"杏桃","Apricot dried":"杏桃乾","Peach":"水蜜桃","Nectarines":"油桃","Olive oil":"橄欖油","Thyme":"百里香","Parsley":"巴西里","Parsley freeze-dried":"冷凍乾燥巴西里","Parsley dried":"乾燥巴西里","Basil":"羅勒","Leek":"韭蔥","Mozzarella":"莫札瑞拉起司","Green Beans":"四季豆","Apples":"蘋果","Potatoes":"馬鈴薯","Coconut water":"椰子水","Coconut":"椰子","Cod":"鱈魚","Quinoa":"藜麥","Beets":"甜菜根","Pineapple":"鳳梨","Green tea":"綠茶","Beer":"啤酒","Pear":"梨子","Grape":"葡萄","Salt":"鹽","Wine red":"紅酒","Hemp seeds":"大麻籽","Flaxseed":"亞麻籽","Curd":"凝乳","Spirulina":"螺旋藻","Dill":"蒔蘿","Seabass":"鱸魚","Ginger":"薑","Garlic":"大蒜","Baked Potatoes":"烤馬鈴薯","Lemon":"檸檬","Turnips, raw":"生蕪菁"} as Record<string, string>)[foodName] || foodName}
          </Select.Option>
        ))}
      </Select>
    </div>
  );
};

export default FoodSelector;
