package com.amr.Fitbite_.Configuration.controller;


import com.amr.Fitbite_.Configuration.service.AwsS3Service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.multipart.MultipartFile;

@Controller
public class AwsS3Controller {

    @Autowired
    private AwsS3Service awsS3Service;

    @PostMapping("/uploadfile")
    public ResponseEntity<String> uploadfile(@RequestParam("file") MultipartFile file)
    {
        try {
            String key =awsS3Service.uploadFile(file);
            return ResponseEntity.ok().body("The file was Successfully \n  key:"+key);
        } catch (Exception e) {
            throw new RuntimeException("Thw fiile not uplaoded");
        }
    }



}
