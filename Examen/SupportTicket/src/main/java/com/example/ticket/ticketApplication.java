package com.example.ticket;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;

@SpringBootApplication
@EnableFeignClients
public class ticketApplication {

	public static void main(String[] args) {
		SpringApplication.run(ticketApplication.class, args);
	}

}
