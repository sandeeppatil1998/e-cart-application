package com.sandeep.e_Cart.repository;

import com.sandeep.e_Cart.entity.UserEntity;
import com.sandeep.e_Cart.io.UserRequest;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<UserEntity, Long> {


    Optional<UserEntity> findByEmail(String email);

    Optional<UserEntity> findByUserId(String UserId);

}
