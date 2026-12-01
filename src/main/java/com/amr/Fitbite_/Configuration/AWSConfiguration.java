package com.amr.Fitbite_.Configuration;

import org.springframework.beans.factory.annotation.Value;
import software.amazon.awssdk.auth.credentials.AwsBasicCredentials;
import software.amazon.awssdk.auth.credentials.StaticCredentialsProvider;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.s3.*;

public class AWSConfiguration {


    @Value("${AWS_ACCESS_KEY}")
    private   String access_key;


    @Value("${AWS_SECRET_KEY}")
    private String secret_key;

    @Value("${aws.region.static}")
    private String regions;

    public S3Client s3Client()
    {
        AwsBasicCredentials awsBasicCredentials=AwsBasicCredentials.create(access_key.trim(),secret_key.trim());
            return S3Client.builder()
                    .region(Region.of(regions))
                    .credentialsProvider(StaticCredentialsProvider.create(awsBasicCredentials))
                    .build();
    }

}
