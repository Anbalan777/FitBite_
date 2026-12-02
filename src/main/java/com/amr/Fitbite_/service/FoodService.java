package com.amr.Fitbite_.service;

import com.amr.Fitbite_.request.FoodRequest;
import com.amr.Fitbite_.request.FoodResponse;
import org.springframework.web.multipart.MultipartFile;

public interface FoodService {

    String uploadFile(MultipartFile file );

    FoodResponse addFood(MultipartFile file, FoodRequest foodRequest);

}
