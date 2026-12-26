
package com.maincrafts.contactportal.service;

import com.maincrafts.contactportal.dto.ContactRequest;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class ContactService {

    private static final Logger logger =
            LoggerFactory.getLogger(ContactService.class);

    public void processContact(ContactRequest request) {

        logger.info("========== NEW CONTACT MESSAGE ==========");
        logger.info("Name    : {}", request.getName());
        logger.info("Email   : {}", request.getEmail());
        logger.info("Message : {}", request.getMessage());
        logger.info("=========================================");
    }
}
