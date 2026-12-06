package com.amr.Fitbite_.controller;


import com.amr.Fitbite_.request.FoodRequest;
import com.amr.Fitbite_.request.FoodResponse;
import com.amr.Fitbite_.service.FoodService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import tools.jackson.databind.ObjectMapper;

import java.util.List;

@RestController
@RequestMapping("/api/foods")
@CrossOrigin("*")
public class FoodController {

    @Autowired
    private FoodService foodService;

    @PostMapping("/uploadfile")
    public ResponseEntity<String> uploadfile(@RequestParam("file") MultipartFile file)
    {
        try {
            String key =foodService.uploadFile(file);
            return ResponseEntity.ok().body("The file was Successfully \n  key:"+key);
        } catch (Exception e) {
            throw new RuntimeException("Thw fiile not uplaoded");
        }
    }

    // Add foods
    @PostMapping("/addfoods")
    public ResponseEntity<FoodResponse> addFood(@RequestPart("food") String foodString , @RequestPart("file") MultipartFile file)
    {
        ObjectMapper mapper=new ObjectMapper();
        FoodRequest foodRequest=null;


        try{
            foodRequest=mapper.readValue(foodString,FoodRequest.class);
        }
        catch (Exception js) {
            js.printStackTrace();
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid Json format: " + js.getMessage());
        }
        FoodResponse response=foodService.addFood(file,foodRequest);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(response);
    }

    @GetMapping("/readfoods") // get all documents
    public List<FoodResponse> readFoods()
    {
        return foodService.readfoods();
    }


    @GetMapping("/readfood/{id}") // get single document
    public ResponseEntity<FoodResponse> readfood(@PathVariable("id") String id)
    {

        return ResponseEntity.status(HttpStatus.CREATED).body(foodService.readFood(id));


    }

    @DeleteMapping("/deletefood/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public boolean deletefood(@PathVariable  String id)
    {
         foodService.deleteFood(id);
         return true;
    }

    @DeleteMapping("/dall")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public boolean dall()
    {

        foodService.deleteFoodAll();
        return  true;
    }








}
