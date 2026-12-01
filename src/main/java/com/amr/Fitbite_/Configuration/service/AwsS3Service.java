package com.amr.Fitbite_.Configuration.service;

import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import software.amazon.awssdk.auth.credentials.AwsBasicCredentials;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;
import software.amazon.awssdk.services.s3.model.PutObjectResponse;

import java.io.IOException;
import java.util.UUID;


@Service
public class AwsS3Service implements FoodService{


    private final S3Client s3Client;

    private String bucket_name="fitbite-food";
    public AwsS3Service(S3Client s3Client)
    {
        this.s3Client=s3Client;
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
}
