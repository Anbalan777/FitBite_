package com.amr.Fitbite_.service;

import com.amr.Fitbite_.request.FoodRequest;
import com.amr.Fitbite_.request.FoodResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.*;

public interface FoodService {

    String uploadFile(MultipartFile file ); //to upload file and return the public url

    FoodResponse addFood(MultipartFile file, FoodRequest foodRequest); // add food detail in the MongoDB

    List<FoodResponse> readfoods();

    FoodResponse readFood(String id);

    boolean deletefile(String filename);

    void deleteFood(String id);

    void deleteFoodAll();



}
