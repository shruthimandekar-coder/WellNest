
package com.healthcamp.smart_health_camp;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.util.UUID;

@Entity
@Table(name = "register", schema = "public")
public class Register {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Size(min = 3, max = 60)
    @Pattern(regexp = "[\\p{L} ]+", message = "Name must contain letters and spaces only")
    @Column(name = "full_name", nullable = false, length = 60)
    private String fullName;

    @NotBlank
    @Email
    @Size(max = 100)
    @Column(nullable = false, length = 100)
    private String email;

    @NotBlank
    @Pattern(regexp = "[6-9][0-9]{9}", message = "Enter a valid 10-digit Indian mobile number")
    @Column(nullable = false, length = 10)
    private String phone;

    @NotNull
    @Min(1)
    @Max(120)
    @Column(nullable = false)
    private Integer age;

    @NotBlank
    @Pattern(regexp = "Male|Female|Other", message = "Select a valid gender")
    @Column(nullable = false, length = 10)
    private String gender;

    @NotBlank
    @Size(max = 100)
    @Pattern(
        regexp = "General Health Checkup|Eye Checkup Camp|Blood Donation Camp|Doctor Consultation|Free Health Screening|Dermatology Care|Dental Care|Women's Care|Yoga and Mindfulness",
        message = "Select a valid health camp"
    )
    @Column(name = "camp_name", nullable = false, length = 100)
    private String campName;

    @Column(nullable = false, length = 20)
    private String status = "Pending";

    @Column(name = "access_token", nullable = false, unique = true, length = 36, updatable = false)
    private String accessToken = UUID.randomUUID().toString();

    public Register() {
    }

    public Long getId() {
        return id;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public Integer getAge() {
        return age;
    }

    public void setAge(Integer age) {
        this.age = age;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public String getCampName() {
        return campName;
    }

    public void setCampName(String campName) {
        this.campName = campName;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getAccessToken() {
        return accessToken;
    }

    @PrePersist
    private void ensureAccessToken() {
        if (accessToken == null) {
            accessToken = UUID.randomUUID().toString();
        }
    }
}

