package com.healthcamp.smart_health_camp;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Optional;

import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.view;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.redirectedUrl;

@WebMvcTest(HomeController.class)
@Import(WebSecurityConfiguration.class)
class HomeControllerWebTests {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private RegisterRepository registerRepository;

    @Test
    void registrationPageRenders() throws Exception {
        mockMvc.perform(get("/register"))
                .andExpect(status().isOk())
                .andExpect(view().name("register"));
    }

    @Test
    void modifyingPostWithoutCsrfTokenIsRejected() throws Exception {
        mockMvc.perform(post("/admin/login")
                        .param("username", "admin")
                        .param("password", "password"))
                .andExpect(status().isForbidden());
    }

    @Test
    void dashboardRequiresAdminSession() throws Exception {
        mockMvc.perform(get("/admin/dashboard"))
                .andExpect(status().is3xxRedirection())
                .andExpect(redirectedUrl("/admin"));
    }

    @Test
    void publicRegistrationLookupRequiresUnpredictableToken() throws Exception {
        when(registerRepository.findByAccessToken("1")).thenReturn(Optional.empty());

        mockMvc.perform(get("/registration-slip/1"))
                .andExpect(status().isNotFound());

        verify(registerRepository).findByAccessToken("1");
    }

    @Test
    void patientDetailsByIdRequireAdminSession() throws Exception {
        mockMvc.perform(get("/registration/1"))
                .andExpect(status().is3xxRedirection())
                .andExpect(redirectedUrl("/admin"));
    }

    @Test
    void csrfProtectedLoginAcceptsValidCsrfToken() throws Exception {
        mockMvc.perform(post("/admin/login")
                        .with(csrf())
                        .param("username", "invalid")
                        .param("password", "invalid"))
                .andExpect(status().is3xxRedirection())
                .andExpect(redirectedUrl("/admin?error"));
    }
}
