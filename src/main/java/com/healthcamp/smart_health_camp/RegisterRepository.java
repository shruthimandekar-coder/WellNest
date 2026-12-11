package com.healthcamp.smart_health_camp;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface RegisterRepository extends JpaRepository<Register, Long> {
    Optional<Register> findByAccessToken(String accessToken);
}
