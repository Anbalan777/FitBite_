package com.amr.Fitbite_.Repository;

import com.amr.Fitbite_.Entity.FoodEntity;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

public interface FoodRepository  extends MongoRepository<FoodEntity,String> {
    
}
