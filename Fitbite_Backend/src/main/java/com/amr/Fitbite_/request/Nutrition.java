package com.amr.Fitbite_.request;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Nutrition {
    private double calories;

    private double protein;

    private double fat;

    private double fiber;

    private  double carbs;
}
