
package com.healthcamp.smart_health_camp;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.ResponseBody;
import jakarta.servlet.http.HttpSession;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import jakarta.servlet.http.HttpServletRequest;
import com.google.zxing.BarcodeFormat;
import com.google.zxing.WriterException;
import com.google.zxing.qrcode.QRCodeWriter;

import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.Set;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

@Controller
public class HomeController {

    private final RegisterRepository registerRepository;

    @Value("${app.admin.username:}")
    private String adminUsername;

    @Value("${app.admin.password:}")
    private String adminPassword;

    public HomeController(RegisterRepository registerRepository) {
        this.registerRepository = registerRepository;
    }

    @GetMapping("/")
    public String home() {
        return "home";
    }

    @GetMapping("/register")
    public String register(Model model) {
        model.addAttribute("register", new Register());
        return "register";
    }

    @GetMapping("/camps")
    public String camps() {
        return "camps";
    }

    @PostMapping("/register")
    public String submitRegistration(@Validated @ModelAttribute("register") Register register,
                                     BindingResult bindingResult) {
        if (bindingResult.hasErrors()) {
            return "register";
        }

        Register savedRegister = registerRepository.save(register);
        return "redirect:/registration-slip/" + savedRegister.getAccessToken();
    }

    @GetMapping("/registration-slip/{token}")
    public String registrationSlip(@PathVariable String token, Model model) {
        model.addAttribute("registration", findRegistrationByAccessToken(token));

        return "registration-slip";
    }

    @GetMapping(value = "/registration-slip/{token}/qr", produces = MediaType.IMAGE_PNG_VALUE)
    @ResponseBody
    public byte[] registrationQr(@PathVariable String token)
            throws WriterException, IOException {
        findRegistrationByAccessToken(token);
        String slipUrl = ServletUriComponentsBuilder.fromCurrentContextPath()
                .path("/registration-slip/{token}")
                .buildAndExpand(token)
                .toUriString();

        var matrix = new QRCodeWriter().encode(slipUrl, BarcodeFormat.QR_CODE, 240, 240);
        BufferedImage image = new BufferedImage(240, 240, BufferedImage.TYPE_INT_RGB);
        for (int y = 0; y < 240; y++) {
            for (int x = 0; x < 240; x++) {
                image.setRGB(x, y, matrix.get(x, y) ? 0x0756a5 : 0xffffff);
            }
        }

        ByteArrayOutputStream output = new ByteArrayOutputStream();
        if (!ImageIO.write(image, "PNG", output)) {
            throw new IOException("PNG image writer is unavailable");
        }
        return output.toByteArray();
    }

    @GetMapping("/admin")
    public String adminLogin(Model model) {
        model.addAttribute("adminConfigured",
                !adminUsername.isBlank() && !adminPassword.isBlank());
        return "admin-login";
    }

    @PostMapping("/admin/login")
    public String adminLoginSubmit(
            @RequestParam String username,
            @RequestParam String password,
            HttpServletRequest request,
            HttpSession session) {

        if (!adminUsername.isBlank() && !adminPassword.isBlank()
                && adminUsername.equals(username) && adminPassword.equals(password)) {
            request.changeSessionId();
            session.setAttribute("ADMIN_AUTHENTICATED", true);
            return "redirect:/admin/dashboard";
        }

        return "redirect:/admin?error";
    }

    @GetMapping("/admin/dashboard")
    public String adminDashboard(Model model, HttpSession session) {
        if (!isAdminAuthenticated(session)) {
            return "redirect:/admin";
        }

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
            @RequestParam String status,
            HttpSession session) {
        if (!isAdminAuthenticated(session)) {
            return "redirect:/admin";
        }

        if (!Set.of("Pending", "Approved", "Rejected").contains(status)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid registration status");
        }

        Register patient = findRegistration(id);
        patient.setStatus(status);
        registerRepository.save(patient);

        return "redirect:/admin/dashboard";
    }

    @PostMapping("/admin/delete-patient")
    public String deletePatient(@RequestParam Long id, HttpSession session) {
        if (!isAdminAuthenticated(session)) {
            return "redirect:/admin";
        }

        registerRepository.deleteById(id);

        return "redirect:/admin/dashboard";
    }

    @PostMapping("/admin/logout")
    public String adminLogout(HttpSession session) {
        session.invalidate();
        return "redirect:/admin";
    }

    @GetMapping("/registration/{id}")
    public String viewRegistration(@PathVariable Long id, Model model, HttpSession session) {
        if (!isAdminAuthenticated(session)) {
            return "redirect:/admin";
        }
        model.addAttribute("registration", findRegistration(id));
        return "view-registration";
    }

    private boolean isAdminAuthenticated(HttpSession session) {
        return Boolean.TRUE.equals(session.getAttribute("ADMIN_AUTHENTICATED"));
    }

    private Register findRegistration(Long id) {
        return registerRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Registration not found"));
    }

    private Register findRegistrationByAccessToken(String token) {
        Optional<Register> registration = registerRepository.findByAccessToken(token);
        return registration.orElseThrow(
                () -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Registration not found"));
    }
}
