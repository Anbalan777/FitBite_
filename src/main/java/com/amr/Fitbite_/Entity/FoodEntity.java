package com.amr.Fitbite_.Entity;

import com.amr.Fitbite_.request.FoodRequest;
import com.amr.Fitbite_.request.Nutrition;
import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data

@AllArgsConstructor
@NoArgsConstructor
@Builder
@Document(collection = "foods")
public class FoodEntity {

    @Id
    private String id;
    private String name;

    private  String description;

    private double price;

    private String category;

    private Nutrition nutrition;

    public String imageUrl;

}
