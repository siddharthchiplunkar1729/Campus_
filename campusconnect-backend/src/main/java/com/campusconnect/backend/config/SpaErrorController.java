package com.campusconnect.backend.config;

import org.springframework.boot.web.servlet.error.ErrorController;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
public class SpaErrorController implements ErrorController {

    @RequestMapping("/error")
    public String handleError() {
        // Forward all 404s (unmapped server paths) to the React index.html for client-side routing
        return "forward:/index.html";
    }
}
