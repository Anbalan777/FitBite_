package com.amr.Fitbite_.Repository;

import com.amr.Fitbite_.Entity.FoodEntity;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface FoodRepository  extends MongoRepository<FoodEntity,String> {


}
