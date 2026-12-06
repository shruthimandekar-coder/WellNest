
package com.healthcamp.smart_health_camp;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.PathVariable;

@Controller
public class HomeController {

    private final RegisterRepository registerRepository;

    public HomeController(RegisterRepository registerRepository) {
        this.registerRepository = registerRepository;
    }

    @GetMapping("/")
    public String home() {
        return "home";
    }

    @GetMapping("/register")
    public String register() {
        return "register";
    }

    @GetMapping("/camps")
    public String camps() {
        return "camps";
    }

    @PostMapping("/register")
    public String submitRegistration(@ModelAttribute Register register) {
        Register savedRegister = registerRepository.save(register);
        return "redirect:/registration-slip/" + savedRegister.getId();
    }

    @GetMapping("/registration-slip/{id}")
    public String registrationSlip(@PathVariable Long id, Model model) {

        Register patient = registerRepository.findById(id).orElseThrow();

        model.addAttribute("registration", patient);

        return "registration-slip";
    }

    @GetMapping("/admin")
    public String adminLogin() {
        return "admin-login";
    }

    @PostMapping("/admin/login")
    public String adminLoginSubmit(
            @RequestParam String username,
            @RequestParam String password) {

        if ("admin".equals(username) && "admin123".equals(password)) {
            return "redirect:/admin/dashboard";
        }

        return "redirect:/admin?error";
    }

    @GetMapping("/admin/dashboard")
    public String adminDashboard(Model model) {

        var registrations = registerRepository.findAll();

        model.addAttribute("registrations", registrations);
        model.addAttribute("totalCount", registrations.size());

        model.addAttribute("approvedCount",
                registrations.stream()
                        .filter(p -> "Approved".equals(p.getStatus()))
                        .count());

        model.addAttribute("pendingCount",
                registrations.stream()
                        .filter(p -> "Pending".equals(p.getStatus()))
                        .count());

        model.addAttribute("rejectedCount",
                registrations.stream()
                        .filter(p -> "Rejected".equals(p.getStatus()))
                        .count());

        return "admin-dashboard";
    }

    @PostMapping("/admin/update-status")
    public String updateStatus(
            @RequestParam Long id,
            @RequestParam String status) {

        Register patient = registerRepository.findById(id).orElseThrow();

        patient.setStatus(status);
        registerRepository.save(patient);

        return "redirect:/admin/dashboard";
    }

    @PostMapping("/admin/delete-patient")
    public String deletePatient(@RequestParam Long id) {

        registerRepository.deleteById(id);

        return "redirect:/admin/dashboard";
    }
}
