package com.amr.Fitbite_;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController
public class FitbiteApplication {

	public static void main(String[] args) {
		SpringApplication.run(FitbiteApplication.class, args);


	}

	@GetMapping("/welcome")
	public String wlecome(){
		return "Welcome to the Fitbites";
	}

}
