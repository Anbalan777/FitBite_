package com.amr.Fitbite_.request;


import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class FoodRequest {
    private String name;

    private  String description;

    private double price;



    private String category;

//    private Nutrition nutrition;


}
