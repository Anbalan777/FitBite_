package com.amr.Fitbite_.service;

import com.amr.Fitbite_.Entity.FoodEntity;
import com.amr.Fitbite_.Repository.FoodRepository;
import com.amr.Fitbite_.request.FoodRequest;
import com.amr.Fitbite_.request.FoodResponse;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.DeleteObjectRequest;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;
import software.amazon.awssdk.services.s3.model.PutObjectResponse;

import java.io.IOException;
import java.util.Arrays;
import java.util.Collection;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;
import java.util.stream.Stream;


@Service
public class FoodServiceImpl implements FoodService{


    private final S3Client s3Client;
    private final FoodRepository foodRepository;


    private String bucket_name="fitbite-food";
    public FoodServiceImpl(S3Client s3Client, FoodRepository foodRepository)
    {
        this.s3Client=s3Client;
        this.foodRepository = foodRepository;
    }
    @Override
    public String uploadFile(MultipartFile file) {
        String file_extesion=file.getOriginalFilename() .replaceAll("\\s+", "_");;
        String UID= UUID.randomUUID().toString()+"_"+file_extesion;

        try {
            PutObjectRequest putObjecRequest=PutObjectRequest.builder()
                    .bucket(bucket_name)
                    .key(UID)
                    .acl("public-read")
                    .contentType(file.getContentType())
                    .build();

            PutObjectResponse response=s3Client.putObject(putObjecRequest, RequestBody.fromBytes(file.getBytes()));
            if(response.sdkHttpResponse().isSuccessful())
                return "https://"+bucket_name+".s3.amazonaws.com/"+UID;
        } catch (IOException e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR,"An Error Occured while uploading file");
        }
        return UID ;
    }

    @Override
    public FoodResponse addFood(MultipartFile file, FoodRequest foodRequest) {
        FoodEntity newfoodEntity= convertofoodEntity(foodRequest);
        String imgUrl=uploadFile(file);
        newfoodEntity.setImageUrl(imgUrl);
        newfoodEntity =foodRepository.save(newfoodEntity);

        return convertoresponse(newfoodEntity);
    }

    @Override
    public List<FoodResponse> readfoods() {

        List<FoodEntity>  databaseEntries=foodRepository.findAll();
        return  databaseEntries.stream().map(data->convertoresponse(data)).collect(Collectors.toList());
    }

    @Override
    public FoodResponse readFood(String id) {
        FoodEntity foodEntity=foodRepository.findById(id).orElseThrow(()-> new RuntimeException("Food not found for this id "+id));
//        return (FoodResponse) Stream.of(foodEntity).map(object->convertoresponse(object));
        return convertoresponse(foodEntity);

    }
    // Need to write verification code for is file delete or not
    @Override
    public boolean deletefile(String filename) {

        DeleteObjectRequest deleteObjectRequest=DeleteObjectRequest
                .builder()
                .bucket(bucket_name)

                .key(filename).build();
        s3Client.deleteObject(deleteObjectRequest);
        System.out.println(filename+"deleted");
        return true;
    }

    @Override
    public void deleteFood(String id) {
        FoodResponse response=readFood(id);
        foodRepository.deleteById(id);
        System.out.println(response.getImageUrl());
        String filename =response.getImageUrl().replace("https://fitbite-food.s3.amazonaws.com/","");
        deletefile(filename);
    }

    @Override
    public void deleteFoodAll() {
       readfoods().stream().map(food ->
               food.getImageUrl().replace("https://fitbite-food.s3.amazonaws.com/",""))
               .forEach(imageKey -> this.deletefile(imageKey));;

        foodRepository.deleteAll();


    }

    private FoodEntity convertofoodEntity(FoodRequest request)
    {
        return FoodEntity.builder()
                .name(request.getName())
                .description(request.getDescription())
                .nutrition(request.getNutrition())
                .price(request.getPrice())
                .category(request.getCategory())

                .build();
    }

    private FoodResponse convertoresponse(FoodEntity entity) {
       return  FoodResponse.builder()
                .id(entity.getId())
                .name(entity.getName())
                .description(entity.getDescription())
                .category(entity.getCategory())
                .imageUrl(entity.getImageUrl())
               .nutrition(entity.getNutrition())
                .price(entity.getPrice())
                .build();

    }


}
