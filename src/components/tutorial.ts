import Shepherd from "shepherd.js";
import { isBrowser } from "react-device-detect";
import { StepOptions } from "shepherd.js/step";

const tutorial = (): void => {
  if (window.localStorage.getItem("tutorial") === null && isBrowser) {
    const tour = new Shepherd.Tour({
      defaultStepOptions: {
        classes: "shadow-md bg-purple-dark",
        scrollTo: true,
      },
      useModalOverlay: true,
    });

    const steps: StepOptions[] = [
      {
        text: "從下拉選單選擇食物。",
        attachTo: { element: ".foodSelector", on: "bottom" },
        buttons: [{ text: "下一步", action: tour.next }],
      },
      {
        text: "接著即可查看總熱量與巨量營養素。",
        attachTo: { element: ".macroNutrients", on: "bottom" },
        buttons: [{ text: "下一步", action: tour.next }],
      },
      {
        text: "也能查看各項微量營養素及占每日建議攝取量的百分比。",
        attachTo: { element: ".microNutrients", on: "left" },
        buttons: [{ text: "完成，開始使用！", action: tour.next }],
      },
    ];

    steps.forEach((step) => tour.addStep(step));
    setTimeout(() => {
      tour.start();
    }, 1000);
    window.localStorage.setItem("tutorial", "true");
  }
};

export default tutorial;
